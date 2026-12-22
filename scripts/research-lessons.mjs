import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const sourceDirectory = "content/research-papers";
const catalogDirectory = "templates/ai-research-paper-catalog";
const paperId = /^ID-[1-9]\d*$/;
const lessonId = /^[1-9]\d*\.[1-9]\d*$/;
const subjectDirectory = "templates/subject-overview";

export async function publishResearchLessons(content, output, sourceCommit) {
  const source = join(content, sourceDirectory);
  let index;
  try {
    index = JSON.parse(await readFile(join(source, "index.json"), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }

  const catalogPath = join(output, catalogDirectory, "index.html");
  const catalog = await readFile(catalogPath, "utf8");
  const catalogCards = /(<article class="paper" id="(ID-\d+)"[^>]*>)([\s\S]*?)(<\/article>)/g;
  const catalogEntries = new Map([...catalog.matchAll(catalogCards)].map(([, , id, body]) => [id, body]));
  const papers = {};
  const subjects = {};
  const overviewLinks = {};
  const artworkDirectory = join(output, catalogDirectory, "covers");
  await mkdir(artworkDirectory, { recursive: true });
  for (const [id, lessons] of Object.entries(index)) {
    if (!paperId.test(id) || !catalogEntries.has(id) || !Array.isArray(lessons) || !lessons.length) {
      throw new Error("Invalid research paper lesson entry: " + id);
    }
    const outputDirectory = join(output, sourceDirectory, id);
    await mkdir(outputDirectory, { recursive: true });
    const seen = new Set();
    papers[id] = [];
    for (const lesson of lessons) {
      if (typeof lesson.id !== "string" || !lessonId.test(lesson.id) || seen.has(lesson.id) ||
          typeof lesson.title !== "string" || !lesson.title.trim()) {
        throw new Error("Invalid research lesson for " + id);
      }
      seen.add(lesson.id);
      const name = lesson.id + ".html";
      const data = await readFile(join(source, id, name));
      const document = data.toString("utf8");
      if (!/<html[\s>]/i.test(document) || /id=["']cge-document-gzip["']/i.test(document)) {
        throw new Error("Research lesson must be normalized: " + id + " " + lesson.id);
      }
      await writeFile(join(outputDirectory, name), data);
      papers[id].push({
        id: lesson.id,
        title: lesson.title,
        href: "/" + sourceDirectory + "/" + id + "/" + name,
        sha256: createHash("sha256").update(data).digest("hex"),
      });
    }
    const body = catalogEntries.get(id);
    const title = body.match(/<h2>([^<]+)<\/h2>/)?.[1];
    const description = body.match(/<p class="paper-title">([^<]+)<\/p>/)?.[1];
    const originalPaper = body.match(/<a class="read" href="(https:\/\/[^"]+)"/)?.[1];
    const coverSvg = body.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
    if (!title || !originalPaper || !coverSvg) throw new Error("Missing research paper catalog metadata: " + id);
    const slug = "research-paper-" + id.slice(3);
    const canonical = "research-papers/" + slug + ".json";
    const cover = catalogDirectory + "/covers/" + id + ".svg";
    await writeFile(join(artworkDirectory, id + ".svg"), coverSvg);
    const curriculum = join(output, "subjects", canonical);
    await mkdir(dirname(curriculum), { recursive: true });
    await writeFile(curriculum, JSON.stringify({
      title,
      sections: [{
        id: slug + "-section-01",
        number: 1,
        title: "Paper walkthrough",
        chapters: papers[id].map(({ id, title, href }) => ({
          id, title, file: href.slice(1), status: "published",
        })),
      }],
    }) + "\n");
    subjects[slug] = {
      title, description: description === title ? "" : description,
      source: originalPaper, cover, canonical, category: "AI research papers",
      domain: "artificial-intelligence", availability: "published",
    };
    overviewLinks[id] = "/" + subjectDirectory + "/?subject=" + slug;
  }

  await writeFile(join(output, subjectDirectory, "research-catalog.json"),
    JSON.stringify({ subjects }, null, 2) + "\n");
  const rendered = catalog.replace(catalogCards, (card, open, id, body, close) => {
    const href = overviewLinks[id];
    if (!href) return card;
    return open + body + '\n    <a class="read paper-lessons-link" id="lessons-' + id +
      '" href="' + href + '">View lessons <span aria-hidden="true">&rarr;</span></a>\n' + close;
  });
  const count = Object.values(papers).reduce((total, lessons) => total + lessons.length, 0);
  await writeFile(catalogPath, rendered);
  const homepagePath = join(output, "templates/homepage-coverflow/index.html");
  const homepage = await readFile(homepagePath, "utf8");
  const featuredCards = /<article class="gs-research-card" data-paper="(\d+)"[^>]*>[\s\S]*?<\/article>/g;
  const lessonLinks = homepage.replace(featuredCards, (card, number) => {
    const id = "ID-" + number;
    const href = overviewLinks[id];
    if (!href) return card;
    return card.replace(/<a class="gs-research-cover"[^>]*>/, tag =>
      tag.replace(/href="[^"]*"/, 'href="' + href + '"')
        .replace(/ target="_blank" rel="noopener noreferrer"/, ""))
      .replace(/<a class="gs-research-read"[^>]*>[\s\S]*?<\/a>/,
      '<a class="gs-research-read" href="' + href + '">View lessons <span aria-hidden="true">&rarr;</span></a>');
  });
  await writeFile(homepagePath, lessonLinks);
  await writeFile(join(output, catalogDirectory, "lesson-index.json"),
    JSON.stringify({ sourceCommit, lessonCount: count, papers }, null, 2) + "\n");
  console.log("Published " + count + " research lessons for " + Object.keys(papers).length + " papers.");
}

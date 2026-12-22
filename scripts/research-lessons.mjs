import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sourceDirectory = "content/research-papers";
const catalogDirectory = "templates/ai-research-paper-catalog";
const paperId = /^ID-[1-9]\d*$/;
const lessonId = /^[1-9]\d*\.[1-9]\d*$/;
const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = value => value.replace(/[&<>"']/g, char => escapes[char]);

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
  const catalogIds = new Set([...catalog.matchAll(catalogCards)].map(([, , id]) => id));
  const papers = {};
  for (const [id, lessons] of Object.entries(index)) {
    if (!paperId.test(id) || !catalogIds.has(id) || !Array.isArray(lessons) || !lessons.length) {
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
  }

  const rendered = catalog.replace(catalogCards, (card, open, id, body, close) => {
    const lessons = papers[id];
    if (!lessons) return card;
    const items = lessons.map(lesson =>
      '        <li><a href="' + lesson.href + '"><span>Lesson ' + lesson.id +
      '</span> ' + escape(lesson.title) + '</a></li>'
    ).join("\n");
    const summary = lessons.length + (lessons.length === 1 ? " lesson" : " lessons");
    return open + body + '\n    <details class="paper-lessons">\n' +
      '      <summary>' + summary + '</summary>\n      <ol id="lessons-' + id + '">\n' + items +
      '\n      </ol>\n    </details>\n' + close;
  });
  const count = Object.values(papers).reduce((total, lessons) => total + lessons.length, 0);
  await writeFile(catalogPath, rendered);
  const homepagePath = join(output, "templates/homepage-coverflow/index.html");
  const homepage = await readFile(homepagePath, "utf8");
  const featuredCards = /<article class="gs-research-card" data-paper="(\d+)"[^>]*>[\s\S]*?<\/article>/g;
  const lessonLinks = homepage.replace(featuredCards, (card, number) => {
    const id = "ID-" + number;
    if (!papers[id]) return card;
    const href = "/templates/ai-research-paper-catalog/#lessons-" + id;
    return card.replace(/<a class="gs-research-read"[^>]*>[\s\S]*?<\/a>/,
      '<a class="gs-research-read" href="' + href + '">View lessons <span aria-hidden="true">&rarr;</span></a>');
  });
  await writeFile(homepagePath, lessonLinks);
  await writeFile(join(output, catalogDirectory, "lesson-index.json"),
    JSON.stringify({ sourceCommit, lessonCount: count, papers }, null, 2) + "\n");
  console.log("Published " + count + " research lessons for " + Object.keys(papers).length + " papers.");
}

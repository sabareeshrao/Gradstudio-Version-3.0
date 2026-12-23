import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { gunzipSync } from "node:zlib";
import { cp, mkdir, readFile, readdir, realpath, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { publishResearchLessons } from "./research-lessons.mjs";

const project = fileURLToPath(new URL("../", import.meta.url));
const content = await realpath(process.argv[2] ?? join(project, "content-source"));
const readJSON = async path => JSON.parse(await readFile(path, "utf8"));
const pinnedRelease = await readJSON(join(project, "content-release.json"));
const commit = process.argv[3] ?? pinnedRelease.commit;
let websiteCommit = null;
try { websiteCommit = execFileSync("git", ["-C", project, "rev-parse", "HEAD"], {encoding:"utf8", stdio:["ignore","pipe","ignore"]}).trim(); } catch {}
if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error("Invalid Gradstudio-Content commit SHA.");

const { subjects } = await readJSON(join(project, "site/templates/subject-overview/catalog.json"));
const output = join(project, "dist");
const temporary = join(project, ".dist-build");
for (const path of [output, temporary]) {
  const rel = relative(project, path);
  if (!rel || rel === ".." || rel.startsWith(".."+sep) || rel.includes(sep)) {
    throw new Error("Unsafe build output path.");
  }
}

const astSectionPattern = /^[│ ├└─]*(\d{2})\. (.+)$/gm;
const astLessonPattern = /^[│ ├└─]*Lesson (\d+\.\d+) — (.+)$/gm;
const numberedFilename = /^(\d+) - ([A-Z][A-Z0-9]*(?:-U)?-\d+|\d+\.\d+) - (.+)$/;
const astFilename = /^Lesson (\d+\.\d+) — (.+)$/;
const legacyFilename = /^([A-Z]+-\d+) - (.+)$/;
const marker = / !{3,}$/;
const invalidFilenameCharacters = {
  ":": " - ", '"': "'", "/": "-", "\\": "-", "|": "-", "<": " less than ", ">": " greater than ",
  "?": "", "*": " star ",
};

function safeTitle(title) {
  return title.replace(/[:"/\\|<>?*]/g, c => invalidFilenameCharacters[c] ?? c)
    .replace(/\s+/g, " ").trim().replace(/^\.+|\.+$/g, "").trim();
}

function sameTitle(actual, expected) {
  if (actual === expected) return true;
  const fileKey = title => safeTitle(title.replace(/CI[/-]?CD/g, "CICD")).replace(/\s*-\s*/g, "-");
  return fileKey(actual) === fileKey(expected);
}

async function curriculum(definition) {
  if (definition.sections) return definition.sections;
  const text = await readFile(join(content, definition.ast), "utf8");
  const sections = [...text.matchAll(astSectionPattern)].map(([, number, title]) => ({
    number: Number(number), title, cover: definition.artwork?.[Number(number) - 1], chapters: [],
  }));
  const index = new Map(sections.map(section => [section.number, section]));
  for (const [, id, title] of text.matchAll(astLessonPattern)) {
    const section = index.get(Number(id.split(".")[0]));
    if (!section) throw new Error("Unknown AST section for "+id);
    section.chapters.push([id, title]);
  }
  return sections;
}

function identify(name) {
  const stem = name.slice(0, -5).replace(marker, "");
  const ordered = numberedFilename.exec(stem);
  if (ordered) return { order: Number(ordered[1]), id: ordered[2], title: ordered[3] };
  const unnumbered = astFilename.exec(stem) ?? legacyFilename.exec(stem);
  if (unnumbered) return { id: unnumbered[1], title: unnumbered[2] };
  throw new Error("Unrecognized lesson filename: "+name);
}

await rm(temporary, { recursive: true, force: true });
await cp(join(project, "site"), temporary, { recursive: true });
// Apply the shared UI styles to website pages before copying original lesson assets.
const siteFiles = await readdir(temporary, { recursive: true, withFileTypes: true });
const sharedStyles = [
  '<link id="gs-scrollbar-styles" rel="stylesheet" href="/scrollbars.css?v=1">',
  '<link id="gs-typography-styles" rel="stylesheet" href="/templates/homepage-coverflow/typography-ui05.css?v=2">',
].join("\n");
await Promise.all(siteFiles.filter(entry => entry.isFile() && entry.name.endsWith(".html")).map(async entry => {
  const filename = join(entry.parentPath, entry.name);
  const html = await readFile(filename, "utf8");
  const styled = html.replace(/<\/head\s*>/i, closing => sharedStyles + closing);
  if (styled !== html) await writeFile(filename, styled);
}));
const files = [];
const subjectsPublished = {};
const lessonIndex = {};

for (const [slug, subject] of Object.entries(subjects)) {
  const definition = await readJSON(join(project, "scripts/curricula", slug+".json"));
  const sections = await curriculum(definition);
  const input = join(content, "content", definition.directory);
  const entries = await readdir(input, { withFileTypes: true });
  const lessons = new Map();

  for (const { name } of entries.filter(entry => entry.isFile() && entry.name.endsWith(".html"))) {
    const lesson = identify(name);
    if (lessons.has(lesson.id)) throw new Error(slug+": duplicate file for "+lesson.id);
    lessons.set(lesson.id, { ...lesson, name });
  }

  const allIds = sections.flatMap(section => section.chapters.map(([id]) => id));
  if (!sections.length || !allIds.length || new Set(allIds).size !== allIds.length ||
      new Set(sections.map(section => section.number)).size !== sections.length ||
      lessons.size !== allIds.length) {
    throw new Error(slug+": syllabus and HTML lessons must match one to one.");
  }

  const relativeDirectory = "content/"+slug;
  await mkdir(join(temporary, relativeDirectory), { recursive: true });
  const publishedSections = [];
  let order = 0;
  let placeholders = 0;

  for (const section of sections) {
    if (!section.number || !section.title || !section.chapters.length) {
      throw new Error(slug+": invalid or empty section "+section.number);
    }
    const chapters = [];
    for (const [id, title] of section.chapters) {
      order++;
      const lesson = lessons.get(id);
      if (!lesson || !title || (lesson.order !== undefined && lesson.order !== order)) {
        throw new Error(slug+": missing or out-of-order lesson "+id);
      }
      // Older unnumbered sources may retain their original display titles.
      if ((definition.ast || lesson.order !== undefined || id.includes("-U-")) && !sameTitle(lesson.title, title)) {
        throw new Error(slug+": syllabus title does not match "+lesson.name);
      }
      const data = await readFile(join(input, lesson.name));
      const html = data.toString("utf8");
      const placeholder = marker.test(lesson.name.slice(0, -5));
      if (!/<html[\s>]/i.test(html) || placeholder !== /id=["']construction-title["']/.test(html)) {
        throw new Error(slug+": unexpected HTML or placeholder structure for "+id);
      }
      // Prevent reintroducing raw exporter packaging and passive external favicon tracking.
      // Content remains byte-for-byte equal to the pinned source; never silently alter lessons here.
      if (/<script\s+id=["']cge-document-gzip["']/i.test(html)) {
        throw new Error(slug+": legacy lesson packaging for "+id+"; run the source normalization script.");
      }
      const packed = html.match(/<script id="gs-lesson-document-gzip"[^>]*>([\s\S]*?)<\/script>/);
      const lessonDocument = packed ? gunzipSync(Buffer.from(packed[1],"base64")).toString("utf8") : html;
      if (/https:\/\/www\.google\.com\/s2\/favicons\?|aria-label="Exported ChatGPT answer"/i.test(lessonDocument)) {
        throw new Error(slug+": passive remote favicon or legacy exporter shell for "+id);
      }
      const file = relativeDirectory+"/"+lesson.name;
      await writeFile(join(temporary, file), data);
      chapters.push({ id, title, file, status: placeholder ? "under-construction" : "published" });
      if (placeholder) placeholders++;
      files.push({ subject: slug, id, path: file, sha256: createHash("sha256").update(data).digest("hex") });
    }
    const number = String(section.number).padStart(2, "0");
    publishedSections.push({
      id: slug+(definition.ast ? "-ast-" : "-section-")+number,
      number: section.number, title: section.title, cover: section.cover, chapters,
    });
  }

  const syllabus = { title: subject.title, sections: publishedSections };
  const destination = join(temporary, "subjects", subject.canonical);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, JSON.stringify(syllabus)+"\n");
  subjectsPublished[slug] = { sections: sections.length, lessons: order, placeholders };
  lessonIndex[slug] = { domain: subject.domain, sections: publishedSections.map(section => ({
    id: section.id, number: section.number, title: section.title,
    topics: section.chapters.map(({id,title,status,file}) => ({id,title,status,file})),
  })) };
}

const prototypeCatalog = await readJSON(join(project, "site/templates/subject-overview/prototype-catalog.json"));
const stagedCatalog = Object.fromEntries(Object.entries(subjects).map(([slug, subject]) =>
  [slug, { ...subject, availability: "published" }]));
const subjectCatalog = { ...prototypeCatalog.subjects, ...stagedCatalog };
await writeFile(join(temporary, "templates/subject-overview/catalog.json"),
  JSON.stringify({ subjects: subjectCatalog })+"\n");
await rm(join(temporary, "templates/subject-overview/prototype-catalog.json"));

// Keep the search UI's curated labels, links and AI tools, but take subject
// membership from the catalog that serves the curriculum pages.
const searchHomepage = join(temporary, "templates/homepage-coverflow/index.html");
const searchHtml = await readFile(searchHomepage, "utf8");
const searchList = /(<script id="gs-dev-ui02-global-search">\(\(\)=>\{const entries=)(\[[^\r\n]*\])(?=,aliases=\{)/;
const searchSlot = searchHtml.match(searchList);
if (!searchSlot) throw new Error("Homepage search entries are missing.");
const searchEntries = JSON.parse(searchSlot[2]).filter(entry =>
  entry.area === "AI tools" || Object.hasOwn(subjectCatalog, entry.slug));
const indexedSubjects = new Set(searchEntries.filter(entry => entry.area !== "AI tools").map(entry => entry.slug));
for (const [slug, subject] of Object.entries(subjectCatalog)) {
  if (indexedSubjects.has(slug)) continue;
  searchEntries.push({
    slug,
    name: subject.title,
    category: subject.category,
    area: subject.domain === "artificial-intelligence" ? "Intelligence" : "Engineering",
    href: "/templates/subject-overview/?subject=" + encodeURIComponent(slug),
    img: subject.cover ? "/" + subject.cover : undefined,
  });
}
const embeddedSearch = JSON.stringify(searchEntries).replace(/</g, "\\u003c");
const studioLessonLinks = searchHtml.replace(
  /(<a class="gs-studio-card" href=")\/templates\/subject-overview\/\?subject=([a-z0-9-]+)"/g,
  (original, prefix, slug) => {
    const subject = lessonIndex[slug];
    const section = subject?.sections.find(entry => entry.topics.some(topic => topic.status === "published"));
    if (!section) return original;
    const chapter = section.topics.find(topic => topic.status === "published");
    const params = new URLSearchParams({ subject: slug, domain: subject.domain, section: section.id, chapter: chapter.id });
    return prefix + "/subjects/learning/workspace/?" + params.toString().replace(/&/g, "&amp;") + '" data-direct-lesson';
  },
);
await writeFile(searchHomepage, studioLessonLinks.replace(searchList, (_, prefix) => prefix + embeddedSearch));
await writeFile(join(temporary, "templates/homepage-coverflow/published-learning-lessons.json"),
  JSON.stringify({ sourceCommit: commit, subjects: lessonIndex })+"\n");

await publishResearchLessons(content, temporary, commit);

const sections = Object.values(subjectsPublished).reduce((total, subject) => total + subject.sections, 0);
const release = { repository: pinnedRelease.repository, commit, websiteCommit, subjects: subjectsPublished,
  sections, lessons: files.length, files };
await writeFile(join(temporary, "content-release.json"), JSON.stringify(release, null, 2)+"\n");
await rm(output, { recursive: true, force: true });
await rename(temporary, output);
console.log("Built GradStudio staging with "+Object.keys(subjectsPublished).length+" subjects, "+
  sections+" sections, and "+files.length+" lessons.");

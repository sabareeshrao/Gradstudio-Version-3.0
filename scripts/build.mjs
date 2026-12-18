import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, realpath, rename, rm, writeFile } from "node:fs/promises";
import { basename, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const content = await realpath(process.argv[2] ?? join(project, "content-source"));
const pinnedRelease = JSON.parse(await readFile(join(project, "content-release.json"), "utf8"));
const commit = process.argv[3] ?? pinnedRelease.commit;
if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error("Invalid Gradstudio-Content commit SHA.");
const release = { ...pinnedRelease, commit };
const syllabusRelative = "reference/ast-syllabus/AI/AST Syllabus/Linux.md";
const syllabusText = await readFile(join(content, syllabusRelative), "utf8");
const sectionPattern = /^[│ ├└─]*(\d{2})\. (.+)$/gm;
const lessonPattern = /^[│ ├└─]*Lesson (\d+\.\d+) — (.+)$/gm;

// Match AST sections to the existing Linux artwork by topic.
const artwork = [
  1119, 1125, 1120, 1121, 1121, 1123, 1122, 1122,
  1124, 1126, 1127, 1127, 1129, 1130, 1125, 1132,
  1131, 1140, 1133, 1136, 1135, 1137, 1138, 1141,
];

const sections = [...syllabusText.matchAll(sectionPattern)].map(([, number, title]) => ({
  id: `linux-ast-${number}`,
  number: Number(number),
  title,
  cover: artwork[Number(number) - 1] ? `SEC-${artwork[Number(number) - 1]}` : null,
  chapters: [],
}));
const topics = [...syllabusText.matchAll(lessonPattern)].map(([, id, title]) => ({ id, title }));
const sectionsByNumber = new Map(sections.map(section => [section.number, section]));
if (!sections.length || !topics.length || sectionsByNumber.size !== sections.length ||
    sectionsByNumber.has(0) || new Set(topics.map(topic => topic.id)).size !== topics.length) {
  throw new Error("Linux AST must contain unique sections and lessons.");
}

const contentDirectory = join(content, "content", "ai", "linux");
const htmlFiles = (await readdir(contentDirectory, { withFileTypes: true })).filter(file => file.isFile() && file.name.endsWith(".html"));
const filesByLesson = new Map();
for (const { name } of htmlFiles) {
  const match = /^(\d{3}) - (\d+\.\d+) - (.+)\.html$/.exec(name);
  if (!match || filesByLesson.has(match[2])) throw new Error(`Invalid or duplicated Linux lesson ${name}`);
  filesByLesson.set(match[2], name);
}
if (filesByLesson.size !== topics.length) throw new Error("Linux must contain one HTML file per AST lesson.");

const output = join(project, "dist");
const temporary = join(project, ".dist-build");
for (const path of [output, temporary]) {
  const rel = relative(project, path);
  if (!rel || rel.startsWith(`..${sep}`) || rel.includes(sep)) throw new Error("Unsafe build output path.");
}
await rm(temporary, { recursive: true, force: true });
await cp(join(project, "site"), temporary, { recursive: true });
await mkdir(join(temporary, "content", "linux"), { recursive: true });

const metadata = {};
const files = [];
for (const [index, topic] of topics.entries()) {
  const name = filesByLesson.get(topic.id);
  const placeholder = /!{3,}\.html$/.test(name || "");
  const expected = `${String(index + 1).padStart(3, "0")} - ${topic.id} - ${topic.title}`;
  if (!name || !(name === `${expected}.html` || placeholder && name.startsWith(`${expected} `))) {
    throw new Error(`Linux AST title or order mismatch for ${topic.id}`);
  }
  const number = Number(topic.id.split(".")[0]);
  const section = sectionsByNumber.get(number);
  if (!section) throw new Error(`Missing section for ${topic.id}`);
  const relativePath = `content/linux/${name}`;
  const data = await readFile(join(contentDirectory, name));
  const html = data.toString("utf8");
  if (!/<html[\s>]/i.test(html) || placeholder !== /id=["']construction-title["']/.test(html)) {
    throw new Error(`Unexpected HTML or placeholder structure for ${topic.id}`);
  }
  await writeFile(join(temporary, relativePath), data);
  section.chapters.push({ ...topic, file: relativePath, status: placeholder ? "under-construction" : "published" });
  metadata[topic.id] = { ...topic, subject: "Linux", sectionTitle: section.title };
  files.push({ id: topic.id, path: relativePath, sha256: createHash("sha256").update(data).digest("hex") });
}

for (const section of sections) {
  if (!section.chapters.length) throw new Error(`Linux AST section ${section.number} has no lessons.`);
}

async function json(path, value) {
  await mkdir(join(temporary, path, ".."), { recursive: true });
  await writeFile(join(temporary, path), JSON.stringify(value, null, 2) + "\n");
}
const subject = "subjects/non-artificial-intelligence/linux/";
const templates = "templates/homepage-coverflow/";
await json(subject + "syllabus.json", { id: "linux-ast", title: "Linux", sections });
await json(templates + "published-learning-lessons.json", {
  sourceCommit: release.commit,
  subjects: { linux: { sections: sections.map(section => ({ number: section.number, title: section.title, topics: section.chapters })) } },
});
await json(templates + "lesson-header-metadata.json", { byId: metadata });
await json("content-release.json", { ...release, sections: sections.length, lessons: files.length, files });
await rm(output, { recursive: true, force: true });
await rename(temporary, output);
console.log(`Built GradStudio staging with ${sections.length} AST sections and ${files.length} Linux lessons.`);

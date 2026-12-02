// Study packs for the 14 older Koach Learn courses ("classic" courses, made on the platform in 2024-25, before the 10-language catalogue).
// They are English only and were not made by our generator, so make-study-packs.js does not see them. Their source text is in build/classic-courses.json
// (copied read-only from the admin dashboard): chapter and video names, each video's description and the course description.
//   node build/make-classic-packs.js
// Writes site/packs/en/classic-<name>.json, adds them to site/packs/index.json, and gives each course its "g" in build/lang-map.json (key "#<course id>"),
// so the next build-data.js run shows "Study with Kyro" on those courses. Run it again after make-study-packs.js (which rewrites the packs folder).
// Lessons: a video's own description when it has one. A course whose videos have no text is taught from its course description, one lesson per heading.
// No quick checks: these courses' knowledge checks are separate quizzes, and packs never carry quizzes.
const fs = require("fs"), path = require("path");
const SRC = path.join(__dirname, "classic-courses.json");
const MAP = path.join(__dirname, "lang-map.json");
const OUT = path.join(__dirname, "..", "site", "packs");
const norm = s => String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
const plain = html => (String(html || "")
  .replace(/<\/(p|li|h\d|div)>/gi, "\n").replace(/<br\s*\/?>/gi, "\n").replace(/<li[^>]*>/gi, "- ")
  .replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .split("\n").map(line => line.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n")).normalize("NFC").trim();
const slugOf = name => "classic-" + norm(name).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// (left out: the platform's test lines in one old description)
const junk = line => /^(step \d+|this is test list)$/i.test(line.trim());

// a long video description is split into parts of about this size, at line breaks, so Kyro can teach it one step at a time
const PART = 4500;
const split = (title, text) => {
  if (text.length <= PART * 1.3) return [{ title, text }];
  const parts = []; let cur = [];
  for (const line of text.split("\n")) {
    if (cur.join("\n").length + line.length > PART && cur.length) { parts.push(cur.join("\n")); cur = []; }
    cur.push(line);
  }
  if (cur.length) parts.push(cur.join("\n"));
  return parts.map((t, i) => ({ title: `${title} (part ${i + 1} of ${parts.length})`, text: t }));
};

// a course description as lessons: one per <h1>-<h6> heading (text before the first heading goes with the first lesson)
const fromDescription = html => {
  const out = []; let cur = null;
  for (const piece of String(html || "").split(/(?=<h[1-6][^>]*>)/i)) {
    const h = /^<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i.exec(piece);
    const body = plain(h ? piece.slice(h[0].length) : piece).split("\n").filter(line => !junk(line)).join("\n");
    if (h) { cur = { title: norm(plain(h[1])), text: body }; out.push(cur); }
    else if (body) { cur = { title: "", text: body }; out.push(cur); }
  }
  return out.filter(l => l.text);
};

const src = JSON.parse(fs.readFileSync(SRC, "utf8"));
const map = JSON.parse(fs.readFileSync(MAP, "utf8"));
const indexFile = path.join(OUT, "index.json");
const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")) : { courses: {} };
fs.mkdirSync(path.join(OUT, "en"), { recursive: true });
const report = [];
for (const course of src.courses) {
  const slug = slugOf(course.name);
  let chapters = course.chapters
    .filter(ch => !/^answers explained/i.test(ch.name)) // (a video recap of the chapter checks, not a lesson)
    .map(ch => ({ name: norm(ch.name), lessons: ch.lessons.filter(l => norm(l.text)).flatMap(l => split(norm(l.title), l.text.trim())).map(l => ({ title: l.title, text: l.text, check: [] })) }))
    .filter(ch => ch.lessons.length);
  let from = "videos";
  if (!chapters.length) {
    from = "course description";
    const lessons = fromDescription(course.descriptionHtml).map((l, i) => ({ title: l.title || (i ? `Part ${i + 1}` : norm(course.name)), text: l.text, check: [] }));
    chapters = [{ name: norm(course.name), lessons }];
  }
  const pack = { slug, lang: "en", name: norm(course.name), category: norm(course.category), objectives: [], chapters };
  fs.writeFileSync(path.join(OUT, "en", `${slug}.json`), JSON.stringify(pack));
  index.courses[slug] = ["en"];
  map[`#${course.id}`] = ["en", slug];
  const lessons = chapters.reduce((n, ch) => n + ch.lessons.length, 0), chars = chapters.reduce((n, ch) => n + ch.lessons.reduce((m, l) => m + l.text.length, 0), 0);
  report.push(`${course.id} ${slug}: ${lessons} lessons from ${from}, ${chars} characters`);
}
index.updated = new Date().toISOString();
fs.writeFileSync(indexFile, JSON.stringify(index));
fs.writeFileSync(MAP, JSON.stringify(map));
console.log(report.join("\n"));

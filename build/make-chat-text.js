// Writes site/chat-text.js, the words of the on-page helper (chat.js), in the 10 languages.
// The three course questions are the same ones Kyro's "help me choose" uses; they are read from a checkout of the AgriNexus repository:
//   node build/make-chat-text.js <agrinexus checkout>
"use strict";
const fs = require("fs"), path = require("path");
const repo = path.resolve(process.argv[2] || "../agrinexus");
const choice = require(path.join(repo, "nexus/knowledge/course-choice.js"));
const career = require(path.join(repo, "nexus/knowledge/career-path.js"));
const MINE = require("./chat-words.json");

const out = {};
for (const lang of Object.keys(MINE)) {
  const c = choice.TEXT[lang], k = career.TEXT[lang];
  out[lang] = {
    ...MINE[lang],
    q1: c.q1, q2: c.q2, q3: c.q3, step: c.step, intro: c.intro, found: c.head,
    careerIntro: k.intro, careerFound: k.head, jobsNear: k.jobsGeneral, jobsAjc: k.jobsUs,
    hours: [1, 2, 3, 4, 5, 6].map(n => career.hoursText(lang, n))
  };
}
const courses = {};
for (const work of choice.WORK) courses[work] = choice.COURSES[work];
fs.writeFileSync(path.join(__dirname, "..", "site", "chat-text.js"),
  `// Built by build/make-chat-text.js; change the words there (build/chat-words.json).\nwindow.KL_CHAT_TEXT = ${JSON.stringify(out, null, 1)};\nwindow.KL_CHAT_COURSES = ${JSON.stringify(courses)};\n`);
console.log("wrote site/chat-text.js", Object.keys(out).join(" "));

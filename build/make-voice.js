// Records the sign-in page's words (site/account.js) in Kyro's voice, once each, into site/voice/. Run again after the words change:
//   node --env-file=<file with OPENAI_API_KEY> build/make-voice.js <folder of the agrinexus server>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const ra = require(path.resolve(process.argv[2], "server/koachlearn-read-aloud.js"));
const site = path.join(__dirname, "..", "site");
const source = fs.readFileSync(path.join(site, "account.js"), "utf8");
const from = source.indexOf("const TEXT = {");
const TEXT = new Function(`return (${source.slice(source.indexOf("{", from), source.indexOf("\n  };", from) + 4)})`)();
(async () => {
  let made = 0, kept = 0; const failed = [];
  for (const lang of Object.keys(TEXT)) {
    const folder = path.join(site, "voice", lang);
    fs.mkdirSync(folder, { recursive: true });
    const lines = [...new Set(Object.values(TEXT[lang]).filter(line => typeof line === "string" && line.trim() && !line.includes("{")).map(line => line.trim()))];
    const list = {};
    const one = async line => {
      const name = `${crypto.createHash("sha256").update(line).digest("hex").slice(0, 12)}.mp3`;
      if (fs.existsSync(path.join(folder, name))) { list[line] = name; kept += 1; return; }
      let best = null;
      for (let attempt = 0; attempt < 3 && !(best && best.score >= 0.9); attempt += 1) {
        try {
          const spoken = await ra.speakWithKyro(line, ra.readInstructions(ra.LANGUAGES[lang]), { apiKey: process.env.OPENAI_API_KEY });
          const score = ra.fidelity(line, spoken.transcript);
          // (a short label that comes back several times longer than it should has had words added to it)
          const long = spoken.pcm.length / 48000 > 3 + line.length / 7;
          if (!long && (!best || score > best.score)) best = { ...spoken, score };
        } catch { /* tried again */ }
      }
      if (!best || best.score < 0.75) { failed.push(`${lang}: ${line} (${best ? Math.round(best.score * 100) : "no sound"})`); return; }
      fs.writeFileSync(path.join(folder, name), await ra.encodeMp3(best.pcm));
      list[line] = name; made += 1;
    };
    for (let at = 0; at < lines.length; at += 5) await Promise.all(lines.slice(at, at + 5).map(one));
    fs.writeFileSync(path.join(site, "voice", `${lang}.json`), JSON.stringify(list));
    console.log(lang, Object.keys(list).length, "of", lines.length);
  }
  console.log("made", made, "kept", kept, "not recorded", failed.length);
  for (const line of failed) console.log("  " + line);
})();

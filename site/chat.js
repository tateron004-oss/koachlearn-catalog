// The Koach Learn helper: a small chat on the page itself for someone who is browsing (owner, 22 December 2026: "it should be chatbots on the site and not re-routed to kyro").
// Everything it says is prepared in advance (chat-text.js, i18n.js) and the courses come from this site's own course list. No AI service, no sign-in, and nothing typed leaves the browser.
// Kyro only teaches: the helper never sends anyone there. A course opens on this site's course list, where its "Study with Kyro" button is.
(() => {
  if (window.KL_CHAT) return;
  const BASE = new URL(".", document.currentScript.src).pathname; // "/courses/" on koachlearn.com
  const RTL = ["ar"], MOST = 6, PAGE = 3;
  const INFO = { org: "/pilot/", biz: "/kyro-for-business/" };
  const JOBS_US = "https://www.careeronestop.org/LocalHelp/AmericanJobCenters/find-american-job-centers.aspx";
  const JOBS = "https://www.google.com/search?q=entry+level+jobs+near+me";
  const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } } };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = s => String(s || "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ـ/g, "").replace(/ƙ/g, "k").replace(/ɗ/g, "d").replace(/ɓ/g, "b").replace(/ƴ/g, "y")
    .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

  const script = name => new Promise(done => { const s = document.createElement("script"); s.src = BASE + name; s.onload = s.onerror = () => done(); document.head.appendChild(s); });
  let ready = null;
  const load = () => (ready = ready || Promise.all([window.KL_TEXT ? null : script("i18n.js"), window.KL_CHAT_TEXT ? null : script("chat-text.js?v=3")]));
  const json = (cache => url => (cache[url] = cache[url] || fetch(BASE + url, { cache: "no-cache" }).then(r => (r.ok ? r.json() : null)).catch(() => null)))({});

  let lang = "en", flow = null, box, log, input, launcher, shownFor = null;
  const pickLang = () => {
    const known = window.KL_CHAT_TEXT || {};
    return [document.documentElement.lang, store.get("lang"), store.get("kl-cat-lang")].find(l => known[l]) || "en";
  };
  const T = key => ((window.KL_CHAT_TEXT[lang] || window.KL_CHAT_TEXT.en)[key]);
  const site = key => (((window.KL_TEXT || {})[lang] || (window.KL_TEXT || {}).en || {})[key]);

  // ---- what people type, by meaning (folded, so no accents or tone marks) ----
  const INTENTS = [
    ["career", /lost (my )?(job|work)|laid off|career|unemploy|perdi (mi|o) (trabajo|emprego)|cambiar de carrera|perdu (mon )?(emploi|travail)|changer de metier|carreira|poteza kazi|taaluma|rasa aiki|canza sana|padanu ise|oru m agwula|فقدت|مهنت|ሥራ አጥ|ሙያ/],
    ["choose", /which course|not sure|choose|recommend|where (do|to) (i )?start|help me (pick|find)|elegir|que curso|choisir|quel cours|escolher|qual curso|kuchagua|kozi ipi|zabi kwas|wane kwas|yan eko|ihoro|اختيار|اي دوره|ምረጥ|እንድመርጥ/],
    ["price", /price|cost|how much|fees?\b|\bpay|precio|cuesta|cuanto|pagar|\bprix|cout|combien|preco|quanto|custa|\bbei\b|gharama|shilingi|kiasi gani|farashi|\bnawa\b|\belo\b|iye owo|ego ole|سعر|كم تكلف|تكلفه|ዋጋ|ስንት/],
    ["cert", /certificat|certificado|cheti|vyeti|takardar shaida|satifiket|iwe eri|asambodo|شهاد|የምስክር|ሰርተ/],
    ["org", /pilot|organi[sz]ation|organizacion|organisation|organizacao|for (my )?(school|church|team|ngo)|mashirika|shirika|kungiya|\bajo\b|\botu\b|منظم|ድርጅት/],
    ["biz", /for business|front ?desk|answer (my )?(phone|calls|customers)|para negocios|pour les entreprises|para negocios|kwa biashara|don kasuwanci|fun owo|maka azumahia|للاعمال|ለንግድ/],
    ["contact", /contact|talk to|speak to|real person|human|call me|phone number|contacto|hablar con|parler a|falar com|wasiliana|ongea na|tuntubi|kan si|ba eniyan|kpotu|gwa mmadu|تواصل|التحدث|ያግኙ|ከሰው/],
    ["account", /account|sign ?(up|in)|register|log ?in|cuenta|compte|\bconta\b|akaunti|\basusu\b|akanti|akauntu|حساب|መለያ/],
    ["lang", /language|idioma|langue|lingua|\blugha\b|harshe|harsuna|\bede\b|asusu ole|olee asusu|لغ|ቋንቋ/],
    ["how", /how (do|does|can).*(course|lesson|learn|work)|how it works|como funciona|comment (ca marche|se passe)|inaendaje|yaya kwas|bawo ni eko|kedu ka|كيف تسير|كيف تعمل|እንዴት/]
  ];
  const intentOf = said => (INTENTS.find(([, re]) => re.test(said)) || [null])[0];

  // ---- the courses ----
  const courses = () => json(`data/${lang}.json`).then(list => list || []);
  async function plan(work, level) {
    const [list, starters] = [await courses(), await json("starters.json")];
    const set = window.KL_CHAT_COURSES[work];
    const listed = starters && starters.start && starters.start[work];
    const start = Array.isArray(listed) && listed.length ? listed.slice(0, 3) : set.start;
    const ids = [...new Set(level >= 3 ? [...set.next, ...start] : [...start, ...set.next])].slice(0, MOST);
    const byName = new Map(list.map(c => [c.g, c]));
    const chosen = ids.map(id => byName.get(id)).filter(Boolean);
    for (const c of list) { if (chosen.length >= MOST) break; if (set.topics.includes(Number(c.c)) && !chosen.includes(c)) chosen.push(c); }
    return chosen;
  }
  const SMALL = new Set("about course courses want learn find show help with that this have need some more what which your would like please curso cursos quiero aprender cours veux apprendre quero aprender kozi nataka kujifunza kwas eko".split(" "));
  async function search(said) {
    const words = said.split(" ").filter(w => w.length > 2 && !SMALL.has(w)).map(w => (w.length > 6 ? w.slice(0, w.length - 3) : w));
    if (!words.length) return [];
    const seen = new Set();
    return (await courses()).map(c => {
      const name = fold(c.n), rest = fold(`${c.s} ${c.d}`);
      return { c, score: words.reduce((sum, w) => sum + (name.includes(w) ? 3 : rest.includes(w) ? 1 : 0), 0) };
    }).filter(x => x.score >= 3 && !seen.has(x.c.g || x.c.n) && seen.add(x.c.g || x.c.n)).sort((a, b) => b.score - a.score).slice(0, MOST).map(x => x.c);
  }

  // ---- the window ----
  const CSS = `
  .klh-open{position:fixed;z-index:2147483000;inset-inline-end:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));background:#c81e1e;color:#fff;border:0;border-radius:999px;padding:14px 20px;font:700 16px/1.2 inherit;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;min-height:48px}
  .klh{position:fixed;z-index:2147483001;inset-inline-end:16px;bottom:16px;width:min(380px,calc(100vw - 32px));height:min(600px,calc(100dvh - 32px));display:flex;flex-direction:column;background:#fdf8ee;color:#1d1d1f;border:1px solid #e7e1d4;border-radius:18px;box-shadow:0 18px 60px rgba(0,0,0,.3);overflow:hidden;font-size:15px;line-height:1.45}
  .klh[hidden],.klh-open[hidden]{display:none}
  .klh-head{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 14px;background:#c81e1e;color:#fff}
  .klh-head b{display:block;font-size:16px}.klh-head small{display:block;font-size:12px;opacity:.9}
  .klh-x{background:transparent;border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;min-width:44px;min-height:44px}
  .klh-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
  .klh-log>*{flex:none}
  .klh-bot,.klh-me{max-width:88%;padding:10px 12px;border-radius:14px;overflow-wrap:break-word}
  .klh-bot{align-self:flex-start;background:#fff;border:1px solid #e7e1d4}
  .klh-me{align-self:flex-end;background:#1f2a44;color:#fff}
  .klh-bot ol{margin:6px 0 0;padding-inline-start:20px}.klh-bot li{margin:0 0 4px}
  .klh a.klh-link,.klh a.klh-course{display:block;margin-top:8px;color:#c81e1e;font-weight:700;text-underline-offset:2px}
  .klh a.klh-course{background:#fff;border:1px solid #e7e1d4;border-radius:12px;padding:10px 12px;margin:0;text-decoration:none}
  .klh-chips{display:flex;flex-wrap:wrap;gap:6px}
  .klh-big{flex-direction:column}.klh-big .klh-chip{width:100%;font-size:16px;text-align:center;min-height:48px}
  .klh-chip{font:600 14px/1.3 inherit;font-family:inherit;background:#fff;color:#c81e1e;border:2px solid #c81e1e;border-radius:999px;padding:8px 12px;cursor:pointer;min-height:40px;text-align:start}
  .klh-form{display:flex;gap:8px;padding:10px;border-top:1px solid #e7e1d4;background:#fff}
  .klh-form input{flex:1;min-width:0;font:16px inherit;font-family:inherit;padding:10px 12px;border:1px solid #e7e1d4;border-radius:10px;color:#1d1d1f;background:#fff}
  .klh-form button{font:700 14px inherit;font-family:inherit;background:#c81e1e;color:#fff;border:0;border-radius:10px;padding:0 14px;cursor:pointer;min-height:44px}
  @media (max-width:520px){.klh{inset-inline:0;bottom:0;width:100%;height:92dvh;border-radius:18px 18px 0 0}.klh.klh-auto{height:60dvh}}`;

  const end = () => { log.scrollTop = log.scrollHeight; };
  function add(html, who = "bot") {
    const d = document.createElement("div");
    d.className = `klh-${who}`; d.innerHTML = html; log.appendChild(d); end();
    return d;
  }
  function chips(list, big) {
    log.querySelectorAll(".klh-chips").forEach(n => n.remove()); // only the latest choices can be tapped
    const d = document.createElement("div");
    d.className = big ? "klh-chips klh-big" : "klh-chips";
    for (const [label, run] of list) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "klh-chip"; b.textContent = label;
      b.addEventListener("click", () => { add(esc(label), "me"); d.remove(); run(); });
      d.appendChild(b);
    }
    log.appendChild(d); end();
  }
  const TOPICS = ["choose", "career", "price", "how", "cert", "account", "lang", "org", "biz", "contact"];
  const LABEL = { choose: "c_choose", career: "c_career", price: "c_prices", how: "c_how", cert: "c_cert", account: "c_account", lang: "c_lang", org: "c_org", biz: "c_biz", contact: "c_contact" };
  // the opening is a few big choices; everything else is one tap further, under "Something else" (owner, 28 December 2026)
  const rest = () => chips(TOPICS.filter(id => id !== "choose" && id !== "biz").map(id => [T(LABEL[id]), () => answer(id)]));
  const menu = () => chips([[T("c_choose"), () => answer("choose")], [T("c_all"), () => { toggle(false); location.href = `${BASE}#lang=${lang}`; }], [T("c_biz"), () => answer("biz")], [T("c_else"), rest]], true);
  const again = () => chips([[T("restart"), () => { flow = null; add(esc(T("greet"))); menu(); }], [T("c_contact"), () => answer("contact")]]);
  const link = (href, text, outside) => `<a class="klh-link" href="${esc(href)}"${outside ? ' target="_blank" rel="noopener"' : ""}>${esc(text)}</a>`;

  function answer(id) {
    if (id === "choose" || id === "career") { flow = { kind: id, step: 1 }; add(esc(T(id === "career" ? "careerIntro" : "intro"))); return ask(); }
    flow = null;
    if (id === "price") add(esc(site("band")) + link(`${BASE}prices.html#lang=${lang}`, site("bandLink")));
    else if (id === "how") add(`<ol>${(site("how") || []).slice(1).map(step => `<li>${esc(step)}</li>`).join("")}</ol>`);
    else if (id === "org" || id === "biz") add(esc(T(id)) + link(INFO[id], T(`${id}Link`)));
    else if (id === "account") add(esc(T("account")) + link(`${BASE}account.html#lang=${lang}`, T("accountLink")));
    else add(esc(T({ cert: "cert", lang: "langs", contact: "contact" }[id])));
    menu();
  }

  function ask() {
    const words = T(`q${flow.step}`);
    add(`<b>${esc(words[0])}</b> ${esc(T("step").replace("{n}", flow.step))}`);
    chips(words.slice(1).map((name, i) => [name, () => picked(i + 1)]));
  }
  async function picked(number) {
    if (flow.step === 1) flow.work = ["farm", "biz", "job", "lead", "tech", "youth"][number - 1];
    if (flow.step === 3) {
      const { kind, work } = flow;
      flow = null;
      const found = await plan(work, number);
      if (!found.length) { add(esc(T("unknown"))); return again(); }
      const head = kind === "career" ? T("careerFound").replace("{hours}", T("hours")[found.length - 1]) : T("found");
      return show(head, found, () => {
        add(esc(T("tail")) + (kind === "career" ? ` ${esc(T("careerTail"))}${link(JOBS, T("jobsNear"), true)}${link(JOBS_US, T("jobsAjc"), true)}` : ""));
        again();
      });
    }
    flow.step += 1;
    ask();
  }

  // courses, three at a time
  function show(head, list, done, from = 0) {
    if (head) add(esc(head));
    log.querySelectorAll(".klh-chips").forEach(n => n.remove());
    for (const c of list.slice(from, from + PAGE)) {
      const a = document.createElement("a");
      a.className = "klh-course"; a.href = `${BASE}#lang=${lang}&c=${c.i}`; a.textContent = c.n;
      a.addEventListener("click", () => toggle(false));
      log.appendChild(a);
    }
    if (from + PAGE < list.length) chips([[site("more") || T("more"), () => show("", list, done, from + PAGE)]]);
    else done();
    end();
  }

  async function typed(raw) {
    add(esc(raw), "me");
    const said = fold(raw);
    if (flow) {
      const words = T(`q${flow.step}`).slice(1);
      let n = Number((said.match(/^[1-6]$/) || [])[0]) || words.findIndex(w => fold(w) === said || (said.length > 3 && fold(w).includes(said))) + 1;
      if (n && n <= words.length) return picked(n);
    }
    const intent = intentOf(said);
    if (intent) return answer(intent);
    flow = null;
    const found = await search(said);
    if (found.length) return show(T("matches"), found, () => { add(esc(T("tail"))); again(); });
    add(esc(T("unknown")));
    menu();
  }

  function words() {
    lang = pickLang();
    launcher.textContent = T("open");
    launcher.lang = box.lang = lang;
    launcher.dir = box.dir = RTL.includes(lang) ? "rtl" : "ltr";
    box.setAttribute("aria-label", T("title"));
    box.querySelector("b").textContent = T("title");
    box.querySelector("small").textContent = T("auto");
    box.querySelector(".klh-x").setAttribute("aria-label", T("close"));
    input.placeholder = T("type"); input.setAttribute("aria-label", T("type"));
    box.querySelector(".klh-form button").textContent = T("send");
  }
  function begin() { shownFor = lang; flow = null; log.innerHTML = ""; add(esc(T("greet"))); menu(); }
  function toggle(open, start, quiet) {
    box.hidden = !open; launcher.hidden = open;
    box.classList.toggle("klh-auto", Boolean(quiet));
    if (!open) return;
    words();
    if (shownFor !== lang) begin();
    if (start) { add(esc(T(LABEL[start])), "me"); log.querySelectorAll(".klh-chips").forEach(n => n.remove()); answer(start); }
    else if (!quiet) input.focus({ preventScroll: true });
    else log.scrollTop = 0; // opened by itself: the greeting is read first, and no phone keyboard comes up
  }

  // Opens by itself when someone arrives on the home page (owner, 28 December 2026: "add the chatbots so they open up when you go the koachlearn"). Once a visit: closed stays closed.
  function greet() {
    if (location.pathname !== "/" && location.pathname !== "/index.html") return;
    try { if (sessionStorage.getItem("kl-chat-greeted")) return; sessionStorage.setItem("kl-chat-greeted", "1"); } catch (_) { return; }
    if (box.hidden) toggle(true, undefined, true);
  }

  function build() {
    const style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);
    launcher = document.createElement("button"); launcher.type = "button"; launcher.className = "klh-open";
    box = document.createElement("section"); box.className = "klh"; box.hidden = true; box.setAttribute("role", "dialog");
    box.innerHTML = `<div class="klh-head"><div><b></b><small></small></div><button type="button" class="klh-x">×</button></div><div class="klh-log" aria-live="polite"></div><form class="klh-form"><input type="text" maxlength="200" autocomplete="off"><button type="submit"></button></form>`;
    document.body.append(launcher, box);
    log = box.querySelector(".klh-log"); input = box.querySelector("input");
    launcher.addEventListener("click", () => toggle(true));
    box.querySelector(".klh-x").addEventListener("click", () => toggle(false));
    box.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
    // opened by itself it is half height on a phone, so the page still shows; the first tap or typing inside makes it full height
    const full = () => box.classList.remove("klh-auto");
    box.addEventListener("click", full); box.addEventListener("focusin", e => { if (e.target === input) full(); });
    box.querySelector("form").addEventListener("submit", e => { e.preventDefault(); const value = input.value.trim(); if (!value) return; input.value = ""; typed(value); });
    words();
    // the page's language menu moves the helper with it
    new MutationObserver(() => { if (pickLang() === lang) return; words(); if (!box.hidden) begin(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  const built = load().then(() => { if (window.KL_CHAT_TEXT) { build(); greet(); } });
  // open("choose") or open("career") starts that list of questions; open() just opens the helper
  window.KL_CHAT = { open: start => built.then(() => { if (box) toggle(true, start); }) };
  // any button or link on a page marked data-ask opens the helper (data-ask="choose" starts that list of questions)
  document.addEventListener("click", e => { const b = e.target.closest("[data-ask]"); if (!b) return; e.preventDefault(); window.KL_CHAT.open(b.dataset.ask || undefined); });
})();

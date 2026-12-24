// The prices page: what a Koach Learn course with Kyro costs where the reader lives, in the language of their course, and what organizations pay.
// The amounts are Kyro's own price lists (agrinexus nexus/billing/course-plans.js, 24 Dec 2026: the animated teacher added), in the currency's smallest unit. Change both together.
(() => {
  const LISTS = {"1|any|USD":{"course1":2000,"course3":5700,"course10":18900,"year":20900},"2|mini|USD":{"course1":1000,"course3":2800,"course10":9000,"year":10900},"2|full|USD":{"course1":2000,"course3":5700,"course10":18900,"year":20900},"3|full|USD":{"course1":2000,"course3":5700,"course10":18900,"year":20900},"3|mini|USD":{"course1":1000,"course3":2800,"course10":9000,"year":9000},"3|mini|NGN":{"course1":1280000,"course3":3620000,"course10":12050000,"year":12050000},"3|full|NGN":{"course1":2610000,"course3":7370000,"course10":24300000,"year":24300000},"3|mini|KES":{"course1":122000,"course3":347000,"course10":1155000,"year":1155000},"3|full|KES":{"course1":249000,"course3":706000,"course10":2355000,"year":2355000}};
  const FULL_VOICE = new Set(["ha", "yo", "ig", "am"]); // Hausa, Yoruba, Igbo and Amharic use Kyro's full voice model, and are priced on it
  const REGIONS = ["l1", "l2", "ng", "ke", "l3"];
  const PLANS = ["course1", "course3", "course10", "year"];
  const COUNT = { course1: 1, course3: 3, course10: 10, year: 0 };
  const LANGS = window.KL_LANGS, WORDS = window.KL_PRICE_TEXT;
  const byCode = Object.fromEntries(LANGS.map(l => [l.code, l]));
  const $ = id => document.getElementById(id);
  const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { lang: "en", region: "l1", courseLang: "en" };
  const w = () => WORDS[state.lang] || WORDS.en;

  // Naira and shillings come back when a provider can take them. Until then Nigeria and Kenya pay by card through Stripe, in dollars, the same as Kyro asks
  // (owner, 3 Dec 2026: "Yes, use Stripe"; Paystack takes only African-registered businesses).
  const LOCAL_CURRENCY = false;
  function listKey(region, courseLang) {
    const cls = FULL_VOICE.has(courseLang) ? "full" : "mini";
    if (region === "l1") return "1|any|USD";
    if (region === "l2") return `2|${cls}|USD`;
    if (LOCAL_CURRENCY && region === "ng") return `3|${cls}|NGN`;
    if (LOCAL_CURRENCY && region === "ke") return `3|${cls}|KES`;
    return `3|${cls}|USD`;
  }
  function money(minor, currency) {
    const value = minor / 100;
    const whole = Number.isInteger(value);
    // written the way Kyro says prices: $19, ₦11,400, KSh 1,090 (the same digits in every language, so a price reads the same on the page and in Kyro's answer)
    const number = value.toLocaleString("en-US", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
    const sign = { USD: "$", NGN: "₦", KES: "KSh " }[currency] || `${currency} `;
    return `${sign}${number}`;
  }

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    const lang = p.get("lang"); if (lang && byCode[lang]) state.lang = lang;
    const region = p.get("where"); if (region && REGIONS.includes(region)) state.region = region;
    const course = p.get("course"); state.courseLang = course && byCode[course] ? course : state.lang;
  }
  function writeHash() {
    const p = new URLSearchParams({ lang: state.lang, where: state.region });
    if (state.courseLang !== state.lang) p.set("course", state.courseLang);
    history.replaceState(null, "", "#" + p.toString());
  }

  function render() {
    const W = w();
    const L = byCode[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = L.rtl ? "rtl" : "ltr";
    document.title = `${W.title} · Koach Learn`;
    $("title").textContent = W.title;
    $("lead").textContent = W.lead;
    $("back").textContent = W.back;
    $("back").href = `./#lang=${state.lang}`;
    $("home").href = location.pathname.startsWith("/courses") ? "/" : `./#lang=${state.lang}`; // (on koachlearn.com the logo goes to the home page)
    $("whereLabel").textContent = W.where;
    $("courseLabel").textContent = W.courseLang;
    $("where").innerHTML = REGIONS.map(r => `<option value="${r}">${esc(W.regions[r])}</option>`).join("");
    $("where").value = state.region;
    $("course").innerHTML = LANGS.map(l => `<option value="${l.code}" lang="${l.code}">${esc(l.name)}</option>`).join("");
    $("course").value = state.courseLang;
    $("lang").value = state.lang;

    const key = listKey(state.region, state.courseLang);
    const list = LISTS[key];
    const currency = key.split("|")[2];
    $("plans").innerHTML = PLANS.map(id => {
      const each = COUNT[id] > 1 ? `<small>${esc(W.each.replace("{p}", money(currency === "USD" ? Math.round(list[id] / COUNT[id]) : Math.round(list[id] / COUNT[id] / 100) * 100, currency)))}</small>` : "";
      return `<div class="plan"><h3>${esc(W.plans[id])}</h3><p class="amount">${esc(money(list[id], currency))}</p>${each}</div>`;
    }).join("");
    $("includesTitle").textContent = W.includesTitle;
    $("includes").innerHTML = W.includes.map(line => `<li>${esc(line)}</li>`).join("");
    $("fullNote").textContent = W.fullNote;
    $("fullNote").hidden = state.region === "l1"; // (in Level 1 every language costs the same)

    $("orgTitle").textContent = W.orgTitle;
    $("orgLead").textContent = W.orgLead;
    $("special").textContent = W.special;
    const total = 50 * list.course1 + 10 * Math.round(list.course1 / 2);
    $("example").textContent = W.example.replace("{total}", money(total, currency));
    $("pay").textContent = W.pay;
    $("buy").textContent = W.buy || "Buy a course";
    $("buy").href = `account.html#lang=${state.lang}&buy=1`;
    writeHash();
  }

  function start() {
    $("lang").innerHTML = LANGS.map(l => `<option value="${l.code}" lang="${l.code}">${esc(l.name)}</option>`).join("");
    const saved = (store.get("lang") || store.get("kl-cat-lang"));
    if (saved && byCode[saved]) state.lang = saved;
    readHash();
    if (!new URLSearchParams(location.hash.slice(1)).get("where")) state.region = state.lang === "sw" ? "ke" : ["ha", "yo", "ig"].includes(state.lang) ? "ng" : state.region;
    $("lang").addEventListener("change", e => { const was = state.lang; state.lang = e.target.value; if (state.courseLang === was) state.courseLang = state.lang; store.set("kl-cat-lang", state.lang); store.set("lang", state.lang); render(); });
    $("where").addEventListener("change", e => { state.region = e.target.value; render(); });
    $("course").addEventListener("change", e => { state.courseLang = e.target.value; render(); });
    render();
  }
  start();
})();

// The Koach Learn classroom page (owner, 22 December 2026: "kyro needs to run with koachlearn and not rout the user to kyro, even while teaching and tutoring", and learning must not stop when Kyro's side is down).
// The lessons and practice questions are this site's own files (packs/<lang>/<course>.json), so they open with or without Kyro. Kyro, the voice tutor, opens inside this page from
// learn.koachlearn.com (the same site as koachlearn.com, so signing in works inside the page). If Kyro does not answer, the page says so and the lessons carry on.
(() => {
  const KYRO = "https://learn.koachlearn.com/";
  const WAIT = 25000; // (a sleeping server takes a while to wake)
  const RTL = ["ar"];
  const SPEECH = { en: "en", es: "es", fr: "fr", ar: "ar", sw: "sw", ha: "ha", am: "am", yo: "yo", ig: "ig", pt: "pt" };
  const TEXT = {
    en: { wait: "Please wait…", noread: "It did not work. Check your internet and try again.", all: "All courses", of: "Lesson {n} of {m}", listen: "Read it to me", stop: "Stop reading", check: "Quick check", right: "Correct.", wrong: "Not quite. Try again.", next: "Next lesson", prev: "Lesson before", done: "You have read all the lessons.", tutor: "Learn with Toni, your voice tutor", opening: "Opening your lesson…", down: "Toni is not available right now. You can keep reading your lessons here.", retry: "Try Toni again", test: "For the final test and certificate, talk to Toni and say \"start the final test\".", close: "← Back to reading", missing: "These lessons could not be opened. Please try again." },
    es: { wait: "Espera un momento…", noread: "No funcionó. Revisa tu internet e inténtalo otra vez.", all: "Todos los cursos", of: "Lección {n} de {m}", listen: "Léemelo", stop: "Dejar de leer", check: "Repaso rápido", right: "Correcto.", wrong: "No del todo. Inténtalo otra vez.", next: "Lección siguiente", prev: "Lección anterior", done: "Has leído todas las lecciones.", tutor: "Aprende con Toni, tu tutora de voz", opening: "Abriendo tu lección…", down: "Toni no está disponible ahora. Puedes seguir leyendo tus lecciones aquí.", retry: "Probar con Toni otra vez", test: "Para el examen final y el certificado, habla con Toni y di \"empieza el examen final\".", close: "← Volver a leer", missing: "No se pudieron abrir estas lecciones. Inténtalo de nuevo." },
    fr: { wait: "Un instant…", noread: "Cela n’a pas marché. Vérifiez votre internet et réessayez.", all: "Tous les cours", of: "Leçon {n} sur {m}", listen: "Lisez-le-moi", stop: "Arrêter la lecture", check: "Petit contrôle", right: "Correct.", wrong: "Pas tout à fait. Réessayez.", next: "Leçon suivante", prev: "Leçon précédente", done: "Vous avez lu toutes les leçons.", tutor: "Apprenez avec Toni, votre tutrice vocale", opening: "Ouverture de votre leçon…", down: "Toni n’est pas disponible pour le moment. Vous pouvez continuer à lire vos leçons ici.", retry: "Réessayer avec Toni", test: "Pour le test final et le certificat, parlez à Toni et dites « commence le test final ».", close: "← Revenir à la lecture", missing: "Impossible d’ouvrir ces leçons. Veuillez réessayer." },
    pt: { wait: "Aguarde…", noread: "Não funcionou. Veja sua internet e tente de novo.", all: "Todos os cursos", of: "Aula {n} de {m}", listen: "Leia para mim", stop: "Parar a leitura", check: "Revisão rápida", right: "Correto.", wrong: "Ainda não. Tente de novo.", next: "Próxima aula", prev: "Aula anterior", done: "Você leu todas as aulas.", tutor: "Aprenda com a Toni, sua tutora de voz", opening: "Abrindo sua aula…", down: "A Toni não está disponível agora. Você pode continuar lendo suas aulas aqui.", retry: "Tentar com a Toni de novo", test: "Para a prova final e o certificado, fale com a Toni e diga \"começar a prova final\".", close: "← Voltar à leitura", missing: "Não foi possível abrir estas aulas. Tente de novo." },
    sw: { wait: "Subiri kidogo…", noread: "Haikufanikiwa. Angalia intaneti yako kisha jaribu tena.", all: "Kozi zote", of: "Somo {n} kati ya {m}", listen: "Nisomee", stop: "Acha kusoma", check: "Jaribio dogo", right: "Sahihi.", wrong: "Bado. Jaribu tena.", next: "Somo linalofuata", prev: "Somo lililopita", done: "Umesoma masomo yote.", tutor: "Jifunze na Toni, mwalimu wako wa sauti", opening: "Tunafungua somo lako…", down: "Toni hapatikani kwa sasa. Unaweza kuendelea kusoma masomo yako hapa.", retry: "Jaribu Toni tena", test: "Kwa mtihani wa mwisho na cheti, zungumza na Toni useme \"anza mtihani wa mwisho\".", close: "← Rudi kusoma", missing: "Masomo haya hayakufunguka. Tafadhali jaribu tena." },
    ha: { wait: "Jira kaɗan…", noread: "Bai yi aiki ba. Duba intanet ɗinka ka sake gwadawa.", all: "Duk kwasa-kwasai", of: "Darasi {n} cikin {m}", listen: "Karanta min", stop: "Daina karantawa", check: "Gajeren gwaji", right: "Daidai.", wrong: "Ba haka ba. Sake gwadawa.", next: "Darasi na gaba", prev: "Darasin baya", done: "Ka karanta dukkan darussan.", tutor: "Koyi tare da Toni, malamarka ta murya", opening: "Ana buɗe darasinka…", down: "Toni ba ta samuwa yanzu. Za ka iya ci gaba da karanta darussanka a nan.", retry: "Sake gwada Toni", test: "Don jarrabawar ƙarshe da takardar shaida, yi magana da Toni ka ce \"fara jarrabawar ƙarshe\".", close: "← Koma karatu", missing: "Ba a iya buɗe waɗannan darussan ba. Don Allah a sake gwadawa." },
    yo: { wait: "Dúró díẹ̀…", noread: "Kò ṣiṣẹ́. Ṣàyẹ̀wò íńtánẹ́ẹ̀tì rẹ kí o tún gbìyànjú.", all: "Gbogbo ẹ̀kọ́", of: "Ẹ̀kọ́ {n} nínú {m}", listen: "Kà á fún mi", stop: "Dá kíkà dúró", check: "Ìdánwò kékeré", right: "Ó tọ́.", wrong: "Kò tíì tọ́. Gbìyànjú lẹ́ẹ̀kansi.", next: "Ẹ̀kọ́ tó kàn", prev: "Ẹ̀kọ́ tó ṣáájú", done: "O ti ka gbogbo àwọn ẹ̀kọ́.", tutor: "Kọ́ pẹ̀lú Toni, olùkọ́ ohùn rẹ", opening: "À ń ṣí ẹ̀kọ́ rẹ…", down: "Toni kò sí ní báyìí. O lè máa ka àwọn ẹ̀kọ́ rẹ níbí.", retry: "Gbìyànjú Toni lẹ́ẹ̀kansi", test: "Fún ìdánwò ìkẹyìn àti ìwé ẹ̀rí, bá Toni sọ̀rọ̀ kí o sì sọ pé \"bẹ̀rẹ̀ ìdánwò ìkẹyìn\".", close: "← Padà sí kíkà", missing: "A kò lè ṣí àwọn ẹ̀kọ́ wọ̀nyí. Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kansi." },
    ig: { wait: "Chere ntakịrị…", noread: "Ọ rụghị ọrụ. Lelee ịntanetị gị wee nwaa ọzọ.", all: "Ọmụmụ ihe niile", of: "Ihe ọmụmụ {n} n'ime {m}", listen: "Gụọrọ m ya", stop: "Kwụsị ịgụ", check: "Nnwale nta", right: "Ọ dị mma.", wrong: "Ọ bụchaghị ya. Nwaa ọzọ.", next: "Ihe ọmụmụ na-esote", prev: "Ihe ọmụmụ gara aga", done: "Ị gụchaala ihe ọmụmụ niile.", tutor: "Jiri Toni mụọ, onye nkuzi olu gị", opening: "Anyị na-emepe ihe ọmụmụ gị…", down: "Toni anaghị adị ugbu a. Ị nwere ike ịga n'ihu na-agụ ihe ọmụmụ gị ebe a.", retry: "Nwaa Toni ọzọ", test: "Maka ule ikpeazụ na asambodo, gwa Toni okwu wee kwuo \"bido ule ikpeazụ\".", close: "← Laghachi ịgụ", missing: "Enweghị ike imepe ihe ọmụmụ ndị a. Biko nwaa ọzọ." },
    ar: { wait: "انتظر قليلًا…", noread: "لم ينجح. تحقق من الإنترنت وحاول مرة أخرى.", all: "كل الدورات", of: "الدرس {n} من {m}", listen: "اقرأه لي", stop: "أوقف القراءة", check: "مراجعة سريعة", right: "صحيح.", wrong: "ليس تمامًا. حاول مرة أخرى.", next: "الدرس التالي", prev: "الدرس السابق", done: "لقد قرأت كل الدروس.", tutor: "تعلّم مع Toni، معلّمتك الصوتية", opening: "نفتح درسك…", down: "Toni غير متاحة الآن. يمكنك متابعة قراءة دروسك هنا.", retry: "جرّب Toni مرة أخرى", test: "للاختبار النهائي والشهادة، تحدّث مع Toni وقل \"ابدأ الاختبار النهائي\".", close: "→ العودة إلى القراءة", missing: "تعذّر فتح هذه الدروس. حاول مرة أخرى." },
    am: { wait: "ትንሽ ይጠብቁ…", noread: "አልሰራም። ኢንተርኔትዎን ያረጋግጡና እንደገና ይሞክሩ።", all: "ሁሉም ኮርሶች", of: "ትምህርት {n} ከ{m}", listen: "አንብብልኝ", stop: "ማንበብ አቁም", check: "አጭር ፈተና", right: "ትክክል።", wrong: "አይደለም። እንደገና ይሞክሩ።", next: "ቀጣይ ትምህርት", prev: "ቀዳሚ ትምህርት", done: "ሁሉንም ትምህርቶች አንብበዋል።", tutor: "ከድምፅ አስተማሪዎ Toni ጋር ይማሩ", opening: "ትምህርትዎን እየከፈትን ነው…", down: "Toni አሁን አትገኝም። ትምህርቶችዎን እዚህ ማንበብ መቀጠል ይችላሉ።", retry: "Toniን እንደገና ይሞክሩ", test: "ለመጨረሻው ፈተናና የምስክር ወረቀት ከToni ጋር ተነጋግረው \"የመጨረሻውን ፈተና ጀምር\" ይበሉ።", close: "← ወደ ንባብ ተመለስ", missing: "እነዚህ ትምህርቶች ሊከፈቱ አልቻሉም። እባክዎ እንደገና ይሞክሩ።" }
  };

  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* this browser keeps nothing */ } } };

  // Back from paying (Stripe or Paystack sends the learner here): keep the reference for Kyro, take it off the address, and open the lesson they were on.
  const back = new URLSearchParams(location.search);
  const PAID = back.get("koachlearn_paid") || "";
  const REF = back.get("ref") || back.get("reference") || back.get("trxref") || "";
  const CONFIRM = (PAID === "stripe" || PAID === "paystack") && /^[A-Za-z0-9_]{6,120}$/.test(REF) ? `koachlearn_paid=${PAID}&ref=${REF}` : "";
  if (PAID) history.replaceState(null, "", location.pathname + (location.hash || `#${store.get("kl-last") || ""}`));
  // Signing in and buying are Koach Learn's own page (account.html), never the tutor's screen.
  if (CONFIRM) { const last = location.hash.slice(1) || store.get("kl-last") || ""; location.replace(`account.html#${last ? `${last}&` : ""}paid=${PAID}&ref=${REF}`); return; }

  const asked = new URLSearchParams(location.hash.slice(1));
  const lang = TEXT[asked.get("lang")] ? asked.get("lang") : TEXT[store.get("lang")] ? store.get("lang") : "en";
  const slug = /^[a-z0-9]+(-[a-z0-9]+)+$/.test(asked.get("course") || "") ? asked.get("course") : "";
  const T = TEXT[lang];
  const PLACE = `kl-lesson:${lang}:${slug}`;
  if (asked.get("buy") === "1" || (PAID && !slug)) { location.replace(`account.html#lang=${lang}&buy=1`); return; } // (a payment given up, with no lesson to go back to, returns to the prices)
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";

  let lessons = [], at = 0;

  // ---- read aloud in Kyro's own voice (read-aloud.js); the lessons stay readable when it cannot be reached ----
  const listenButton = () => $("listen");
  const label = text => { const b = listenButton(); if (b) b.textContent = text; };
  const quiet = () => { window.klReader?.stop(); label(T.listen); };
  function listen() {
    if (!window.klReader) return undefined;
    if (window.klReader.on) return quiet();
    const query = `lang=${lang}&course=${slug}&lesson=${at}`;
    const part = n => `${KYRO}api/koachlearn/read.mp3?${query}&part=${n}`;
    const rest = fetch(`${KYRO}api/koachlearn/read?${query}`, { signal: AbortSignal.timeout(WAIT) }).then(r => r.json()).then(j => Array.from({ length: Math.max((j.parts || 1) - 1, 0) }, (_, i) => part(i + 1)));
    label(T.wait);
    window.klReader.play([part(0)], rest, { playing: () => label(T.stop), done: () => label(T.listen), failed: () => label(T.noread) });
    return undefined;
  }

  // ---- pictures beside the words (owner, 1 January 2027: "words with images and videos remove learning barrier") ----
  // media/<course>.json: for each lesson, its pictures in the order the lesson teaches them. A course without that file simply reads as before.
  let media = [];
  function illustrate(text, pictures, title) {
    // (the first three lines are "Lesson 1 of 6", the goal and what it builds toward: each picture goes before one of the paragraphs that teach)
    const teaching = [...text.children].slice(3).filter(node => node.tagName === "P" && !node.classList.contains("sub"));
    pictures.forEach((files, i) => files.forEach(file => {
      const film = /\.mp4$/.test(file), shown = el(film ? "video" : "img", null, "art");
      if (film) { shown.muted = shown.loop = shown.autoplay = shown.playsInline = shown.controls = true; shown.setAttribute("aria-label", title); } else { shown.alt = title; shown.loading = i ? "lazy" : "eager"; }
      shown.width = 640; shown.height = 360; shown.src = file;
      shown.addEventListener("error", () => shown.remove()); // (a picture that does not arrive leaves the words as they were)
      text.insertBefore(shown, teaching[i] || null);
    }));
    if (pictures.length) { const by = el("a", "📷 Pexels", "credit"); by.href = "https://www.pexels.com"; by.target = "_blank"; by.rel = "noopener"; text.append(by); }
    return text;
  }

  // ---- one lesson ----
  function question(q, n) {
    const box = el("fieldset", null, "q");
    box.append(el("legend", `${n}. ${q.q}`));
    const said = el("p", "", "said"); said.setAttribute("aria-live", "polite");
    q.options.forEach((option, i) => {
      const b = el("button", option, "opt"); b.type = "button";
      b.addEventListener("click", () => {
        box.querySelectorAll(".opt").forEach(o => o.classList.remove("yes", "no"));
        const right = i === q.answer;
        b.classList.add(right ? "yes" : "no");
        said.textContent = right ? `${T.right} ${q.why || ""}` : T.wrong;
      });
      box.append(b);
    });
    box.append(said);
    return box;
  }

  function lessonText(text) {
    const out = el("div", null, "text");
    let list = null;
    for (const line of text.split("\n")) {
      if (!line.trim()) { list = null; continue; }
      if (/^[-•]\s*/.test(line)) { if (!list) { list = el("ul"); out.append(list); } list.append(el("li", line.replace(/^[-•]\s*/, ""))); continue; }
      list = null;
      out.append(el("p", line, /[:：፡]\s*$/.test(line) ? "sub" : ""));
    }
    return out;
  }

  function show(n, move) {
    quiet();
    at = Math.min(Math.max(n, 0), lessons.length - 1);
    store.set(PLACE, String(at));
    const lesson = lessons[at];
    const body = $("lesson");
    body.textContent = "";
    body.append(el("p", `${lesson.chapter} · ${T.of.replace("{n}", at + 1).replace("{m}", lessons.length)}`, "where"));
    body.append(el("h2", lesson.title));
    const hear = el("button", T.listen, "listen"); hear.type = "button"; hear.id = "listen"; hear.addEventListener("click", listen);
    body.append(hear);
    body.append(illustrate(lessonText(lesson.text), media[at] || [], lesson.title));
    if (lesson.check && lesson.check.length) { body.append(el("h3", T.check)); lesson.check.forEach((q, i) => body.append(question(q, i + 1))); }
    const nav = el("div", null, "nav");
    if (at > 0) { const b = el("button", T.prev, "plain"); b.type = "button"; b.addEventListener("click", () => show(at - 1, true)); nav.append(b); }
    if (at < lessons.length - 1) { const b = el("button", T.next, "go"); b.type = "button"; b.addEventListener("click", () => show(at + 1, true)); nav.append(b); }
    body.append(nav);
    if (at === lessons.length - 1) body.append(el("p", `${T.done} ${T.test}`, "done"));
    if (move) { $("top").scrollIntoView(); body.querySelector("h2").setAttribute("tabindex", "-1"); body.querySelector("h2").focus({ preventScroll: true }); }
  }

  // ---- Kyro, inside this page ----
  let timer = null;
  const tutorBox = () => $("tutor");
  function closeKyro() {
    clearTimeout(timer);
    const box = tutorBox();
    box.hidden = true; $("frame").textContent = "";
    document.body.classList.remove("with-kyro");
    $("openKyro").focus();
  }
  // The tutor opens only for someone signed in who may study this course; anyone else goes to Koach Learn's own sign-in and buy page first.
  async function learnWithTutor() {
    const b = $("openKyro");
    if (b.disabled) return;
    b.disabled = true; b.textContent = T.opening; $("tutorNote").textContent = "";
    let me = null;
    try {
      const r = await fetch(`${KYRO}api/nexus/runtime/koachlearn/site/me?lang=${lang}&course=${slug}`, { credentials: "include", signal: AbortSignal.timeout(WAIT) });
      me = r.ok ? await r.json() : null;
    } catch (_) { me = null; }
    b.disabled = false; b.textContent = T.tutor;
    if (!me) { $("tutorNote").textContent = T.down; return; }
    if (me.signedIn && me.canStudy) openKyro(); else location.href = `account.html#lang=${lang}&course=${slug}`;
  }
  function openKyro() {
    quiet();
    const box = tutorBox();
    box.hidden = false; box.classList.remove("down"); document.body.classList.add("with-kyro");
    $("kyroState").hidden = false; $("kyroState").textContent = T.opening; $("kyroRetry").hidden = true;
    const frame = document.createElement("iframe");
    frame.title = T.tutor; frame.allow = "microphone; autoplay; clipboard-write";
    frame.src = `${KYRO}?study=${lang}:${encodeURIComponent(slug)}`;
    $("frame").textContent = ""; $("frame").append(frame);
    clearTimeout(timer);
    timer = setTimeout(() => { $("frame").textContent = ""; $("kyroState").textContent = T.down; $("kyroRetry").hidden = false; box.classList.add("down"); }, WAIT);
  }
  window.addEventListener("message", e => { // Kyro says whether its server is answering
    if (e.origin !== new URL(KYRO).origin || !e.data || tutorBox().hidden) return;
    if (e.data.type === "kyro-ready") { clearTimeout(timer); $("kyroState").hidden = true; $("kyroRetry").hidden = true; tutorBox().classList.remove("down"); }
    if (e.data.type === "kyro-down") { clearTimeout(timer); $("kyroState").hidden = false; $("kyroState").textContent = T.down; $("kyroRetry").hidden = false; tutorBox().classList.add("down"); }
  });

  (async () => {
    $("back").textContent = T.all; $("back").href = `./#lang=${lang}`;
    $("openKyro").textContent = T.tutor; $("openKyro").addEventListener("click", learnWithTutor);
    $("closeKyro").textContent = T.close; $("closeKyro").addEventListener("click", closeKyro);
    $("kyroRetry").textContent = T.retry; $("kyroRetry").addEventListener("click", openKyro);
    let pack = null;
    const art = slug ? fetch(`media/${slug}.json`, { cache: "no-cache" }).then(r => (r.ok ? r.json() : null)).then(j => (Array.isArray(j?.lessons) ? j.lessons : [])).catch(() => []) : Promise.resolve([]);
    try { if (slug) { const r = await fetch(`packs/${lang}/${slug}.json`, { cache: "no-cache" }); pack = r.ok ? await r.json() : null; } } catch (_) { pack = null; }
    if (pack) lessons = (pack.chapters || []).flatMap(c => (c.lessons || []).map(l => ({ chapter: c.name, ...l })));
    media = await art;
    if (!lessons.length) { $("lesson").textContent = T.missing; $("openKyro").hidden = !slug; return; }
    document.title = `${pack.name} · Koach Learn`;
    $("name").textContent = pack.name;
    store.set("kl-last", `lang=${lang}&course=${slug}`);
    show(Number(store.get(PLACE)) || 0);
    // (back from Koach Learn's sign-in page: open the tutor once, not again on a refresh)
    if (asked.get("kyro") === "1") { history.replaceState(null, "", `${location.pathname}#lang=${lang}&course=${slug}`); learnWithTutor(); }
  })();
  window.addEventListener("hashchange", () => location.reload());
})();

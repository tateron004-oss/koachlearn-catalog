// "Read it to me" in Kyro's own voice (owner, 23 December 2026: "we need to use kyro's voice"; the device's computer voice is never used).
// Plays a row of recordings one after another. A second press of the button stops it.
window.klReader = (() => {
  const player = new Audio();
  let list = [], at = 0, turn = 0, more = null, on = false, say = {};
  const end = which => { if (!on) return; on = false; turn += 1; player.pause(); if (say[which]) say[which](); };
  async function step(n) {
    const mine = turn;
    if (n >= list.length && more) { const rest = await more.catch(() => []); more = null; if (mine !== turn) return; list = list.concat(rest); }
    if (n >= list.length) return end("done");
    at = n;
    player.src = list[at];
    const started = player.play();
    if (started) started.catch(error => { if (mine === turn && error && error.name === "NotAllowedError") end("failed"); });
    return undefined;
  }
  player.addEventListener("playing", () => { if (on && say.playing) say.playing(); });
  player.addEventListener("ended", () => { if (on) step(at + 1); });
  player.addEventListener("error", () => end("failed"));
  return {
    get on() { return on; },
    // urls: what to play; later: a promise of what comes after; words: { playing, done, failed }
    play(urls, later, words) { end("done"); if (!urls.length) return; turn += 1; on = true; say = words || {}; list = urls; more = later || null; step(0); },
    stop() { end("done"); }
  };
})();

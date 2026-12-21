// ACE Music BGM: title / mission / boss, scene detected from screen text.
(function () {
  var tracks = {
    title: "./assets/bgm-title.mp3?v=20261221a",
    mission: "./assets/bgm-mission.mp3?v=20261221a",
    boss: "./assets/bgm-boss.mp3?v=20261221a"
  };
  var audio = new Audio();
  audio.loop = true;
  audio.preload = "auto";
  var current = null;
  var started = false;
  function enabled() {
    try { return localStorage.getItem("kansen_bgm_enabled") !== "0"; } catch (e) { return true; }
  }
  function volume() { return 0.5; }
  function scene() {
    var t = document.body ? document.body.innerText : "";
    if (/ガーディアン|BOSS|ボス戦/.test(t) && !/学習モード/.test(t)) return "boss";
    if (/ミッション|演習モード|一問一答|問題/.test(t) && !/見えない侵入者を/.test(t)) return "mission";
    return "title";
  }
  function apply() {
    var s = scene();
    if (s !== current) {
      current = s;
      var wasPlaying = started && !audio.paused;
      audio.src = tracks[s];
      if (wasPlaying && enabled()) audio.play().catch(function () {});
    }
    audio.volume = volume();
    if (!enabled()) audio.pause();
  }
  function start() {
    if (!enabled()) return;
    started = true;
    apply();
    audio.play().catch(function () {});
  }
  window.addEventListener("pointerdown", start);
  window.addEventListener("keydown", start);
  document.addEventListener("click", function () { setTimeout(apply, 50); });
  new MutationObserver(function () { if (started) apply(); })
    .observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();

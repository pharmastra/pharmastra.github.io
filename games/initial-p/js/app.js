const STORAGE_KEY = "initialPDriverV1";
const VER = "20261220a";
let CAST = [], PAST_QUESTIONS = [], SIMILAR_QUESTIONS = [], SOCRATES_TREES = [], NOVEL_CHAPTERS = [];
const CHAPTERS = [
 {chapter:1,title:"第1章 秋霧峠",round:107,bgs:["bg_01","bg_02","bg_03","bg_04","bg_05"],car:"car_01_panda_hatch_rear"},
 {chapter:2,title:"第2章 妙雲峠",round:108,bgs:["bg_06","bg_07","bg_08","bg_09","bg_10"],car:"car_rival_r32_black"},
 {chapter:3,title:"第3章 碓氷谷",round:109,bgs:["bg_11","bg_12","bg_13","bg_14"],car:"car_rival_sileighty_blue"},
 {chapter:4,title:"第4章 紅嶺峠",round:110,bgs:["bg_15","bg_16","bg_17","bg_18","bg_19"],car:"car_rival_fc_white"},
 {chapter:5,title:"第5章 いろは連峰",round:111,bgs:["bg_20","bg_21","bg_22","bg_23","bg_24"],car:"car_rival_evo_black"}
];
let currentChapter = 1;
function chapterMeta(){ return CHAPTERS[currentChapter-1]; }
function novelSteps(){ const c = NOVEL_CHAPTERS.find(x=>x.chapter===currentChapter); return c ? c.steps : []; }
function chState(){ if(!state.chapters) state.chapters={}; if(!state.chapters[currentChapter]) state.chapters[currentChapter]={idx:0,correct:0,last:null,log:[]}; return state.chapters[currentChapter]; }
const CHAR_IMG = {"藤井 拓海":"char_01_takumi","藤井 裕嗣":"char_02_yuji","柴崎 仁":"char_03_jin","柴崎 優磨":"char_04_yuma","小池 健太":"char_05_kenta","田川 佑":"char_06_tasuku","関川 陸斗":"char_07_rikuto","植田 岳":"char_08_gaku","安西 翔大":"char_09_shota","樋口 瑞希":"char_10_mizuki","渡邉 千尋":"char_11_chihiro","早川 怜依":"char_12_rei","木本 直通":"char_13_naomichi","松村 航太郎":"char_14_kotaro","大崎 諒也":"char_15_ryoya","西川 博":"char_16_hiroshi","千田 恭生":"char_17_yasuki","谷口 湊海":"char_18_minami"};
const FEMALE = {"樋口 瑞希":1,"渡邉 千尋":1,"早川 怜依":1,"谷口 湊海":1};
function charImg(speaker, expr){ const s=CHAR_IMG[speaker]; return s ? `assets/chars/${s}_${expr||"normal"}.webp?v=${VER}` : ""; }
function exprFor(step){ if(step.type==="end") return "smile"; if(step.act==="急転") return "serious"; if(step.act==="決着") return "serious"; if(/！|驚|まさか/.test(step.text||"")) return "surprise"; return "normal"; }
function novelVisual(step){
  const meta=chapterMeta(); const steps=novelSteps(); const idx=chState().idx;
  const bg=meta.bgs[Math.min(meta.bgs.length-1, Math.floor(idx/Math.max(1,steps.length)*meta.bgs.length))];
  const speaker=step.speaker||"藤井 拓海";
  const img=charImg(speaker, exprFor(step));
  return `<div class="novel-visual"><img class="novel-bg" src="assets/bg/${bg}.webp?v=${VER}" alt="${meta.title}"><img class="novel-car" src="assets/cars/${meta.car}.webp?v=${VER}" alt="">${img?`<img class="novel-char" src="${img}" alt="${speaker}" onerror="this.src='${charImg(speaker,"normal")}'">`:""}</div>`;
}
const DEFAULT_STATE = {
  motion: "auto",
  audioOn: false,
  ttsOn: false,
  volume: 60,
  chapters: {},
  novelIdx: 0,
  novelCorrect: 0,
  novelLastScore: null,
  novelLog: [],
  wrongIds: {},
  assistedIds: {},
  notebookIds: {},
  shufflePast: false
};

let state = loadState();
let navHistory = ["title"];
let currentPracticeTab = "past";
let currentGoodTab = "wrong";
let practiceIdx = 0;
let drillIdx = 0;
let drillRevealed = false;
let socratesIdx = 0;
let socratesStep = 0;
let similarIdx = 0;
let selectedRound = 107;
function getFilteredPast() { return selectedRound === 0 ? PAST_QUESTIONS : PAST_QUESTIONS.filter(q => q.round === selectedRound); }
function setPastRound(r) { selectedRound = r; practiceIdx = 0; drillIdx = 0; drillRevealed = false; renderPractice(); }
function stepPractice(delta) { const list = getFilteredPast(); practiceIdx = (practiceIdx + delta + list.length) % list.length; renderPractice(); }
function stepDrill(delta) { const list = getFilteredPast(); drillIdx = (drillIdx + delta + list.length) % list.length; drillRevealed = false; renderPractice(); }
let lifelinesUsed = {};
let activeShuffleMap = null;
let cutinTimer = null;
let audioCtx = null;
let bgmInterval = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), JSON.parse(raw));
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function getWeekKey() {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const mon = new Date(now);
  mon.setDate(diff);
  const sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);
  const fmt = d => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  return `${fmt(mon)}〜${fmt(sun)}の週`;
}

function allQuestionsMap() {
  const m = {};
  PAST_QUESTIONS.forEach(q => { m[q.id] = q; });
  SIMILAR_QUESTIONS.forEach(q => { m[q.id] = q; });
  NOVEL_CHAPTERS.forEach(c => c.steps.forEach(s => { if (s.type === "quiz") m[s.id] = s; }));
  return m;
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

// Web Audio API minimal synth
function ensureAudio() {
  if (!state.audioOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}
function playTone(freq, dur, type = "triangle", gainVal = 0.06) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = gainVal;
  o.connect(g);
  g.connect(ctx.destination);
  o.start();
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  o.stop(ctx.currentTime + dur);
}
function toggleAudio() {
  state.audioOn = !state.audioOn;
  saveState();
  updateAudioUI();
  if (state.audioOn) {
    playTone(440, 0.14, "sine", 0.05);
    startBgmLoop();
    toast("BGM・効果音をオンにしました");
  } else {
    stopBgmLoop();
    toast("BGM・効果音をオフにしました");
  }
}
let bgmAudio = null;
function startBgmLoop() {
  if (!bgmAudio) { bgmAudio = new Audio("assets/audio/bgm.mp3?v=" + VER); bgmAudio.loop = true; }
  bgmAudio.volume = (state.volume ?? 60) / 100 * 0.7;
  bgmAudio.play().catch(() => {});
}
function stopBgmLoop() { if (bgmAudio) bgmAudio.pause(); }
// chibi-tts lazy load (browser-only synthesis, no text leaves the device)
let ttsSpeaker = null, ttsLoading = null, ttsSource = null;
async function ensureTts(){
  if (ttsSpeaker) return ttsSpeaker;
  if (!ttsLoading) {
    ttsLoading = import("https://cdn.jsdelivr.net/npm/chibi-runtime/+esm").then(async m => {
      const load = m.load || (m.default && m.default.load);
      ttsSpeaker = await load("chibi-tts");
      return ttsSpeaker;
    }).catch(e => { ttsLoading = null; throw e; });
  }
  return ttsLoading;
}
async function speakLine(text, speaker){
  if (!state.ttsOn || !text) return;
  try {
    const sp = await ensureTts();
    const voice = FEMALE[speaker] ? "mio" : "yamato";
    const out = await sp.speak(text.replace(/[「」]/g,""), { voice });
    const ctx = ensureAudio() || new (window.AudioContext||window.webkitAudioContext)();
    if (ttsSource) { try{ttsSource.stop();}catch(e){} }
    const buf = ctx.createBuffer(1, out.audio.length, out.sampleRate);
    buf.copyToChannel(out.audio, 0);
    ttsSource = ctx.createBufferSource(); ttsSource.buffer = buf;
    const g = ctx.createGain(); g.gain.value = (state.volume ?? 60)/100;
    ttsSource.connect(g); g.connect(ctx.destination); ttsSource.start();
  } catch(e) { toast("読み上げを読み込めませんでした"); }
}
function toggleTts(){
  state.ttsOn = !state.ttsOn; saveState(); updateAudioUI();
  if (state.ttsOn) { toast("読み上げをオンにしました。初回だけ音声モデルを読み込みます"); speakLine("読み上げを開始します。", "藤井 拓海"); }
  else toast("読み上げをオフにしました");
}
function updateAudioUI() {
  const b = document.getElementById("btn-audio");
  b.textContent = state.audioOn ? "音オン" : "音オフ";
  b.classList.toggle("active", state.audioOn);
  const t = document.getElementById("btn-tts");
  if (t) { t.textContent = state.ttsOn ? "読み上げオン" : "読み上げオフ"; t.classList.toggle("active", state.ttsOn); }
  const v = document.getElementById("vol");
  if (v) v.value = state.volume ?? 60;
}

// Motion toggle
function applyMotion() {
  document.body.classList.remove("motion-low", "motion-normal");
  if (state.motion === "low") document.body.classList.add("motion-low");
  if (state.motion === "normal") document.body.classList.add("motion-normal");
  document.querySelectorAll(".motion-seg button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.motion === state.motion);
  });
}

// Navigation
function openScreen(id, push = true) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen-" + id).classList.add("active");
  if (push && navHistory[navHistory.length - 1] !== id) navHistory.push(id);
  window.scrollTo({ top: 0, behavior: "instant" });
}
function goTitle() {
  navHistory = ["title"];
  openScreen("title", false);
}
function goBack() {
  if (navHistory.length > 1) {
    navHistory.pop();
    openScreen(navHistory[navHistory.length - 1], false);
  } else {
    goTitle();
  }
}

// 5-beat cut-in
function runCutin(title, line, onDone) {
  const ov = document.getElementById("cutin-overlay");
  const stepEl = document.getElementById("cutin-step");
  const titleEl = document.getElementById("cutin-title");
  const lineEl = document.getElementById("cutin-line");
  const beats = [
    { label: "予兆", sub: "ヘッドライトを絞る……" },
    { label: "カットイン", sub: "ラインは完全に読めた。" },
    { label: "技名", sub: title },
    { label: "発動", sub: "誤答選択肢を弾き飛ばす！" },
    { label: "余韻", sub: line }
  ];
  const reduce = state.motion === "low" || (state.motion === "auto" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  window._cutinDone = onDone;
  const cimg = document.getElementById("cutin-img");
  if (cimg) { cimg.src = charImg("藤井 拓海","cutin"); cimg.style.display = "block"; cimg.onerror = () => { cimg.style.display = "none"; }; }
  speakLine(title + "。行くぞ。", "藤井 拓海");
  ov.classList.add("active");
  titleEl.textContent = title;
  if (reduce) {
    stepEl.textContent = "発動";
    lineEl.textContent = line;
    clearTimeout(cutinTimer);
    cutinTimer = setTimeout(skipCutin, 900);
    return;
  }
  let idx = 0;
  function next() {
    if (idx >= beats.length) {
      skipCutin();
      return;
    }
    stepEl.textContent = beats[idx].label;
    lineEl.textContent = beats[idx].sub;
    playTone(220 + idx * 90, 0.14, "square", 0.04);
    idx++;
    cutinTimer = setTimeout(next, 520);
  }
  next();
}
function skipCutin() {
  clearTimeout(cutinTimer);
  document.getElementById("cutin-overlay").classList.remove("active");
  const cb = window._cutinDone;
  window._cutinDone = null;
  if (typeof cb === "function") cb();
}

// Notebook toggle
function toggleNotebook(qid) {
  const week = getWeekKey();
  if (state.notebookIds[qid]) {
    delete state.notebookIds[qid];
    toast("Notebook候補から外しました");
  } else {
    state.notebookIds[qid] = {
      week,
      kind: state.wrongIds[qid] ? "間違えた問題" : (state.assistedIds[qid] ? "助け舟で正解" : "重点確認")
    };
    toast("今週のNotebook用プロンプトへ追加しました");
  }
  saveState();
  renderCurrentView();
}

function renderNotebookButton(qid) {
  const saved = !!state.notebookIds[qid];
  return `<button type="button" class="btn-nb ${saved ? "saved" : ""}" onclick="toggleNotebook('${qid}')">${saved ? "Notebook追加済" : "Notebook"}</button>`;
}

// Novel Mode
function openNovel(ch) {
  if (ch) currentChapter = ch;
  openScreen("novel");
  renderNovel();
}
function resetNovel() {
  const cs = chState(); cs.idx = 0; cs.correct = 0; cs.log = [];
  lifelinesUsed = {};
  saveState();
  renderNovel();
}
function toggleLog() {
  const el = document.getElementById("novel-log");
  el.style.display = el.style.display === "none" ? "block" : "none";
  el.innerHTML = chState().log.length
    ? chState().log.map(l => `<div style="margin-bottom:6px; font-size:13px;"><strong>${l.speaker}</strong>　${l.text}</div>`).join("")
    : `<div style="font-size:13px; color:var(--muted);">まだ会話ログはありません。</div>`;
}
function renderNovel() {
  const steps = novelSteps(); const cs = chState();
  if (!steps.length) { document.getElementById("novel-stage").innerHTML = `<div class="dialogue-text">読み込み中です。</div>`; return; }
  if (cs.idx >= steps.length) cs.idx = steps.length - 1;
  const step = steps[cs.idx];
  const pct = Math.round(((cs.idx + 1) / steps.length) * 100);
  document.getElementById("novel-progress").style.width = pct + "%";
  document.getElementById("novel-act-meta").textContent = `${chapterMeta().title}　${step.act}`;
  document.getElementById("novel-score-meta").textContent = cs.last !== null && cs.last !== undefined ? `前回 ${cs.last}/5` : `今回 ${cs.correct}/5`;
  const box = document.getElementById("novel-stage");
  if (step.type === "line" || step.type === "end") {
    box.innerHTML = novelVisual(step) + `
      <div class="speaker-row">
        <div class="avatar-badge">${step.speaker.slice(0,1)}</div>
        <div><div class="act-label">${step.act}</div><div class="speaker-name">${step.speaker}</div></div>
      </div>
      <div class="dialogue-text">${step.text}</div>
      ${step.type === "end"
        ? `<div class="choice-list">
             <button class="btn-primary" type="button" onclick="openGood('wrong')">良問モードで確認する</button>
             <button class="btn-ghost" type="button" onclick="resetNovel()">この章をもう一度読む</button>
             <button class="btn-ghost" type="button" onclick="openScreen('list')">峠一覧へ</button>
           </div>`
        : `<button class="btn-primary" type="button" onclick="advanceNovel()">次へ</button>`}
    `;
    speakLine(step.text, step.speaker);
    return;
  }
  if (step.type === "branch") {
    box.innerHTML = novelVisual(step) + `
      <div class="speaker-row">
        <div class="avatar-badge">${step.speaker.slice(0,1)}</div>
        <div><div class="act-label">会話分岐</div><div class="speaker-name">${step.speaker}</div></div>
      </div>
      <div class="dialogue-text">${step.text}</div>
      <div class="choice-list">
        ${step.opts.map((o,i)=>`<button class="choice-btn" type="button" onclick="pickBranch(${i})"><span class="choice-num">${i+1}</span><span>${o.label}</span></button>`).join("")}
      </div>`;
    speakLine(step.text, step.speaker);
    return;
  }
  if (step.type === "quiz") {
    box.innerHTML = novelVisual(step) + renderQuizHTML(step, "novel", false);
  }
}
function advanceNovel() {
  const steps = novelSteps(); const cs = chState();
  const step = steps[cs.idx];
  if (step && step.speaker) cs.log.push({ speaker: step.speaker, text: step.text || step.q || "" });
  if (cs.idx < steps.length - 1) cs.idx++;
  if (steps[cs.idx] && steps[cs.idx].type === "end") cs.last = cs.correct;
  saveState();
  playTone(520, 0.08, "sine", 0.04);
  renderNovel();
}
function pickBranch(i) {
  const cs = chState();
  const step = novelSteps()[cs.idx];
  const opt = step.opts[i];
  cs.log.push({ speaker: "藤井 拓海", text: opt.label });
  cs.log.push({ speaker: "反応", text: opt.reply });
  toast(opt.reply);
  cs.idx++;
  saveState();
  renderNovel();
}

// Quiz renderer shared across Novel, Past, Similar
function getShuffledOrder(q, allowShuffle) {
  if (!allowShuffle) return q.opts.map((_, idx) => idx);
  if (!activeShuffleMap || activeShuffleMap.qid !== q.id) {
    const arr = q.opts.map((_, idx) => idx);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    activeShuffleMap = { qid: q.id, order: arr };
  }
  return activeShuffleMap.order;
}

function renderQuizHTML(q, mode, allowShuffle) {
  const order = getShuffledOrder(q, allowShuffle);
  const used = lifelinesUsed[q.id] || {};
  const hiddenSet = used.hidden || [];
  return `
    <div class="row-between" style="margin-bottom:8px;">
      <span class="badge cyan">${q.source}</span>
      ${renderNotebookButton(q.id)}
    </div>
    <p style="margin:6px 0 10px; font-size:15px; font-weight:700;">${q.q}</p>
    ${q.hasImageRef ? `<div class="fig-slot" data-fig="${q.round}_${q.num}"><img src="assets/fig/${q.round}_${q.num}.webp?v=${VER}" alt="問題の図" loading="lazy" onerror="var f=this.parentElement.querySelector('.fig-fallback');this.remove();if(f)f.style.display='block'"><div class="fig-fallback" style="display:none">この問題は図を前提にしています。図版は準備中のため、問題文と選択肢の文章だけで読み解いてください。判断の軸は解説の覚えるポイントにまとめています。</div></div>` : ""}
    <div class="choice-list" id="quiz-opts-${q.id}">
      ${order.map((origIdx, dispIdx) => `
        <button class="choice-btn ${hiddenSet.includes(origIdx) ? "hidden-opt" : ""}" type="button"
          data-orig="${origIdx}"
          onclick="answerQuiz('${q.id}', ${origIdx}, ${q.ans}, '${mode}')">
          <span class="choice-num">${dispIdx + 1}</span>
          <span>${q.opts[origIdx]}</span>
        </button>
      `).join("")}
    </div>
    <div class="lifeline-bar">
      <button class="life-btn" type="button" ${used.phone ? "disabled" : ""} onclick="useLifeline('${q.id}','phone','${mode}')">ピットに無線</button>
      <button class="life-btn" type="button" ${used.fifty ? "disabled" : ""} onclick="useLifeline('${q.id}','fifty','${mode}')">ラインを絞る</button>
      <button class="life-btn" type="button" ${used.aud ? "disabled" : ""} onclick="useLifeline('${q.id}','aud','${mode}')">ギャラリーの声</button>
      <button class="life-btn" type="button" ${used.cut ? "disabled" : ""} onclick="useLifeline('${q.id}','cut','${mode}')">溝落とし</button>
    </div>
    <div id="hint-${q.id}">${used.phoneHtml || ""}${used.audHtml || ""}</div>
    <div id="exp-${q.id}"></div>
  `;
}

function findQuestionById(qid) {
  return allQuestionsMap()[qid];
}

function useLifeline(qid, kind, mode) {
  const q = findQuestionById(qid);
  if (!q) return;
  if (!lifelinesUsed[qid]) lifelinesUsed[qid] = {};
  const u = lifelinesUsed[qid];
  u.any = true;
  if (kind === "phone") {
    u.phone = true;
    u.phoneHtml = `<div class="hint-box"><strong>ピット無線（柴崎 仁）</strong>　${q.hint}</div>`;
    playTone(660, 0.12, "sine", 0.05);
    rerenderQuizHost(mode);
  } else if (kind === "fifty") {
    u.fifty = true;
    const wrongs = q.opts.map((_, i) => i).filter(i => i !== q.ans);
    const hideCount = Math.max(1, Math.floor(wrongs.length / 2));
    u.hidden = wrongs.slice(0, hideCount);
    playTone(420, 0.12, "triangle", 0.05);
    rerenderQuizHost(mode);
  } else if (kind === "aud") {
    u.aud = true;
    u.audHtml = `<div class="hint-box"><strong>ギャラリーの声（演出）</strong>` +
      q.aud.map((v, i) => `<div class="aud-row"><span>${i + 1}</span><div class="aud-track"><div class="aud-bar" style="width:${v}%"></div></div><span>${v}%</span></div>`).join("") +
      `</div>`;
    playTone(540, 0.12, "sine", 0.05);
    rerenderQuizHost(mode);
  } else if (kind === "cut") {
    u.cut = true;
    runCutin("溝落とし", q.point, () => {
      const wrongs = q.opts.map((_, i) => i).filter(i => i !== q.ans);
      u.hidden = wrongs.slice(0, Math.max(1, wrongs.length - 1));
      rerenderQuizHost(mode);
    });
  }
}

function rerenderQuizHost(mode) {
  if (mode === "novel") renderNovel();
  else renderPractice();
}

function answerQuiz(qid, origIdx, ansIdx, mode) {
  const q = findQuestionById(qid);
  const used = lifelinesUsed[qid] || {};
  const isOk = origIdx === ansIdx;
  const optButtons = document.querySelectorAll(`#quiz-opts-${qid} button`);
  optButtons.forEach(btn => {
    btn.disabled = true;
    const oi = Number(btn.dataset.orig);
    if (oi === ansIdx) btn.classList.add("correct");
    else if (oi === origIdx && !isOk) btn.classList.add("wrong");
  });

  if (isOk) {
    playTone(680, 0.14, "triangle", 0.07);
    if (used.any) {
      state.assistedIds[qid] = true;
      toast("正解！ 助け舟使用として良問モードに記録しました");
    } else {
      toast("正解！");
    }
    if (mode === "novel") chState().correct++;
  } else {
    playTone(180, 0.2, "sawtooth", 0.06);
    state.wrongIds[qid] = true;
    toast("不正解。良問モード「間違えた問題」に記録しました");
  }
  saveState();

  const expBox = document.getElementById(`exp-${qid}`);
  const nextBtnHtml = mode === "novel"
    ? `<button class="btn-primary" style="margin-top:10px;" type="button" onclick="advanceNovel()">物語を進める</button>`
    : `<button class="btn-primary" style="margin-top:10px;" type="button" onclick="nextPractice('${mode}')">次の問題へ</button>`;

  expBox.innerHTML = `
    <div class="exp-box">
      <h4>1 正しい文章（正文）</h4>
      <div>${q.canon}</div>
      <h4>2 解説（公式範囲内）</h4>
      <div>${q.exp}</div>
      <h4>3 覚えるポイント</h4>
      <div><strong>${q.point}</strong></div>
      <details>
        <summary>4 公式解説（原文折りたたみ）</summary>
        <div style="margin-top:6px;">${q.raw}</div>
      </details>
      <div class="row-between" style="margin-top:10px;">
        <span style="font-size:12px; color:var(--muted);">出典 ${q.source}</span>
        ${renderNotebookButton(qid)}
      </div>
      ${nextBtnHtml}
    </div>
  `;
}

// Practice Mode
function openPractice(tab) {
  currentPracticeTab = tab || "past";
  openScreen("practice");
  renderPractice();
}
function switchPractice(tab) {
  currentPracticeTab = tab;
  activeShuffleMap = null;
  renderPractice();
}
function toggleShufflePast() {
  state.shufflePast = !state.shufflePast;
  activeShuffleMap = null;
  saveState();
  renderPractice();
}
function nextPractice(mode) {
  activeShuffleMap = null;
  if (mode === "past") { const list = getFilteredPast(); practiceIdx = (practiceIdx + 1) % list.length; }
  if (mode === "similar") similarIdx = (similarIdx + 1) % SIMILAR_QUESTIONS.length;
  renderPractice();
}
function renderPractice() {
  document.querySelectorAll("[data-ptab]").forEach(b => {
    b.classList.toggle("active", b.dataset.ptab === currentPracticeTab);
  });
  const body = document.getElementById("practice-body");
  const roundBar = `
    <div style="display:flex; gap:6px; overflow-x:auto; padding-bottom:8px; margin-bottom:10px; -webkit-overflow-scrolling:touch;">
      ${[
        [107, "107回 秋霧峠"],
        [108, "108回 妙雲峠"],
        [109, "109回 碓氷谷"],
        [110, "110回 紅嶺峠"],
        [111, "111回 いろは"],
        [0, "全450問"]
      ].map(([r, label]) => `<button class="hdr-btn ${selectedRound === r ? "active" : ""}" style="flex:0 0 auto; white-space:nowrap;" type="button" onclick="setPastRound(${r})">${label}</button>`).join("")}
    </div>`;
  const filteredPast = getFilteredPast();
  if (practiceIdx >= filteredPast.length) practiceIdx = 0;
  if (drillIdx >= filteredPast.length) drillIdx = 0;
  if (currentPracticeTab === "past") {
    const q = filteredPast[practiceIdx];
    body.innerHTML = `
      ${roundBar}
      <div class="card">
        <div class="row-between" style="margin-bottom:10px; gap:8px; flex-wrap:wrap;">
          <div style="font-size:13px; color:var(--muted);">${selectedRound === 0 ? "全5峠" : "第" + selectedRound + "回"} 必須（${practiceIdx + 1}/${filteredPast.length}）</div>
          <div style="display:flex; gap:6px;">
            <button class="hdr-btn" type="button" onclick="stepPractice(-1)">前へ</button>
            <button class="hdr-btn" type="button" onclick="stepPractice(1)">次へ</button>
            <button class="hdr-btn ${state.shufflePast ? "active" : ""}" type="button" onclick="toggleShufflePast()">
              入替 ${state.shufflePast ? "ON" : "OFF"}
            </button>
          </div>
        </div>
        ${renderQuizHTML(q, "past", state.shufflePast)}
      </div>
    `;
  } else if (currentPracticeTab === "drill") {
    const q = filteredPast[drillIdx];
    body.innerHTML = `
      ${roundBar}
      <div class="card">
        <div class="row-between" style="margin-bottom:10px;">
          <span class="badge cyan">一問一答ドリル ${drillIdx + 1}/${filteredPast.length}</span>
          <div style="display:flex; gap:6px; align-items:center;">
            <button class="hdr-btn" type="button" onclick="stepDrill(-1)">前</button>
            <button class="hdr-btn" type="button" onclick="stepDrill(1)">次</button>
            ${renderNotebookButton(q.id)}
          </div>
        </div>
        <p style="font-size:15px; font-weight:700; margin:10px 0 14px;">${q.blank}</p>
        ${q.hasImageRef ? `<div class="fig-slot"><img src="assets/fig/${q.round}_${q.num}.webp?v=${VER}" alt="問題の図" loading="lazy" onerror="var f=this.parentElement.querySelector('.fig-fallback');this.remove();if(f)f.style.display='block'"><div class="fig-fallback" style="display:none">図を前提にした問題です。図版は準備中のため、文章の手がかりで思い出してください。</div></div>` : ""}
        ${drillRevealed
          ? `<div class="hint-box"><strong>答え</strong>　${q.blankAns}<div style="margin-top:6px; color:var(--muted);">${q.canon}</div></div>
             <div class="choice-list" style="margin-top:12px;">
               <button class="btn-primary" type="button" onclick="advanceDrill(false)">次へ（覚えた）</button>
               <button class="btn-ghost" type="button" onclick="advanceDrill(true)">まだ不安（間違えた問題へ記録）</button>
             </div>`
          : `<button class="btn-gold" type="button" onclick="revealDrill()">タップして答えを見る</button>`
        }
      </div>
    `;
  } else if (currentPracticeTab === "socrates") {
    const t = SOCRATES_TREES[socratesIdx];
    body.innerHTML = `
      <div class="card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge gold">ソクラテス問答</span>
          <button class="hdr-btn" type="button" onclick="switchSocrates()">別のテーマへ</button>
        </div>
        <h3 style="margin:4px 0 10px;">${t.title}</h3>
        ${socratesStep === 0 ? `
          <p style="font-size:15px;"><strong>問い1</strong>　${t.q1}</p>
          <div class="choice-list">
            ${t.opts1.map((o, i) => `<button class="choice-btn" type="button" onclick="pickSocrates(1, ${i})"><span class="choice-num">${i + 1}</span><span>${o}</span></button>`).join("")}
          </div>
        ` : socratesStep === 1 ? `
          <p style="font-size:15px;"><strong>問い2</strong>　${t.q2}</p>
          <div class="choice-list">
            ${t.opts2.map((o, i) => `<button class="choice-btn" type="button" onclick="pickSocrates(2, ${i})"><span class="choice-num">${i + 1}</span><span>${o}</span></button>`).join("")}
          </div>
        ` : `
          <div class="hint-box"><strong>到達まとめ</strong>　${t.summary}</div>
          <div class="choice-list" style="margin-top:10px;">
            <button class="btn-primary" type="button" onclick="copyText('${t.prompt.replace(/'/g, "")}', '対話プロンプトをコピーしました')">Gemini／Notebook対話プロンプトをコピー</button>
            <button class="btn-ghost" type="button" onclick="switchSocrates()">次の問答ツリーへ</button>
          </div>
        `}
      </div>
    `;
  } else if (currentPracticeTab === "similar") {
    const q = SIMILAR_QUESTIONS[similarIdx];
    body.innerHTML = `
      <div class="card">
        <div style="font-size:13px; color:var(--muted); margin-bottom:10px;">事前QA済み類題（${similarIdx + 1}/${SIMILAR_QUESTIONS.length}）</div>
        ${renderQuizHTML(q, "similar", false)}
      </div>
    `;
  }
}
function revealDrill() { drillRevealed = true; renderPractice(); }
function advanceDrill(markWrong) {
  const list = getFilteredPast();
  if (markWrong) {
    state.wrongIds[list[drillIdx].id] = true;
    saveState();
    toast("良問モード「間違えた問題」へ記録しました");
  }
  drillRevealed = false;
  drillIdx = (drillIdx + 1) % list.length;
  renderPractice();
}
function pickSocrates(stage, i) {
  const t = SOCRATES_TREES[socratesIdx];
  const good = stage === 1 ? t.good1 : t.good2;
  if (i === good) {
    playTone(620, 0.12, "triangle", 0.05);
    socratesStep = stage;
    renderPractice();
  } else {
    playTone(200, 0.15, "sawtooth", 0.05);
    toast("もう一度、前提の向きを確かめてみよう");
  }
}
function switchSocrates() {
  socratesIdx = (socratesIdx + 1) % SOCRATES_TREES.length;
  socratesStep = 0;
  renderPractice();
}

// Good Questions Mode (3 Tabs)
function openGood(tab) {
  currentGoodTab = tab || "wrong";
  openScreen("good");
  renderGood();
}
function switchGood(tab) {
  currentGoodTab = tab;
  renderGood();
}
function renderGood() {
  document.querySelectorAll("[data-gtab]").forEach(b => {
    b.classList.toggle("active", b.dataset.gtab === currentGoodTab);
  });
  const body = document.getElementById("good-body");
  const map = allQuestionsMap();

  if (currentGoodTab === "wrong") {
    const ids = Object.keys(state.wrongIds).filter(id => map[id]);
    body.innerHTML = `<div class="card">
      <h3 style="margin:0 0 8px;">間違えた問題（${ids.length}問）</h3>
      <p style="margin:0 0 12px; font-size:13px; color:var(--muted);">右の「Notebook」ボタンを押した問題だけが、③Notebook用プロンプトタブへ週毎に集約されます。</p>
      ${ids.length ? ids.map(id => {
        const q = map[id];
        return `<div style="border-top:1px solid var(--border); padding:10px 0;">
          <div class="row-between">
            <span class="badge">${q.source}</span>
            ${renderNotebookButton(id)}
          </div>
          <div style="font-size:14px; font-weight:700; margin:6px 0;">${q.q}</div>
          <div style="font-size:12px; color:var(--muted);">要点　${q.point}</div>
        </div>`;
      }).join("") : `<div style="font-size:13px; color:var(--muted);">まだ記録はありません。学習モードや演習モードで誤答するとここに並びます。</div>`}
    </div>`;
  } else if (currentGoodTab === "assisted") {
    const ids = Object.keys(state.assistedIds).filter(id => map[id]);
    body.innerHTML = `<div class="card">
      <h3 style="margin:0 0 8px;">助け舟を使って正解できた問題（${ids.length}問）</h3>
      <p style="margin:0 0 12px; font-size:13px; color:var(--muted);">自力で決め切るために、間違えた問題とは分けて管理しています。</p>
      ${ids.length ? ids.map(id => {
        const q = map[id];
        return `<div style="border-top:1px solid var(--border); padding:10px 0;">
          <div class="row-between">
            <span class="badge gold">${q.source}</span>
            ${renderNotebookButton(id)}
          </div>
          <div style="font-size:14px; font-weight:700; margin:6px 0;">${q.q}</div>
          <div style="font-size:12px; color:var(--muted);">要点　${q.point}</div>
        </div>`;
      }).join("") : `<div style="font-size:13px; color:var(--muted);">まだ記録はありません。助け舟を使って正解するとここに並びます。</div>`}
    </div>`;
  } else {
    const week = getWeekKey();
    const chosen = Object.keys(state.notebookIds).filter(id => map[id] && state.notebookIds[id].week === week);
    const wrongLines = [];
    const assistLines = [];
    const otherLines = [];
    chosen.forEach(id => {
      const q = map[id];
      const kind = state.notebookIds[id].kind;
      const line = `・${q.source}「${q.point}」`;
      if (kind === "間違えた問題") wrongLines.push(line);
      else if (kind === "助け舟で正解") assistLines.push(line);
      else otherLines.push(line);
    });
    const promptText = chosen.length ? [
      `対象期間 ${week}`,
      `以下の薬剤師国家試験（第107〜111回 必須問題）の復習対象をもとに、Notebook内の教材・過去問ソースを根拠として、次の3つを作成してください。`,
      ``,
      `1 音声（没入体験）`,
      `対象テーマと関連問題の核心が自然に頭へ入る、臨場感と対話感のある音声解説（Audio Overviewのカスタム指示文と台本骨子）を作成する。`,
      ``,
      `2 クイズ`,
      `対象内容の理解と定番のひっかけを確かめる関連クイズを作成する。`,
      ``,
      `3 カード`,
      `重要語句・判断軸・対比を高速で反復できる暗記カード（表と裏の組）を作成する。`,
      ``,
      `【間違えた問題（基礎原理と誤認ポイントの徹底整理）】`,
      ...(wrongLines.length ? wrongLines : [`・なし`]),
      ``,
      `【助け舟を使って正解した問題（自力で決め切る判断軸の確認）】`,
      ...(assistLines.length ? assistLines : [`・なし`]),
      ...(otherLines.length ? [``, `【重点確認】`, ...otherLines] : [])
    ].join("\n") : `まだ今週（${week}）にNotebookボタンが押された問題がありません。\n「間違えた問題」「助け舟で正解」タブや各問題の画面で「Notebook」ボタンを押すと、ここに週毎のプロンプトが自動集約されます。`;

    body.innerHTML = `<div class="card">
      <div class="row-between" style="margin-bottom:8px;">
        <h3 style="margin:0;">週毎 Notebook用プロンプト</h3>
        <span class="badge cyan">${week}（${chosen.length}問）</span>
      </div>
      <textarea class="prompt-area" id="nb-prompt-text" readonly>${promptText}</textarea>
      <div style="margin-top:10px;">
        <button class="btn-primary" type="button" onclick="copyPrompt()">1タップでプロンプトをコピー</button>
      </div>
    </div>`;
  }
}

function copyPrompt() {
  const txt = document.getElementById("nb-prompt-text").value;
  copyText(txt, "Notebook用プロンプトをコピーしました");
}

function copyText(txt, okMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => toast(okMsg)).catch(() => fallbackCopy(txt, okMsg));
  } else {
    fallbackCopy(txt, okMsg);
  }
}
function fallbackCopy(txt, okMsg) {
  const ta = document.createElement("textarea");
  ta.value = txt;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); toast(okMsg); } catch (e) { toast("コピーに失敗しました"); }
  document.body.removeChild(ta);
}

function renderCast() {
  document.getElementById("cast-grid").innerHTML = CAST.map((c, i) => `
    <article class="cast-card">
      <img src="${charImg(c.name,"normal")}" alt="${c.name}" loading="lazy">
      <h3>${i + 1}. ${c.name}</h3>
      <div class="role">${c.role}</div>
      <p>${c.desc}</p>
    </article>
  `).join("");
}

function renderCurrentView() {
  const active = document.querySelector(".screen.active")?.id;
  if (active === "screen-novel") renderNovel();
  if (active === "screen-practice") renderPractice();
  if (active === "screen-good") renderGood();
}

// Init
async function loadData(){
  const get = async p => { const r = await fetch(p + "?v=" + VER); if(!r.ok) throw new Error(p); return r.json(); };
  const [cast, questions, novel, extra] = await Promise.all([
    get("data/cast.json"), get("data/questions.json"), get("data/novel.json"), get("data/extra.json")
  ]);
  CAST = cast; PAST_QUESTIONS = questions; NOVEL_CHAPTERS = novel.chapters;
  SIMILAR_QUESTIONS = extra.similar; SOCRATES_TREES = extra.socrates;
}
window.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("btn-back").addEventListener("click", goBack);
  document.getElementById("btn-list").addEventListener("click", () => openScreen("list"));
  document.getElementById("btn-audio").addEventListener("click", toggleAudio);
  document.getElementById("btn-tts").addEventListener("click", toggleTts);
  document.getElementById("vol").addEventListener("input", e => {
    state.volume = Number(e.target.value); saveState();
    if (bgmAudio) bgmAudio.volume = state.volume / 100 * 0.7;
  });
  document.querySelectorAll(".motion-seg button").forEach(btn => {
    btn.addEventListener("click", () => {
      state.motion = btn.dataset.motion;
      saveState();
      applyMotion();
      toast(`動き設定を「${btn.textContent}」にしました`);
    });
  });
  applyMotion();
  updateAudioUI();
  try { await loadData(); } catch(e) { toast("データを読み込めませんでした"); }
  renderCast();
});

'use strict';

const SAVE_KEY = 'pharma_chronicle_save_v1';
const ASSET_VERSION = '20261217c';

const EQUIPMENTS = [
  { lv: 1, name: '見習いの乳鉢' },
  { lv: 3, name: '白銀の薬匙' },
  { lv: 5, name: '賢者のメスフラスコ' },
  { lv: 8, name: '黄金の天秤杖' },
  { lv: 12, name: '八大陸の秘薬剣' }
];

const CHAPTERS = [
  {"id": "ch01", "num": 1, "title": "紅蓮の変異大陸", "domain": "がん", "subtitle": "がんの病態と薬物治療", "bg": "./assets/bg_05.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_02", "char_07"], "charId": "char_02", "monsters": ["mon_01", "mon_02", "mon_03"]},
  {"id": "ch02", "num": 2, "title": "紅圧の城塞大陸", "domain": "高血圧症", "subtitle": "高血圧症の病態と降圧薬治療", "bg": "./assets/bg_06.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_03", "char_08"], "charId": "char_03", "monsters": ["mon_04", "mon_05", "mon_06"]},
  {"id": "ch03", "num": 3, "title": "甘露の砂漠大陸", "domain": "糖尿病", "subtitle": "糖尿病の病態と血糖降下薬・インスリン療法", "bg": "./assets/bg_07.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_02", "char_09"], "charId": "char_02", "monsters": ["mon_07", "mon_08", "mon_09"]},
  {"id": "ch04", "num": 4, "title": "瘴気の密林大陸", "domain": "感染症", "subtitle": "感染症の病態と抗菌薬・抗真菌薬・抗ウイルス薬", "bg": "./assets/bg_08.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_04", "char_06"], "charId": "char_04", "monsters": ["mon_10", "mon_11", "mon_12"]},
  {"id": "ch05", "num": 5, "title": "霧深き星見大陸", "domain": "精神神経疾患", "subtitle": "精神神経疾患の迷宮を照らす星灯", "bg": "./assets/bg_09.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_02", "char_10"], "charId": "char_02", "monsters": ["mon_13", "mon_14", "mon_15"]},
  {"id": "ch06", "num": 6, "title": "蒼穹の結晶大陸", "domain": "免疫・アレルギー疾患", "subtitle": "免疫とアレルギーの均衡を護る蒼晶", "bg": "./assets/bg_10.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_05", "char_11"], "charId": "char_05", "monsters": ["mon_16", "mon_17", "mon_18"]},
  {"id": "ch07", "num": 7, "title": "鼓動の火山大陸", "domain": "心疾患", "subtitle": "心疾患の烈火を鎮める脈動の薬理", "bg": "./assets/bg_11.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_03", "char_08"], "charId": "char_03", "monsters": ["mon_19", "mon_20", "mon_21"]},
  {"id": "ch08", "num": 8, "title": "閃光の雷鳴大陸", "domain": "脳血管障害", "subtitle": "脳血管障害の秒読みを制する閃光処方", "bg": "./assets/bg_12.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_04", "char_10"], "charId": "char_04", "monsters": ["mon_22", "mon_23", "mon_24"]},
  {"id": "ch09", "num": 9, "title": "黄金の鉱脈諸島", "domain": "内分泌・代謝・骨疾患", "subtitle": "内分泌・代謝・骨疾患", "bg": "./assets/bg_13.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_09", "char_05"], "charId": "char_09", "monsters": ["mon_25", "mon_26", "mon_27"]},
  {"id": "ch10", "num": 10, "title": "疾風の雲海諸島", "domain": "呼吸器・眼疾患", "subtitle": "呼吸器・眼疾患", "bg": "./assets/bg_14.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_12", "char_15"], "charId": "char_12", "monsters": ["mon_28", "mon_29", "mon_30"]},
  {"id": "ch11", "num": 11, "title": "翠緑の渓谷諸島", "domain": "消化器・肝胆膵疾患", "subtitle": "消化器・肝胆膵疾患", "bg": "./assets/bg_15.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_02", "char_14"], "charId": "char_02", "monsters": ["mon_31", "mon_32", "mon_33"]},
  {"id": "ch12", "num": 12, "title": "深淵の水都諸島", "domain": "腎・泌尿器・血液・皮膚疾患", "subtitle": "腎・泌尿器・血液・皮膚疾患", "bg": "./assets/bg_16.webp", "bossBg": "./assets/bg_17.webp", "leadChars": ["char_01", "char_13", "char_15"], "charId": "char_13", "monsters": ["mon_34", "mon_35", "mon_36"]}
];

const CHARACTERS = [
  {"id": "char_01", "name": "アルス・ヴァレリア", "role": "主人公・見習い薬師", "chapter": "第1章〜第12章", "special": "八大陸統合・賢者調剤", "line": "すべての大陸の知恵を束ねて、病魔の核を断つ！"},
  {"id": "char_02", "name": "ミリア・ロゼッタ", "role": "調剤ギルドの案内役", "chapter": "全章の同行者", "special": "調剤連撃・ダブルチェック", "line": "確認を重ねれば、どんな処方も正確に届けられるよ！"},
  {"id": "char_03", "name": "ガルド・ブライト", "role": "高血圧と心疾患の守護薬師", "chapter": "第2章・第7章", "special": "ガイドライン圧測定", "line": "数値の基準を見極めれば、圧の城壁も崩せるぜ！"},
  {"id": "char_04", "name": "レオン・シルヴァ", "role": "感染症と脳血管の斥候薬師", "chapter": "第4章・第8章", "special": "起因菌スペクトル照合", "line": "敵の正体と時間の窓を読み切って、一撃で仕留める！"},
  {"id": "char_05", "name": "セオ・ヴァレリア", "role": "免疫と内分泌の策士薬師", "chapter": "第6章・第9章", "special": "チェックポイント・極光裁", "line": "免疫の均衡を整え、代謝の流れを取り戻しましょう。"},
  {"id": "char_06", "name": "ロイド・アッシュ", "role": "感染症対策の前衛薬師", "chapter": "第4章", "special": "標的菌・βラクタム閃", "line": "耐性菌の壁ごと、この一撃で打ち砕く！"},
  {"id": "char_07", "name": "ヴィクター・グレイス", "role": "がん治療の首席薬師", "chapter": "第1章", "special": "分子標的スキャン", "line": "標的となる変異を見抜けば、最小の被害で最大の効果を引き出せる。"},
  {"id": "char_08", "name": "セリーヌ・ルミエール", "role": "高血圧と心疾患の記録薬師", "chapter": "第2章・第7章", "special": "血圧手帳・精密照合", "line": "家庭血圧の記録こそ、治療方針を決める確かな証拠です。"},
  {"id": "char_09", "name": "バルド・グラン", "role": "糖尿病と内分泌の聖職薬師", "chapter": "第3章・第9章", "special": "血糖基準ジャッジ", "line": "診断基準と管理目標を混同するな。そこが勝負の分かれ目だ！"},
  {"id": "char_10", "name": "ノア・ステラリス", "role": "精神神経と脳血管の賢者薬師", "chapter": "第5章・第8章", "special": "星見の禁忌鑑別", "line": "心と脳の均衡を乱す霧を、禁忌の知識で晴らしてみせる。"},
  {"id": "char_11", "name": "リュカ・ヴェルデ", "role": "免疫・アレルギーの守護薬師", "chapter": "第6章", "special": "救命アドレナリン衝動", "line": "アナフィラキシーの一刻を争う判断は、迷いなく大腿へ！"},
  {"id": "char_12", "name": "テオ・ウィンド", "role": "呼吸器と眼疾患の薬師", "chapter": "第10章", "special": "吸入指導の極意", "line": "吸入の手技と点眼の注意を極めれば、霧も晴れる。"},
  {"id": "char_13", "name": "リリア・アクアマリン", "role": "腎・泌尿器と血液の薬師", "chapter": "第12章", "special": "泌尿器薬理眼", "line": "排尿と電解質の流れを整え、水都の水門を開きましょう。"},
  {"id": "char_14", "name": "ドラン・テラ", "role": "消化器と肝胆膵の薬師", "chapter": "第11章", "special": "消化器薬理眼", "line": "胃酸と肝臓の働きを見極め、渓谷の瘴気を鎮めるぞ！"},
  {"id": "char_15", "name": "オルデン・グランディア", "role": "伝説の八大陸筆頭薬師", "chapter": "第10章・第12章", "special": "八大陸統合・賢者調剤", "line": "積み重ねた学びの記録は、決して君を裏切らない。"}
];

const MONSTERS = [
  {"id": "mon_01", "ch": 1, "name": "変異スライム・ミュータント", "isBoss": false, "desc": "遺伝子の変異で分裂を続ける紅いスライム"},
  {"id": "mon_02", "ch": 1, "name": "浸潤の甲冑騎士・メタスタシス", "isBoss": false, "desc": "骨髄回廊を守る浸潤の甲冑騎士"},
  {"id": "mon_03", "ch": 1, "name": "紅蓮変異竜・カルシノマ", "isBoss": true, "desc": "紅蓮の変異大陸を統べる変異竜"},
  {"id": "mon_04", "ch": 2, "name": "収縮の鉄腕ゴーレム・レニン", "isBoss": false, "desc": "血管を締め付ける収縮の鉄腕ゴーレム"},
  {"id": "mon_05", "ch": 2, "name": "紅圧の双頭犬・アンジオテン", "isBoss": false, "desc": "交感神経の迷宮を駆ける双頭犬"},
  {"id": "mon_06", "ch": 2, "name": "紅圧皇帝・ハイパーテン", "isBoss": true, "desc": "紅圧の城塞に君臨する皇帝"},
  {"id": "mon_07", "ch": 3, "name": "甘露砂のスカラベ・グルコ", "isBoss": false, "desc": "甘露の砂をまとう黄金のスカラベ"},
  {"id": "mon_08", "ch": 3, "name": "渇きの砂嵐魔人・ケトアシド", "isBoss": false, "desc": "渇きの砂嵐を呼ぶ魔人"},
  {"id": "mon_09", "ch": 3, "name": "糖晶のファラオ・グリケミア", "isBoss": true, "desc": "糖晶の砂漠を支配するファラオ"},
  {"id": "mon_10", "ch": 4, "name": "瘴気の胞子獣・コクシ", "isBoss": false, "desc": "瘴気の胞子を撒く密林の獣"},
  {"id": "mon_11", "ch": 4, "name": "耐性の鎧蜘蛛・メチシリン", "isBoss": false, "desc": "耐性の鎧をまとう巨大蜘蛛"},
  {"id": "mon_12", "ch": 4, "name": "疫病の密林竜・セプシス", "isBoss": true, "desc": "疫病の密林を統べる竜"},
  {"id": "mon_13", "ch": 5, "name": "霧の幻影蝶・セロトニア", "isBoss": false, "desc": "霧の鱗粉で幻影を見せる蝶"},
  {"id": "mon_14", "ch": 5, "name": "記憶の砂時計魔導士・アミロイド", "isBoss": false, "desc": "記憶の砂を逆流させる魔導士"},
  {"id": "mon_15", "ch": 5, "name": "星蝕の神経巨神・ドーパミラージュ", "isBoss": true, "desc": "星明かりを蝕む神経の巨神"},
  {"id": "mon_16", "ch": 6, "name": "過敏の花粉精霊・ヒスタミン", "isBoss": false, "desc": "過敏の花粉を撒く精霊"},
  {"id": "mon_17", "ch": 6, "name": "蒼氷の鏡盾騎士・サイトカイン", "isBoss": false, "desc": "蒼氷の鏡盾を構える騎士"},
  {"id": "mon_18", "ch": 6, "name": "自己免疫の蒼竜王・リウマトラ", "isBoss": true, "desc": "自己免疫の嵐を呼ぶ蒼竜王"},
  {"id": "mon_19", "ch": 7, "name": "乱脈の溶岩狼・期外収縮", "isBoss": false, "desc": "乱脈の炎をまとう溶岩狼"},
  {"id": "mon_20", "ch": 7, "name": "虚血の黒曜巨兵・アンギーナ", "isBoss": false, "desc": "虚血の黒曜石でできた巨兵"},
  {"id": "mon_21", "ch": 7, "name": "鼓動の火山魔神・アリスミア", "isBoss": true, "desc": "鼓動の火山に棲む魔神"},
  {"id": "mon_22", "ch": 8, "name": "閉塞の雷獣・エンボラス", "isBoss": false, "desc": "血管を塞ぐ閉塞の雷獣"},
  {"id": "mon_23", "ch": 8, "name": "破裂の閃光鳥・ヘモラージ", "isBoss": false, "desc": "破裂の閃光を放つ鳥"},
  {"id": "mon_24", "ch": 8, "name": "雷鳴血栓竜・トロンボス", "isBoss": true, "desc": "雷鳴と血栓を操る竜"},
  {"id": "mon_25", "ch": 9, "name": "黄金脂質のゴーレム・コレステラ", "isBoss": false, "desc": "黄金の脂質でできたゴーレム"},
  {"id": "mon_26", "ch": 9, "name": "結晶針の甲獣・ウリケミア", "isBoss": false, "desc": "結晶の針をまとう甲獣"},
  {"id": "mon_27", "ch": 9, "name": "骨窟の古竜王・オステオロス", "isBoss": true, "desc": "骨窟に眠る古竜王"},
  {"id": "mon_28", "ch": 10, "name": "喘鳴の風精・ブロンコス", "isBoss": false, "desc": "喘鳴の風を呼ぶ精霊"},
  {"id": "mon_29", "ch": 10, "name": "霧眼の石像魔・グラウコマ", "isBoss": false, "desc": "霧眼の石像魔"},
  {"id": "mon_30", "ch": 10, "name": "疾風の閉塞怪鳥・エンフィゼマ", "isBoss": true, "desc": "疾風の閉塞を起こす怪鳥"},
  {"id": "mon_31", "ch": 11, "name": "酸霧の渓谷蛇・ペプティック", "isBoss": false, "desc": "酸霧の渓谷に棲む蛇"},
  {"id": "mon_32", "ch": 11, "name": "胆石の甲殻獣・ビリルビン", "isBoss": false, "desc": "胆石の甲殻をまとう獣"},
  {"id": "mon_33", "ch": 11, "name": "翠緑の硬化巨竜・シローシス", "isBoss": true, "desc": "翠緑の硬化を進める巨竜"},
  {"id": "mon_34", "ch": 12, "name": "濁流の電解質精霊・カリエミア", "isBoss": false, "desc": "濁流の電解質を操る精霊"},
  {"id": "mon_35", "ch": 12, "name": "蒼白の吸血蝙蝠王・アネミア", "isBoss": false, "desc": "蒼白の吸血蝙蝠王"},
  {"id": "mon_36", "ch": 12, "name": "深淵の糸球体クラーケン・ネフロス", "isBoss": true, "desc": "深淵の糸球体に潜むクラーケン"}
];

/* SVG フォールバック生成 */
/* セリフ・問題文の送り: 小さな浮き上がりを毎回最初から再生する。
   入力は止めない（アニメーション中でも次へ進める）。 */
function restartLineIn(el) {
  if (!el) return;
  el.classList.remove('line-in');
  void el.offsetWidth;
  el.classList.add('line-in');
}

function makeSvgFallback(label, kind) {
  const bg = kind === 'bg' ? '#0f1c3f' : '#13224a';
  const accent = kind === 'mon' ? '#f87171' : '#e5c158';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${bg}"/><circle cx="200" cy="120" r="56" fill="none" stroke="${accent}" stroke-width="4" opacity="0.75"/><path d="M125 255 Q200 185 275 255" fill="none" stroke="${accent}" stroke-width="4" opacity="0.75"/><text x="200" y="280" fill="#f5f7ff" font-family="sans-serif" font-size="16" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function attachImageFallback(imgEl, src, label = '八大陸の薬師伝', kind = 'char') {
  if (!imgEl) return;
  imgEl.dataset.fallbackStage = '0';
  imgEl.onerror = () => {
    const stage = imgEl.dataset.fallbackStage;
    if (stage === '0' && src.endsWith('.webp')) {
      imgEl.dataset.fallbackStage = '1';
      imgEl.src = src.replace(/\.webp$/, '.jpg');
    } else {
      imgEl.onerror = null;
      imgEl.src = makeSvgFallback(label, kind);
    }
  };
  imgEl.src = src.includes('?') ? src : `${src}?v=${ASSET_VERSION}`;
}

/* BGMはACE Music生成音源、効果音はWeb Audio */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.bgmMode = null;
    this.volume = 0.7;
    this.bgmAudio = new Audio();
    this.bgmAudio.loop = true;
    this.bgmAudio.preload = 'none';
    this.bgmAudio.volume = this.volume;
    /* 読み上げは事前生成音声を音声専用置き場から1件ずつ遅延読み込みする */
    this.ttsEnabled = false;
    try { this.ttsEnabled = localStorage.getItem('hachitairikuTts') === '1'; } catch {}
    this.voiceAudio = null;
    this.voiceGeneration = 0;
  }

  voiceUrl(id) {
    const folder = id.startsWith('ch') ? id.slice(0, 4) : 'misc';
    return `https://pharmastra.github.io/hachitairiku-audio/voice/${folder}/${id}.mp3?v=20261221b`;
  }

  stopVoice() {
    this.voiceGeneration++;
    if (this.voiceAudio) {
      try { this.voiceAudio.pause(); this.voiceAudio.removeAttribute('src'); this.voiceAudio.load(); } catch {}
      this.voiceAudio = null;
    }
    this.bgmAudio.volume = this.volume;
  }

  speakVoice(id, nextId) {
    if (!this.ttsEnabled || !id) return;
    this.stopVoice();
    const generation = this.voiceGeneration;
    const audio = new Audio(this.voiceUrl(id));
    audio.preload = 'auto';
    this.voiceAudio = audio;
    this.bgmAudio.volume = this.volume * 0.35;
    const restore = () => { if (generation === this.voiceGeneration) this.bgmAudio.volume = this.volume; };
    audio.addEventListener('ended', restore, { once: true });
    audio.addEventListener('error', restore, { once: true });
    audio.play().catch(restore);
    if (nextId) { const pre = new Audio(this.voiceUrl(nextId)); pre.preload = 'auto'; }
  }

  toggleTts() {
    this.ttsEnabled = !this.ttsEnabled;
    try { localStorage.setItem('hachitairikuTts', this.ttsEnabled ? '1' : '0'); } catch {}
    if (this.ttsEnabled) this.speakVoice('start');
    else this.stopVoice();
    return this.ttsEnabled;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureCtx();
      this.playTone(660, 0.08, 'triangle', 0.08);
      if (this.bgmMode) this.startBgm(this.bgmMode);
    } else {
      this.bgmAudio.pause();
    }
    return this.enabled;
  }

  playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.08, delay = 0) {
    if (!this.enabled) return;
    this.ensureCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() { this.playTone(523.25, 0.06, 'triangle', 0.06); }
  playCorrect() {
    this.playTone(523.25, 0.1, 'triangle', 0.09, 0);
    this.playTone(659.25, 0.1, 'triangle', 0.09, 0.08);
    this.playTone(783.99, 0.18, 'triangle', 0.1, 0.16);
  }
  playDamage() {
    this.playTone(196, 0.14, 'sawtooth', 0.09, 0);
    this.playTone(146.83, 0.22, 'sawtooth', 0.09, 0.1);
  }
  playVictory() {
    [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playTone(f, 0.18, 'triangle', 0.1, idx * 0.11);
    });
  }
  playSpecial() {
    [440, 554.37, 659.25, 880, 1174.66].forEach((f, idx) => {
      this.playTone(f, 0.25, 'sawtooth', 0.07, idx * 0.14);
    });
  }

  startBgm(mode) {
    const changed = this.bgmMode !== mode;
    this.bgmMode = mode;
    if (changed) {
      this.bgmAudio.src = `./assets/bgm_${mode}.mp3?v=20261221a`;
    }
    this.bgmAudio.volume = this.volume;
    if (this.enabled) {
      const p = this.bgmAudio.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  stopBgm() {
    this.bgmAudio.pause();
  }
}

/* セーブデータ管理 */
function defaultSave() {
  return {
    lv: 1,
    exp: 0,
    maxHp: 100,
    hp: 100,
    cleared: {},
    attempts: {}
  };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    return Object.assign(defaultSave(), JSON.parse(raw));
  } catch {
    return defaultSave();
  }
}

function writeSave(save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

function getEquipmentName(lv) {
  let current = EQUIPMENTS[0].name;
  for (const eq of EQUIPMENTS) {
    if (lv >= eq.lv) current = eq.name;
  }
  return current;
}

/* 内蔵フォールバックデータ（外部JSON未配置時の安全網） */
function buildFallbackChapterData(chMeta) {
  const charMeta = CHARACTERS.find(c => c.id === chMeta.charId) || CHARACTERS[0];
  const mon1 = MONSTERS.find(m => m.id === chMeta.monsters[0]) || MONSTERS[0];
  const mon2 = MONSTERS.find(m => m.id === chMeta.monsters[1]) || MONSTERS[1];
  const mon3 = MONSTERS.find(m => m.id === chMeta.monsters[2]) || MONSTERS[2];

  return {
    id: chMeta.id,
    title: chMeta.title,
    acts: [
      {
        act: 1,
        speaker: charMeta.name,
        expr: 'normal',
        text: `第${chMeta.num}章「${chMeta.title}」へようこそ。ここでは${chMeta.domain}の核となる原理を確かめながら進むよ。`,
        keywords: [chMeta.domain, '基礎原理', '臨床連携'],
        branch: {
          prompt: '探索の方針を選ぼう',
          options: [
            { label: '基礎法則から丁寧に確認する', reply: '基本の式や定義を固めれば、応用問題でも迷わなくなる。' },
            { label: '病魔との実戦から要点を掴む', reply: '実戦の中で感覚を研ぎ澄ますのも悪くないね。気を引き締めよう！' }
          ]
        }
      },
      {
        act: 2,
        speaker: charMeta.name,
        expr: 'serious',
        text: `前方に${mon1.name}が現れた！${chMeta.domain}の知識で撃退しよう。`,
        keywords: [mon1.name, '3択バトル'],
        battle: {
          id: `${chMeta.id}_s1`,
          monsterId: mon1.id,
          question: `【${chMeta.title}】次のうち、薬学的判断として最も適切な記述はどれか。`,
          choices: [
            '作用機序と体内動態の両面を関連づけて評価する',
            '添付文書の用量のみを確認し相互作用は無視する',
            '患者背景を問わず全例で同一用量を継続する'
          ],
          answer: 0,
          hint: '薬物治療は機序・動態・患者背景の3点から総合的に判断する。',
          rates: [78, 12, 10],
          explanation: '正解は「作用機序と体内動態の両面を関連づけて評価する」。安全で有効な薬物療法の基本である。'
        }
      },
      {
        act: 3,
        speaker: charMeta.name,
        expr: 'happy',
        text: `見事な判断だ！奥の祭壇では${mon2.name}が待ち構えている。さらに踏み込んだ知識を試そう。`,
        keywords: [mon2.name, '病態連関'],
        battle: {
          id: `${chMeta.id}_s2`,
          monsterId: mon2.id,
          question: `【${chMeta.title}】第${chMeta.num}章領域の学習において、確認試験で最も重視すべき視点はどれか。`,
          choices: [
            '数値や指標の意味を現象と結びつけて説明できること',
            '語呂合わせだけを暗記して単位を意識しないこと',
            '例外事項をすべて切り捨てて単一反応だけ覚えること'
          ],
          answer: 0,
          hint: '単位や基準値の意味を理解すると、未知の設問にも対応できる。',
          rates: [82, 11, 7],
          explanation: '指標や法則の背景にある現象を理解することで、国試の応用問題にも確実に対応できる。'
        }
      },
      {
        act: 4,
        speaker: charMeta.name,
        expr: 'serious',
        text: `章の守護病魔 ${mon3.name} が姿を現した！この一戦を乗り越えれば、新たな大陸への道が開ける！`,
        keywords: [mon3.name, '章ボス決戦'],
        battle: {
          id: `${chMeta.id}_s3`,
          monsterId: mon3.id,
          question: `【${chMeta.title} 最終試練】医療現場で薬剤師に求められる最終判断として正しいのはどれか。`,
          choices: [
            '根拠に基づき疑義照会や情報提供を主体的に行う',
            '処方意図を確認せず自己判断で規格を変更する',
            '副作用の初期症状を確認せずに経過観察のみとする'
          ],
          answer: 0,
          hint: '薬剤師法第24条の疑義照会と安全性情報の共有が要となる。',
          rates: [88, 7, 5],
          explanation: '根拠に基づく主体的な疑義照会と患者への適切な情報提供が、薬物治療の安全を守る。'
        }
      }
    ],
    practice: [
      {
        id: `${chMeta.id}_p1`,
        source: `第109回 問${10 + chMeta.num}`,
        monsterId: mon1.id,
        question: `【${chMeta.title}】次の薬学的事項に関する記述のうち、正しいものはどれか。`,
        choices: [
          '有効性と安全性の均衡を保ち、根拠ある指標で評価する',
          'すべての薬物は初回通過効果を完全に受けない',
          'pHの変化はイオン形と分子形の割合に影響しない',
          '併用禁忌は投与経路が異なれば常に解除される',
          '腎機能低下時でも腎排泄型薬物の減量は不要である'
        ],
        answer: 0,
        hint: '基本原則に照らし、極端な断定（「完全に」「常に」「不要」）を含む選択肢に注意しよう。',
        rates: [71, 8, 9, 6, 6],
        explanation: '薬物療法では有効性と安全性のバランスおよび薬物動態の根拠ある評価が不可欠である。'
      },
      {
        id: `${chMeta.id}_p2`,
        source: `第110回 問${30 + chMeta.num}`,
        monsterId: mon2.id,
        question: `【${chMeta.title}】臨床応用および基礎理論の組み合わせとして最も適切なものはどれか。`,
        choices: [
          '機序の理解と用量調節の根拠を一貫して結びつける',
          '血中濃度モニタリングは治療域が広い薬物にのみ必須',
          '生体膜透過は脂溶性と無関係に常に能動輸送のみで起こる',
          '構造活性相関は医薬品開発の最適化に利用されない',
          '医療安全の二重確認は調剤過誤の防止に寄与しない'
        ],
        answer: 0,
        hint: 'TDMや構造活性相関、ダブルチェックの基本的な役割を思い出そう。',
        rates: [76, 7, 6, 5, 6],
        explanation: '機序の理解と用量調節の根拠を結びつけることが、国試5択の正答への最短ルートとなる。'
      }
    ],
    drill: [
      {
        id: `${chMeta.id}_d1`,
        statement: `${chMeta.title}の領域では、基礎理論と臨床上の安全確認を切り離さずに理解することが重要である。`,
        answer: true,
        explanation: '基礎と臨床を結びつけて考えることで、応用力と定着率が大きく高まる。'
      },
      {
        id: `${chMeta.id}_d2`,
        statement: `薬物動態や相互作用の評価において、患者の腎機能や肝機能の変化は考慮する必要がない。`,
        answer: false,
        explanation: '腎機能や肝機能はクリアランスや半減期に直結するため、必ず評価が必要である。'
      }
    ]
  };
}


/* 章データ正規化（物語・演習・ドリルを画面用の形へそろえる） */
function exprOf(v) {
  if (v === 'happy' || v === 'relieved') return 'happy';
  if (['serious','determined','focused','worried','surprised','tense'].includes(v)) return 'serious';
  return 'normal';
}
function speakerNameOf(idOrName) {
  if (!idOrName || idOrName === 'narrator') return '語り部';
  const c = CHARACTERS.find(x => x.id === idOrName);
  if (c) return c.name;
  const m = MONSTERS.find(x => x.id === idOrName);
  if (m) return m.name;
  return idOrName;
}
function normalizeQuestion(q, meta, idx) {
  const ll = q.lifelines || {};
  const phone = typeof ll.phone === 'string' ? ll.phone : (ll.phone && ll.phone.text) || '';
  const sp = ll.special || {};
  const specialCharId = (typeof sp === 'object' && sp.charId) || meta.charId;
  const charMeta = CHARACTERS.find(c => c.id === specialCharId) || CHARACTERS[0];
  /* 正答位置の偏り（学習108問中64問が1番）を消すため、問題IDを種に
     選択肢の並びだけを決定的に入れ替える。文・正答・割合は対応を保つ。 */
  const rawChoices = q.choices || [];
  const rawRates = Array.isArray(ll.audience) ? ll.audience : null;
  let seed = 2166136261;
  for (const ch of String(q.id || '')) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = rawChoices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    id: q.id,
    source: q.source || q.topic || `第${meta.num}章`,
    topic: q.topic || '',
    monsterId: q.monsterId || meta.monsters[idx % meta.monsters.length],
    charId: specialCharId,
    bg: meta.bg,
    question: q.stem || q.question || '',
    choices: order.map(i => rawChoices[i]),
    answer: order.indexOf(q.answer),
    explanation: q.explanation || '',
    hint: phone || '選択肢のキーワードを丁寧に見比べよう。',
    rates: rawRates ? order.map(i => rawRates[i]) : null,
    specialName: (typeof sp === 'object' && (sp.moveName || sp.name)) || charMeta.special,
    specialLine: (typeof sp === 'string' ? sp : (sp.text || sp.hint)) || charMeta.line
  };
}
function normalizeChapterData(raw, meta) {
  if (!raw || !Array.isArray(raw.episodes)) return raw;
  const learnById = new Map((raw.learnQuestions || []).map(q => [q.id, q]));
  const steps = [];
  const pushLine = (ep, epIdx, line, actLabel, keywords) => {
    const sid = line.charId || line.speaker;
    steps.push({
      act: epIdx + 1,
      actLabel,
      epTitle: ep.title || '',
      bg: ep.bg ? `./assets/${ep.bg}` : meta.bg,
      charId: CHARACTERS.some(c => c.id === sid) ? sid : meta.charId,
      kind: sid === 'narrator' ? 'narrator' : (MONSTERS.some(m => m.id === sid) ? 'monster' : 'char'),
      monsterId: MONSTERS.some(m => m.id === sid) ? sid : null,
      speaker: speakerNameOf(line.speaker || sid),
      expr: exprOf(line.expr || line.emotion),
      text: line.text || '',
      keywords: keywords || line.keywords || []
    });
  };
  const pushBattle = (ep, epIdx, qid, monsterId, actLabel) => {
    const q = learnById.get(qid);
    if (!q) return;
    const item = normalizeQuestion(q, meta, steps.length);
    item.monsterId = monsterId || ep.monsterId || item.monsterId;
    steps.push({
      act: epIdx + 1, actLabel, epTitle: ep.title || '',
      bg: ep.bg ? `./assets/${ep.bg}` : meta.bg,
      charId: item.charId, speaker: speakerNameOf(item.charId),
      expr: 'serious', text: item.question, keywords: item.topic ? [item.topic] : [],
      battle: item
    });
  };
  const branchOf = (ep, epIdx, choice, actLabel) => ({
    act: epIdx + 1, actLabel, epTitle: ep.title || '',
    bg: ep.bg ? `./assets/${ep.bg}` : meta.bg,
    charId: choice.charId && CHARACTERS.some(c => c.id === choice.charId) ? choice.charId : meta.charId,
    speaker: speakerNameOf(choice.speaker || choice.charId),
    expr: 'normal', text: choice.prompt || '進む道を選ぼう。', keywords: [],
    branch: {
      prompt: choice.prompt || '',
      options: (choice.options || []).map(opt => {
        const replies = opt.replies || (opt.reply ? (Array.isArray(opt.reply) ? opt.reply : [opt.reply]) : []);
        return {
          label: opt.label,
          replySteps: replies.map(r => typeof r === 'string'
            ? { act: epIdx + 1, actLabel, epTitle: ep.title || '', bg: ep.bg ? `./assets/${ep.bg}` : meta.bg,
                charId: meta.charId, speaker: speakerNameOf(meta.charId), expr: 'happy', text: r, keywords: [] }
            : { act: epIdx + 1, actLabel, epTitle: ep.title || '', bg: ep.bg ? `./assets/${ep.bg}` : meta.bg,
                charId: CHARACTERS.some(c => c.id === (r.charId || r.speaker)) ? (r.charId || r.speaker) : meta.charId,
                speaker: speakerNameOf(r.speaker || r.charId), expr: exprOf(r.expr || r.emotion),
                text: r.text || '', keywords: r.keywords || [] })
        };
      })
    }
  });

  (raw.episodes || []).forEach((ep, epIdx) => {
    const epKeywords = (ep.keywords || []).map(k => typeof k === 'string' ? k : k.term).filter(Boolean);
    const teachKw = ep.teachingKeywords || [];
    let firstStep = true;
    const kw = () => { const k = firstStep ? [...epKeywords, ...teachKw].slice(0, 4) : []; firstStep = false; return k; };
    if (Array.isArray(ep.scenes)) {
      ep.scenes.forEach(scene => {
        const label = `第${epIdx + 1}話${ep.title ? ` ${ep.title.replace(/^第\d+話\s*/, '')}` : ''}`;
        if (scene.type === 'battle') pushBattle(ep, epIdx, scene.questionId, scene.monsterId, label);
        else if (scene.type === 'choice') { steps.push(branchOf(ep, epIdx, scene, label)); }
        else pushLine(ep, epIdx, scene, label, kw());
      });
    } else if (Array.isArray(ep.acts) && ep.acts.length && ep.acts[0].dialogues) {
      ep.acts.forEach(act => {
        const label = `第${epIdx + 1}話${ep.title ? ` ${ep.title.replace(/^第\d+話\s*/, '')}` : ''}`;
        (act.dialogues || []).forEach(line => pushLine(ep, epIdx, line, label, kw()));
        if (act.choiceBranch) steps.push(branchOf(ep, epIdx, act.choiceBranch, label));
        if (act.battle) (act.battle.questionIds || []).forEach(qid => pushBattle(ep, epIdx, qid, act.battle.monsterId, label));
      });
    } else if (Array.isArray(ep.acts)) {
      ep.acts.forEach(seg => {
        const label = `第${epIdx + 1}話${ep.title ? ` ${ep.title.replace(/^第\d+話\s*/, '')}` : ''}`;
        if (seg.type === 'dialogue') (seg.lines || []).forEach(line => pushLine(ep, epIdx, line, label, line.keywords || kw()));
        else if (seg.type === 'choice') steps.push(branchOf(ep, epIdx, seg, label));
        else if (seg.type === 'battle') pushBattle(ep, epIdx, seg.questionId, ep.monsterId, label);
      });
    }
  });

  steps.forEach((s, i) => {
    s.voiceId = `ch${String(meta.num).padStart(2, '0')}-${String(i).padStart(3, '0')}`;
    if (s.branch) s.branch.options.forEach((o, oi) => (o.replySteps || []).forEach((r, ri) => {
      r.voiceId = `${s.voiceId}b${oi}r${ri}`;
    }));
  });
  return {
    id: raw.id, title: raw.title,
    acts: steps,
    learn: (raw.learnQuestions || []).map((q, i) => normalizeQuestion(q, meta, i)),
    practice: (raw.practiceQuestions || []).map((q, i) => normalizeQuestion(q, meta, i)),
    drill: (raw.drills || []).map(d => ({
      id: d.id, statement: d.statement, answer: Boolean(d.isTrue), explanation: d.explanation || ''
    }))
  };
}

/* アプリケーション本体 */
class PharmaChronicleApp {
  constructor() {
    this.save = loadSave();
    this.sound = new SoundEngine();
    this.chapterCache = new Map();
    this.historyStack = ['screen-title'];
    this.currentScreen = 'screen-title';
    this.pendingMode = 'study';
    this.bookTab = 'char';

    // 学習モード状態
    this.storyState = null;
    // バトルモード状態
    this.battleState = null;

    this.initDom();
    this.bindEvents();
    this.renderStatusBar();
    attachImageFallback(document.getElementById('kv-main-img'), './assets/kv_main.webp', '八大陸の薬師伝', 'bg');
  }

  initDom() {
    this.screens = Array.from(document.querySelectorAll('.screen'));
    this.modal = document.getElementById('modal-dialog');
    this.modalTitle = document.getElementById('modal-title');
    this.modalMsg = document.getElementById('modal-message');
    this.modalConfirm = document.getElementById('modal-confirm');
    this.modalCancel = document.getElementById('modal-cancel');
    this.specialOverlay = document.getElementById('overlay-special');
    this.encounterOverlay = document.getElementById('overlay-encounter');
    this._encounterSeen = new Set();
    this._encounterPlaying = false;
  }

  bindEvents() {
    // 音声トグル
    const btnTts = document.getElementById('btn-tts-toggle');
    if (btnTts) {
      const paintTts = () => {
        btnTts.textContent = this.sound.ttsEnabled ? '読み上げ ON' : '読み上げ OFF';
        btnTts.setAttribute('aria-pressed', String(this.sound.ttsEnabled));
      };
      paintTts();
      btnTts.addEventListener('click', () => {
        const on = this.sound.toggleTts();
        paintTts();
        if (on && this.currentScreen === 'screen-story' && this.storyState) {
          const act = this.storyState.data.acts[this.storyState.actIndex];
          if (act && act.voiceId) setTimeout(() => this.sound.speakVoice(act.voiceId), 900);
        }
      });
    }
    const btnSound = document.getElementById('btn-sound-toggle');
    btnSound.addEventListener('click', () => {
      const on = this.sound.toggle();
      btnSound.textContent = on ? '音声 ON' : '音声 OFF';
      btnSound.setAttribute('aria-pressed', String(on));
    });

    // モード選択ボタン
    document.querySelectorAll('.dq-btn-mode').forEach(btn => {
      btn.addEventListener('click', () => {
        this.sound.playTap();
        const mode = btn.dataset.mode;
        if (mode === 'weak') {
          btn.disabled = true;
          const nameEl = btn.querySelector('.mode-name');
          const orig = nameEl ? nameEl.textContent : '';
          if (nameEl) nameEl.textContent = '問題を集めています…';
          this.startWeakBossRush().finally(() => {
            btn.disabled = false;
            if (nameEl) nameEl.textContent = orig;
          });
        } else {
          this.pendingMode = mode;
          this.openChapterSelect();
        }
      });
    });

    // 図鑑ボタン
    document.getElementById('btn-go-char-book').addEventListener('click', () => {
      this.sound.playTap();
      this.bookTab = 'char';
      this.openEncyclopedia();
    });
    document.getElementById('btn-go-mon-book').addEventListener('click', () => {
      this.sound.playTap();
      this.bookTab = 'mon';
      this.openEncyclopedia();
    });

    // 図鑑タブ切り替え
    document.getElementById('tab-char-book').addEventListener('click', () => {
      this.sound.playTap();
      this.bookTab = 'char';
      this.renderEncyclopedia();
    });
    document.getElementById('tab-mon-book').addEventListener('click', () => {
      this.sound.playTap();
      this.bookTab = 'mon';
      this.renderEncyclopedia();
    });

    // セーブ初期化
    document.getElementById('btn-reset-save').addEventListener('click', async () => {
      this.sound.playTap();
      const ok = await this.confirmModal('セーブ初期化', '冒険の記録（Lv・EXP・クリア状況・誤答履歴）をすべて初期化しますか。');
      if (ok) {
        this.save = defaultSave();
        writeSave(this.save);
        this.renderStatusBar();
        await this.alertModal('初期化完了', '冒険の記録を初期化しました。');
      }
    });

    // 共通ナビゲーション
    document.querySelectorAll('.nav-back').forEach(btn => {
      btn.addEventListener('click', () => {
        this.sound.playTap();
        this.goBack();
      });
    });
    document.querySelectorAll('.nav-chapters').forEach(btn => {
      btn.addEventListener('click', () => {
        this.sound.playTap();
        this.historyStack = ['screen-title', 'screen-chapters'];
        this.openChapterSelect();
      });
    });
    document.querySelectorAll('.nav-title').forEach(btn => {
      btn.addEventListener('click', () => {
        this.sound.playTap();
        this.historyStack = ['screen-title'];
        this.navigateTo('screen-title');
        this.sound.startBgm('title');
      });
    });

    // 学習モード次へ
    document.getElementById('btn-story-next').addEventListener('click', () => {
      this.sound.playTap();
      this.advanceStory();
    });

    // 学習モード前へ
    document.getElementById('btn-story-prev').addEventListener('click', () => {
      this.sound.playTap();
      this.retreatStory();
    });

    // バトルモード次へ
    document.getElementById('btn-battle-next').addEventListener('click', () => {
      this.sound.playTap();
      this.advanceBattle();
    });

    // 会話ボックスのタップ／Space・Enterでも送れる（選択肢表示中は無効）
    const dialogueBox = document.querySelector('#screen-story .dialogue-box');
    dialogueBox.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const next = document.getElementById('btn-story-next');
      if (!next.classList.contains('hidden')) { this.sound.playTap(); this.advanceStory(); }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modal.classList.contains('hidden')) {
        const cancel = document.getElementById('modal-cancel');
        (cancel.classList.contains('hidden') ? this.modalConfirm : cancel).click();
        return;
      }
      if ((e.key === ' ' || e.key === 'Enter') && this.currentScreen === 'screen-story'
          && this.modal.classList.contains('hidden')
          && !e.target.closest('button, input, select, textarea')) {
        const next = document.getElementById('btn-story-next');
        if (!next.classList.contains('hidden')) { e.preventDefault(); this.advanceStory(); }
      }
      if (e.key === 'ArrowLeft' && this.currentScreen === 'screen-story'
          && this.modal.classList.contains('hidden')
          && !e.target.closest('button, input, select, textarea')) {
        const prev = document.getElementById('btn-story-prev');
        if (!prev.disabled) { e.preventDefault(); this.retreatStory(); }
      }
    });
    this.modal.addEventListener('click', (e) => {
      if (e.target !== this.modal) return;
      const cancel = document.getElementById('modal-cancel');
      (cancel.classList.contains('hidden') ? this.modalConfirm : cancel).click();
    });

    // 賢者の書（学習・バトル共通）
    document.querySelectorAll('#story-lifelines .dq-btn-lifeline').forEach(btn => {
      btn.addEventListener('click', () => this.useStoryLifeline(btn.dataset.lifeline));
    });
    document.querySelectorAll('#battle-lifelines .dq-btn-lifeline').forEach(btn => {
      btn.addEventListener('click', () => this.useBattleLifeline(btn.dataset.lifeline));
    });
    /* 賢者の書は押したら開く。もう一度押すと閉じる */
    document.querySelectorAll('.lifeline-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const menu = document.getElementById(toggle.getAttribute('aria-controls'));
        const open = menu.classList.toggle('hidden') === false;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.classList.toggle('open', open);
        this.sound.playTap();
      });
    });
  }

  alertModal(title, message) {
    return new Promise(resolve => {
      this.modalTitle.textContent = title;
      this.modalMsg.textContent = message;
      this.modalCancel.classList.add('hidden');
      this.modalConfirm.textContent = '閉じる';
      this.modal.classList.remove('hidden');
      this.modalConfirm.focus();
      const cleanup = () => {
        this.modal.classList.add('hidden');
        this.modalConfirm.removeEventListener('click', onConfirm);
        resolve(true);
      };
      const onConfirm = () => cleanup();
      this.modalConfirm.addEventListener('click', onConfirm);
    });
  }

  confirmModal(title, message) {
    return new Promise(resolve => {
      this.modalTitle.textContent = title;
      this.modalMsg.textContent = message;
      this.modalCancel.classList.remove('hidden');
      this.modalConfirm.textContent = 'はい';
      this.modal.classList.remove('hidden');
      this.modalCancel.focus();
      const cleanup = (val) => {
        this.modal.classList.add('hidden');
        this.modalConfirm.removeEventListener('click', onYes);
        this.modalCancel.removeEventListener('click', onNo);
        resolve(val);
      };
      const onYes = () => cleanup(true);
      const onNo = () => cleanup(false);
      this.modalConfirm.addEventListener('click', onYes);
      this.modalCancel.addEventListener('click', onNo);
    });
  }

  navigateTo(screenId, pushHistory = true) {
    if (screenId !== 'screen-story') this.sound.stopVoice();
    if (pushHistory && this.currentScreen !== screenId) {
      this.historyStack.push(screenId);
    }
    this.currentScreen = screenId;
    this.screens.forEach(s => s.classList.toggle('active', s.id === screenId));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  goBack() {
    if (this.historyStack.length > 1) {
      this.historyStack.pop();
      const prev = this.historyStack[this.historyStack.length - 1];
      this.navigateTo(prev, false);
    } else {
      this.navigateTo('screen-title', false);
    }
  }

  renderStatusBar() {
    document.getElementById('stat-lv').textContent = String(this.save.lv);
    document.getElementById('stat-exp').textContent = String(this.save.exp);
    document.getElementById('stat-hp').textContent = `${this.save.hp} / ${this.save.maxHp}`;
    document.getElementById('stat-equip').textContent = getEquipmentName(this.save.lv);
  }

  gainExp(amount) {
    this.save.exp += amount;
    const newLv = Math.floor(this.save.exp / 100) + 1;
    if (newLv > this.save.lv) {
      this.save.lv = newLv;
      this.showToast(`レベルアップ！ Lv${newLv}・装備「${getEquipmentName(newLv)}」`);
      this.save.maxHp = 100 + (newLv - 1) * 15;
      this.save.hp = this.save.maxHp;
    }
    writeSave(this.save);
    this.renderStatusBar();
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  recordAttempt(qId, isCorrect) {
    if (!qId) return;
    const list = this.save.attempts[qId] || [];
    list.push(Boolean(isCorrect));
    this.save.attempts[qId] = list.slice(-3);
    writeSave(this.save);
  }

  async loadChapterData(chId) {
    if (this.chapterCache.has(chId)) return this.chapterCache.get(chId);
    const filename = `${chId}.json`;
    try {
      const res = await fetch(`./data/${filename}?v=${ASSET_VERSION}`);
      if (res.ok) {
        const raw = await res.json();
        const data = normalizeChapterData(raw, CHAPTERS.find(c => c.id === chId));
        this.chapterCache.set(chId, data);
        return data;
      }
    } catch {
      // file:// スキーム等での fetch 失敗時は内蔵データにフォールバック
    }
    const meta = CHAPTERS.find(c => c.id === chId) || CHAPTERS[0];
    const fallback = buildFallbackChapterData(meta);
    this.chapterCache.set(chId, fallback);
    return fallback;
  }

  /* 章選択画面 */
  openChapterSelect() {
    const modeNames = { study: '学習モード', practice: '演習モード', drill: '一問一答ドリル' };
    document.getElementById('chapters-mode-tag').textContent = `選択中のモード ${modeNames[this.pendingMode] || '学習モード'}`;
    const grid = document.getElementById('chapters-grid');
    grid.innerHTML = '';

    CHAPTERS.forEach(ch => {
      const clr = this.save.cleared[ch.id] || {};
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'dq-btn chapter-card';
      card.innerHTML = `
        <img class="chapter-thumb" alt="" loading="lazy" decoding="async">
        <div>
          <span class="chapter-num">第${ch.num}章</span>
          <h3 class="chapter-name">${ch.title}</h3>
          <p class="chapter-domain">${ch.domain}</p>
        </div>
        <div class="chapter-badges">
          <span class="clear-badge ${clr.study ? 'done' : ''}">${clr.study ? '✓ ' : ''}学習</span>
          <span class="clear-badge ${clr.practice ? 'done' : ''}">${clr.practice ? '✓ ' : ''}演習</span>
          <span class="clear-badge ${clr.drill ? 'done' : ''}">${clr.drill ? '✓ ' : ''}ドリル</span>
        </div>
      `;
      attachImageFallback(card.querySelector('.chapter-thumb'), ch.bg, ch.title, 'bg');
      card.addEventListener('click', async () => {
        this.sound.playTap();
        if (card.disabled) return;
        card.disabled = true;
        card.setAttribute('aria-busy', 'true');
        try { await this.launchChapter(ch.id); }
        finally { card.disabled = false; card.removeAttribute('aria-busy'); }
      });
      grid.appendChild(card);
    });

    this.navigateTo('screen-chapters');
  }

  async launchChapter(chId) {
    const meta = CHAPTERS.find(c => c.id === chId) || CHAPTERS[0];
    const data = await this.loadChapterData(chId);

    if (this.pendingMode === 'study') {
      this.startStoryMode(meta, data);
    } else if (this.pendingMode === 'practice') {
      this.startPracticeMode(meta, data);
    } else {
      this.startDrillMode(meta, data);
    }
  }

  /* 学習モード */
  startStoryMode(meta, data) {
    this.storyState = {
      meta,
      /* 分岐の返答を差し込むため、キャッシュ本体を汚さないよう複製する */
      data: Object.assign({}, data, { acts: (data.acts || []).slice() }),
      actIndex: 0,
      playerHp: this.save.maxHp,
      maxHp: this.save.maxHp,
      monsterHp: 100,
      usedLifelines: { heaven: false, dispel: false, record: false, secret: false },
      answeredCurrent: false
    };
    this.sound.startBgm('story');
    this.navigateTo('screen-story');
    this.renderStoryAct();
  }

  renderStoryAct() {
    const st = this.storyState;
    const act = st.data.acts[st.actIndex];
    const charMeta = CHARACTERS.find(c => c.id === (act.charId || st.meta.charId)) || CHARACTERS[0];

    attachImageFallback(document.getElementById('story-bg-img'), act.bg || st.meta.bg, st.meta.title, 'bg');
    const expr = act.expr || 'normal';
    attachImageFallback(
      document.getElementById('story-char-img'),
      `./assets/${charMeta.id}_${expr}.webp`,
      charMeta.name,
      'char'
    );

    document.getElementById('story-chapter-title').textContent = `第${st.meta.num}章 ${st.meta.title}`;
    document.getElementById('story-act-badge').textContent = act.actLabel || `第${act.act}話`;
    document.getElementById('story-step-indicator').textContent = `${st.actIndex + 1} / ${st.data.acts.length}`;
    document.getElementById('story-progress-fill').style.width =
      `${Math.round(((st.actIndex + 1) / Math.max(1, st.data.acts.length)) * 100)}%`;
    const speakerEl = document.getElementById('story-speaker');
    if (act.kind === 'narrator') {
      /* 地の文には名前の札を付けない */
      speakerEl.textContent = '';
      speakerEl.classList.add('hidden');
    } else {
      speakerEl.textContent = act.speaker || charMeta.name;
      speakerEl.classList.remove('hidden');
    }
    document.getElementById('story-char-stage').classList.toggle('hidden', act.kind === 'narrator' || act.kind === 'monster');
    const storyTextEl = document.getElementById('story-text');
    storyTextEl.textContent = act.text;
    restartLineIn(storyTextEl);

    this.updateStoryHpBars();

    const kwWrap = document.getElementById('story-keywords');
    kwWrap.innerHTML = '';
    (act.keywords || []).forEach(kw => {
      const chip = document.createElement('span');
      chip.className = 'keyword-chip';
      chip.textContent = kw;
      kwWrap.appendChild(chip);
    });

    const branchArea = document.getElementById('story-branch-area');
    const battleArea = document.getElementById('story-battle-area');
    const monsterStage = document.getElementById('story-monster-stage');
    const expBox = document.getElementById('story-explanation');
    const nextBtn = document.getElementById('btn-story-next');
    const prevBtn = document.getElementById('btn-story-prev');
    const lifePanel = document.getElementById('story-lifeline-panel');

    /* 最初のセリフでは前に戻れない */
    prevBtn.disabled = st.actIndex <= 0;

    branchArea.innerHTML = '';
    branchArea.classList.add('hidden');
    battleArea.classList.add('hidden');
    monsterStage.classList.add('hidden');
    expBox.classList.add('hidden');
    lifePanel.classList.add('hidden');
    st.answeredCurrent = false;

    if (act.kind === 'monster' && act.monsterId) {
      const monMeta = MONSTERS.find(m => m.id === act.monsterId) || MONSTERS[0];
      monsterStage.classList.remove('hidden');
      document.getElementById('story-monster-name').textContent = monMeta.name;
      document.getElementById('story-monster-hp-text').textContent = '';
      attachImageFallback(document.getElementById('story-monster-img'), `./assets/${monMeta.id}.webp`, monMeta.name, 'mon');
      nextBtn.classList.remove('hidden');
      this.playEncounter(monMeta);
    } else if (act.branch && !act._branchTaken) {
      branchArea.classList.remove('hidden');
      nextBtn.classList.add('hidden');
      act.branch.options.forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'dq-btn choice-btn';
        b.textContent = opt.label;
        b.addEventListener('click', () => {
          this.sound.playTap();
          /* 前に戻って選び直しても、返答を二重に差し込まない */
          if (act._branchTaken) { this.advanceStory(); return; }
          act._branchTaken = true;
          const replySteps = opt.replySteps || (opt.reply ? [{
            act: act.act, actLabel: act.actLabel, epTitle: act.epTitle, bg: act.bg,
            charId: act.charId, speaker: act.speaker, expr: 'happy', text: opt.reply, keywords: []
          }] : []);
          st.data.acts.splice(st.actIndex + 1, 0, ...replySteps);
          this.advanceStory();
        });
        branchArea.appendChild(b);
      });
    } else if (act.battle) {
      this.sound.startBgm('battle');
      monsterStage.classList.remove('hidden');
      battleArea.classList.remove('hidden');
      nextBtn.classList.add('hidden');
      /* 前に戻ってきた解答済みバトルは、結果を復元して二重に解かせない */
      const resolvedChoice = act._resolvedChoice;
      st.answeredCurrent = resolvedChoice !== undefined && resolvedChoice !== null;
      st.monsterHp = st.answeredCurrent && resolvedChoice === act.battle.answer ? 0 : 100;
      this.updateStoryHpBars();

      const monMeta = MONSTERS.find(m => m.id === act.battle.monsterId) || MONSTERS[0];
      document.getElementById('story-monster-name').textContent = monMeta.name;
      attachImageFallback(
        document.getElementById('story-monster-img'),
        `./assets/${monMeta.id}.webp`,
        monMeta.name,
        'mon'
      );
      if (!st.answeredCurrent) this.playEncounter(monMeta);
      this.closeLifelineMenus();
      const storyQEl = document.getElementById('story-text');
      storyQEl.textContent = act.battle.question;
      restartLineIn(storyQEl);
      this.renderStoryLifelines();

      const choicesEl = document.getElementById('story-choices');
      choicesEl.innerHTML = '';
      act.battle.choices.forEach((choiceText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dq-btn choice-btn';
        btn.dataset.index = String(idx);
        btn.textContent = choiceText;
        btn.addEventListener('click', () => this.resolveStoryBattle(idx));
        choicesEl.appendChild(btn);
      });
      if (st.answeredCurrent) {
        const correct = resolvedChoice === act.battle.answer;
        choicesEl.querySelectorAll('.choice-btn').forEach(b => {
          const idx = Number(b.dataset.index);
          b.disabled = true;
          if (idx === act.battle.answer) { b.classList.add('correct'); b.textContent = `○ ${b.textContent}`; }
          else if (idx === resolvedChoice) { b.classList.add('wrong'); b.textContent = `× ${b.textContent}`; }
        });
        expBox.innerHTML = `<strong class="result-label ${correct ? 'ok' : 'ng'}">${correct ? '○ 正解！' : '× 不正解'}</strong><span></span>`;
        if (window.FX) { const btns = Array.from(choicesEl.querySelectorAll('.choice-btn')); const cb = btns.find(b => b.classList.contains('correct')); correct ? FX.correct(cb) : FX.wrong(btns[resolvedChoice]); }
        expBox.querySelector('span').textContent = act.battle.explanation;
        expBox.classList.remove('hidden');
        nextBtn.classList.remove('hidden');
      }
    } else {
      nextBtn.classList.remove('hidden');
    }
    const nextAct = st.data.acts[st.actIndex + 1];
    this.sound.speakVoice(act.voiceId, nextAct && nextAct.voiceId);
  }

  updateStoryHpBars() {
    const st = this.storyState;
    const pPct = Math.max(0, Math.round((st.playerHp / st.maxHp) * 100));
    document.getElementById('story-player-hp-bar').style.width = `${pPct}%`;
    document.getElementById('story-player-hp-text').textContent = `${st.playerHp}`;
    document.getElementById('story-monster-hp-bar').style.width = `${Math.max(0, st.monsterHp)}%`;
    document.getElementById('story-monster-hp-text').textContent = `${Math.max(0, st.monsterHp)} / 100`;
  }

  renderStoryLifelines() {
    const st = this.storyState;
    document.querySelectorAll('#story-lifelines .dq-btn-lifeline').forEach(btn => {
      btn.disabled = st.usedLifelines[btn.dataset.lifeline] || st.answeredCurrent;
    });
  }

  async useStoryLifeline(type) {
    const st = this.storyState;
    const act = st.data.acts[st.actIndex];
    if (!act.battle || st.usedLifelines[type] || st.answeredCurrent) return;
    st.usedLifelines[type] = true;
    this.renderStoryLifelines();
    this.sound.playTap();

    const panel = document.getElementById('story-lifeline-panel');
    if (type === 'heaven') {
      panel.textContent = `天の声 ${act.battle.hint || '基本の定義に立ち返ろう。'}`;
      panel.classList.remove('hidden');
    } else if (type === 'dispel') {
      const btns = Array.from(document.querySelectorAll('#story-choices .choice-btn'));
      const wrongBtns = btns.filter(b => Number(b.dataset.index) !== act.battle.answer);
      if (wrongBtns.length > 0) { wrongBtns[0].disabled = true; wrongBtns[0].classList.add('eliminated'); }
      panel.textContent = '幻払い 誤答の選択肢を1つ消し去った！';
      panel.classList.remove('hidden');
    } else if (type === 'record') {
      const rates = act.battle.rates || [75, 15, 10];
      panel.innerHTML = rates.map((r, i) => `
        <div class="record-bar-row">
          <span>${i + 1}番</span>
          <div class="record-bar-track"><div class="record-bar-fill" style="width:${r}%"></div></div>
          <span>${r}%</span>
        </div>
      `).join('');
      panel.classList.remove('hidden');
    } else if (type === 'secret') {
      const charMeta = CHARACTERS.find(c => c.id === (act.battle.charId || st.meta.charId)) || CHARACTERS[0];
      await this.playSpecialCutIn(charMeta, act.battle);
      this.resolveStoryBattle(act.battle.answer);
    }
  }

  resolveStoryBattle(chosenIdx) {
    const st = this.storyState;
    if (st.answeredCurrent) return;
    st.answeredCurrent = true;
    st.data.acts[st.actIndex]._resolvedChoice = chosenIdx;
    const battle = st.data.acts[st.actIndex].battle;
    const correct = chosenIdx === battle.answer;
    this.recordAttempt(battle.id, correct);
    this.renderStoryLifelines();

    const btns = Array.from(document.querySelectorAll('#story-choices .choice-btn'));
    btns.forEach(b => {
      const idx = Number(b.dataset.index);
      b.disabled = true;
      if (idx === battle.answer) { b.classList.add('correct'); b.textContent = `○ ${b.textContent}`; }
      else if (idx === chosenIdx) { b.classList.add('wrong'); b.textContent = `× ${b.textContent}`; }
    });

    if (correct) {
      this.sound.playCorrect();
      st.monsterHp = 0;
      const sprite = document.getElementById('story-monster-img');
      sprite.classList.remove('hit');
      void sprite.offsetWidth;
      sprite.classList.add('hit');
      this.gainExp(35);
    } else {
      this.sound.playDamage();
      st.playerHp = Math.max(10, st.playerHp - 25);
    }
    this.updateStoryHpBars();

    const expBox = document.getElementById('story-explanation');
    expBox.innerHTML = `<strong class="result-label ${correct ? 'ok' : 'ng'}">${correct ? '○ 正解！' : '× 不正解'}</strong><span></span>`;
    if (window.FX) { const cb = btns.find(b => b.classList.contains('correct')); correct ? FX.correct(cb) : FX.wrong(btns[chosenIdx]); }
    expBox.querySelector('span').textContent = battle.explanation;
    expBox.classList.remove('hidden');
    expBox.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    document.getElementById('btn-story-next').classList.remove('hidden');
  }

  retreatStory() {
    const st = this.storyState;
    if (!st || st.actIndex <= 0) return;
    st.actIndex -= 1;
    this.renderStoryAct();
  }

  async advanceStory() {
    const st = this.storyState;
    if (st.actIndex + 1 < st.data.acts.length) {
      st.actIndex += 1;
      this.renderStoryAct();
    } else {
      this.sound.playVictory();
      if (window.FX) FX.celebrate();
      this.save.cleared[st.meta.id] = Object.assign({}, this.save.cleared[st.meta.id], { study: true });
      this.gainExp(50);
      await this.alertModal('章クリア', `第${st.meta.num}章「${st.meta.title}」の学習モードを制覇しました！`);
      this.openChapterSelect();
    }
  }

  /* 演習モード・良問集・一問一答ドリル */
  startPracticeMode(meta, data) {
    const items = (data.practice || []).map(q => Object.assign({}, q, { bg: q.bg || meta.bg, charId: q.charId || meta.charId }));
    this.startBattleSession('practice', `第${meta.num}章 演習モード`, meta.id, items);
  }

  async startWeakBossRush() {
    const weakItems = [];
    for (const ch of CHAPTERS) {
      const data = await this.loadChapterData(ch.id);
      const pool = [...(data.practice || []), ...(data.learn || [])];
      pool.forEach(q => {
        const hist = this.save.attempts[q.id] || [];
        if (hist.includes(false)) {
          weakItems.push(Object.assign({}, q, { bg: './assets/bg_17.webp', charId: ch.charId, source: q.source || `第${ch.num}章 弱点問題` }));
        }
      });
    }

    if (weakItems.length < 8) {
      const seen = new Set(weakItems.map(q => q.id));
      for (const ch of CHAPTERS) {
        if (weakItems.length >= 8) break;
        const data = await this.loadChapterData(ch.id);
        for (const q of (data.practice || [])) {
          if (weakItems.length >= 8) break;
          if (!seen.has(q.id)) {
            seen.add(q.id);
            weakItems.push(Object.assign({}, q, { bg: './assets/bg_17.webp', charId: q.charId || ch.charId }));
          }
        }
      }
    }

    this.startBattleSession('weak', '良問集 弱点ボスラッシュ', null, weakItems.slice(0, 10));
  }

  startDrillMode(meta, data) {
    const items = (data.drill || []).map(d => ({
      id: d.id,
      source: `第${meta.num}章 一問一答`,
      monsterId: meta.monsters[0],
      charId: meta.charId,
      bg: meta.bg,
      question: d.statement,
      choices: ['○ 正しい', '× 誤り'],
      answer: d.answer ? 0 : 1,
      hint: '一文の主語と述語の因果関係に誤りがないか確認しよう。',
      rates: d.answer ? [74, 26] : [28, 72],
      explanation: d.explanation
    }));
    this.startBattleSession('drill', `第${meta.num}章 一問一答ドリル`, meta.id, items);
  }

  startBattleSession(kind, label, chapterId, items) {
    this.battleState = {
      kind,
      label,
      chapterId,
      items,
      index: 0,
      combo: 0,
      correctCount: 0,
      playerHp: this.save.maxHp,
      maxHp: this.save.maxHp,
      usedLifelines: { heaven: false, dispel: false, record: false, secret: false },
      answered: false
    };
    this.sound.startBgm('battle');
    this.navigateTo('screen-battle');
    this.renderBattleQuestion();
  }

  renderBattleQuestion() {
    const bs = this.battleState;
    const item = bs.items[bs.index];
    const monMeta = MONSTERS.find(m => m.id === item.monsterId) || MONSTERS[0];
    const charMeta = CHARACTERS.find(c => c.id === item.charId) || CHARACTERS[0];

    attachImageFallback(document.getElementById('battle-bg-img'), item.bg || './assets/bg_17.webp', '決戦舞台', 'bg');
    attachImageFallback(document.getElementById('battle-monster-img'), `./assets/${monMeta.id}.webp`, monMeta.name, 'mon');
    attachImageFallback(document.getElementById('battle-ally-img'), `./assets/${charMeta.id}_normal.webp`, charMeta.name, 'char');

    document.getElementById('battle-ally-name').textContent = charMeta.name;
    document.getElementById('battle-mode-label').textContent = bs.label;
    document.getElementById('battle-source-badge').textContent = item.source || '確認試験対策';
    document.getElementById('battle-progress-text').textContent = `${bs.index + 1} / ${bs.items.length}`;
    document.getElementById('battle-monster-name').textContent = monMeta.name;
    document.getElementById('battle-monster-hp-bar').style.width = '100%';
    const battleQEl = document.getElementById('battle-question-text');
    battleQEl.textContent = item.question;
    restartLineIn(battleQEl);

    const comboBadge = document.getElementById('battle-combo-badge');
    if (bs.kind === 'drill') {
      comboBadge.classList.remove('hidden');
      comboBadge.textContent = `${bs.combo} コンボ`;
    } else {
      comboBadge.classList.add('hidden');
    }

    const pPct = Math.max(0, Math.round((bs.playerHp / bs.maxHp) * 100));
    document.getElementById('battle-player-hp-bar').style.width = `${pPct}%`;
    document.getElementById('battle-player-hp-text').textContent = `HP ${bs.playerHp}`;

    bs.answered = false;
    this.closeLifelineMenus();
    this.playEncounter(monMeta);
    document.getElementById('battle-lifeline-panel').classList.add('hidden');
    document.getElementById('battle-explanation').classList.add('hidden');
    document.getElementById('btn-battle-next').classList.add('hidden');
    this.renderBattleLifelines();

    const optWrap = document.getElementById('battle-options');
    optWrap.innerHTML = '';
    item.choices.forEach((txt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dq-btn choice-btn';
      btn.dataset.index = String(idx);
      btn.textContent = txt;
      btn.addEventListener('click', () => this.resolveBattleAnswer(idx));
      optWrap.appendChild(btn);
    });
  }

  renderBattleLifelines() {
    const bs = this.battleState;
    document.querySelectorAll('#battle-lifelines .dq-btn-lifeline').forEach(btn => {
      btn.disabled = bs.usedLifelines[btn.dataset.lifeline] || bs.answered;
    });
  }

  async useBattleLifeline(type) {
    const bs = this.battleState;
    const item = bs.items[bs.index];
    if (bs.usedLifelines[type] || bs.answered) return;
    bs.usedLifelines[type] = true;
    this.renderBattleLifelines();
    this.sound.playTap();

    const panel = document.getElementById('battle-lifeline-panel');
    if (type === 'heaven') {
      panel.textContent = `天の声 ${item.hint || '選択肢のキーワードを丁寧に見比べよう。'}`;
      panel.classList.remove('hidden');
    } else if (type === 'dispel') {
      const btns = Array.from(document.querySelectorAll('#battle-options .choice-btn'));
      const wrongBtns = btns.filter(b => Number(b.dataset.index) !== item.answer);
      const cutCount = Math.max(1, Math.floor(wrongBtns.length / 2));
      wrongBtns.slice(0, cutCount).forEach(b => { b.disabled = true; b.classList.add('eliminated'); });
      panel.textContent = `幻払い 誤答の選択肢を ${cutCount} つ消し去った！`;
      panel.classList.remove('hidden');
    } else if (type === 'record') {
      const rates = item.rates || item.choices.map((_, i) => (i === item.answer ? 72 : 7));
      panel.innerHTML = rates.map((r, i) => `
        <div class="record-bar-row">
          <span>${i + 1}番</span>
          <div class="record-bar-track"><div class="record-bar-fill" style="width:${r}%"></div></div>
          <span>${r}%</span>
        </div>
      `).join('');
      panel.classList.remove('hidden');
    } else if (type === 'secret') {
      const charMeta = CHARACTERS.find(c => c.id === item.charId) || CHARACTERS[0];
      await this.playSpecialCutIn(charMeta, item);
      this.resolveBattleAnswer(item.answer);
    }
  }

  resolveBattleAnswer(chosenIdx) {
    const bs = this.battleState;
    if (bs.answered) return;
    bs.answered = true;
    const item = bs.items[bs.index];
    const correct = chosenIdx === item.answer;
    this.recordAttempt(item.id, correct);
    this.renderBattleLifelines();

    const btns = Array.from(document.querySelectorAll('#battle-options .choice-btn'));
    btns.forEach(b => {
      const idx = Number(b.dataset.index);
      b.disabled = true;
      if (idx === item.answer) { b.classList.add('correct'); b.textContent = `○ ${b.textContent}`; }
      else if (idx === chosenIdx) { b.classList.add('wrong'); b.textContent = `× ${b.textContent}`; }
    });

    if (correct) {
      this.sound.playCorrect();
      bs.correctCount += 1;
      bs.combo += 1;
      document.getElementById('battle-monster-hp-bar').style.width = '0%';
      const sprite = document.getElementById('battle-monster-img');
      sprite.classList.remove('hit');
      void sprite.offsetWidth;
      sprite.classList.add('hit');
      this.gainExp(25);
    } else {
      this.sound.playDamage();
      bs.combo = 0;
      bs.playerHp = Math.max(10, bs.playerHp - 20);
    }

    if (bs.kind === 'drill') {
      document.getElementById('battle-combo-badge').textContent = `${bs.combo} コンボ`;
    }
    const pPct = Math.max(0, Math.round((bs.playerHp / bs.maxHp) * 100));
    document.getElementById('battle-player-hp-bar').style.width = `${pPct}%`;
    document.getElementById('battle-player-hp-text').textContent = `HP ${bs.playerHp}`;

    const expEl = document.getElementById('battle-explanation');
    expEl.innerHTML = `<strong class="result-label ${correct ? 'ok' : 'ng'}">${correct ? '○ 正解！' : '× 不正解'}</strong><span></span>`;
    if (window.FX) { const cb = btns.find(b => b.classList.contains('correct')); correct ? FX.correct(cb) : FX.wrong(btns[chosenIdx]); }
    expEl.querySelector('span').textContent = item.explanation;
    expEl.classList.remove('hidden');
    expEl.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    document.getElementById('btn-battle-next').classList.remove('hidden');
  }

  async advanceBattle() {
    const bs = this.battleState;
    if (bs.index + 1 < bs.items.length) {
      bs.index += 1;
      this.renderBattleQuestion();
    } else {
      this.sound.playVictory();
      if (window.FX) FX.celebrate();
      if (bs.chapterId && (bs.kind === 'practice' || bs.kind === 'drill')) {
        this.save.cleared[bs.chapterId] = Object.assign({}, this.save.cleared[bs.chapterId], { [bs.kind]: true });
        writeSave(this.save);
      }
      await this.alertModal('決戦終了', `${bs.label} 完了！\n正答数 ${bs.correctCount} / ${bs.items.length}`);
      if (bs.kind === 'weak') {
        this.historyStack = ['screen-title'];
        this.navigateTo('screen-title');
        this.sound.startBgm('title');
      } else {
        this.openChapterSelect();
      }
    }
  }


  /* 賢者の書を閉じた状態に戻す（新しい問いでは最初から開かない） */
  closeLifelineMenus() {
    document.querySelectorAll('.lifeline-menu').forEach(m => m.classList.add('hidden'));
    document.querySelectorAll('.lifeline-toggle').forEach(t => {
      t.setAttribute('aria-expanded', 'false');
      t.classList.remove('open');
    });
  }

  /* 病魔登場アニメーション。暗転して病魔が大きく現れる。
     同じ病魔では一度だけ。タップで飛ばせる。動きを減らす設定では淡いフェードだけ */
  playEncounter(monMeta) {
    if (!monMeta || this._encounterPlaying || this._encounterSeen.has(monMeta.id)) return;
    this._encounterSeen.add(monMeta.id);
    const ov = this.encounterOverlay;
    if (!ov) return;
    this._encounterPlaying = true;
    document.getElementById('encounter-monster-name').textContent = monMeta.name;
    attachImageFallback(document.getElementById('encounter-monster-img'), `./assets/${monMeta.id}.webp`, monMeta.name, 'mon');
    this.sound.playDamage();
    if (window.FX) FX.encounter();
    ov.classList.remove('hidden', 'encounter-in', 'encounter-out');
    void ov.offsetWidth;
    ov.classList.add('encounter-in');
    const timers = [];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      ov.removeEventListener('pointerdown', finish);
      ov.classList.add('hidden');
      ov.classList.remove('encounter-in', 'encounter-out');
      this._encounterPlaying = false;
    };
    ov.addEventListener('pointerdown', finish);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    timers.push(setTimeout(() => ov.classList.add('encounter-out'), reduced ? 900 : 1750));
    timers.push(setTimeout(finish, reduced ? 1150 : 2100));
  }

  /* 5拍子必殺技カットイン */
  playSpecialCutIn(charMeta, item) {
    return new Promise(resolve => {
      const ov = this.specialOverlay;
      document.getElementById('special-move-name').textContent = (item && item.specialName) || charMeta.special;
      document.getElementById('special-line').textContent = (item && item.specialLine) || charMeta.line;
      attachImageFallback(
        document.getElementById('special-char-img'),
        `./assets/${charMeta.id}_serious.webp`,
        charMeta.name,
        'char'
      );

      this.sound.playSpecial();
      if (window.FX) FX.special();
      ov.classList.remove('hidden', 'beat-1', 'beat-2', 'beat-3', 'beat-4', 'beat-5');
      ov.classList.add('beat-1');

      /* 演出の途中でもタップで飛ばせる（最後まで入力を止めない） */
      const timers = [];
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        timers.forEach(clearTimeout);
        ov.removeEventListener('pointerdown', finish);
        ov.classList.add('hidden');
        ov.classList.remove('beat-1', 'beat-2', 'beat-3', 'beat-4', 'beat-5');
        resolve();
      };
      ov.addEventListener('pointerdown', finish);
      timers.push(setTimeout(() => ov.classList.add('beat-2'), 320));
      timers.push(setTimeout(() => ov.classList.add('beat-3'), 680));
      timers.push(setTimeout(() => ov.classList.add('beat-4'), 1120));
      timers.push(setTimeout(() => ov.classList.add('beat-5'), 1500));
      timers.push(setTimeout(finish, 2150));
    });
  }

  /* 図鑑 */
  openEncyclopedia() {
    this.navigateTo('screen-encyclopedia');
    this.renderEncyclopedia();
  }

  renderEncyclopedia() {
    const isChar = this.bookTab === 'char';
    document.getElementById('encyclopedia-title').textContent = isChar ? '登場人物図鑑' : '病魔図鑑';
    document.getElementById('tab-char-book').classList.toggle('active', isChar);
    document.getElementById('tab-mon-book').classList.toggle('active', !isChar);

    const grid = document.getElementById('encyclopedia-grid');
    grid.innerHTML = '';

    if (isChar) {
      CHARACTERS.forEach(c => {
        const card = document.createElement('div');
        card.className = 'dq-window book-card';
        card.innerHTML = `
          <img class="book-img book-img-char" alt="${c.name}" loading="lazy" decoding="async">
          <div>
            <span class="chapter-num">${c.chapter}</span>
            <h3 class="chapter-name">${c.name}</h3>
            <p class="chapter-domain">${c.role}／奥義 ${c.special}</p>
          </div>
          <div class="expr-switch">
            <button class="dq-btn dq-btn-sm active" data-expr="normal" type="button" aria-pressed="true">通常</button>
            <button class="dq-btn dq-btn-sm" data-expr="happy" type="button">笑顔</button>
            <button class="dq-btn dq-btn-sm" data-expr="serious" type="button">真剣</button>
          </div>
        `;
        const img = card.querySelector('.book-img');
        attachImageFallback(img, `./assets/${c.id}_normal.webp`, c.name, 'char');
        card.querySelectorAll('.expr-switch button').forEach(btn => {
          btn.addEventListener('click', () => {
            this.sound.playTap();
            card.querySelectorAll('.expr-switch button').forEach(b => {
              b.classList.toggle('active', b === btn);
              b.setAttribute('aria-pressed', String(b === btn));
            });
            attachImageFallback(img, `./assets/${c.id}_${btn.dataset.expr}.webp`, c.name, 'char');
          });
        });
        grid.appendChild(card);
      });
    } else {
      MONSTERS.forEach(m => {
        const card = document.createElement('div');
        card.className = 'dq-window book-card';
        card.innerHTML = `
          <img class="book-img book-img-mon" alt="${m.name}" loading="lazy" decoding="async">
          <div>
            <span class="chapter-num">第${m.ch}章</span>
            <h3 class="chapter-name">${m.name}</h3>
            <p class="chapter-domain">${m.desc}</p>
          </div>
        `;
        attachImageFallback(card.querySelector('.book-img'), `./assets/${m.id}.webp`, m.name, 'mon');
        grid.appendChild(card);
      });
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.pharmaApp = new PharmaChronicleApp();
});

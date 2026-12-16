"use strict";
/* ======== utils ======== */
const $ = s=>document.querySelector(s);
function esc(s){ return String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function kwHTML(s){ const p = String(s).split("　"); if(p.length<2) return "<b>"+esc(s)+"</b>"; return "<b>"+esc(p[0])+"</b><span class=\"kw-rel\">　"+esc(p.slice(1).join("　"))+"</span>"; }
function hashStr(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function mulberry(seed){ let a=seed>>>0; return function(){ a|=0; a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; }
function shuffle(arr, rnd){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
/* 表情バリエーション（smile/tense）を持つキャラのid。それ以外は従来画像にフォールバック */
const EXPR_IDS = {luffy:1, zoro:1, nami:1, usopp:1, sanji:1, chopper:1, robin:1, franky:1, brook:1, jinbe:1, vivi:1, law:1, marco:1, vegapunk:1, sabo:1, koby:1, garp:1, sengoku:1, rayleigh:1, shanks:1, katakuri:1, crocodile:1, doflamingo:1, kaido:1, blackbeard:1, buggy:1, yamato:1, ace:1, whitebeard:1, dragon:1, kid:1, killer:1, bonney:1, mihawk:1, hancock:1, kuma:1, moria:1, kuzan:1, sakazuki:1, borsalino:1, fujitora:1, smoker:1, tashigi:1, lucci:1, roger:1, bigmom:1, oden:1, carrot:1, perona:1, bonclay:1, corazon:1};
function charImg(c, expr){
  if(!c || !c.img) return "";
  if(expr && expr!=="normal"){
    const m = /^assets\/([a-z]+)\.webp$/.exec(c.img);
    if(m && EXPR_IDS[m[1]]) return "assets/"+m[1]+"_"+expr+".webp";
  }
  return c.img;
}
function portraitHTML(c, cls, expr){
  if(c.img) return '<img src="'+esc(charImg(c, expr))+'" alt="'+esc(c.name)+'のポートレート" loading="lazy" decoding="async">';
  return '<div class="'+(cls||'mono')+'" style="background:hsl('+c.hue+',45%,42%)">'+esc(c.mono)+'</div>';
}
/* ======== storage (mapquest_ prefix, fail-safe) ======== */
const LSKEY = "mapquest_save_v1";
let S = { story:{}, drill:{}, life:{}, pracLife:{}, set:{mode:"auto", bgm:false} };
function loadSave(){
  try{ const raw = localStorage.getItem(LSKEY); if(raw){ const p = JSON.parse(raw); if(p && typeof p==="object"){ S = Object.assign(S, p); S.set = Object.assign({mode:"auto",bgm:false}, p.set||{}); } } }catch(e){}
}
function save(){
  try{ localStorage.setItem(LSKEY, JSON.stringify(S)); }catch(e){}
}
loadSave();
/* ======== episodes ======== */
const EPS = []; const EP = {};
AREAS.forEach(A=>{
  const eps = [];
  A.chu.forEach((C,ci)=>{
    const blocks = C.sho.map((Sh,si)=>{
      const b = Sh.it.map((pair,ii)=>({t:1,ci:ci,si:si,ii:ii}));
      b.push({t:2,ci:ci,si:si,ii:-1});
      return b;
    });
    let cur = [], part = 1; const mine = [];
    const flush = ()=>{ if(cur.length){ mine.push({area:A.n, ci:ci, part:part++, qs:cur}); cur=[]; } };
    blocks.forEach(b=>{
      if(b.length>12){ flush(); for(let k=0;k<b.length;k+=12){ mine.push({area:A.n, ci:ci, part:part++, qs:b.slice(k,k+12)}); } }
      else if(cur.length + b.length > 12){ flush(); cur = b.slice(); }
      else cur = cur.concat(b);
    });
    flush();
    mine.forEach(m=>{ m.parts = part-1; eps.push(m); });
  });
  eps.forEach((e,i)=>{ e.idx=i; e.id="a"+A.n+"e"+(i+1); e.stage=Math.min(7, Math.floor(i*8/Math.max(1,eps.length))); EPS.push(e); EP[e.id]=e; });
});
const EPS_BY_AREA = {}; EPS.forEach(e=>{ (EPS_BY_AREA[e.area] = EPS_BY_AREA[e.area]||[]).push(e); });
/* ======== question factory ======== */
function qkey(area, ref){ return "a"+area+"c"+ref.ci+"s"+ref.si+"i"+ref.ii+"t"+ref.t; }
function srcLabel(area, ref){
  const A = AREA[area];
  let s = "出典 出題基準 大項目"+area+" 中項目"+(ref.ci+1)+" 小項目"+(ref.si+1);
  if(ref.t!==2) s += " 例示"+(ref.ii+1);
  return s;
}
function pickDistractors(pool, correct, n, rnd){
  const seen = new Set([correct]); const out = [];
  shuffle(pool, rnd).forEach(v=>{ if(out.length<n && !seen.has(v)){ seen.add(v); out.push(v); } });
  return out;
}
/* The guide's question prompt: phrasing rotates per question so it is not the same sentence every time */
const ASK1 = [
  "この例示に対応するキーワードの組は、どれだと思う？",
  "この例示の要点を表すキーワードの組は、どれかな？",
  "例示の内容とぴったり合うキーワードの組は、どれだと思う？"
];
const ASK3 = [
  "このキーワードに対応する例示は、どれだと思う？",
  "このキーワードが表す例示は、どれかな？",
  "キーワードの言葉と一番素直につながる例示は、どれだと思う？"
];
const ASK2 = [
  "小項目「{sho}」は、どの中項目に属すると思う？",
  "小項目「{sho}」の属する中項目は、どれかな？",
  "小項目「{sho}」は、どの中項目の仲間だと思う？"
];
function makeQ(area, ref){
  const A = AREA[area], C = A.chu[ref.ci], Sh = C.sho[ref.si];
  const rnd = mulberry(hashStr(qkey(area,ref)));
  const key = qkey(area, ref);
  let q = { key:key, area:area, ref:ref, t:ref.t, src:srcLabel(area,ref) };
  if(ref.t===1 || ref.t===3){
    const pair = Sh.it[ref.ii], ex = pair[0], kw = pair[1];
    q.ex = ex; q.kw = kw;
    if(ref.t===1){
      let pool = [];
      Sh.it.forEach((p,i)=>{ if(i!==ref.ii) pool.push(p[1]); });
      if(pool.length<3) C.sho.forEach((s2,si2)=>{ if(si2!==ref.si) s2.it.forEach(p=>pool.push(p[1])); });
      if(pool.length<3) A.chu.forEach((c2,ci2)=>{ if(ci2!==ref.ci) c2.sho.forEach(s2=>s2.it.forEach(p=>pool.push(p[1]))); });
      const ds = pickDistractors(pool, kw, 3, rnd);
      q.choices = shuffle([kw].concat(ds), rnd); q.ans = q.choices.indexOf(kw);
      q.ask = ASK1[hashStr(key+"ask") % ASK1.length];
      q.qlabel = "例示"; q.qtext = ex; q.qsub = "対応するキーワードの組を選んでください。";
      q.expl = "正解は「"+kw+"」です。この例示は、大項目"+area+"「"+A.t+"」の中項目「"+C.n+"」、小項目「"+Sh.n+"」に属します。キーワード「"+kw+"」が、この例示の要点を表します。";
      q.badge = "この例示は、中項目「"+C.n+"」の小項目「"+Sh.n+"」に出てくるものだよ。答えは言わないけど、見分け方のコツはこれ。キーワードの組は、例示の中で述べられている要素を、短い言葉に置き換えたものになっているはず。組の中に、例示と関係のない要素が混じっていないか、一つずつ照らし合わせてみて。";
    }else{
      let pool = [];
      Sh.it.forEach((p,i)=>{ if(i!==ref.ii) pool.push(p[0]); });
      if(pool.length<3) C.sho.forEach((s2,si2)=>{ if(si2!==ref.si) s2.it.forEach(p=>pool.push(p[0])); });
      if(pool.length<3) A.chu.forEach((c2,ci2)=>{ if(ci2!==ref.ci) c2.sho.forEach(s2=>s2.it.forEach(p=>pool.push(p[0]))); });
      const ds = pickDistractors(pool, ex, 3, rnd);
      q.choices = shuffle([ex].concat(ds), rnd); q.ans = q.choices.indexOf(ex);
      q.ask = ASK3[hashStr(key+"ask") % ASK3.length];
      q.qlabel = "キーワード"; q.qtext = kw; q.qsub = "対応する例示を選んでください。";
      q.expl = "正解はこの例示です。キーワード「"+kw+"」は、大項目"+area+"「"+A.t+"」の中項目「"+C.n+"」、小項目「"+Sh.n+"」の例示「"+ex+"」に対応します。";
      q.badge = "このキーワードは、中項目「"+C.n+"」の小項目「"+Sh.n+"」のものだよ。キーワードの中の言葉が、例示の文のどこに現れるか探してみて。言葉の対応が一番素直につながる例示が、探しているもののはずだ。";
    }
  }else{
    q.ask = ASK2[hashStr(key+"ask") % ASK2.length].replace("{sho}", Sh.n);
    q.qlabel = "小項目"; q.qtext = Sh.n; q.qsub = "属する中項目を選んでください。";
    let pool = A.chu.map(c=>c.n).filter(n=>n!==C.n);
    if(pool.length<3){
      AREAS.forEach(A2=>{ if(A2.subj===A.subj && A2.n!==A.n) A2.chu.forEach(c2=>pool.push(c2.n)); });
      if(pool.length<3) AREAS.forEach(A2=>{ if(A2.n!==A.n) A2.chu.forEach(c2=>pool.push(c2.n)); });
    }
    const ds = pickDistractors(pool, C.n, 3, rnd);
    q.choices = shuffle([C.n].concat(ds), rnd); q.ans = q.choices.indexOf(C.n);
    q.expl = "小項目「"+Sh.n+"」は、大項目"+area+"「"+A.t+"」の中項目「"+C.n+"」に属します。";
    q.badge = "答えは言わないけど、小項目「"+Sh.n+"」が扱っている内容を思い出してみて。大項目"+area+"「"+A.t+"」の中で、どのまとまりのテーマに一番近いか。それが見分け方だよ。";
  }
  /* audience numbers: correct is max, total 100 */
  const n = q.choices.length;
  const cw = 40 + Math.floor(rnd()*19); /* 40-58 */
  let rest = 100 - cw; const ws = [];
  for(let i=0;i<n-1;i++){ ws.push(0.6 + rnd()); }
  const wsum = ws.reduce((a,b)=>a+b,0);
  const others = ws.map(w=>Math.max(2, Math.round(rest*w/wsum)));
  let diff = 100 - cw - others.reduce((a,b)=>a+b,0);
  let gi = 0;
  while(diff!==0 && gi<50){ const i2 = gi%(n-1); const nv = others[i2] + (diff>0?1:-1); if(nv>=1 && nv<cw){ others[i2]=nv; diff += (diff>0?-1:1); } gi++; }
  q.aud = []; let oi = 0;
  for(let i=0;i<n;i++){ q.aud.push(i===q.ans ? cw : others[oi++]); }
  return q;
}
/* flat item list for drill */
const ALL_ITEMS = [];
AREAS.forEach(A=>A.chu.forEach((C,ci)=>C.sho.forEach((Sh,si)=>Sh.it.forEach((p,ii)=>ALL_ITEMS.push({area:A.n, ci:ci, si:si, ii:ii, ex:p[0], kw:p[1]})))));
"use strict";
/* ======== layout / display mode ======== */
function applyLayout(){
  const m = S.set.mode;
  let lay = "phone";
  if(m==="tablet") lay = "tablet";
  else if(m==="phone") lay = "phone";
  else lay = (window.innerWidth>=900 && window.innerWidth>window.innerHeight) || window.innerWidth>=1200 ? "tablet" : "phone";
  document.body.dataset.layout = lay;
}
window.addEventListener("resize", applyLayout);
/* ======== navigation ======== */
let stack = [{scr:"title"}];
let curTitle = "出題基準の探究者（シーカー）";
function setHeader(){
  $("#hdrTitle").textContent = curTitle;
  $("#btnBack").style.opacity = stack.length>1 ? "1" : ".55";
  const b = $("#btnBgm");
  b.textContent = S.set.bgm ? "♪ ON" : "♪ OFF";
  b.classList.toggle("on", !!S.set.bgm);
}
function render(){
  stopType();
  const top = stack[stack.length-1];
  const V = $("#view"); V.innerHTML = "";
  window.scrollTo(0,0);
  if(top.scr==="title"){ curTitle="出題基準の探究者"; V.appendChild(viewTitle()); }
  else if(top.scr==="areas"){ curTitle="エリア一覧（大項目21）"; V.appendChild(viewAreas()); }
  else if(top.scr==="episodes"){ const A=AREA[top.area]; curTitle="大項目"+A.n+" "+A.t; V.appendChild(viewEpisodes(A)); }
  else if(top.scr==="play"){ const ep=EP[top.ep]; curTitle="大項目"+ep.area+" 第"+(ep.idx+1)+"話"; V.appendChild(viewPlay(ep)); }
  else if(top.scr==="pracSetup"){ curTitle="演習モード"; V.appendChild(viewPracSetup()); }
  else if(top.scr==="prac"){ curTitle="演習モード"; V.appendChild(viewPrac()); }
  else if(top.scr==="drill"){ curTitle="ドリル（例示→キーワード）"; V.appendChild(viewDrill()); }
  else if(top.scr==="mindmap"){ curTitle="マインドマップ"; V.appendChild(viewMindmap()); }
  else if(top.scr==="cast"){ curTitle="CAST"; V.appendChild(viewCast()); }
  else if(top.scr==="settings"){ curTitle="設定"; V.appendChild(viewSettings()); }
  setHeader();
}
/* apple-design: 画面遷移の入場アニメーション（入力はロックしない） */
function adEnter(back){
  const V = $("#view");
  if(!V || !V.firstElementChild) return;
  V.classList.remove("ad-enter", "ad-enter-back");
  void V.offsetWidth;
  V.classList.add(back ? "ad-enter-back" : "ad-enter");
}
function go(scr, params, skipPush){
  stack.push(Object.assign({scr:scr}, params||{}));
  if(!skipPush){ try{ history.pushState({n:stack.length}, ""); }catch(e){} }
  render();
  adEnter(false);
}
function back(){
  if(stack.length<=1) return;
  stack.pop();
  render();
  adEnter(true);
}
window.addEventListener("popstate", ()=>{ if(stack.length>1){ stack.pop(); render(); adEnter(true); } });
$("#btnBack").addEventListener("click", ()=>{ try{ history.back(); }catch(e){ back(); } });
$("#btnList").addEventListener("click", ()=>{ closeOverlay(); if(stack[stack.length-1].scr!=="areas") go("areas"); });
$("#btnBgm").addEventListener("click", ()=>{ S.set.bgm = !S.set.bgm; save(); setHeader(); bgmApply(); });
/* ======== overlay ======== */
function openOverlay(html){
  const r = $("#overlayRoot");
  r.innerHTML = '<div class="overlay"><div class="sheet">'+html+'</div></div>';
  r.querySelector(".overlay").addEventListener("click", e=>{ if(e.target.classList.contains("overlay")) closeOverlay(); });
}
function closeOverlay(){ $("#overlayRoot").innerHTML = ""; }
/* ======== progress helpers ======== */
function epProg(ep){
  const st = S.story[ep.id];
  if(!st) return {done:false, answered:0, correct:0};
  const ans = st.ans||{};
  let correct = 0, answered = 0;
  Object.keys(ans).forEach(k=>{ answered++; if(ans[k].ok) correct++; });
  return { done: !!st.done, answered:answered, correct:correct };
}
function areaProg(n){
  const eps = EPS_BY_AREA[n]||[];
  let done = 0; eps.forEach(e=>{ if(epProg(e).done) done++; });
  return { done:done, total:eps.length };
}
/* ======== title ======== */
function viewTitle(){
  const el = document.createElement("div");
  let cleared = 0; EPS.forEach(e=>{ if(epProg(e).done) cleared++; });
  const missions = AREAS.reduce((s,A)=>s+A.chu.length,0);
  const totalQ = EPS.reduce((s,e)=>s+e.qs.length,0);
  const netNodes = [[310,84,0],[905,96,2],[205,306,1],[1015,322,4],[430,566,3],[782,584,6],[1062,545,5]];
  const net =
  '<svg class="mapnet" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
    '<g stroke="#8fa5c9" stroke-width="1.5" fill="none">'+
    '<path d="M600 130 L310 84 M600 130 L905 96 M600 130 L600 372 M600 372 L205 306 M600 372 L1015 322 M600 372 L430 566 M600 372 L782 584 M310 84 L205 306 M905 96 L1015 322 M1015 322 L1062 545 M430 566 L782 584"/>'+
    '</g>'+
    '<circle cx="600" cy="130" r="9" fill="#d9a441"/><circle cx="600" cy="372" r="7" fill="#d9a441"/>'+
    netNodes.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="'+SUBJ[p[2]].c+'"/>').join("")+
  '</svg>';
  const lineup = [26,7,1,6,27,0,5,3,4,2,19];
  const lineupCls = ["edge","far","mid","near","near","hero","near","near","mid","far","edge"];
  const party =
  '<div class="party party11" role="group" aria-label="麦わらの一味と案内役たち">'+
    lineup.map((ci,i)=>{
      const c = CAST[ci];
      const SHORT = {yamato:"ヤマト",franky:"フランキー",zoro:"ゾロ",robin:"ロビン",ace:"エース",luffy:"ルフィ",chopper:"チョッパー",usopp:"ウソップ",sanji:"サンジ",nami:"ナミ",shanks:"シャンクス"}; const nm = esc(SHORT[c.id] || c.name);
      return '<figure class="pchar '+lineupCls[i]+'"><span class="pimg"><img src="'+c.img+'" alt="'+esc(c.name)+'"></span><figcaption>'+nm+'</figcaption></figure>';
    }).join("")+
  '</div>';
  el.innerHTML =
  '<div id="titleScr">'+ net +
    '<div class="thero">'+
    '<div class="tbox">'+
      '<div class="ruby">GRAND LINE</div>'+
      '<div class="logo">出題基準の探究者<span class="logoSub">（シーカー）</span></div>'+
      '<div class="trule"></div>'+
      '<div class="tsub">出題基準の21の島々を巡る、航海とミッションの学習ゲーム</div>'+
      '<div class="tstats">'+
        '<div class="tstat"><div class="n">'+AREAS.length+'</div><div class="l">エリア</div></div>'+
        '<div class="tstat"><div class="n">'+missions+'</div><div class="l">ミッション</div></div>'+
        '<div class="tstat"><div class="n">'+EPS.length+'</div><div class="l">ストーリー</div></div>'+
        '<div class="tstat"><div class="n">'+totalQ.toLocaleString("ja-JP")+'</div><div class="l">問題</div></div>'+
      '</div>'+
    '</div>'+
    party +
    '<div class="tmenu">'+
      '<div class="tmodes">'+
        '<button class="btn primary mode" data-go="areas"><span class="mt">物語モード</span><span class="ms">21エリアを巡るミッション</span></button>'+
        '<button class="btn mode prac" data-go="pracSetup"><span class="mt">演習モード</span><span class="ms">エリアを選んで問題演習</span></button>'+
      '</div>'+
      '<div class="tsubmenu">'+
        '<button class="btn" data-go="mindmap">マインドマップ</button>'+
        '<button class="btn" data-go="drill">ドリル（全962枚）</button>'+
        '<button class="btn" data-go="cast">CAST</button>'+
        '<button class="btn" data-go="settings">設定</button>'+
      '</div>'+
    '</div>'+
    '<div class="tprog">クリアした話 '+cleared+' / '+EPS.length+'話 ・ ドリルで「覚えた」 '+Object.keys(S.drill).filter(k=>S.drill[k]===1).length+' / '+ALL_ITEMS.length+'枚</div>'+
    '</div>'+
  '</div>';
  el.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click", ()=>go(b.dataset.go)));
  return el;
}
/* ======== areas ======== */
function viewAreas(){
  const el = document.createElement("div"); el.className = "wrap";
  let h = '<h2 class="sec">エリア一覧</h2><p class="muted" style="margin-top:-6px">大項目がエリア、中項目がミッション。ロックはなく、どのエリアからでも始められます。</p><div style="margin-bottom:12px"><button class="btn" id="btnAreasMap">マインドマップで全体を見る</button></div><div class="agrid">';
  AREAS.forEach(A=>{
    const g = GUIDE[A.n], p = areaProg(A.n), col = SUBJ[A.subj].c;
    const nq = A.chu.reduce((s,C)=>s + C.sho.reduce((s2,Sh)=>s2+Sh.it.length,0), 0);
    h += '<button class="acard" data-area="'+A.n+'"><div class="band" style="background:'+col+'"></div><div class="in">'+
      '<div class="pthumb">'+portraitHTML(g)+'</div>'+
      '<div style="flex:1; min-width:0"><div class="no">大項目'+A.n+' ・ '+esc(SUBJ[A.subj].n)+'</div>'+
      '<div class="ti">'+esc(A.t)+'</div>'+
      '<div class="meta">案内役 '+esc(g.name)+'<br>ミッション '+A.chu.length+' ・ 例示 '+nq+'件 ・ 話 '+p.total+'<br>クリア '+p.done+' / '+p.total+'話</div>'+
      '<div class="pbar"><i style="width:'+(p.total? Math.round(p.done/p.total*100):0)+'%; background:'+col+'"></i></div>'+
      '</div></div></button>';
  });
  h += '</div>';
  el.innerHTML = h;
  el.querySelector("#btnAreasMap").addEventListener("click", ()=>{ MM.tab="all"; go("mindmap"); });
  el.querySelectorAll("[data-area]").forEach(b=>b.addEventListener("click", ()=>go("episodes", {area:+b.dataset.area})));
  return el;
}
/* ======== episodes ======== */
function viewEpisodes(A){
  const el = document.createElement("div"); el.className = "wrap";
  const g = GUIDE[A.n], col = SUBJ[A.subj].c, eps = EPS_BY_AREA[A.n]||[];
  let h = '<div class="ephead"><div class="pthumb" style="border-color:'+col+'">'+portraitHTML(g)+'</div>'+
    '<div><div class="no" style="font-size:12px; font-weight:900; color:var(--muted)">大項目'+A.n+' ・ '+esc(SUBJ[A.subj].n)+'</div>'+
    '<h2 class="sec" style="margin:2px 0 4px">'+esc(A.t)+'</h2>'+
    '<div class="muted" style="font-size:13px">案内役 '+esc(g.name)+' ／ 全'+eps.length+'話</div></div></div>';
  h += '<div style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap">'+
    (A.n>1 ? '<button class="btn" data-navarea="'+(A.n-1)+'">‹ 前のエリア</button>' : '')+
    (A.n<21 ? '<button class="btn" data-navarea="'+(A.n+1)+'">次のエリア ›</button>' : '')+
    '<button class="btn" data-areamap="1">このエリアのマップ</button></div><div class="eplist">';
  eps.forEach(ep=>{
    const C = A.chu[ep.ci], p = epProg(ep);
    const stCls = p.done ? "clear" : (p.answered>0 ? "mid" : "none");
    const stTxt = p.done ? "クリア" : (p.answered>0 ? "途中 "+p.answered+"/"+ep.qs.length+"問" : "未挑戦");
    h += '<button class="epcard" data-ep="'+ep.id+'"><div class="eno">第'+(ep.idx+1)+'話</div>'+
      '<div style="min-width:0"><div class="eti">'+esc(C.n)+(ep.parts>1 ? '（'+ep.part+'/'+ep.parts+'）' : '')+'</div>'+
      '<div class="eme">'+ep.qs.length+'問'+(p.answered? ' ・ 正解 '+p.correct+'問' : '')+'</div></div>'+
      '<div class="st '+stCls+'">'+stTxt+'</div></button>';
  });
  h += '</div>';
  el.innerHTML = h;
  el.querySelectorAll("[data-ep]").forEach(b=>b.addEventListener("click", ()=>startEpisode(b.dataset.ep)));
  el.querySelectorAll("[data-areamap]").forEach(b=>b.addEventListener("click", ()=>{ MM.tab="area"; MM.area=A.n; go("mindmap"); }));
  el.querySelectorAll("[data-navarea]").forEach(b=>b.addEventListener("click", ()=>{ stack[stack.length-1] = {scr:"episodes", area:+b.dataset.navarea}; render(); }));
  return el;
}
function startEpisode(epid){
  const st = S.story[epid];
  if(st && !st.done && (st.pos||0)>0 && (st.ans && Object.keys(st.ans).length)){
    openOverlay('<h3>続きがあります</h3><p class="muted">この話は途中まで進んでいます。どこから始めますか。</p>'+
      '<div style="display:grid; gap:10px"><button class="btn primary" id="ovResume">続きから始める</button>'+
      '<button class="btn" id="ovRestart">最初から始める</button>'+
      '<button class="btn ghost" id="ovClose">閉じる</button></div>');
    $("#ovResume").addEventListener("click", ()=>{ closeOverlay(); go("play", {ep:epid, resume:true}); });
    $("#ovRestart").addEventListener("click", ()=>{ delete S.story[epid]; save(); closeOverlay(); go("play", {ep:epid}); });
    $("#ovClose").addEventListener("click", closeOverlay);
  }else{
    go("play", {ep:epid});
  }
}
/* ======== cast ======== */
function castGuideLabel(c){
  if(c.id==="luffy") return "全体の案内役";
  const A = AREA[c.guide];
  return A ? ("大項目"+A.n+"「"+A.t+"」の案内役") : "";
}
function openCastDetail(idx){
  const c = CAST[idx]; if(!c) return;
  const label = castGuideLabel(c);
  const row = (k,v)=>'<div class="cdet-row"><div class="k">'+k+'</div><div class="v">'+esc(v)+'</div></div>';
  openOverlay(
    '<div class="cdet-head"><div class="pthumb">'+portraitHTML(c)+'</div>'+
    '<div style="min-width:0"><div class="cdet-name">'+esc(c.name)+'</div>'+
    (label ? '<span class="cdet-badge'+(c.guide===0?'':' sub')+'">'+esc(label)+'</span>' : '')+
    '</div></div>'+
    '<div class="cdet-rows">'+
    row("特徴・立場", c.role)+
    row("年齢", c.age)+
    row("所属", c.org)+
    row("解説", c.desc)+
    row("初登場", c.first)+
    '</div>'+
    '<button class="btn primary cdet-close" id="cdetClose">閉じる</button>'
  );
  const b = document.getElementById("cdetClose");
  if(b) b.addEventListener("click", closeOverlay);
}
function viewCast(){
  const el = document.createElement("div"); el.className = "wrap";
  let h = '<h2 class="sec">CAST</h2>'+
    '<p class="csub">全'+CAST.length+'人。全体の案内役と、各エリア（大項目）の案内役もここに並びます。カードを押すと詳しいプロフィールが開きます。</p>'+
    '<div class="cgrid">';
  CAST.forEach((c,i)=>{
    const label = castGuideLabel(c);
    h += '<button class="ccard" data-cast="'+i+'"><div class="pthumb">'+portraitHTML(c)+'</div>'+
      '<div class="cbody"><div class="cnm">'+esc(c.name)+'</div>'+
      (label ? '<span class="cbadge'+(c.guide===0?'':' sub')+'">'+esc(label)+'</span>' : '')+
      '<div class="crole">'+esc(c.role)+'</div>'+
      '<div class="cmeta">年齢 '+esc(c.age)+'／'+esc(c.org)+'</div></div>'+
      '<div class="cgo">›</div></button>';
  });
  h += '</div>';
  el.innerHTML = h;
  el.querySelectorAll("[data-cast]").forEach(b=>b.addEventListener("click", ()=>openCastDetail(+b.dataset.cast)));
  return el;
}
/* ======== mindmap ======== */
let MM = { tab:"all", area:1 };
function mmAreaCounts(A){
  let sho = 0, items = 0;
  A.chu.forEach(C=>{ sho += C.sho.length; C.sho.forEach(Sh=>{ items += Sh.it.length; }); });
  return { chu:A.chu.length, sho:sho, items:items };
}
function mmLegend(){
  return '<div class="mm-legend"><span style="font-weight:900">科目の色</span>' + SUBJ.map(s=>'<span><span class="sw" style="background:'+s.c+'"></span>'+esc(s.n)+'</span>').join("") + '</div>';
}
function mmTreeOverview(){
  let totC = 0, totS = 0, totI = 0;
  AREAS.forEach(A=>{ const c = mmAreaCounts(A); totC += c.chu; totS += c.sho; totI += c.items; });
  let h = '<div class="mm-tree"><div class="mm-node fill mmw0" style="background:#1c2945; border-color:#1c2945"><span class="mm-nb"><span class="t">出題基準</span><span class="s">大項目'+AREAS.length+' ・ 中項目'+totC+' ・ 小項目'+totS+' ・ 例示'+totI+'</span></span></div>';
  h += '<div class="mm-kids">';
  SUBJ.forEach((sj,si)=>{
    const areas = AREAS.filter(A=>A.subj===si);
    if(!areas.length) return;
    h += '<div class="mm-row" style="--bc:'+sj.c+'"><button class="mm-node fill mmw1" style="background:'+sj.c+'; border-color:'+sj.c+'" data-toggle aria-expanded="true"><span class="mm-nb"><span class="t">'+esc(sj.n)+'</span><span class="s">大項目'+areas[0].n+'〜'+areas[areas.length-1].n+' ・ '+areas.length+'エリア</span></span><span class="mm-chev">▾</span></button>';
    h += '<div class="mm-kids" style="--bc:'+sj.c+'">';
    areas.forEach(A=>{
      const c = mmAreaCounts(A), p = areaProg(A.n);
      h += '<div class="mm-row" style="--bc:'+sj.c+'"><button class="mm-node line mmw2" style="border-color:'+sj.c+'" data-marea="'+A.n+'"><span class="mm-nb"><span class="t"><span class="mm-dno">大項目'+A.n+'</span>'+esc(A.t)+'</span><span class="s">中項目'+c.chu+' ・ 例示'+c.items+'件 ／ クリア '+p.done+' / '+p.total+'話</span><span class="pbar"><i style="width:'+(p.total? Math.round(p.done/p.total*100):0)+'%; background:'+sj.c+'"></i></span></span><span class="mm-chev" style="color:'+sj.c+'">›</span></button></div>';
    });
    h += '</div></div>';
  });
  h += '</div></div>';
  return h;
}
function mmTreeArea(){
  const A = AREA[MM.area], col = SUBJ[A.subj].c, g = GUIDE[A.n], cnt = mmAreaCounts(A), p = areaProg(A.n);
  let h = '<div class="mm-tree"><div class="mm-node fill mmw0" style="background:'+col+'; border-color:'+col+'"><span class="mm-nb"><span class="t"><span class="mm-dno">大項目'+A.n+' ・ '+esc(SUBJ[A.subj].n)+'</span>'+esc(A.t)+'</span><span class="s">案内役 '+esc(g.name)+' ／ 中項目'+cnt.chu+' ・ 小項目'+cnt.sho+' ・ 例示'+cnt.items+'件 ／ クリア '+p.done+' / '+p.total+'話</span></span></div>';
  h += '<div class="mm-kids" style="--bc:'+col+'">';
  A.chu.forEach((C,ci)=>{
    const cItems = C.sho.reduce((s,Sh)=>s+Sh.it.length,0);
    h += '<div class="mm-row" style="--bc:'+col+'"><button class="mm-node line mmw1" style="border-color:'+col+'" data-toggle aria-expanded="true"><span class="mm-nb"><span class="t">'+esc(C.n)+'</span><span class="s">小項目'+C.sho.length+' ・ 例示'+cItems+'件</span></span><span class="mm-chev">▾</span></button>';
    h += '<div class="mm-kids" style="--bc:'+col+'">';
    C.sho.forEach((Sh,si)=>{
      let known = 0;
      Sh.it.forEach((pr,ii)=>{ if(S.drill["d"+A.n+"_"+ci+"_"+si+"_"+ii]===1) known++; });
      h += '<div class="mm-row" style="--bc:'+col+'"><button class="mm-node leaf mmw2" data-sho="'+ci+','+si+'"><span class="mm-nb"><span class="t">'+esc(Sh.n)+'</span><span class="s">例示'+Sh.it.length+'件'+(known? ' ・ ドリルで覚えた '+known+'件' : '')+'</span></span><span class="mm-chev" style="color:'+col+'">›</span></button></div>';
    });
    h += '</div></div>';
  });
  h += '</div></div>';
  return h;
}
function viewMindmap(){
  const el = document.createElement("div"); el.className = "wrap";
  let h = '<h2 class="sec">マインドマップ</h2>' +
    '<p class="muted" style="margin-top:-6px">出題基準の階層をそのまま地図にしたもの。全体マップで科目と大項目のつながりを見て、エリア別マップで中項目・小項目までたどれる。小項目を選ぶと、その例示とキーワードが開く。</p>' +
    '<div class="mm-tabs"><button class="btn" data-mmtab="all">全体マップ</button><button class="btn" data-mmtab="area">エリア別マップ</button></div>' +
    mmLegend();
  if(MM.tab==="all"){
    h += '<p class="smallnote" style="margin:0 0 12px">科目の枝はタップで開閉できる。大項目を選ぶと、そのエリアのマップへ進む。</p>' + mmTreeOverview();
  }else{
    h += '<div class="mm-areapick">' + AREAS.map(A=>'<button class="mm-pick'+(A.n===MM.area?' on':'')+'" data-pick="'+A.n+'"><i style="background:'+SUBJ[A.subj].c+'"></i>'+A.n+' '+esc(A.t)+'</button>').join("") + '</div>';
    h += '<p class="smallnote" style="margin:0 0 12px">中項目の枝はタップで開閉できる。小項目を選ぶと例示とキーワードが開く。</p>' + mmTreeArea();
  }
  el.innerHTML = h;
  el.querySelectorAll("[data-mmtab]").forEach(b=>{ b.classList.toggle("primary", MM.tab===b.dataset.mmtab); b.addEventListener("click", ()=>{ MM.tab = b.dataset.mmtab; render(); }); });
  el.querySelectorAll("[data-pick]").forEach(b=>b.addEventListener("click", ()=>{ MM.area = +b.dataset.pick; render(); }));
  el.querySelectorAll("[data-marea]").forEach(b=>b.addEventListener("click", ()=>{ MM.tab = "area"; MM.area = +b.dataset.marea; render(); }));
  el.querySelectorAll("[data-sho]").forEach(b=>b.addEventListener("click", ()=>{ const v = b.dataset.sho.split(","); openShoDetail(MM.area, +v[0], +v[1]); }));
  el.querySelectorAll("[data-toggle]").forEach(b=>b.addEventListener("click", ()=>{
    const row = b.closest(".mm-row"); if(!row) return;
    const kids = row.querySelector(":scope > .mm-kids"); if(!kids) return;
    const off = kids.classList.toggle("off");
    b.setAttribute("aria-expanded", off ? "false" : "true");
    const cv = b.querySelector(".mm-chev"); if(cv) cv.textContent = off ? "▸" : "▾";
  }));
  return el;
}
function openShoDetail(areaN, ci, si){
  const A = AREA[areaN], C = A.chu[ci], Sh = C.sho[si], col = SUBJ[A.subj].c;
  let h = '<div class="mm-crumb">大項目'+areaN+'「'+esc(A.t)+'」 › 中項目「'+esc(C.n)+'」</div>' +
    '<h3 style="margin-top:4px">'+esc(Sh.n)+'</h3>' +
    '<p class="smallnote" style="margin-top:-6px">例示'+Sh.it.length+'件。例示の下にキーワードを置く、冊子版の小項目マップと同じ並び。キーワードは、太字が中心語、細字が関連語。</p>';
  Sh.it.forEach((pr,i)=>{
    h += '<div class="mm-item"><div class="mm-ex"><span class="mm-exno" style="background:'+col+'">'+(i+1)+'</span>'+esc(pr[0])+'</div><div class="mm-kw">'+kwHTML(pr[1])+'</div></div>';
  });
  h += '<div class="src">出典 出題基準 大項目'+areaN+' 中項目'+(ci+1)+' 小項目'+(si+1)+'</div>' +
    '<div style="display:grid; gap:10px; margin-top:14px"><button class="btn primary" id="shoStart">この中項目の話を始める</button><button class="btn" id="shoList">大項目'+areaN+'の話の一覧</button><button class="btn ghost" id="shoClose">閉じる</button></div>';
  openOverlay(h);
  $("#shoClose").addEventListener("click", closeOverlay);
  $("#shoList").addEventListener("click", ()=>{ closeOverlay(); go("episodes", {area:areaN}); });
  $("#shoStart").addEventListener("click", ()=>{ closeOverlay(); const ep = (EPS_BY_AREA[areaN]||[]).find(e=>e.ci===ci); if(ep) startEpisode(ep.id); });
}
/* ======== settings ======== */
function viewSettings(){
  const el = document.createElement("div"); el.className = "wrap";
  el.innerHTML = '<h2 class="sec">設定</h2>'+
   '<div class="setrow"><div class="st-t">表示モード</div><div class="seg">'+
     '<button class="btn" data-mode="auto">自動</button>'+
     '<button class="btn" data-mode="phone">スマホ表示</button>'+
     '<button class="btn" data-mode="tablet">タブレット表示</button></div>'+
     '<p class="smallnote">自動では、画面の幅と向きで切り替えます。選んだ表示は保存されます。</p></div>'+
   '<div class="setrow"><div class="st-t">BGM</div><div class="seg">'+
     '<button class="btn" data-bgm="1">オン</button><button class="btn" data-bgm="0">オフ</button></div>'+
     '<p class="smallnote">右上のボタンでも切り替えられます。</p></div>'+
   '<div class="setrow"><div class="st-t">進捗のリセット</div>'+
     '<p class="smallnote" style="margin-top:0">話の進捗、ドリルの自己判定、助け舟の使用状況を全て消します。</p>'+
     '<div id="resetZone"><button class="btn danger" id="btnReset">進捗をリセットする</button></div></div>';
  const sync = ()=>{
    el.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("on", S.set.mode===b.dataset.mode));
    el.querySelectorAll("[data-bgm]").forEach(b=>b.classList.toggle("on", (S.set.bgm? "1":"0")===b.dataset.bgm));
  };
  sync();
  el.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click", ()=>{ S.set.mode=b.dataset.mode; save(); applyLayout(); sync(); }));
  el.querySelectorAll("[data-bgm]").forEach(b=>b.addEventListener("click", ()=>{ S.set.bgm = b.dataset.bgm==="1"; save(); setHeader(); bgmApply(); sync(); }));
  el.querySelector("#btnReset").addEventListener("click", ()=>{
    $("#resetZone").innerHTML = '<p style="font-weight:900; color:var(--bad)">本当に全ての進捗を消しますか。</p><div style="display:flex; gap:8px; flex-wrap:wrap"><button class="btn danger" id="btnResetYes">消す</button><button class="btn" id="btnResetNo">やめる</button></div>';
    $("#btnResetYes").addEventListener("click", ()=>{ S.story={}; S.drill={}; S.life={}; S.pracLife={}; save(); go("title", {}, true); stack=[{scr:"title"}]; render(); });
    $("#btnResetNo").addEventListener("click", render);
  });
  return el;
}
"use strict";
/* ======== typewriter ======== */
let TW = null;
function stopType(){ if(TW){ TW.dead = true; if(TW.timer) clearTimeout(TW.timer); TW = null; } }
function typeInto(el, text){
  stopType();
  const tw = { timer:null, dead:false, typing:true, finish:null };
  TW = tw;
  if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    el.textContent = text; tw.typing = false;
    tw.finish = ()=>{ el.textContent = text; tw.typing = false; };
    return tw;
  }
  let i = 0; el.textContent = "";
  const step = ()=>{
    if(tw.dead) return;
    if(i>=text.length){ tw.typing=false; tw.timer=null; return; }
    const ch = text[i++]; el.textContent += ch;
    let d = 45;
    if("、。！？".indexOf(ch)>=0) d += 280; else if(ch==="…"||ch==="ー") d += 120;
    tw.timer = setTimeout(step, d);
  };
  step();
  tw.finish = ()=>{ if(tw.dead) return; if(tw.timer) clearTimeout(tw.timer); tw.timer=null; el.textContent = text; tw.typing = false; };
  return tw;
}
/* ======== lifelines ======== */
function lifeStore(scopeKey){
  const bag = scopeKey.charAt(0)==="p" ? S.pracLife : S.life;
  if(!bag[scopeKey]) bag[scopeKey] = {badge:0, lens:0, pred:0};
  return bag[scopeKey];
}
/* ======== shared question UI ======== */
function questionUI(box, q, ctx){
  /* ctx: {asker|null, scopeKey, preset:{ok,life}|null, onNext:fn, nextLabel} */
  const A = AREA[q.area], guide = GUIDE[q.area];
  let answered = !!ctx.preset;
  let lifeThisQ = ctx.preset ? !!ctx.preset.life : false;
  let hidden = new Set();
  let h = "";
  if(ctx.asker){
    h += '<div class="askline"><div class="mini">'+portraitHTML(ctx.asker)+'</div><div class="bub"><b>'+esc(ctx.asker.name)+'</b><br>'+esc(q.ask)+'</div></div>';
  }
  h += '<div class="qcard"><div class="qlabel">'+esc(q.qlabel)+'（大項目'+q.area+' '+esc(A.t)+'）</div>'+
       '<div class="qtext">'+(q.t===3 ? kwHTML(q.qtext) : esc(q.qtext))+'</div><div class="qsub">'+esc(q.qsub)+'</div>'+
       '<div class="src">'+esc(q.src)+'</div></div>';
  h += '<div class="choices">';
  q.choices.forEach((c,i)=>{ h += '<button class="choice" data-ci="'+i+'"><span class="cn">'+(i+1)+'</span><span>'+kwHTML(c)+'</span></button>'; });
  h += '</div><div id="qAfter"></div>';
  if(!answered) h += '<button class="btn toolbtn" id="btnTools">助け舟を開く</button>';
  box.innerHTML = h;
  const after = box.querySelector("#qAfter");
  const choiceBtns = Array.prototype.slice.call(box.querySelectorAll(".choice"));
  function paintAnswered(ok){
    choiceBtns.forEach((b,i)=>{
      b.disabled = true;
      if(i===q.ans) b.classList.add("right");
      else if(ctx.preset && false) {}
    });
  }
  function showResult(ok, picked){
    choiceBtns.forEach((b,i)=>{
      b.disabled = true;
      if(i===q.ans) b.classList.add("right");
      else if(i===picked && !ok) b.classList.add("wrong");
      else if(i!==q.ans) b.classList.add("dim");
    });
    let r = '<div class="verdict '+(ok?"ok":"ng")+'">'+(ok?"正解":"不正解")+'</div>';
    if(ctx.reaction){
      const D = DLG[q.area];
      const pool = ok ? D.ok.concat(OK_EXTRA[q.area]||[]) : D.ng.concat(NG_EXTRA[q.area]||[]);
      const line = pool[hashStr(q.key+"r") % pool.length];
      const rspk = line[0]==="C" ? LEAD : (CAST_BY_ID[line[0]] || guide);
      r += '<div class="react"><div class="mini" style="flex:0 0 46px; width:46px; height:46px; border-radius:50%; overflow:hidden; border:2px solid var(--line); position:relative; background:var(--panel2)">'+portraitHTML(rspk, null, ok ? "smile" : "tense")+'</div><div class="bub"><b>'+esc(rspk.name)+'</b><br>'+esc(line[1])+'</div></div>';
    }
    r += '<div class="expl"><div class="et">解説'+(lifeThisQ?' <span class="tag-life">助け舟使用</span>':'')+'</div>'+esc(q.expl)+'<div class="src">'+esc(q.src)+'</div></div>';
    r += '<div class="qnav"><button class="btn primary" id="btnNext">'+esc(ctx.nextLabel||"次へ")+'</button></div>';
    after.innerHTML = r;
    after.querySelector("#btnNext").addEventListener("click", ()=>ctx.onNext({ok:ok, life:lifeThisQ}));
  }
  if(answered){
    choiceBtns.forEach((b,i)=>{ b.disabled = true; if(i===q.ans) b.classList.add("right"); else b.classList.add("dim"); });
    showResult(ctx.preset.ok, -1);
  }else{
    choiceBtns.forEach(b=>b.addEventListener("click", ()=>{
      if(answered) return;
      answered = true;
      const picked = +b.dataset.ci;
      const ok = picked===q.ans;
      const tb = box.querySelector("#btnTools"); if(tb) tb.remove();
      showResult(ok, picked);
    }));
    const tb = box.querySelector("#btnTools");
    if(tb) tb.addEventListener("click", ()=>openToolbox());
  }
  function openToolbox(){
    const store = lifeStore(ctx.scopeKey);
    const lensNG = q.choices.length<=2;
    openOverlay('<h3>航海の助け舟</h3>'+
      '<button class="lifeitem" id="lfBadge" '+(store.badge?"disabled":"")+'>'+
        '<div class="lt">電伝虫'+(store.badge?'（使用済み）':'')+'</div><div class="ld">ルフィに電伝虫で相談する。答えは教えず、属する中項目・小項目と、見分ける考え方だけを返してくれる。</div></button>'+
      '<button class="lifeitem" id="lfLens" '+((store.lens||lensNG)?"disabled":"")+'>'+
        '<div class="lt">記録指針（ログポース）'+(store.lens?'（使用済み）':'')+'</div><div class="ld">'+(lensNG?'選択肢が2つの問題では使えません。':'誤りの選択肢を半分隠す。正答は必ず残る。')+'</div></button>'+
      '<button class="lifeitem" id="lfPred" '+(store.pred?"disabled":"")+'>'+
        '<div class="lt">見聞色の覇気'+(store.pred?'（使用済み）':'')+'</div><div class="ld">見聞色の使い手が、選択肢ごとの選ばれやすさを棒グラフで示す。</div></button>'+
      '<button class="btn ghost" id="lfClose" style="width:100%">閉じる</button>'+
      '<p class="smallnote">助け舟はエリアごとに各1回まで。使った問題は復習リストで印が付きます。</p>');
    $("#lfClose").addEventListener("click", closeOverlay);
    const b1 = $("#lfBadge"); if(b1 && !store.badge) b1.addEventListener("click", ()=>{
      store.badge = 1; lifeThisQ = true; save();
      openOverlay('<h3>電伝虫</h3><div class="askline"><div class="mini">'+portraitHTML(LEAD)+'</div><div class="bub"><b>モンキー・D・ルフィ</b><br>'+esc(q.badge)+'</div></div><button class="btn primary" id="lfOk" style="width:100%">閉じる</button>');
      $("#lfOk").addEventListener("click", closeOverlay);
    });
    const b2 = $("#lfLens"); if(b2 && !store.lens && !lensNG) b2.addEventListener("click", ()=>{
      store.lens = 1; lifeThisQ = true; save();
      const wrongIdx = q.choices.map((c,i)=>i).filter(i=>i!==q.ans);
      const rnd = mulberry(hashStr(q.key+"lens"));
      const hideN = Math.ceil(wrongIdx.length/2);
      shuffle(wrongIdx, rnd).slice(0, hideN).forEach(i=>{ hidden.add(i); choiceBtns[i].classList.add("hidden-choice"); choiceBtns[i].disabled = true; });
      closeOverlay();
    });
    const b3 = $("#lfPred"); if(b3 && !store.pred) b3.addEventListener("click", ()=>{
      store.pred = 1; lifeThisQ = true; save();
      const advs = [["fujitora", "心の目で見れば、どの選択肢に目が集まるか、おのずと浮かんでくる。"], ["katakuri", "少し先の未来は見えている。選ばれやすさの流れは、こんなところだ。"], ["mihawk", "鷹の目で見れば、群れの動きは一目瞭然だ。"]];
      const adv = advs[hashStr(q.key+"pred") % advs.length];
      const advC = CAST_BY_ID[adv[0]];
      let bars = '<h3>見聞色の覇気</h3><div class="askline"><div class="mini">'+portraitHTML(advC)+'</div><div class="bub"><b>'+esc(advC.name)+'</b><br>'+esc(adv[1])+'</div></div>';
      q.choices.forEach((c,i)=>{
        bars += '<div class="audbar"><span class="al">'+(i+1)+'</span><div class="tr"><div class="fl" style="width:'+q.aud[i]+'%; background:var(--accent)"></div></div><span class="av">'+q.aud[i]+'%</span></div>';
      });
      bars += '<p class="smallnote">※ この数字は演出であり、実際の統計ではありません。</p><button class="btn primary" id="lfOk2" style="width:100%">閉じる</button>';
      openOverlay(bars);
      $("#lfOk2").addEventListener("click", closeOverlay);
    });
  }
}
/* ======== story player ======== */
/* Conan's lines for middle episodes: picked per episode so his message changes every story */
const LEAD_INTRO = ["「{chu}」だな。例示の言葉とキーワードの組を、一つずつ照らし合わせていこう。", "次は「{chu}」。似た組ほど、違いは小さいところに出る。よく見ていこう。", "「{chu}」か。焦らなくていい。言葉の対応を順に追えば、答えは絞れるからな。", "ここからは「{chu}」。どの小項目の話か、階層も意識してみて。", "「{chu}」に進もう。組の中に、例示と関係ない要素が混じっていないか確かめるんだ。", "「{chu}」だな。まずは例示を最後まで読むこと。それが一番の近道だ。"];
const LEAD_OUTRO = ["いい調子だ。このまま次の場所へ進もう。", "うん、着実に進んでるな。次へ行こう。", "その調子。その調子で、残りの場所も回っていこう。", "よし、次だ。まだ先はあるぞ、ついてこい。"];
/* Guide lines for middle episodes: picked per episode so each guide's message changes every story, in their own voice */
const GUIDE_INTRO = {"1": ["「{chu}」じゃ。性質を見分けるコツは、言葉の輪郭をはっきりさせることじゃよ。", "次は「{chu}」。曖昧な言葉ほど、試験では狙われる。気をつけるのじゃ。"], "10": ["次は「{chu}」です。暮らす人の目線で、環境ごとの違いを見ていきましょう。", "「{chu}」に進みます。水か、空気か、土か。まず現場を確かめましょう。"], "11": ["次は「{chu}」です。作用の名前は、リズムに乗せると覚えやすいものです。", "「{chu}」に進みます。強めるのか弱めるのか。歌うように確かめましょう。"], "12": ["次は「{chu}」だ。器官が変われば主役も変わる。筋道を外すなよ。", "「{chu}」に進め。薬の名前と効き方、セットで追うのが近道だ。"], "13": ["次は「{chu}」だ。薬の旅も中盤だ。今どの辺を旅してるか、意識してみろ。", "「{chu}」に進む。吸収、分布、代謝、排泄。場面ごとに主役が違う。"], "14": ["次は「{chu}」だ。形の工夫には、必ず理由がある。その理由を当てるんだ。", "「{chu}」に進むぜ。見た目の工夫と中身の狙い、両方見ていこう。"], "15": ["次は「{chu}」だ。変化の向きと大きさ。観察の基本を丁寧にいけ。", "「{chu}」に進め。作用の名前が似ていても、対象が違えば答えは変わる。"], "16": ["次は「{chu}」だ。疾患ごとに、見るべき数字も薬も変わる。ついてこい。", "「{chu}」に進め。この大きな島を制する者が、国試を制するんだ。"], "17": ["次は「{chu}」です。情報は正確さが命。一つずつ、確実に確かめていきます。", "「{chu}」に進みます。似た情報源は、役割の違いで見分けるのが要です。"], "18": ["次は「{chu}」です。似た言い回しほど、定義の一語が結論を分けます。", "「{chu}」に進みます。言葉を厳密に扱うこと。それが専門家の作法です。"], "19": ["次は「{chu}」じゃ。制度の全体像は、担い手と対象を押さえると読み解ける。", "「{chu}」に進もうぞ。社会の地図は、一つずつ結んで描くものじゃ。"], "2": ["次は「{chu}」よ。分析は段取りが命。一つずつ確かめましょう。", "「{chu}」に進むわ。似た手法の違いを、記録と照らしながら見ていきましょう。"], "20": ["次は「{chu}」です。基本ほど、現場では誤魔化しが利きません。きっちりいきましょう。", "「{chu}」に進みます。手順の順番まで含めて、基本を確かめます。"], "21": ["次は「{chu}」だ。舞台は実践。場面を読む目が、お前の腕の見せどころだぜ。", "「{chu}」に進め。患者か、医療者か。相手を見極めるのが実践の鍵だ。"], "3": ["「{chu}」だ。反応の話は推理と同じで、条件という証拠から入るのが筋だ。", "次は「{chu}」。似た条件の反応ほど、先の違いが核心になる。"], "4": ["「{chu}」だぞ。分子の話は、構造の特徴から入るのが筋だ。", "次は「{chu}」。似た構造の分子ほど、働きの違いが決め手になるぞ。"], "5": ["次は「{chu}」だ。どんな生き物がくれた薬か、想像しながら進もう。", "「{chu}」の宝探し、始めるぞ。名前と由来を結ぶのがコツだ。"], "6": ["次は「{chu}」じゃ。腹が減ってちゃ戦はできんが、頭は使うぞ。", "「{chu}」か。細胞の部署の話じゃ。どの部署の話か当ててみい。"], "7": ["次は「{chu}」だよい。体の調節は、バランスが大事だよい。", "「{chu}」に進もうよい。どの器官が頑張っている話か、思い浮かべながらだよい。"], "8": ["次は「{chu}」じゃ。相手の正体を見抜くのが、防御の第一歩じゃぞ。", "「{chu}」に進もう。守る側の備えと、相手の特徴。両方から攻めるんじゃ。"], "9": ["次は「{chu}」だ。数字と区分は、現場の判断材料だ。正確に頼む。", "「{chu}」に進む。対象が誰なのかを押さえると、話が整理できる。"]};
const GUIDE_OUTRO = {"1": ["上出来じゃ。でも、油断は禁物じゃぞ。", "いい目をしておる。その調子で進むのじゃ。"], "10": ["ありがとうございます。暮らす人を見る目が、養われてきましたね。", "上出来です。次の現場でも、この調子でいきましょう。"], "11": ["上出来です。働きの向きを見る目が、ついてきましたね。", "その調子です。次の島は、もっと大きな薬理の場所ですよ。"], "12": ["上出来だ。筋道の通った読みだったな。", "いい調子だ。その読みで、次の島も抜けてみせろ。"], "13": ["うん、いい旅だったな。次の島も楽しみにしててな。", "その調子だ。薬の旅の地図、だいぶ描けてきたはずだ。"], "14": ["上出来じゃねえか。工夫を読む目が、育ってきたな。", "その調子だぜ。次の島でも、職人の目を見せてくれ。"], "15": ["見事だ。観察の精度が、上がってきたな。", "その調子だ。次の島は本丸だ。気を引き締めていけ。"], "16": ["うむ、見事なものだ。俺の読みどおりだな。", "上出来だ。だが、気を抜くなよ。この島はまだ続く。"], "17": ["上出来です。確かめる姿勢が、身についてきましたね。", "その正確さで、次の島もお願いします。"], "18": ["上出来です。筋道の立て方が、身についてきましたね。", "その厳密さで、次の島も進んでください。"], "19": ["上出来じゃ。制度の筋が、見えてきたようじゃの。", "その調子でいくのじゃ。社会の全体像は、もう近いぞ。"], "2": ["記録、ばっちりよ。次も正確に進みましょう。", "よくできたわ。この調子なら、分析の地図は完成に近づいているわね。"], "20": ["うむ、上出来です。その姿勢が、現場で命を守ります。", "よくやりました。基本の固まった者は強い。次へ進みましょう。"], "21": ["ゼハハハ、いい目だ。だが本番はこれからだぜ。", "その腕前、実践でも通用するな。次へ進め。"], "3": ["上出来だ。条件の読み方は、だいぶ板についてきたな。", "いい読みだった。次の島でも、その目を頼りにしてくれ。"], "4": ["上出来だぞ。証拠の読み方、板についてきたな。", "いい読みだったぞ。次の島でも、その目を頼りにしてくれな。"], "5": ["やったな、また宝物が増えたぞ。次の島も楽しみだな。", "うん、いい探索だった。この調子で進もう。"], "6": ["よし、腹も頭も満たされてきたのう。次へ行くぞ。", "上出来じゃ。ワシが言うんだから間違いない。"], "7": ["うん、よく頑張ったよい。次の島でも一緒に進もうよい。", "その調子だよい。体の地図が、だいぶ頭に入ってきたよい。"], "8": ["上出来じゃ。守りの目は、だいぶ鍛えられてきたのう。", "いい戦いだったぞ。次の島でも、その目で見抜いていこう。"], "9": ["上出来だ。備えの知識は、着実に積み上がっている。", "正確だったな。次の島でも、その姿勢で頼む。"]};
/* Extra mid-episode interjections, appended to each area's rotation */
const MID_EXTRA = {"1": [["G", "数値が出たら、単位まで見るのじゃ。そこに罠があるぞ。"], ["C", "定義の言葉は、試験の言葉そのものだ。一語ずつ確かめて。"]], "10": [["G", "物質の名前が出たら、どこで問題になる物質か思い出しましょう。"], ["C", "基準の数字は、物質とセットで覚えるのがコツだ。"]], "11": [["G", "受ける側の名前が出たら、働きとセットで思い出しましょう。"], ["C", "作用の名前は、受ける側の名前と結びつけて覚えよう。"], ["moria", "代わりの仕組みが働く話か、本人の仕組みの話か。まず仕分けろ。"]], "12": [["G", "効き方を逆にした組は、定番の罠だ。気をつけろ。"], ["C", "器官が分かれば、薬の顔ぶれはだいぶ絞れるぞ。"], ["mihawk", "遠回りは不要だ。器官と受け手、その二点で本質は見える。"], ["perona", "ホロホロ……効き方を逆にした組、あたしにはお見通しよ。油断しないでね。"]], "13": [["G", "数値が出たら、単位と一緒に見るんだ。それが旅の道しるべだ。"], ["C", "旅のどの場面か分かれば、キーワードは自然と決まるぞ。"], ["kid", "吸収の速さか、残る時間か。強気に仮説を立てて、数値で確かめろ。"], ["killer", "数値の並びを見ろ。順序が入れ替わった組は、データが教えてくれる。"], ["borsalino", "時間の話だねぇ。ピークまでの速さと、消えるまでの長さ。混同しちゃいけないよぉ。"]], "14": [["G", "剤形の名前が出たら、使い方の場面まで思い出してくれ。"], ["C", "その工夫で何が良くなるのか、効果から考えてみて。"], ["kuzan", "温度の条件、出てきたかい。抑える側の話は、効きすぎを止める目でも見てみな。"]], "15": [["G", "変化の話は、増えるのか減るのか。まず向きを押さえろ。"], ["C", "変化の大きさまで問われることがあるぞ。程度にも注目だ。"], ["bonney", "年の話が出たら要注意。小児と高齢者じゃ、答えの向きが逆になることもあるんだから。"]], "16": [["G", "検査値の話が出たら、正常の範囲とセットで思い出すんだ。"], ["sabo", "疾患名が決まれば、薬の候補は一気に絞れる。作戦どおりに進もう。"], ["yamato", "型どおりにいかない変化こそ核心だ。既成概念を捨てて、例示そのものを見て。"], ["bonclay", "大丈夫、友よ！　疾患名が決まれば薬は絞れる。あちしがついてるわ。"]], "17": [["G", "情報の名前が出たら、何を知るためのものか思い出しましょう。"], ["C", "情報は、誰が・いつ使うものかで役割が決まるぞ。"], ["hancock", "出どころの格を見極めよ。誰の情報かで、重みは変わるのじゃ。"]], "18": [["G", "主語は誰か。立場を押さえると、心得の違いが見えてきます。"], ["C", "似た心得は、対象が自分か相手かで見分けられるぞ。"]], "19": [["G", "制度の名前が出たら、誰のための制度か思い出してみるのじゃ。"], ["C", "制度は、名前より役割で覚えると強いぞ。"], ["dragon", "担い手が国か、自治体か、現場か。構造から読み解けば、制度の役割は見えてくる。"], ["sakazuki", "決まりの言葉は一語も読み落とすな。例外の条件こそ、試験は狙ってくるんじゃ。"]], "2": [["G", "試薬や器具の名前が出たら、役割までセットで思い出して。"], ["C", "手順の順番が入れ替わった組もあるぞ。流れで見てみて。"], ["tashigi", "一覧と照らし合わせて。手順の順番が入れ替わった組は、そこで見つけられます。"], ["lucci", "条件を一つ落とせば、答えは別物になる。精密に読め。"]], "20": [["G", "誰に、何をするのか。主語と目的を外さないでください。"], ["C", "基本の手順は、目的が分かれば順番も思い出せるぞ。"], ["fujitora", "先入観を排して、例示そのものを見ることだ。基本ほど、それが効く。"]], "21": [["G", "手順の目的を考えるんだ。なぜそうするのか、が答えを呼ぶんだぜ。"], ["C", "場面の相手が誰か、それが実践の第一の手がかりだ。"], ["smoker", "場面の相手は誰だ。患者か、家族か、医療者か。現場の第一歩はそこだ。"], ["kuma", "苦しんでいる相手がいる場面では、まず和らげる手立てを考えることだ。"]], "3": [["G", "温度や触媒の話が出たら、条件の違いに目を光らせろ。"], ["C", "反応の前後で、何がどう変わるか追ってみて。"]], "4": [["G", "構造の位置一つで、働きは変わる。手がかりは細部にあるんだ。"], ["C", "名前が似た分子は、働く場所の違いが手がかりだ。"]], "5": [["G", "植物の名前が出たら、どの部分を使うかも思い出してみな。"], ["C", "由来の生き物の姿を思い浮かべると、組が選びやすいぞ。"], ["carrot", "切り替えが大事だよ。由来の生き物の姿を思い浮かべると、次が見えてくる！"]], "6": [["G", "名前と働きはセットじゃ。飯とおかずみたいなものじゃな。"], ["C", "場所と働き、どちらか一方でも分かれば絞れるぞ。"]], "7": [["G", "増やす話か減らす話か、向きを確かめると整理しやすいよい。"], ["C", "調節の話は、行き過ぎを戻す仕組みに注目だ。"], ["whitebeard", "グラララ。大原則は一つだ。増やす話か、減らす話か。まずそこを見極めろ。"], ["oden", "迷ったら、覚悟を決めて核心に飛び込め。煮えてなんぼだ！"]], "8": [["G", "相手の名前が出たら、特徴を一つ思い出すんじゃ。それが突破口じゃぞ。"], ["C", "ワクチンや抗体、名前の似た防御策は違いで見分けて。"]], "9": [["G", "基準値の話は、範囲の端こそ確認してくれ。"], ["C", "誰を対象にした話かで、答えの方向が決まるぞ。"], ["bigmom", "食べる量も、対象も、条件次第で答えは大きく変わるよ。枝分かれを見落とすんじゃないよ。"]]};
/* Extra answer reactions in each guide's voice, appended to the ok/ng pools */
const OK_EXTRA = {"1": [["G", "ええ、その通りじゃ。よく見ておったのう。"]], "10": [["G", "正解です。暮らす人の目線が合っていました。"]], "11": [["G", "正解です。見分けが正確でした。"]], "12": [["G", "正解だ。読みが冴えてるな。"], ["mihawk", "正解だ。無駄のない読みだった。"]], "13": [["G", "正解だ。旅の見通し、ばっちりだな。"], ["killer", "正解だ。データどおりの読みだった。"], ["borsalino", "正解だねぇ。その速さで見抜くとは、やるじゃないかぁ。"]], "14": [["G", "正解だぜ。職人の読みだったな。"], ["kuzan", "正解だ。あらら、いい読みじゃないか。"]], "15": [["G", "正解だ。静かな観察が実を結んだな。"], ["bonney", "正解！　変化の向き、ばっちり合ってたね。"]], "16": [["G", "正解だ。俺の読みどおりだな。"], ["yamato", "正解だ！　型を破る読み、見事だった。"], ["ace", "正解だ。その切り込み方、悪くない。"], ["bonclay", "正解よ、友よ！　その調子で突き進みなさい！"]], "17": [["G", "正解です。確かな読みでした。"], ["hancock", "正解じゃ。……ふふ、なかなかやるではないか。"]], "18": [["G", "正解です。筋道の通った読みでした。"]], "19": [["G", "正解じゃ。筋の読みが正確だったのう。"], ["dragon", "正解だ。構造を見抜く目が育ってきたな。"]], "2": [["G", "正解よ。記録と一致したわ。"], ["tashigi", "正解です。記録と一致しました。"]], "20": [["G", "正解です。基本が身についていますね。"], ["fujitora", "正解だ。偏りのない、いい読みだった。"]], "21": [["G", "正解だ。罠の裏まで見抜いたな。"], ["smoker", "正解だ。現場でも通用する読みだった。"]], "3": [["G", "正解だ。先読みどおりの読みだったな。"]], "4": [["G", "正解だぞ。……褒めたって嬉しくなんかねえぞ。"]], "5": [["G", "正解だ！　オレの案内が効いたな。"], ["carrot", "正解！　やったね、その調子！"]], "6": [["G", "正解じゃ。その調子、その調子。"]], "7": [["G", "正解だよい。その調子だよい。"], ["oden", "正解だ！　見事な食らいつきだぞ。"]], "8": [["G", "正解じゃ。ワシの読みどおりじゃな。"]], "9": [["G", "正解だ。判断が正確だったな。"]]};
const NG_EXTRA = {"1": [["G", "違うようじゃ。言葉の定義から見直してみるのじゃ。"]], "10": [["G", "違いますね。どの環境の話だったか、解説で確かめましょう。"]], "11": [["G", "違いますね。強弱の向きを、解説で確認しましょう。"], ["moria", "キシシシ、違うな。肩代わりの仕組みと取り違えたようだ。解説で確かめろ。"]], "12": [["G", "違うな。どの器官の話だったか、解説で追い直せ。"], ["perona", "ホロホロホロ、違うわよ。弱点はそこじゃない。解説で見直して。"]], "13": [["G", "違う。どの場面の話だったか、解説で確かめろ。"], ["corazon", "違うみたいだな。……焦るな。どの場面の旅だったか、解説で一緒に確かめよう。"], ["kid", "違うな。仮説の立て直しだ。解説でデータを見直せ。"]], "14": [["G", "違うな。工夫の狙いを、解説でもう一度見てみようぜ。"]], "15": [["G", "違うな。対象を取り違えていないか、解説で確認しろ。"]], "16": [["G", "む、違うようだ。疾患の見立てを、解説で確かめろ。"], ["ace", "違うな。核心はそこじゃない。疾患の主役を、解説でもう一度掴め。"]], "17": [["G", "違います。出どころの役割を、解説で確認しましょう。"]], "18": [["G", "違います。定義の一語を、解説で確認してください。"]], "19": [["G", "違うようじゃ。担い手を、解説でもう一度確かめよう。"], ["sakazuki", "違うわい。決まりの担い手を取り違えたな。解説で確かめ直せ。"]], "2": [["G", "違うわね。手順のどこでずれたか、解説で確認しましょう。"], ["lucci", "違うな。条件の読み落としだ。解説で、どこを落としたか確かめろ。"]], "20": [["G", "違います。基本こそ大事です。解説で確かめ直しましょう。"]], "21": [["G", "ゼハハハ、そこは罠のあるところだ。解説で確かめてみろ。"], ["kuma", "違うようだ。……大丈夫。なぜそうするのか、目的から解説で確かめよう。"]], "3": [["G", "違うな。条件のどこを見落としたか、解説で読み直せ。"]], "4": [["G", "違うぞ。構造のどこを見落としたか、解説で確かめ直そう。"]], "5": [["G", "あれれ、違ったみたいだ。由来をもう一度思い出してみような。"]], "6": [["G", "違うぞ。紛らわしいが、解説で確かめるんじゃ。"]], "7": [["G", "違うみたいだよい。働きの向きを、解説で一緒に確かめようよい。"]], "8": [["G", "違うようじゃ。相手の特徴を、解説でもう一度押さえるんじゃぞ。"]], "9": [["G", "違うな。区分の線引きを、解説で確認してくれ。"], ["bigmom", "違うね。対象を取り違えたんじゃないかい。解説で確かめな。"]]};
let PL = null;
function buildPlayer(ep, resume){
  const A = AREA[ep.area], D = DLG[ep.area], C = A.chu[ep.ci];
  const eps = EPS_BY_AREA[ep.area];
  const isFirst = ep.idx===0, isLast = ep.idx===eps.length-1;
  const steps = [];
  const intro = isFirst ? D.introA : (isLast ? D.introC : D.introB);
  const cvIntro = LEAD_INTRO[(hashStr("intro"+ep.area+"c"+ep.ci) + ep.part - 1) % LEAD_INTRO.length];
  const gIntroLine = intro.filter(L=>L[0]==="G")[0];
  const gIntroPool = gIntroLine ? [gIntroLine[1]].concat(GUIDE_INTRO[ep.area]||[]) : [];
  const gdIntro = gIntroPool.length ? gIntroPool[(hashStr("gintro"+ep.area+"c"+ep.ci) + ep.part - 1) % gIntroPool.length] : null;
  intro.forEach(L=>{
    let t = L[1];
    if(!isFirst && !isLast && L[0]==="C") t = cvIntro;
    if(!isFirst && !isLast && L[0]==="G" && gdIntro) t = gdIntro;
    steps.push({k:"line", sp:L[0], text:t.replace(/\{chu\}/g, C.n)});
  });
  const midPool = D.mid.concat(MID_EXTRA[ep.area]||[]);
  let midCtr = midPool.length ? ep.idx % midPool.length : 0;
  ep.qs.forEach((ref,qi)=>{
    if(qi>0 && qi%4===2){ const M = midPool[midCtr % midPool.length]; midCtr++; steps.push({k:"line", sp:M[0], text:M[1].replace(/\{chu\}/g, C.n)}); }
    steps.push({k:"q", ref:ref});
  });
  const outro = isLast ? D.outroB : D.outroA;
  const cvOutro = LEAD_OUTRO[ep.idx % LEAD_OUTRO.length];
  const gOutroLine = outro.filter(L=>L[0]==="G")[0];
  const gOutroPool = (!isLast && gOutroLine) ? [gOutroLine[1]].concat(GUIDE_OUTRO[ep.area]||[]) : [];
  const gdOutro = gOutroPool.length ? gOutroPool[ep.idx % gOutroPool.length] : null;
  outro.forEach(L=>{
    let t = L[1];
    if(!isLast && L[0]==="C") t = cvOutro;
    if(!isLast && L[0]==="G" && gdOutro) t = gdOutro;
    steps.push({k:"line", sp:L[0], text:t.replace(/\{chu\}/g, C.n)});
  });
  steps.push({k:"end"});
  const pl = { ep:ep, steps:steps, i:0, ans:{}, finished:false };
  const st = S.story[ep.id];
  if(resume && st){ pl.i = Math.min(st.pos||0, steps.length-1); pl.ans = st.ans||{}; }
  return pl;
}
function savePlayer(){
  if(!PL) return;
  const prev = S.story[PL.ep.id] || {};
  S.story[PL.ep.id] = { pos: PL.i, ans: PL.ans, done: !!(prev.done || PL.finished) };
  save();
}
function viewPlay(ep){
  const top = stack[stack.length-1];
  PL = buildPlayer(ep, !!top.resume);
  const el = document.createElement("div");
  const A = AREA[ep.area];
  el.innerHTML = '<div class="playgrid"><div class="stagebox" id="stageBox"></div>'+
    '<div class="contentbox"><div id="epNav" style="display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap"></div><div id="stepBox"></div></div></div>';
  const eps = EPS_BY_AREA[ep.area];
  const nav = el.querySelector("#epNav");
  let nh = "";
  if(ep.idx>0) nh += '<button class="btn" id="navPrevEp">‹ 前の話</button>';
  nh += '<button class="btn" id="navList">話の一覧</button>';
  if(ep.idx<eps.length-1) nh += '<button class="btn" id="navNextEp">次の話 ›</button>';
  nav.innerHTML = nh;
  const pv = nav.querySelector("#navPrevEp"); if(pv) pv.addEventListener("click", ()=>{ savePlayer(); stack[stack.length-1] = {scr:"play", ep:eps[ep.idx-1].id}; render(); });
  const nx = nav.querySelector("#navNextEp"); if(nx) nx.addEventListener("click", ()=>{ savePlayer(); stack[stack.length-1] = {scr:"play", ep:eps[ep.idx+1].id}; render(); });
  nav.querySelector("#navList").addEventListener("click", ()=>{ savePlayer(); stack[stack.length-1] = {scr:"episodes", area:ep.area}; render(); });
  PL.stageEl = el.querySelector("#stageBox");
  PL.boxEl = el.querySelector("#stepBox");
  renderStep();
  return el;
}
function setStage(castObj, showTag){
  const ep = PL.ep, A = AREA[ep.area], col = SUBJ[A.subj].c, C = A.chu[ep.ci];
  PL.stageEl.innerHTML = '<div class="bg" style="background:'+col+'"></div>'+
    '<div class="epchip">大項目'+ep.area+' 第'+(ep.idx+1)+'話 ・ '+esc(C.n)+(ep.parts>1 ? '（'+ep.part+'/'+ep.parts+'）' : '')+'</div>'+
    (castObj ? '<div class="portrait">'+portraitHTML(castObj, "monoBig")+'</div>' : '')+
    (castObj && showTag ? '<div class="nametag">'+esc(castObj.name)+'</div>' : '');
  const img = PL.stageEl.querySelector(".portrait img");
  if(img){ img.style.borderRadius = "18px 18px 0 0"; }
}
function renderStep(){
  if(!PL) return;
  const ep = PL.ep, A = AREA[ep.area], D = DLG[ep.area], guide = GUIDE[ep.area];
  const step = PL.steps[PL.i];
  const box = PL.boxEl;
  if(step.k==="line"){
    const sp = step.sp==="G" ? guide : (step.sp==="C" ? LEAD : (step.sp==="N" ? null : (CAST_BY_ID[step.sp] || guide)));
    setStage(sp || guide, !!sp);
    if(step.sp==="N"){
      box.innerHTML = '<div class="dlg narr" role="button" tabindex="0" aria-label="タップで進む"><div class="txt" id="dlgTxt"></div><div class="next">▼ タップで進む</div></div>';
    }else{
      box.innerHTML = '<div class="dlg" role="button" tabindex="0" aria-label="タップで進む"><div class="who">'+esc(sp.name)+'</div><div class="txt" id="dlgTxt"></div><div class="next">▼ タップで進む</div></div>';
    }
    const dlg = box.querySelector(".dlg");
    const tw = typeInto(box.querySelector("#dlgTxt"), step.text);
    const adv = ()=>{ if(tw.typing){ tw.finish(); } else { PL.i++; savePlayer(); renderStep(); } };
    dlg.addEventListener("click", adv);
    dlg.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); adv(); } });
  }
  else if(step.k==="q"){
    setStage(guide, true);
    const q = makeQ(ep.area, step.ref);
    const preset = PL.ans[q.key] || null;
    questionUI(box, q, {
      asker: guide, scopeKey: "a"+ep.area, preset: preset, reaction: true,
      nextLabel: "次へ",
      onNext: (res)=>{ PL.ans[q.key] = {ok:res.ok, life:res.life}; PL.i++; savePlayer(); renderStep(); }
    });
  }
  else if(step.k==="end"){
    PL.finished = true; savePlayer();
    setStage(guide, true);
    let correct = 0; const wrong = [];
    ep.qs.forEach(ref=>{
      const q = makeQ(ep.area, ref); const a = PL.ans[q.key];
      if(a && a.ok) correct++; else wrong.push({q:q, a:a});
    });
    let h = '<h2 class="sec" style="text-align:center">第'+(ep.idx+1)+'話 クリア</h2>'+
      '<div class="scorebig">'+correct+' / '+ep.qs.length+' 問正解</div>';
    if(wrong.length){
      h += '<h3 style="margin:14px 0 8px">復習リスト</h3>';
      wrong.forEach(w=>{
        h += '<div class="revitem"><div class="rq">'+(w.q.t===3 ? kwHTML(w.q.qtext) : esc(w.q.qtext))+(w.a && w.a.life ? ' <span class="tag-life">助け舟使用</span>' : '')+'</div>'+
             '<div class="ra">正解：'+kwHTML(w.q.choices[w.q.ans])+'</div><div class="ra">'+esc(w.q.expl)+'</div><div class="src">'+esc(w.q.src)+'</div></div>';
      });
    }else{
      h += '<p style="text-align:center" class="muted">全問正解です。</p>';
    }
    const eps = EPS_BY_AREA[ep.area];
    h += '<div class="qnav"><button class="btn" id="endList">話の一覧へ</button>';
    if(ep.idx<eps.length-1) h += '<button class="btn primary" id="endNext">次の話へ</button>';
    h += '</div>';
    box.innerHTML = h;
    box.querySelector("#endList").addEventListener("click", ()=>{ stack[stack.length-1] = {scr:"episodes", area:ep.area}; render(); });
    const en = box.querySelector("#endNext"); if(en) en.addEventListener("click", ()=>{ stack[stack.length-1] = {scr:"play", ep:eps[ep.idx+1].id}; render(); });
  }
}
"use strict";
/* ======== practice ======== */
let PR = null;
function viewPracSetup(){
  const el = document.createElement("div"); el.className = "wrap";
  let h = '<h2 class="sec">演習モード</h2><p class="muted" style="margin-top:-6px">エリアを選んで10問。種類1（例示→キーワード）・種類2（階層）・種類3（キーワード→例示）を混ぜて出題します。最後にスコアと復習リストが出ます。</p>';
  h += '<div style="display:grid; gap:10px"><button class="btn primary" data-sel="0">全エリアから10問</button></div>';
  h += '<div class="agrid" style="margin-top:12px">';
  AREAS.forEach(A=>{
    const col = SUBJ[A.subj].c;
    h += '<button class="acard" data-sel="'+A.n+'"><div class="band" style="background:'+col+'"></div><div class="in"><div><div class="no">大項目'+A.n+' ・ '+esc(SUBJ[A.subj].n)+'</div><div class="ti" style="font-size:16px">'+esc(A.t)+'</div></div></div></button>';
  });
  h += '</div>';
  el.innerHTML = h;
  el.querySelectorAll("[data-sel]").forEach(b=>b.addEventListener("click", ()=>{ startPrac(+b.dataset.sel); go("prac"); }));
  return el;
}
function startPrac(sel){
  const areas = sel===0 ? AREAS : [AREA[sel]];
  const pools = {1:[], 2:[], 3:[]};
  areas.forEach(A=>A.chu.forEach((C,ci)=>C.sho.forEach((Sh,si)=>{
    Sh.it.forEach((p,ii)=>{ pools[1].push({area:A.n, ref:{t:1,ci:ci,si:si,ii:ii}}); pools[3].push({area:A.n, ref:{t:3,ci:ci,si:si,ii:ii}}); });
    pools[2].push({area:A.n, ref:{t:2,ci:ci,si:si,ii:-1}});
  })));
  const rnd = mulberry((Date.now() % 2147483647)>>>0);
  const picks = [];
  const take = (t, n)=>{ const p = shuffle(pools[t], rnd); for(let i=0;i<Math.min(n,p.length);i++) picks.push(p[i]); };
  take(1,4); take(3,3); take(2,3);
  if(picks.length<10){ const rest = shuffle(pools[1].concat(pools[3]), rnd); for(const r of rest){ if(picks.length>=10) break; if(!picks.includes(r)) picks.push(r); } }
  PR = { sel:sel, qs: shuffle(picks, rnd).map(p=>makeQ(p.area, p.ref)), i:0, results:[], done:false };
}
function viewPrac(){
  const el = document.createElement("div"); el.className = "wrap"; el.style.maxWidth = "820px";
  if(!PR){ el.innerHTML = '<p class="muted">演習が始まっていません。</p>'; return el; }
  if(PR.done){
    const correct = PR.results.filter(r=>r.ok).length;
    let h = '<h2 class="sec" style="text-align:center">演習結果</h2><div class="scorebig">'+correct+' / '+PR.qs.length+' 問正解</div>';
    const wrong = PR.results.filter(r=>!r.ok);
    if(wrong.length){
      h += '<h3 style="margin:14px 0 8px">復習リスト（間違えた問題）</h3>';
      wrong.forEach(r=>{
        h += '<div class="revitem"><div class="rq">'+(r.q.t===3 ? kwHTML(r.q.qtext) : esc(r.q.qtext))+(r.life ? ' <span class="tag-life">助け舟使用</span>' : '')+'</div>'+
             '<div class="ra">正解：'+kwHTML(r.q.choices[r.q.ans])+'</div><div class="ra">'+esc(r.q.expl)+'</div><div class="src">'+esc(r.q.src)+'</div></div>';
      });
    }else h += '<p style="text-align:center" class="muted">全問正解です。</p>';
    h += '<div class="qnav"><button class="btn" id="prBack">演習モードの最初へ</button><button class="btn primary" id="prAgain">もう一度10問</button></div>';
    el.innerHTML = h;
    el.querySelector("#prBack").addEventListener("click", ()=>{ stack[stack.length-1] = {scr:"pracSetup"}; render(); });
    el.querySelector("#prAgain").addEventListener("click", ()=>{ startPrac(PR.sel); render(); });
    return el;
  }
  const q = PR.qs[PR.i];
  el.innerHTML = '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px"><span class="chip">問題 '+(PR.i+1)+' / '+PR.qs.length+'</span><span class="chip">正解 '+PR.results.filter(r=>r.ok).length+'問</span></div><div id="pracBox"></div>';
  questionUI(el.querySelector("#pracBox"), q, {
    asker: null, scopeKey: "p"+PR.sel, preset: null, reaction: false,
    nextLabel: PR.i>=PR.qs.length-1 ? "結果を見る" : "次の問題へ",
    onNext: (res)=>{ PR.results.push({q:q, ok:res.ok, life:res.life}); PR.i++; if(PR.i>=PR.qs.length) PR.done = true; render(); }
  });
  return el;
}
/* ======== drill ======== */
let DR = { area:0, idx:0, flipped:false };
function drillKey(it){ return "d"+it.area+"_"+it.ci+"_"+it.si+"_"+it.ii; }
function viewDrill(){
  const el = document.createElement("div"); el.className = "wrap"; el.style.maxWidth = "820px";
  const list = DR.area===0 ? ALL_ITEMS : ALL_ITEMS.filter(x=>x.area===DR.area);
  if(DR.idx>=list.length) DR.idx = Math.max(0, list.length-1);
  const it = list[DR.idx];
  const known = list.filter(x=>S.drill[drillKey(x)]===1).length;
  let h = '<h2 class="sec">ドリル</h2>'+
    '<label class="muted" style="font-size:13px; font-weight:700">エリアで絞る</label>'+
    '<select class="sel" id="drSel"><option value="0">全エリア（962枚）</option>'+
    AREAS.map(A=>'<option value="'+A.n+'">大項目'+A.n+' '+esc(A.t)+'</option>').join("")+'</select>'+
    '<div style="display:flex; justify-content:space-between; margin:12px 0 8px"><span class="chip">'+(DR.idx+1)+' / '+list.length+'枚</span><span class="chip">覚えた '+known+'枚</span></div>'+
    '<div class="pbar" style="margin:0 0 14px"><i style="width:'+(list.length? Math.round(known/list.length*100):0)+'%; background:var(--accent)"></i></div>';
  if(it){
    const A = AREA[it.area], C = A.chu[it.ci], Sh = C.sho[it.si];
    const judged = S.drill[drillKey(it)];
    h += '<div class="dcard" id="drCard" role="button" tabindex="0" aria-label="カードをタップしてキーワード表示"><div class="dlabel">例示 ・ 大項目'+it.area+'「'+esc(A.t)+'」 中項目「'+esc(C.n)+'」 小項目「'+esc(Sh.n)+'」</div>'+
      '<div class="dex">'+esc(it.ex)+'</div>'+
      (DR.flipped ? '<div class="dlabel" style="margin-top:14px">キーワード（太字が中心語、細字が関連語）</div><div class="dkw">'+kwHTML(it.kw)+'</div>' : '<div class="dhint">タップでキーワード表示</div>')+
      '</div>'+
      '<div class="src">出典 出題基準 大項目'+it.area+' 中項目'+(it.ci+1)+' 小項目'+(it.si+1)+' 例示'+(it.ii+1)+'</div>'+
      '<div class="dnav"><button class="btn" id="drPrev">‹ 前へ</button><button class="btn" id="drNext">次へ ›</button></div>'+
      '<div class="dnav"><button class="btn" id="drNo" style="'+(judged===0?'background:var(--bad); border-color:var(--bad); color:#fff':'')+'">まだ</button>'+
      '<button class="btn" id="drYes" style="'+(judged===1?'background:var(--good); border-color:var(--good); color:#fff':'')+'">覚えた</button></div>';
  }
  el.innerHTML = h;
  const sel = el.querySelector("#drSel"); sel.value = String(DR.area);
  sel.addEventListener("change", ()=>{ DR.area = +sel.value; DR.idx = 0; DR.flipped = false; render(); });
  if(it){
    el.querySelector("#drCard").addEventListener("click", ()=>{ DR.flipped = !DR.flipped; render(); });
    el.querySelector("#drPrev").addEventListener("click", ()=>{ if(DR.idx>0){ DR.idx--; DR.flipped=false; render(); } });
    el.querySelector("#drNext").addEventListener("click", ()=>{ if(DR.idx<list.length-1){ DR.idx++; DR.flipped=false; render(); } });
    el.querySelector("#drYes").addEventListener("click", ()=>{ S.drill[drillKey(it)] = 1; save(); if(DR.idx<list.length-1) DR.idx++; DR.flipped=false; render(); });
    el.querySelector("#drNo").addEventListener("click", ()=>{ S.drill[drillKey(it)] = 0; save(); if(DR.idx<list.length-1) DR.idx++; DR.flipped=false; render(); });
  }
  return el;
}
/* ======== BGM ======== */
let AC = null, bgmTimer = null, bgmNodes = [];
function bgmStop(){
  if(bgmTimer){ clearTimeout(bgmTimer); bgmTimer = null; }
  bgmNodes.forEach(o=>{ try{ o.stop(); }catch(e){} });
  bgmNodes = [];
}
function bgmStart(){
  try{
    if(!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if(AC.state==="suspended") AC.resume();
    bgmStop();
    const chords = [[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66],[164.81,196,246.94]];
    const mel = [440, 523.25, 493.88, 587.33];
    let ci = 0;
    const playChord = ()=>{
      if(!S.set.bgm || !AC) return;
      const t = AC.currentTime;
      const g = AC.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t+1.2);
      g.gain.setValueAtTime(0.045, t+3.2);
      g.gain.exponentialRampToValueAtTime(0.0001, t+4.6);
      g.connect(AC.destination);
      chords[ci%4].forEach(f=>{ const o = AC.createOscillator(); o.type = "sine"; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t+4.7); bgmNodes.push(o); });
      const o2 = AC.createOscillator(); o2.type = "triangle"; o2.frequency.value = mel[ci%4];
      const g2 = AC.createGain();
      g2.gain.setValueAtTime(0.0001, t+0.4);
      g2.gain.exponentialRampToValueAtTime(0.03, t+0.65);
      g2.gain.exponentialRampToValueAtTime(0.0001, t+2.3);
      o2.connect(g2); g2.connect(AC.destination); o2.start(t+0.4); o2.stop(t+2.4); bgmNodes.push(o2);
      ci++;
      bgmTimer = setTimeout(playChord, 4000);
    };
    playChord();
  }catch(e){}
}
function bgmApply(){ if(S.set.bgm) bgmStart(); else bgmStop(); }
/* ======== init ======== */
applyLayout();
try{ history.replaceState({n:1}, ""); }catch(e){}
render();

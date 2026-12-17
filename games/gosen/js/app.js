(function(){
"use strict";
var PARTS = window.YOGO_PARTS || [];
var SUBJECTS = ["物理","化学","生物","衛生","薬理","薬剤","病態","法規","実務"];

/* ===== キャラクター ===== */
var CHARA = {
  conan:{name:"江戸川コナン", img:"assets/chara/conan-normal.webp", smile:"assets/chara/conan-smile.webp", tense:"assets/chara/conan-tense.webp"},
  haibara:{name:"灰原哀", img:"assets/chara/haibara-normal.webp", smile:"assets/chara/haibara-smile.webp", tense:"assets/chara/haibara-tense.webp"},
  ran:{name:"毛利蘭", img:"assets/chara/ran-normal.webp", smile:"assets/chara/ran-smile.webp", tense:"assets/chara/ran-tense.webp"},
  kogoro:{name:"毛利小五郎", img:"assets/chara/kogoro-normal.webp", smile:"assets/chara/kogoro-smile.webp", tense:"assets/chara/kogoro-tense.webp"},
  shinichi:{name:"工藤新一", img:"assets/chara/shinichi-normal.webp", smile:"assets/chara/shinichi-smile.webp", tense:"assets/chara/shinichi-tense.webp"},
  heiji:{name:"服部平次", img:"assets/chara/heiji-normal.webp", smile:"assets/chara/heiji-smile.webp", tense:"assets/chara/heiji-tense.webp"},
  kazuha:{name:"遠山和葉", img:"assets/chara/kazuha-normal.webp", smile:"assets/chara/kazuha-smile.webp", tense:"assets/chara/kazuha-tense.webp"},
  agasa:{name:"阿笠博士", img:"assets/chara/agasa-normal.webp", smile:"assets/chara/agasa-smile.webp", tense:"assets/chara/agasa-tense.webp"},
  ayumi:{name:"吉田歩美", img:"assets/chara/ayumi-normal.webp?v=20261217b", smile:"assets/chara/ayumi-smile.webp?v=20261217b", tense:"assets/chara/ayumi-tense.webp?v=20261217b", pos:"50% 30%"},
  mitsuhiko:{name:"円谷光彦", img:"assets/chara/mitsuhiko-normal.webp", smile:"assets/chara/mitsuhiko-smile.webp", tense:"assets/chara/mitsuhiko-tense.webp"},
  genta:{name:"小嶋元太", img:"assets/chara/genta-normal.webp", smile:"assets/chara/genta-smile.webp", tense:"assets/chara/genta-tense.webp"},
  amuro:{name:"安室透", img:"assets/chara/amuro-normal.webp", smile:"assets/chara/amuro-smile.webp", tense:"assets/chara/amuro-tense.webp"},
  akai:{name:"赤井秀一", img:"assets/chara/akai-normal.webp", smile:"assets/chara/akai-smile.webp", tense:"assets/chara/akai-tense.webp"},
  sera:{name:"世良真純", img:"assets/chara/sera-normal.webp", smile:"assets/chara/sera-smile.webp", tense:"assets/chara/sera-tense.webp"},
  sonoko:{name:"鈴木園子", img:"assets/chara/sonoko-normal.webp", smile:"assets/chara/sonoko-smile.webp", tense:"assets/chara/sonoko-tense.webp"},
  kyogoku:{name:"京極真", img:"assets/chara/kyogoku-normal.webp", smile:"assets/chara/kyogoku-smile.webp", tense:"assets/chara/kyogoku-tense.webp", pos:"38% 30%"},
  kid:{name:"怪盗キッド", img:"assets/chara/kid-normal.webp", smile:"assets/chara/kid-smile.webp", tense:"assets/chara/kid-tense.webp"},
  megure:{name:"目暮警部", img:"assets/chara/megure-normal.webp", smile:"assets/chara/megure-smile.webp", tense:"assets/chara/megure-tense.webp"},
  takagi:{name:"高木刑事", img:"assets/chara/takagi-normal.webp", smile:"assets/chara/takagi-smile.webp", tense:"assets/chara/takagi-tense.webp"},
  sato:{name:"佐藤刑事", img:"assets/chara/sato-normal.webp", smile:"assets/chara/sato-smile.webp", tense:"assets/chara/sato-tense.webp"},
  yusaku:{name:"工藤優作", img:"assets/chara/yusaku-normal.webp?v=20261217b", smile:"assets/chara/yusaku-smile.webp?v=20261217b", tense:"assets/chara/yusaku-tense.webp?v=20261217b", pos:"68% 30%"},
  eri:{name:"妃英理", img:"assets/chara/eri-normal.webp", smile:"assets/chara/eri-smile.webp", tense:"assets/chara/eri-tense.webp"},
  okiya:{name:"沖矢昴", img:"assets/chara/okiya-normal.webp", smile:"assets/chara/okiya-smile.webp", tense:"assets/chara/okiya-tense.webp"},
  shukichi:{name:"羽田秀吉", img:"assets/chara/shukichi-normal.webp", smile:"assets/chara/shukichi-smile.webp", tense:"assets/chara/shukichi-tense.webp"}
};
/* 科目ごとの掛け合いペア（出題者Q・解説者E）。章番号でローテーション */
var PAIRS = {
  "物理":[["haibara","conan"],["agasa","haibara"],["okiya","conan"]],
  "化学":[["agasa","haibara"],["haibara","conan"],["yusaku","haibara"]],
  "生物":[["ayumi","conan"],["mitsuhiko","haibara"],["genta","conan"]],
  "衛生":[["sera","conan"],["takagi","sato"],["megure","conan"]],
  "薬理":[["heiji","haibara"],["kazuha","conan"],["amuro","haibara"]],
  "薬剤":[["amuro","conan"],["agasa","haibara"],["shukichi","conan"]],
  "病態":[["ran","shinichi"],["kogoro","conan"],["sonoko","kyogoku"]],
  "法規":[["eri","conan"],["megure","takagi"],["yusaku","conan"]],
  "実務":[["takagi","sato"],["ran","conan"],["sato","amuro"]]
};
function imgOf(who, expr){ var ch=CHARA[who]; return (expr && ch[expr]) ? ch[expr] : ch.img; }
function setPortrait(who, expr){
  var ch=CHARA[who];
  el.portrait.src=imgOf(who, expr); el.portrait.alt=ch.name;
  el.portrait.style.objectPosition = ch.pos || "center 16%";
  el.portrait.classList.remove("dim");
}
function pairFor(si, chapIdx){
  var list = PAIRS[SUBJECTS[si]] || [["haibara","conan"]];
  var p = list[chapIdx % list.length];
  return {q:p[0], e:p[1]};
}

/* ===== 状態（ブラウザに保存） ===== */
var STORAGE_KEY = "yogo-kaizodo-progress-v1";
var cleared = {};       // key -> true
var firstTryCount = 0;  // 推理を一発で当てた数
var solvedCount = 0;
var lastPos = null;     // {si, ci, ti}
function saveProgress(){
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      cleared: Object.keys(cleared),
      firstTryCount: firstTryCount,
      lastPos: lastPos
    }));
  }catch(e){}
}
function loadProgress(){
  try{
    var raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return;
    var data = JSON.parse(raw);
    if(data && Array.isArray(data.cleared)){
      data.cleared.forEach(function(k){ if(typeof k==="string") cleared[k]=true; });
    }
    if(data && typeof data.firstTryCount==="number" && isFinite(data.firstTryCount)) firstTryCount = data.firstTryCount;
    if(data && data.lastPos && typeof data.lastPos.si==="number" && typeof data.lastPos.ci==="number" && typeof data.lastPos.ti==="number"){
      lastPos = {si:data.lastPos.si, ci:data.lastPos.ci, ti:data.lastPos.ti};
    }
    solvedCount = Object.keys(cleared).length;
  }catch(e){}
}
function clearProgress(){
  cleared = {};
  firstTryCount = 0;
  solvedCount = 0;
  lastPos = null;
  try{ localStorage.removeItem(STORAGE_KEY); }catch(e){}
}
loadProgress();
function keyOf(si,ci,ti){ return si+"|"+ci+"|"+ti; }
function chapOf(si,ci){ return PARTS[si].chapters[ci]; }
function totalTerms(){ var n=0; PARTS.forEach(function(p){ p.chapters.forEach(function(c){ n+=c.terms.length; }); }); return n; }
function chapCleared(si,ci){ var c=chapOf(si,ci), n=0; for(var i=0;i<c.terms.length;i++){ if(cleared[keyOf(si,ci,i)]) n++; } return n; }

/* ===== 画面遷移 ===== */
var views = { home:document.getElementById("home"), chap:document.getElementById("chapView"), term:document.getElementById("termView"), stage:document.getElementById("stage") };
function show(name){
  Object.keys(views).forEach(function(k){ views[k].classList.toggle("hidden", k!==name); });
  window.scrollTo(0,0);
  /* apple-design: 画面遷移の入場アニメーション（入力はロックしない） */
  var v = views[name];
  if(v){ v.classList.remove("ad-enter"); void v.offsetWidth; v.classList.add("ad-enter"); }
}
document.querySelectorAll("[data-go]").forEach(function(b){
  b.addEventListener("click", function(){ show(b.getAttribute("data-go")); });
});

/* ===== ホーム ===== */
function renderHome(){
  var tot=0, star=0, reso=0;
  PARTS.forEach(function(p){ p.chapters.forEach(function(c){ c.terms.forEach(function(t){ tot++; if(t[1]) star++; if(t[3]) reso++; }); }); });
  document.getElementById("statTotal").textContent = tot.toLocaleString();
  document.getElementById("statStar").textContent = star.toLocaleString();
  document.getElementById("statReso").textContent = reso.toLocaleString();
  var grid = document.getElementById("subjGrid"); grid.innerHTML="";
  PARTS.forEach(function(p, si){
    var n=0, cl=0;
    p.chapters.forEach(function(c,ci){ n+=c.terms.length; cl+=chapCleared(si,ci); });
    var b=document.createElement("button"); b.className="subj-card";
    b.innerHTML = '<span class="nm"></span><div class="meta"></div><div class="bar"><i></i></div>';
    b.querySelector(".nm").textContent = p.subject;
    b.querySelector(".meta").textContent = p.chapters.length+"章 ・ "+n+"語　解決 "+cl+"語";
    b.querySelector(".bar>i").style.width = n? (cl/n*100)+"%" : "0%";
    b.addEventListener("click", function(){ openSubject(si); });
    grid.appendChild(b);
  });
  var done = Object.keys(cleared).length;
  document.getElementById("homeProg").textContent = done>0
    ? "この回の記録　解決 "+done+" / "+tot+" 語 ・ 推理一発正解 "+firstTryCount+" 件"
    : "まだ記録はありません。どこかの科目から推理をはじめよう。";
  document.getElementById("btnContinue").disabled = !lastPos;
}
document.getElementById("btnStart").addEventListener("click", function(){ startTerm(0,0,0); });
document.getElementById("btnRandom").addEventListener("click", function(){
  var si = Math.floor(Math.random()*PARTS.length);
  var ci = Math.floor(Math.random()*PARTS[si].chapters.length);
  var ti = Math.floor(Math.random()*chapOf(si,ci).terms.length);
  startTerm(si,ci,ti);
});
document.getElementById("btnContinue").addEventListener("click", function(){
  if(lastPos) startTerm(lastPos.si, lastPos.ci, lastPos.ti);
});
document.getElementById("btnReset").addEventListener("click", function(){
  document.getElementById("resetConfirm").classList.remove("hidden");
});
document.getElementById("btnResetNo").addEventListener("click", function(){
  document.getElementById("resetConfirm").classList.add("hidden");
});
document.getElementById("btnResetYes").addEventListener("click", function(){
  clearProgress();
  document.getElementById("resetConfirm").classList.add("hidden");
  renderHome();
});

/* ===== 検索 ===== */
function doSearch(){
  var q = document.getElementById("searchInput").value.trim();
  var box = document.getElementById("searchResults"); box.innerHTML="";
  if(!q) return;
  var hits=[];
  PARTS.forEach(function(p,si){ p.chapters.forEach(function(c,ci){ c.terms.forEach(function(t,ti){
    if(t[0].indexOf(q)>=0) hits.push({si:si,ci:ci,ti:ti});
  }); }); });
  if(!hits.length){
    box.innerHTML = '<p style="color:var(--ink2);font-size:14px">「'+q.replace(/</g,"&lt;")+'」に一致する用語は見つかりませんでした。</p>';
    return;
  }
  var note=document.createElement("p"); note.style.cssText="color:var(--ink2);font-size:13px;margin:0";
  note.textContent = hits.length+" 件見つかりました"+(hits.length>60?"（先頭60件を表示）":"");
  box.appendChild(note);
  hits.slice(0,60).forEach(function(h){
    var c=chapOf(h.si,h.ci), t=c.terms[h.ti];
    var b=document.createElement("button"); b.className="result-item";
    b.innerHTML='<span class="t"></span>'+(t[1]?'<span class="star">★重要</span>':'')+(t[5]?'<span class="memo-badge">決め手メモ</span>':'')+(cleared[keyOf(h.si,h.ci,h.ti)]?'<span class="done-badge">解決済</span>':'')+'<span class="w"></span>';
    b.querySelector(".t").textContent=t[0];
    b.querySelector(".w").textContent=SUBJECTS[h.si]+" 中項目"+c.mid+" "+c.title;
    b.addEventListener("click", function(){ startTerm(h.si,h.ci,h.ti); });
    box.appendChild(b);
  });
}
document.getElementById("btnSearch").addEventListener("click", doSearch);
document.getElementById("searchInput").addEventListener("keydown", function(e){ if(e.key==="Enter") doSearch(); });

/* ===== 章リスト ===== */
var curSi=0;
function openSubject(si){
  curSi=si;
  var p=PARTS[si];
  document.getElementById("chapTitle").textContent = p.subject;
  var n=0; p.chapters.forEach(function(c){ n+=c.terms.length; });
  document.getElementById("chapSub").textContent = "全"+p.chapters.length+"章 ・ "+n+"語";
  document.getElementById("chapCrumb").textContent = p.subject;
  var list=document.getElementById("chapList"); list.innerHTML="";
  p.chapters.forEach(function(c,ci){
    var cl=chapCleared(si,ci);
    var b=document.createElement("button"); b.className="chap-item";
    b.innerHTML='<span class="mid"></span><span class="ct"></span><span class="cm"></span>';
    b.querySelector(".mid").textContent="中項目"+c.mid;
    b.querySelector(".ct").textContent=c.title;
    b.querySelector(".cm").innerHTML=c.terms.length+"語<br>解決 "+cl+"語";
    b.addEventListener("click", function(){ openChapter(si,ci); });
    list.appendChild(b);
  });
  show("chap");
}

/* ===== 用語リスト ===== */
var curCi=0, termPage=0;
var PAGE=60;
function openChapter(si,ci){
  curSi=si; curCi=ci; termPage=0;
  document.getElementById("termFilter").value="";
  renderTerms();
  show("term");
}
document.getElementById("termCrumbChap").addEventListener("click", function(){ openSubject(curSi); });
document.getElementById("btnPlayChap").addEventListener("click", function(){
  var c=chapOf(curSi,curCi);
  for(var i=0;i<c.terms.length;i++){ if(!cleared[keyOf(curSi,curCi,i)]){ startTerm(curSi,curCi,i); return; } }
  startTerm(curSi,curCi,0);
});
document.getElementById("termFilter").addEventListener("input", function(){ termPage=0; renderTerms(); });
function renderTerms(){
  var c=chapOf(curSi,curCi);
  document.getElementById("termTitle").textContent = SUBJECTS[curSi]+"　中項目"+c.mid;
  document.getElementById("termSub").textContent = c.title;
  document.getElementById("termCrumbHere").textContent = "中項目"+c.mid+" "+c.title;
  var q=document.getElementById("termFilter").value.trim();
  var idxs=[];
  c.terms.forEach(function(t,ti){ if(!q || t[0].indexOf(q)>=0) idxs.push(ti); });
  document.getElementById("termCount").textContent = idxs.length+"語 ／ 解決 "+chapCleared(curSi,curCi)+"語";
  var pages=Math.max(1, Math.ceil(idxs.length/PAGE));
  if(termPage>=pages) termPage=pages-1;
  var list=document.getElementById("termList"); list.innerHTML="";
  idxs.slice(termPage*PAGE, termPage*PAGE+PAGE).forEach(function(ti){
    var t=c.terms[ti], g=c.groups[t[4]];
    var b=document.createElement("button"); b.className="term-item";
    b.innerHTML='<span class="no"></span><span class="t"></span>'+(t[1]?'<span class="star">★重要</span>':'')+(t[5]?'<span class="memo-badge">決め手メモ</span>':'')+(cleared[keyOf(curSi,curCi,ti)]?'<span class="done-badge">解決済</span>':'')+'<span class="g"></span>';
    b.querySelector(".no").textContent=(ti+1)+".";
    b.querySelector(".t").textContent=t[0];
    b.querySelector(".g").textContent=g? g[0].split(" ― ")[0] : "";
    b.addEventListener("click", function(){ startTerm(curSi,curCi,ti); });
    list.appendChild(b);
  });
  var pg=document.getElementById("termPager"); pg.innerHTML="";
  if(pages>1){
    for(var pno=0;pno<pages;pno++){
      (function(pno){
        var b=document.createElement("button"); b.className="btn pg"+(pno===termPage?" cur":"");
        b.textContent=(pno+1); b.addEventListener("click", function(){ termPage=pno; renderTerms(); });
        pg.appendChild(b);
      })(pno);
    }
  }
}

/* ===== ノベル場面 ===== */
var stage = {
  si:0, ci:0, ti:0, pair:null, lines:[], pos:0,
  phase:"lines", afterLines:null, wrongs:0, quizNo:0, firstTry:true, typing:false, fullText:""
};
var el = {
  where:document.getElementById("stageWhere"), portrait:document.getElementById("portrait"),
  plate:document.getElementById("namePlate"), box:document.getElementById("dlgBox"),
  text:document.getElementById("dlgText"), next:document.getElementById("dlgNext"),
  choices:document.getElementById("choices"), end:document.getElementById("endPanel")
};
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var typeTimer=null;

function seededRand(seed){ var x=seed*9301+49297; return function(){ x=(x*9301+49297)%233280; return x/233280; }; }
function shuffleSeeded(arr, seed){
  var r=seededRand(seed), a=arr.slice();
  for(var i=a.length-1;i>0;i--){ var j=Math.floor(r()*(i+1)); var tmp=a[i]; a[i]=a[j]; a[j]=tmp; }
  return a;
}
function splitText(text, maxLen){
  maxLen=maxLen||105;
  var out=[], buf="";
  var rawParts=text.split("。"), parts=[];
  rawParts.forEach(function(p,idx){ if(idx<rawParts.length-1) parts.push(p+"。"); else if(p) parts.push(p); });
  parts.forEach(function(p){
    if((buf+p).length<=maxLen){ buf+=p; }
    else{
      if(buf) out.push(buf);
      while(p.length>maxLen){ out.push(p.slice(0,maxLen)); p=p.slice(maxLen); }
      buf=p;
    }
  });
  if(buf) out.push(buf);
  return out.length? out : [text];
}
function maskTerm(text, term){
  var heads=[term];
  var cut=term.split("（")[0].split("(")[0];
  if(cut && cut!==term && cut.length>=2) heads.push(cut);
  var out=text;
  heads.forEach(function(h){ out=out.split(h).join("＿＿＿＿"); });
  return out;
}
function distractors(si,ci,ti,need,seed,withReso){
  var c=chapOf(si,ci), pool=[];
  c.terms.forEach(function(t,i){ if(i!==ti && (!withReso || t[3])) pool.push(i); });
  if(pool.length<need){
    PARTS[si].chapters.forEach(function(cc,cci){ if(cci!==ci) cc.terms.forEach(function(t,i){ if(!withReso || t[3]) pool.push(-(cci*10000+i)-1); }); });
  }
  var picked=shuffleSeeded(pool, seed).slice(0,need);
  return picked.map(function(v){
    if(v>=0) return {ci:ci, ti:v};
    var code=-v-1; return {ci:Math.floor(code/10000), ti:code%10000};
  });
}
function termAt(ref){ return chapOf(stage.si, ref.ci).terms[ref.ti]; }

function startTerm(si,ci,ti){
  stage.si=si; stage.ci=ci; stage.ti=ti;
  stage.pair=pairFor(si,ci);
  stage.wrongs=0; stage.firstTry=true; stage.quizNo=0;
  lastPos={si:si,ci:ci,ti:ti};
  saveProgress();
  var c=chapOf(si,ci), t=c.terms[ti], g=c.groups[t[4]];
  el.where.textContent = SUBJECTS[si]+" ／ 中項目"+c.mid+" "+c.title+" ／ 用語 "+(ti+1)+" / "+c.terms.length+(t[1]?" ／ ★重要":"")+(t[5]?" ／ 決め手メモ":"");
  el.end.classList.add("hidden"); el.choices.classList.add("hidden");
  [stage.pair.q, stage.pair.e].forEach(function(w){ ["img","smile","tense"].forEach(function(k){ var im=new Image(); im.src=CHARA[w][k]; }); });
  setPortrait(stage.pair.e);
  var Q=stage.pair.q, E=stage.pair.e, lines=[];
  /* 由来と背景（小項目の冒頭） */
  if(g && g[1]){
    lines.push({who:"n", text:"―― "+g[0]});
    splitText(g[1],105).forEach(function(s){ lines.push({who:Q, text:s}); });
    lines.push({who:E, text:"背景は頭に入れたな。じゃあ、本題の用語を推理してもらうぞ。"});
  } else if(g && g[0]){
    lines.push({who:"n", text:"―― "+g[0]});
    lines.push({who:E, text:"さあ、この用語を推理してみよう。"});
  }
  /* 手がかり提示 */
  var clue = maskTerm(t[2], t[0]);
  if(t[5]){
    lines.push({who:Q, text:"これは「やまかけ」の索引だけに載っていた用語だ。決め手メモが手がかりだよ。"});
  }
  lines.push({who:Q, text:"手がかりはこの"+(t[5]?"決め手メモ":"定義")+"だ。伏せられた名前を推理してくれ。"});
  splitText(clue,105).forEach(function(s){ lines.push({who:Q, text:s, clue:true}); });
  lines.push({who:E, text:"4つの候補のうち、正しいのは1つだけだ。よく読んで推理しろ。"});
  playLines(lines, function(){ askQuiz1(); });
  show("stage");
}
function playLines(lines, after){
  stage.lines=lines; stage.pos=0; stage.phase="lines"; stage.afterLines=after||null;
  el.choices.classList.add("hidden");
  renderLine();
}
function renderLine(){
  var ln=stage.lines[stage.pos];
  if(!ln){ var f=stage.afterLines; stage.afterLines=null; if(f) f(); return; }
  var who=ln.who, name, img=null, narr=false;
  if(who==="n"){ name="――"; narr=true; }
  else { var ch=CHARA[who]; name=ch.name; img=imgOf(who, ln.expr); }
  el.plate.textContent=name;
  el.plate.classList.toggle("narr", narr);
  el.box.classList.toggle("narr", narr);
  if(img){ setPortrait(who, ln.expr); }
  else { el.portrait.classList.add("dim"); }
  el.next.textContent = stage.pos<stage.lines.length-1 ? "▼ タップで進む" : "▼";
  typeText(ln.text);
}
function typeText(text){
  stage.fullText=text;
  if(reduceMotion){ el.text.textContent=text; stage.typing=false; return; }
  stage.typing=true; el.text.textContent="";
  var i=0; clearInterval(typeTimer);
  typeTimer=setInterval(function(){
    i+=2; el.text.textContent=text.slice(0,i);
    if(i>=text.length){ clearInterval(typeTimer); stage.typing=false; }
  },16);
}
el.box.addEventListener("click", function(){
  if(stage.phase!=="lines") return;
  if(stage.typing){ clearInterval(typeTimer); stage.typing=false; el.text.textContent=stage.fullText; return; }
  stage.pos++; renderLine();
});
el.box.addEventListener("keydown", function(e){
  if(e.key==="Enter" || e.key===" "){ e.preventDefault(); el.box.click(); }
});

/* --- 推理その1　用語当て --- */
function askQuiz1(){
  stage.phase="quiz"; stage.quizNo=1; stage.wrongs=0;
  var c=chapOf(stage.si,stage.ci), t=c.terms[stage.ti];
  var ds=distractors(stage.si,stage.ci,stage.ti,3, stage.ti*7+stage.ci*131+stage.si*17+3, false);
  var opts=shuffleSeeded([{ci:stage.ci,ti:stage.ti}].concat(ds), stage.ti*13+5);
  showChoices(opts.map(function(o){ return termAt(o)[0]; }), "推理 ― この用語はどれだ？", function(idx, btn){
    var chosen=opts[idx];
    if(chosen.ci===stage.ci && chosen.ti===stage.ti){ onQuiz1Correct(btn); }
    else { onWrong(btn, 1); }
  });
  sayLine(stage.pair.e, "さあ、推理を見せてくれ。候補は4つ、この中にある。");
}
function showChoices(labels, plateText, handler){
  el.choices.innerHTML="";
  var head=document.createElement("div");
  head.style.cssText="color:#ffd98a;font-weight:700;font-size:13px;letter-spacing:.08em;margin:2px 2px 0";
  head.textContent=plateText; el.choices.appendChild(head);
  labels.forEach(function(label, idx){
    var b=document.createElement("button"); b.className="choice";
    var cl=document.createElement("span"); cl.className="cl"; cl.textContent="候補 "+(idx+1);
    b.appendChild(cl); b.appendChild(document.createTextNode(label));
    b.addEventListener("click", function(){ if(!b.classList.contains("wrong")) handler(idx,b); });
    el.choices.appendChild(b);
  });
  el.choices.classList.remove("hidden");
}
function sayLine(who, text, expr){
  var ch=CHARA[who];
  el.plate.textContent=ch.name; el.plate.classList.remove("narr"); el.box.classList.remove("narr");
  setPortrait(who, expr);
  el.next.textContent="";
  typeText(text);
}
function onWrong(btn, quizNo){
  btn.classList.add("wrong"); stage.wrongs++;
  if(stage.wrongs===1) stage.firstTry=false;
  var c=chapOf(stage.si,stage.ci), t=c.terms[stage.ti];
  if(quizNo===1){
    if(stage.wrongs===1) sayLine(stage.pair.e, "違うな。もう一度、手がかりの文をよく読んでみろ。引っかけの候補に流されるな。", "tense");
    else if(stage.wrongs===2) sayLine(stage.pair.q, "ヒントだよ。正解の用語は「"+t[0].charAt(0)+"」から始まって、"+t[0].length+"文字だ。"+(t[1]?"集中講義では★重要の印つきだよ。":""), "tense");
    else sayLine(stage.pair.e, "落ち着け。消去法だ。残った候補と定義を、1つずつ照らし合わせるんだ。", "tense");
  } else {
    if(stage.wrongs===1) sayLine(stage.pair.e, "それは別の用語の決め手だ。混同しやすいところが引っかけなんだ。", "tense");
    else sayLine(stage.pair.q, "ヒント。この用語の定義のキーワードと結びつく決め手を選ぶんだよ。", "tense");
  }
}
function onQuiz1Correct(btn){
  btn.classList.add("right");
  var c=chapOf(stage.si,stage.ci), t=c.terms[stage.ti];
  var Q=stage.pair.q, E=stage.pair.e, lines=[];
  lines.push({who:E, expr:"smile", text:"その通り――正解は「"+t[0]+"」だ！"});
  if(stage.firstTry) lines.push({who:Q, expr:"smile", text:"一発で見抜いたね。さすがだよ。"});
  lines.push({who:Q, text:(t[5]?"決め手メモを確認しよう。":"定義を確認しよう。")});
  splitText(t[2],105).forEach(function(s){ lines.push({who:Q, text:s}); });
  setTimeout(function(){
    el.choices.classList.add("hidden");
    if(t[3]){ playLines(lines, function(){ askQuiz2(); }); }
    else {
      lines.push({who:E, text:"この用語に「解像度」の欄はない。定義がそのまま決め手だ。覚えておこう。"});
      lines.push({who:Q, expr:"smile", text:"事件解決だね。おつかれさま！"});
      playLines(lines, function(){ finishTerm(false); });
    }
  }, 650);
}
/* --- 推理その2　決め手当て --- */
function askQuiz2(){
  stage.phase="quiz"; stage.quizNo=2; stage.wrongs=0;
  var c=chapOf(stage.si,stage.ci), t=c.terms[stage.ti];
  sayLine(stage.pair.e, "まだ終わりじゃない。この用語の「決め手」――対比や引っかけのポイントはどれだ？");
  var ds=distractors(stage.si,stage.ci,stage.ti,3, stage.ti*29+stage.ci*7+11, true);
  var opts=shuffleSeeded([{ci:stage.ci,ti:stage.ti}].concat(ds), stage.ti*31+7);
  var labels=opts.map(function(o){
    var r=termAt(o)[3]||"";
    return r.length>92 ? r.slice(0,92)+"…" : r;
  });
  showChoices(labels, "推理 ― 「"+t[0]+"」の決め手はどれだ？", function(idx, btn){
    var chosen=opts[idx];
    if(chosen.ci===stage.ci && chosen.ti===stage.ti){
      btn.classList.add("right");
      var Q=stage.pair.q, E=stage.pair.e, lines=[];
      lines.push({who:E, expr:"smile", text:"正解。その決め手こそ、この用語の「解像度」だ。"});
      splitText(t[3],105).forEach(function(s){ lines.push({who:Q, text:s}); });
      lines.push({who:E, expr:"smile", text:"対比と引っかけまで押さえた。これで本当に解決だ。"});
      setTimeout(function(){ el.choices.classList.add("hidden"); playLines(lines, function(){ finishTerm(true); }); }, 650);
    } else { onWrong(btn, 2); }
  });
}
function finishTerm(hadReso){
  var k=keyOf(stage.si,stage.ci,stage.ti);
  if(!cleared[k]){ cleared[k]=true; solvedCount++; }
  if(stage.firstTry) firstTryCount++;
  saveProgress();
  var c=chapOf(stage.si,stage.ci), t=c.terms[stage.ti];
  el.end.innerHTML="";
  var h=document.createElement("h3"); h.textContent="解決 ― 「"+t[0]+"」";
  var p=document.createElement("p");
  p.textContent=(stage.firstTry?"推理は一発正解でした。":"推理正解まで あと一歩の場面もありましたが、最後まで読み解きました。")
    +"この章の解決状況　"+chapCleared(stage.si,stage.ci)+" / "+c.terms.length+" 語（全体では "+Object.keys(cleared).length+" 語）";
  var row=document.createElement("div"); row.className="row";
  var hasNext = stage.ti < c.terms.length-1;
  if(hasNext){
    var nb=document.createElement("button"); nb.className="btn primary"; nb.textContent="▶ 次の用語へ";
    nb.addEventListener("click", function(){ startTerm(stage.si,stage.ci,stage.ti+1); });
    row.appendChild(nb);
  }
  var lb=document.createElement("button"); lb.className="btn"; lb.textContent="用語リストへ";
  lb.addEventListener("click", function(){ openChapter(stage.si,stage.ci); });
  var rb=document.createElement("button"); rb.className="btn"; rb.textContent="ランダムでもう1問";
  rb.addEventListener("click", function(){ document.getElementById("btnRandom").click(); showStageAgain(); });
  var hb=document.createElement("button"); hb.className="btn"; hb.textContent="ホームへ";
  hb.addEventListener("click", function(){ renderHome(); show("home"); });
  row.appendChild(lb); row.appendChild(rb); row.appendChild(hb);
  el.end.appendChild(h); el.end.appendChild(p); el.end.appendChild(row);
  el.end.classList.remove("hidden");
  el.plate.textContent="事件解決";
  setPortrait(stage.pair.e, "smile");
  typeText("「"+t[0]+"」の推理は完了だ。次の用語でも、定義と決め手をしっかり読み解こう。");
  stage.phase="end";
}
function showStageAgain(){ show("stage"); }
document.getElementById("btnStageList").addEventListener("click", function(){ openChapter(stage.si,stage.ci); });
document.getElementById("btnStageHome").addEventListener("click", function(){ renderHome(); show("home"); });

renderHome();
})();

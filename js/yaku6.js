/* 薬。6本柱・14サブタブ（基・読・解・聴・話・遊） */
(function(){
"use strict";
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function load(key){try{return JSON.parse(localStorage.getItem(key)||"{}");}catch(e){return{};}}
function save(key,v){try{localStorage.setItem(key,JSON.stringify(v));}catch(e){}}
var K_ZU="yaku_zu_check_v1",K_DUO="yaku_duo_check_v1",K_KEI="yaku_keisan_check_v1";
var zuCheck=load(K_ZU),duoCheck=load(K_DUO),keiCheck=load(K_KEI);
var DATA={mind:null,duo:null,links:{items:{}},keisan:null,checklist:null};
var duoByNo={},exByNo={},majorOfNo={};

var style=el("style",null,[
".zu-tree details{border:1px solid rgba(245,158,11,.18);background:rgba(11,16,34,.72);border-radius:2px}",
".zu-tree summary{cursor:pointer;padding:.65rem .9rem;list-style:none;min-height:44px;display:flex;align-items:center;gap:.6rem;flex-wrap:wrap}",
".zu-tree summary::-webkit-details-marker{display:none}",
".zu-tree summary:hover{color:#f2d784}",
".zu-major>summary{font-family:'Hiragino Mincho ProN','Yu Mincho',serif;font-size:1rem;letter-spacing:.1em;color:#f5efe2}",
".zu-mid{margin:.4rem .6rem}.zu-small{margin:.4rem .6rem;background:rgba(7,11,24,.72)}",
".zu-ex{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;padding:.5rem .8rem;border-top:1px solid rgba(245,158,11,.12);font-size:.8rem;color:#ede6d6;line-height:1.6}",
".zu-ex .no{font-family:serif;color:#f2d784;min-width:3.2em}",
".zu-ex .txt{flex:1 1 16rem}",
".round-btn{min-width:44px;min-height:36px;padding:.2rem .55rem;border-radius:999px;border:1px solid rgba(245,158,11,.3);background:rgba(13,17,34,.85);color:#aba290;font-size:.72rem;cursor:pointer}",
".round-btn.on{border-color:rgba(251,191,36,.8);background:rgba(245,158,11,.25);color:#f2d784}",
".round-btn:active,.jump-btn:active,.tag-chip:active{transform:scale(.97)}",
".jump-btn{min-height:36px;padding:.25rem .7rem;border-radius:2px;border:1px solid rgba(125,211,252,.4);background:rgba(8,47,73,.35);color:#bae6fd;font-size:.72rem;cursor:pointer}",
".jump-btn:hover{border-color:rgba(125,211,252,.8)}",
".badge-prep{font-size:12px;color:#fcd34d;border:1px solid rgba(245,158,11,.45);border-radius:999px;padding:.05rem .5rem;white-space:nowrap}",
".tag-chip{min-height:40px;padding:.3rem .85rem;border-radius:999px;border:1px solid rgba(245,158,11,.28);background:rgba(13,17,34,.85);color:#aba290;font-size:.75rem;cursor:pointer}",
".tag-chip.on{border-color:rgba(251,191,36,.8);background:rgba(245,158,11,.22);color:#f2d784}",
".bar-wrap{height:10px;border-radius:999px;background:rgba(245,158,11,.14);overflow:hidden}",
".bar-fill{height:100%;background:linear-gradient(90deg,#b45309,#f2d784);border-radius:999px;transition:width .5s}",
".flash{outline:2px solid rgba(251,191,36,.9);outline-offset:2px}",
".duo-item{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;padding:.55rem .8rem;border-top:1px solid rgba(245,158,11,.12)}",
".duo-kw{color:#fb923c;font-weight:600;border-bottom:1px dashed rgba(251,146,60,.45);padding:0 1px;border-radius:2px}",
".duo-hide .duo-kw:not(.revealed){background:rgba(153,27,27,.92);color:transparent;border-bottom-color:rgba(248,113,113,.6);cursor:pointer;user-select:none}",
".duo-hide .duo-kw.revealed{background:rgba(212,175,55,.18);cursor:pointer}",
".kw-chip{display:inline-block;padding:.1rem .55rem;border-radius:999px;border:1px solid rgba(251,146,60,.5);background:rgba(124,45,18,.25);font-size:.72rem}",
".duo-mode-bar{display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem}",
".duo-hook{font-size:.78rem;line-height:1.65;color:#cbd5e1;border-left:2px solid rgba(251,146,60,.45);padding:.15rem 0 .15rem .6rem;background:rgba(15,23,42,.45)}",
".duo-core-hide{display:inline-block;padding:.2rem .55rem;border-radius:2px;border:1px dashed rgba(248,113,113,.55);background:rgba(153,27,27,.22);color:#fecaca;font-size:.75rem;cursor:pointer}",
".duo-judge{display:inline-flex;flex-wrap:wrap;gap:.35rem;align-items:center}",
".duo-judge-btn{min-height:36px;padding:.2rem .65rem;border-radius:999px;border:1px solid rgba(245,158,11,.35);background:rgba(13,17,34,.9);color:#d6d3d1;font-size:.72rem;cursor:pointer}",
".duo-judge-btn.ok.on{border-color:rgba(52,211,153,.85);background:rgba(6,78,59,.45);color:#a7f3d0}",
".duo-judge-btn.ng.on{border-color:rgba(248,113,113,.85);background:rgba(127,29,29,.5);color:#fecaca}",
".duo-days{font-size:.7rem;color:#fca5a5;white-space:nowrap}",
".duo-mid-hint{font-size:.72rem;color:#f2d784;letter-spacing:.04em}",
".stage-card{border:1px solid rgba(245,158,11,.25);background:rgba(11,16,34,.9);border-radius:2px;padding:1rem}",
".cover-card img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}",
".zou-thumb{display:block;margin:0 auto .75rem;width:auto;max-width:100%;height:20rem;object-fit:contain;background:#fff}",
".zou-thumb-small{display:block;margin:0 auto;width:auto;max-width:100%;height:18rem;object-fit:contain;background:#fff}",
".zou-page{display:block;margin:0 auto;width:100%;max-width:44rem;height:auto;object-fit:contain;background:#fff}",
".zou-lightbox{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;background:#fff}",
"@media (prefers-reduced-motion:reduce){.bar-fill{transition:none}}"
].join("\n"));
document.head.appendChild(style);

function goView(name){
  if(name==="zu"){showZu();return;}
  var b=$('.nav-link[data-nav="'+name+'"]')||$('[data-nav="'+name+'"]');
  if(b)b.click();
}
function selectSub(pillar,id){if(window.YakuSubtabs)window.YakuSubtabs.select(pillar,id);}
function flash(node){if(!node)return;node.scrollIntoView({behavior:"smooth",block:"center"});node.classList.add("flash");setTimeout(function(){node.classList.remove("flash");},2200);}

/* ---------- ナビに基。を追加 ---------- */
var mangaNav=$('.nav-link[data-nav="manga"]');
if(mangaNav&&!$('.nav-link[data-nav="zu"]')){
  var zuBtn=el("button",mangaNav.className,"基。");zuBtn.type="button";zuBtn.dataset.nav="zu";
  var group=mangaNav.closest('[role="group"]')||mangaNav;
  group.parentNode.insertBefore(zuBtn,group);
  var sep=el("span","text-amber-500/40","|");sep.setAttribute("aria-hidden","true");
  group.parentNode.insertBefore(sep,group);
}
var mobileMenu=document.getElementById("mobile-menu");
if(mobileMenu){
  var mBtn=$('#mobile-menu [data-nav="zu"]');
  if(!mBtn){
    var topBtn=$('#mobile-menu [data-nav="top"]');
    mBtn=el("button","w-full text-left px-3 py-2 rounded text-sm tracking-[0.12em] text-[#ede6d6] hover:bg-amber-500/10");
    mBtn.type="button";mBtn.dataset.nav="zu";
    if(topBtn&&topBtn.nextSibling)mobileMenu.insertBefore(mBtn,topBtn.nextSibling);else mobileMenu.prepend(mBtn);
  }
  mBtn.textContent="基。 — ① 幹。 ② 型。";
  var kaiBtn=$('#mobile-menu [data-nav="archive"]');
  if(kaiBtn)kaiBtn.textContent="解。 — ① 問。 ② 正。 ③ 書。";
}
function showZu(){
  $$(".view-section").forEach(function(sec){sec.classList.toggle("hidden",sec.id!=="view-zu");});
  $$(".nav-link").forEach(function(b){b.classList.toggle("active",b.dataset.nav==="zu");});
  var mm=document.getElementById("mobile-menu");if(mm)mm.classList.add("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",function(ev){
  var b=ev.target.closest&&ev.target.closest('[data-nav="zu"]');
  if(b){ev.preventDefault();showZu();}
});

/* ---------- 基。ビュー ---------- */
var zuView=el("section","view-section hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12");
zuView.id="view-zu";
zuView.innerHTML=
 '<div class="text-center mb-6"><p class="text-[11px] tracking-[0.34em] text-amber-400/85">薬。シリーズ　出題基準とアプローチ</p>'+
 '<h2 class="font-mincho text-2xl sm:text-4xl tracking-[0.22em] text-[#f5efe2] mt-2">基。　幹と型</h2>'+
 '<p class="font-mincho text-sm sm:text-base text-[#f2d784] tracking-[0.14em] mt-2">全21大項目・82中項目・250小項目・962例示の幹とアプローチシリーズから、各教材へ渡れます。</p></div>';
var mangaView=document.getElementById("view-manga");
if(mangaView)mangaView.parentNode.insertBefore(zuView,mangaView);else document.querySelector("main").appendChild(zuView);

var zuBar=el("div","subtab-bar");zuBar.setAttribute("role","tablist");zuBar.setAttribute("aria-label","基。");
var zuPanels={};
[["miki","① 幹。"],["chika","② 型。"]].forEach(function(t){
  var b=el("button","subtab-btn",t[1]);b.type="button";b.dataset.subtab="zu-"+t[0];b.setAttribute("role","tab");
  b.addEventListener("click",function(){selectSub("zu",t[0]);});
  zuBar.appendChild(b);
  var p=el("div","subtab-panel space-y-5");p.id="subpanel-zu-"+t[0];p.dataset.pillar="zu";
  zuPanels[t[0]]=p;
});
zuView.appendChild(zuBar);zuView.appendChild(zuPanels.miki);zuView.appendChild(zuPanels.chika);
if(window.YakuSubtabs){
  window.YakuSubtabs.state.zu={tabs:[{id:"miki",label:"① 幹。"},{id:"chika",label:"② 型。"}],panels:zuPanels,bar:zuBar,current:"miki"};
  selectSub("zu","miki");
}

/* ---------- 共通部品 ---------- */
function roundBtns(store,key,onChange){
  var wrap=el("span","inline-flex gap-1 items-center");
  wrap.setAttribute("aria-label","周回チェック");
  [1,2,3].forEach(function(r){
    var cur=(store[key]&&store[key].round)||0;
    var b=el("button","round-btn"+(cur>=r?" on":""),r+"周");b.type="button";
    b.addEventListener("click",function(){
      var now=(store[key]&&store[key].round)||0;
      store[key]=store[key]||{};
      store[key].round=(now===r)?r-1:r;
      if(!store[key].round&&!store[key].fav)delete store[key];
      $$(".round-btn",wrap).forEach(function(x,i){x.classList.toggle("on",((store[key]&&store[key].round)||0)>=i+1);});
      if(onChange)onChange();
    });
    wrap.appendChild(b);
  });
  var fav=el("button","round-btn"+((store[key]&&store[key].fav)?" on":""),"★");fav.type="button";fav.title="お気に入り";
  fav.addEventListener("click",function(){
    store[key]=store[key]||{};store[key].fav=!store[key].fav;
    fav.classList.toggle("on",!!store[key].fav);
    if(!store[key].round&&!store[key].fav)delete store[key];
    if(onChange)onChange();
  });
  wrap.appendChild(fav);
  return wrap;
}
function jumpBtn(label,fn,prep){
  var b=el("button","jump-btn",esc(label)+(prep?' <span class="badge-prep">準備中</span>':""));b.type="button";
  b.addEventListener("click",fn);return b;
}
function linkOf(no){return (DATA.links.items||{})[no]||{};}
function zouImages(no){var z=linkOf(no).zou||{};return z.images&&z.images.length?z.images:(z.image?[z.image]:[]);}
function zouPageCount(examples){return examples.reduce(function(n,ex){return n+zouImages(ex.no).length;},0);}
function exampleRange(examples){
  if(!examples.length)return "";
  var first=examples[0].no,last=examples[examples.length-1].no;
  return "No."+first+(first===last?"":"〜"+last);
}
function gotoZou(no){goView("zu");selectSub("zu","miki");setTimeout(function(){showZouExample(no);},60);}
function gotoTan(no){
  goView("yomi");selectSub("hanashi","tan");
  setTimeout(function(){
    var item=document.getElementById("duo-item-"+no);
    if(item){var d=item.closest("details");if(d)d.open=true;flash(item);}
  },350);
}
function gotoKoe(no){
  goView("kiku");selectSub("kiku","koe");
  setTimeout(function(){playDuoTrack(majorOfNo[no]||1,true);flash(document.getElementById("duo-audio-shelf"));},350);
}
function gotoSetsu(no){
  goView("yomi");selectSub("hanashi","setsu");
  setTimeout(function(){showSetsu(no);flash(document.getElementById("setsu-basic"));},350);
}
function gotoMiki(no){
  goView("zu");selectSub("zu","miki");
  setTimeout(function(){
    var row=document.getElementById("zu-ex-"+no);
    if(row){var d=row;while(d){if(d.tagName==="DETAILS")d.open=true;d=d.parentElement;}flash(row);}
  },350);
}
function jumpSet(no,except){
  var wrap=el("span","inline-flex flex-wrap gap-1.5");
  var L=linkOf(no);
  if(except!=="miki")wrap.appendChild(jumpBtn("幹。",function(){gotoMiki(no);}));
  if(except!=="zou")wrap.appendChild(jumpBtn("図解",function(){gotoZou(no);},!zouImages(no).length));
  if(except!=="tan")wrap.appendChild(jumpBtn("例。",function(){gotoTan(no);}));
  if(except!=="koe")wrap.appendChild(jumpBtn("声。（大項目の音声）",function(){gotoKoe(no);}));
  if(except!=="setsu")wrap.appendChild(jumpBtn("説。",function(){gotoSetsu(no);}));
  return wrap;
}

/* ---------- 基。① 幹。 ---------- */
var zuSubjectFilter="すべて",zuSearch="";
function renderMiki(){
  var host=zuPanels.miki;host.innerHTML="";
  var head=el("div","text-center space-y-2");
  head.innerHTML='<h3 class="font-mincho text-xl sm:text-2xl tracking-[0.16em] text-[#f5efe2]">幹。　出題基準のマインドマップ</h3>'+
   '<p class="text-xs text-[#aba290] leading-relaxed">例示ごとに3周チェックを付け、図解・例。・声。・説。へ直接移動できます。図解版はこの画面の下部に収めています。</p>'+
   '<p id="zu-progress" class="text-xs text-amber-200/90"></p>';
  host.appendChild(head);
  var book=el("a","block max-w-2xl mx-auto text-center rounded-sm border border-amber-400/50 bg-amber-500/10 px-5 py-4 hover:border-amber-300 transition");
  book.href="zu/幹_出題基準マインドマップ.pdf";book.target="_blank";book.rel="noopener";
  book.innerHTML='<span class="font-mincho text-base sm:text-lg text-[#f2d784] tracking-[0.12em]">マインドマップ本体を開く</span>'+
    '<span class="block text-[11px] text-[#aba290] mt-1">出題基準マインドマップ　全104ページ　全体マップ、大項目マップ、中項目マップ、小項目マップを収録しています。</span>';
  host.appendChild(book);
  var subjects=["すべて"];
  DATA.mind.majors.forEach(function(m){if(subjects.indexOf(m.subject)<0)subjects.push(m.subject);});
  var tags=el("div","flex flex-wrap justify-center gap-2");
  subjects.forEach(function(s){
    var c=el("button","tag-chip"+(s===zuSubjectFilter?" on":""),esc(s));c.type="button";
    c.addEventListener("click",function(){zuSubjectFilter=s;renderMiki();});
    tags.appendChild(c);
  });
  host.appendChild(tags);
  var tools=el("div","flex flex-wrap justify-center gap-2 items-center");
  var search=el("input","bg-[#070b18] border border-amber-500/30 rounded-sm px-3 py-2 text-xs text-[#ede6d6] placeholder-[#aba290]/60 focus:outline-none focus:border-amber-400 min-w-[220px]");
  search.type="search";search.placeholder="例示・小項目・番号で絞り込み";search.value=zuSearch;
  search.addEventListener("input",function(){zuSearch=search.value.trim();renderZuTree();});
  tools.appendChild(search);
  [["すべて開く",true],["すべて閉じる",false]].forEach(function(t){
    var b=el("button","tag-chip",t[0]);b.type="button";
    b.addEventListener("click",function(){$$("#zu-tree details").forEach(function(d){d.open=t[1];});});
    tools.appendChild(b);
  });
  host.appendChild(tools);
  var tree=el("div","zu-tree space-y-3");tree.id="zu-tree";host.appendChild(tree);
  renderZuTree();updateZuProgress();
  renderZou(host);
}
function updateZuProgress(){
  var done=0,started=0;
  Object.keys(zuCheck).forEach(function(k){var r=zuCheck[k].round||0;if(r>=3)done++;if(r>=1)started++;});
  var p=document.getElementById("zu-progress");
  if(p)p.textContent="出題基準チェックリスト　3周完了 "+done+" ／ 962例示　着手 "+started+"例示";
  updateSummary();
}
function renderZuTree(){
  var tree=document.getElementById("zu-tree");if(!tree||!DATA.mind)return;
  tree.innerHTML="";
  var q=zuSearch;
  DATA.mind.majors.forEach(function(mj){
    if(zuSubjectFilter!=="すべて"&&mj.subject!==zuSubjectFilter)return;
    var majorEl=el("details","zu-major");
    var exCount=0,smallCount=0;
    mj.middles.forEach(function(md){md.smalls.forEach(function(sm){smallCount++;exCount+=sm.examples.length;});});
    var majorExamples=[];
    mj.middles.forEach(function(md){md.smalls.forEach(function(sm){majorExamples=majorExamples.concat(sm.examples);});});
    majorEl.appendChild(el("summary",null,
      '<span class="text-amber-300/85 text-sm">大項目'+mj.no+'</span><span>'+esc(mj.title)+'</span>'+
      '<span class="text-[11px] text-[#aba290]">'+esc(mj.subject)+'　小項目'+smallCount+'　例示'+exCount+'件　'+exampleRange(majorExamples)+'</span>'));
    var any=false;
    mj.middles.forEach(function(md){
      var midEl=el("details","zu-mid");
      midEl.appendChild(el("summary","text-sm text-[#f2d784] font-mincho tracking-[0.08em]",esc(md.title)));
      md.smalls.forEach(function(sm){
        var rows=sm.examples.filter(function(ex){
          if(!q)return true;
          return ex.no.indexOf(q)>=0||ex.text.indexOf(q)>=0||sm.title.indexOf(q)>=0||md.title.indexOf(q)>=0;
        });
        if(!rows.length)return;
        any=true;
        var smEl=el("details","zu-small");
        smEl.appendChild(el("summary","text-[13px] text-[#ede6d6]",esc(sm.title)+'<span class="text-[11px] text-[#aba290]">例示'+rows.length+'件　'+exampleRange(rows)+'</span>'));
        rows.forEach(function(ex){
          var row=el("div","zu-ex");row.id="zu-ex-"+ex.no;
          row.appendChild(el("span","no","No."+ex.no));
          row.appendChild(el("span","txt",esc(ex.text)));
          row.appendChild(roundBtns(zuCheck,ex.no,function(){save(K_ZU,zuCheck);updateZuProgress();}));
          row.appendChild(jumpSet(ex.no,"miki"));
          smEl.appendChild(row);
        });
        if(q)smEl.open=true;
        midEl.appendChild(smEl);
      });
      if(midEl.children.length>1){if(q)midEl.open=true;majorEl.appendChild(midEl);}
    });
    if(any||!q){if(q)majorEl.open=true;tree.appendChild(majorEl);}
  });
  if(!tree.children.length)tree.appendChild(el("p","text-center text-xs text-[#aba290] py-8","該当する例示がありません。"));
}

/* ---------- 基。① 幹。図解版 ---------- */
var zouDetail=null;
function renderZou(host){
  var section=el("div","space-y-5 pt-6 mt-6 border-t border-amber-500/25");section.id="zou-section";host.appendChild(section);host=section;
  host.appendChild(el("div","text-center space-y-2",
    '<h3 class="font-mincho text-xl sm:text-2xl tracking-[0.16em] text-[#f5efe2]">幹。　マインドマップ図解版</h3>'+
    '<p class="text-xs text-[#aba290]">出題基準マインドマップ図解版の全962例示を収録しています。大項目を選ぶと、小項目ごとに図解をまとめて開けます。</p>'));
  zouDetail=el("div","stage-card hidden");zouDetail.id="zou-detail";host.appendChild(zouDetail);
  var grid=el("div","grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4");
  DATA.mind.majors.forEach(function(mj){
    var smalls=0,exs=0,imgs=0,majorExamples=[];
    mj.middles.forEach(function(md){md.smalls.forEach(function(sm){smalls++;exs+=sm.examples.length;imgs+=zouPageCount(sm.examples);majorExamples=majorExamples.concat(sm.examples);});});
    var card=el("button","canon-card text-left rounded-sm p-5 group");card.type="button";card.id="zou-card-"+mj.no;
    var firstEx=mj.middles[0].smalls[0].examples[0];
    var thumb=(linkOf(firstEx.no).zou||{}).image;
    card.innerHTML=(thumb?'<img src="'+thumb+'" alt="大項目'+mj.no+'の図解の表紙" loading="lazy" class="zou-thumb rounded-sm border border-amber-500/20">':'')+
      '<div class="flex items-start justify-between gap-2"><span class="text-[11px] text-amber-300/85">大項目'+mj.no+'　'+esc(mj.subject)+'</span>'+
      (imgs?'<span class="text-[11px] text-emerald-300">図解'+imgs+'ページ</span>':'<span class="badge-prep">準備中</span>')+'</div>'+
      '<h4 class="font-mincho text-base text-[#f5efe2] tracking-[0.1em] mt-2 group-hover:text-[#f2d784] transition">'+esc(mj.title)+'</h4>'+
      '<p class="text-[11px] text-[#aba290] mt-1.5">小項目'+smalls+'　例示'+exs+'件　'+exampleRange(majorExamples)+'</p>';
    card.addEventListener("click",function(){showZouMajor(mj.no);});
    grid.appendChild(card);
  });
  host.appendChild(grid);
}
function zouFigure(no){
  var L=linkOf(no),ex=exByNo[no];
  var wrap=el("div","space-y-3");
  wrap.appendChild(el("h4","font-mincho text-base text-[#f2d784] tracking-[0.1em]","No."+no+"　"+esc(ex?ex.small:"")));
  if(ex)wrap.appendChild(el("p","text-xs sm:text-sm text-[#ede6d6] leading-relaxed",esc(ex.text)));
  var images=zouImages(no);
  if(images.length){
    wrap.appendChild(el("p","text-[11px] text-emerald-300","図解"+images.length+"ページ　画像をタップすると拡大します"));
    images.forEach(function(src,idx){
      var fig=el("figure","space-y-1.5");
      var img=el("img","zou-page rounded-sm border border-amber-500/30 cursor-zoom-in");
      img.src=src;img.alt="No."+no+"の図解 "+(idx+1)+"ページ目";img.loading="lazy";
      img.addEventListener("click",function(){openLightbox(src,img.alt);});
      fig.appendChild(img);
      fig.appendChild(el("figcaption","text-center text-[11px] text-[#aba290]","図解 "+(idx+1)+" ／ "+images.length+"ページ"));
      wrap.appendChild(fig);
    });
    if(L.zou.caption)wrap.appendChild(el("p","text-[11px] text-[#aba290]",esc(L.zou.caption)));
  }else{
    wrap.appendChild(el("p","text-xs text-[#aba290]",'この例示の図解は準備中です。幹。の例示文と例。の例文から先に進められます。'));
  }
  wrap.appendChild(jumpSet(no,"zou"));
  return wrap;
}
function showZouExample(no){
  if(!zouDetail)return;
  zouDetail.classList.remove("hidden");zouDetail.innerHTML="";
  zouDetail.appendChild(zouFigure(no));flash(zouDetail);
}
function showZouSmall(majorNo,middleTitle,smallTitle){
  var mj=DATA.mind.majors.filter(function(m){return m.no===majorNo;})[0];if(!mj||!zouDetail)return;
  var md=mj.middles.filter(function(m){return m.title===middleTitle;})[0];if(!md)return;
  var sm=md.smalls.filter(function(s){return s.title===smallTitle;})[0];if(!sm)return;
  zouDetail.classList.remove("hidden");zouDetail.innerHTML="";
  var back=jumpBtn("大項目"+mj.no+"へ戻る",function(){showZouMajor(mj.no);});
  zouDetail.appendChild(back);
  zouDetail.appendChild(el("h4","font-mincho text-lg text-[#f5efe2] tracking-[0.12em] mt-3",esc(sm.title)));
  zouDetail.appendChild(el("p","text-xs text-[#aba290] mt-1","大項目"+mj.no+"　"+esc(mj.title)+"　"+esc(md.title)+"　例示"+sm.examples.length+"件　"+exampleRange(sm.examples)+"　図解"+zouPageCount(sm.examples)+"ページ"));
  sm.examples.forEach(function(ex){
    var section=el("div","border-t border-amber-500/20 pt-5 mt-5");
    section.appendChild(zouFigure(ex.no));
    zouDetail.appendChild(section);
  });
  flash(zouDetail);
}
function showZouMajor(no){
  var mj=DATA.mind.majors.filter(function(m){return m.no===no;})[0];if(!mj||!zouDetail)return;
  zouDetail.classList.remove("hidden");zouDetail.innerHTML="";
  zouDetail.appendChild(el("h4","font-mincho text-lg text-[#f5efe2] tracking-[0.12em]","大項目"+mj.no+"　"+esc(mj.title)));
  mj.middles.forEach(function(md){
    zouDetail.appendChild(el("h5","font-mincho text-sm text-[#f2d784] mt-4 mb-2",esc(md.title)));
    var grid=el("div","grid grid-cols-1 sm:grid-cols-2 gap-3");
    md.smalls.forEach(function(sm){
      var first=sm.examples[0];
      var imgs=zouPageCount(sm.examples);
      var card=el("div","rounded-sm border border-amber-500/20 bg-[#070b18]/80 p-3.5 space-y-2");
      var sthumb=(linkOf(first.no).zou||{}).image;
      card.innerHTML=(sthumb?'<img src="'+sthumb+'" alt="'+esc(sm.title)+'の図解の表紙" loading="lazy" class="zou-thumb-small rounded-sm border border-amber-500/20 cursor-zoom-in" data-zou-thumb="'+first.no+'">':'')+
        '<div class="flex items-center justify-between gap-2"><span class="font-mincho text-sm text-[#ede6d6]">'+esc(sm.title)+'</span>'+
        (imgs?'<span class="text-[11px] text-emerald-300">図解'+imgs+'ページ</span>':'<span class="badge-prep">準備中</span>')+'</div>'+
        '<p class="text-[11px] text-[#aba290]">例示'+sm.examples.length+'件　'+exampleRange(sm.examples)+'</p>';
      var btns=el("div","flex flex-wrap gap-1.5");
      btns.appendChild(jumpBtn("図解をすべて見る",function(){showZouSmall(mj.no,md.title,sm.title);},!imgs));
      btns.appendChild(jumpBtn("幹。で開く",function(){gotoMiki(first.no);}));
      var thumbImg=card.querySelector("[data-zou-thumb]");
      if(thumbImg)thumbImg.addEventListener("click",function(){showZouSmall(mj.no,md.title,sm.title);});
      card.appendChild(btns);grid.appendChild(card);
    });
    zouDetail.appendChild(grid);
  });
  flash(zouDetail);
}
function openLightbox(src,alt){
  var box=el("div","fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out");
  var img=el("img","zou-lightbox rounded-sm");img.src=src;img.alt=alt||"";
  box.appendChild(img);
  box.addEventListener("click",function(){box.remove();});
  document.body.appendChild(box);
}

/* ---------- 基。② 型。アプローチシリーズ ---------- */
function renderChika(){
  var host=zuPanels.chika;if(!host||host.children.length)return;
  var head=el("div","text-center space-y-2");
  head.innerHTML='<h3 class="font-mincho text-xl sm:text-2xl tracking-[0.16em] text-[#f5efe2]">型。　アプローチシリーズ（本）</h3>'+
   '<p class="text-xs text-[#aba290] leading-relaxed">集中講義、アプローチ、やまかけ、用語の解像度を収めています。冊子名を押すと本体が開きます。</p>';
  host.appendChild(head);
  var groups=[
    ["集中講義",[
      ["集中講義　5年版　図解版","approach/集中講義_5年版_図解版.pdf","全138ページ"],
      ["集中講義　10年版　図解版","approach/集中講義_10年版_図解版.pdf","全289ページ"]]],
    ["アプローチ",[
      ["必須問題アプローチ　図解版","approach/アプローチ_必須_図解版.pdf","全36ページ"],
      ["理論問題アプローチ　①　図解版","approach/アプローチ_理論②_図解版.pdf","全32ページ"],
      ["理論問題アプローチ　②　図解版","approach/アプローチ_理論③_図解版.pdf","全28ページ"],
      ["実践問題アプローチ　①　図解版","approach/アプローチ_実践①_図解版.pdf","全36ページ"],
      ["実践問題アプローチ　②　図解版","approach/アプローチ_実践②_図解版.pdf","全28ページ"],
      ["実践問題アプローチ　③　図解版","approach/アプローチ_実践③_図解版.pdf","全52ページ"]]],
    ["やまかけ",[
      ["やまかけテキスト　5年版　図解版","approach/やまかけ_5年版_図解改訂版.pdf","全216ページ"],
      ["やまかけテキスト　10年版","approach/やまかけ_10年版.pdf","全148ページ"]]],
    ["用語の解像度",[
      ["用語の解像度","approach/用語の解像度.pdf","全969ページ"],
      ["用語の解像度　復習版","approach/用語の解像度_復習版.pdf","全88ページ"]]]
  ];
  groups.forEach(function(g){
    var box=el("div","orb-frame p-5 space-y-3");
    box.appendChild(el("h4","font-mincho text-base text-[#f2d784] tracking-[0.14em]",esc(g[0])));
    var grid=el("div","grid grid-cols-1 sm:grid-cols-2 gap-3");
    g[1].forEach(function(bk){
      var a=el("a","block rounded-sm border border-amber-400/40 bg-amber-500/10 px-4 py-3 hover:border-amber-300 transition");
      a.href=bk[1];a.target="_blank";a.rel="noopener";
      a.innerHTML='<span class="font-mincho text-sm sm:text-base text-[#f5efe2]">'+esc(bk[0])+'</span>'+
        '<span class="block text-xs text-[#aba290] mt-1">'+esc(bk[2])+'</span>';
      grid.appendChild(a);
    });
    box.appendChild(grid);host.appendChild(box);
  });
}

/* ---------- 話。① 例。962文 ---------- */
var duoMode = 1; // 1:読む / 2:思い出す / 3:仕上げ
var duoMidBySmall = null;

function duoMarkKeywords(text, keywords){
  var src = String(text || "");
  var kws = (keywords || []).slice().filter(Boolean).sort(function(a,b){return b.length-a.length;});
  var spans = [];
  kws.forEach(function(k){
    var i = src.indexOf(k);
    while(i >= 0){
      var overlap = spans.some(function(sp){return i < sp[1] && i + k.length > sp[0];});
      if(!overlap) spans.push([i, i + k.length]);
      i = src.indexOf(k, i + 1);
    }
  });
  spans.sort(function(a,b){return a[0]-b[0];});
  var out = "", last = 0;
  spans.forEach(function(sp){
    out += esc(src.slice(last, sp[0])) + '<span class="duo-kw" title="タップして開く">' + esc(src.slice(sp[0], sp[1])) + "</span>";
    last = sp[1];
  });
  return out + esc(src.slice(last));
}

function duoSentenceHtml(it){
  return duoMarkKeywords(it.text || it.kana || "", it.keywords);
}

function duoFirstSentence(text){
  var s = String(text || "").trim();
  if(!s) return "";
  var i = s.indexOf("。");
  return i >= 0 ? s.slice(0, i + 1) : s;
}

function duoDaysAgo(ts){
  if(!ts) return 0;
  var diff = Date.now() - ts;
  return Math.max(0, Math.floor(diff / 86400000));
}

function duoMidTitleOf(majorNo, smallTitle){
  if(!duoMidBySmall){
    duoMidBySmall = {};
    if(DATA.mind && DATA.mind.majors){
      DATA.mind.majors.forEach(function(mj){
        mj.middles.forEach(function(md){
          md.smalls.forEach(function(sm){
            duoMidBySmall[mj.no + ":" + sm.title] = md.title;
          });
        });
      });
    }
  }
  return duoMidBySmall[majorNo + ":" + smallTitle] || smallTitle || "";
}

function duoSetResult(no, ok){
  var rec = duoCheck[no] ? Object.assign({}, duoCheck[no]) : {};
  if(ok){
    rec.miss = false;
    delete rec.missAt;
    if(!rec.round || rec.round < 2) rec.round = 2;
  } else {
    rec.miss = true;
    rec.missAt = Date.now();
  }
  if(!rec.round && !rec.fav && !rec.miss) delete duoCheck[no];
  else duoCheck[no] = rec;
  save(K_DUO, duoCheck);
  updateDuoProgress();
}

function renderTan(){
  var panel=document.getElementById("subpanel-hanashi-tan");if(!panel||!DATA.duo)return;
  var frame=null;
  $$(".orb-frame",panel).forEach(function(f){if(f.textContent.indexOf("核の文と手がかりの文")>=0)frame=f;});
  if(!frame)return;
  var h=frame.querySelector("h3");
  if(h)h.textContent="例。　核の文と手がかりの文";
  $$("span",frame).forEach(function(s){if(/^大項目\d+$/.test(s.textContent.trim()))s.remove();});
  var old=document.getElementById("duo962-wrap");if(old)old.remove();
  var wrap=el("div","space-y-3 text-left");wrap.id="duo962-wrap";
  wrap.appendChild(el("p","text-xs text-[#aba290] leading-relaxed text-center",
    "出題基準の962例示に対応する核の文と手がかりの文です。1周目で手がかりの文と核の文を読み、2周目で思い出し、3周目で言えなかった文を仕上げます。"));
  var book=el("a","block max-w-2xl mx-auto text-center rounded-sm border border-amber-400/50 bg-amber-500/10 px-5 py-4 hover:border-amber-300 transition");
  book.href="zu/単_Dの意志_DUO例文集.pdf";book.target="_blank";book.rel="noopener";
  book.innerHTML='<span class="font-mincho text-base sm:text-lg text-[#f2d784] tracking-[0.12em]">D（Duo）の意志　本体を開く</span>'+
    '<span class="block text-xs text-[#aba290] mt-1">核の文と手がかりの文　全48ページ　全21大項目・全962文を収録しています。</span>';
  wrap.appendChild(book);

  var modeBar=el("div","duo-mode-bar");modeBar.setAttribute("role","tablist");modeBar.setAttribute("aria-label","周回の使い分け");
  [[1,"1周目　読む"],[2,"2周目　思い出す"],[3,"3周目　仕上げ"]].forEach(function(m){
    var b=el("button","tag-chip"+(duoMode===m[0]?" on":""),m[1]);b.type="button";b.dataset.duoMode=String(m[0]);
    b.addEventListener("click",function(){
      duoMode=m[0];
      $$("[data-duo-mode]",modeBar).forEach(function(x){x.classList.toggle("on",+x.dataset.duoMode===duoMode);});
      draw();
    });
    modeBar.appendChild(b);
  });
  wrap.appendChild(modeBar);

  var tools=el("div","flex flex-wrap justify-center gap-2 items-center");
  var sel=el("select","bg-[#070b18] border border-amber-500/30 rounded-sm px-3 py-2 text-xs text-[#ede6d6] min-h-[44px]");
  sel.innerHTML='<option value="0">すべての大項目</option>'+DATA.mind.majors.map(function(m){
    return '<option value="'+m.no+'">大項目'+m.no+'　'+esc(m.title)+'</option>';}).join("");
  var search=el("input","bg-[#070b18] border border-amber-500/30 rounded-sm px-3 py-2 text-xs text-[#ede6d6] placeholder-[#aba290]/60 min-w-[240px] min-h-[44px] flex-1 max-w-md");
  search.type="search";search.placeholder="重要語・手がかり・番号で検索";
  var prog=el("span","text-xs text-amber-200/90");prog.id="duo-progress";
  tools.appendChild(sel);tools.appendChild(search);tools.appendChild(prog);
  wrap.appendChild(tools);
  var list=el("div","zu-tree space-y-3");list.id="duo962-list";wrap.appendChild(list);
  frame.appendChild(wrap);

  function matchSearch(it,q){
    if(!q)return true;
    return it.no.indexOf(q)>=0||it.small.indexOf(q)>=0||(it.text||"").indexOf(q)>=0||(it.kana||"").indexOf(q)>=0||
      (it.hook||"").indexOf(q)>=0||it.keywords.join(" ").indexOf(q)>=0||it.related.join(" ").indexOf(q)>=0;
  }

  function makeRow(it){
    var rec=duoCheck[it.no]||{};
    var row=el("div","duo-item"+(duoMode===2?" duo-hide":""));row.id="duo-item-"+it.no;
    row.appendChild(el("span","text-amber-300/90 text-xs min-w-[3.4em]","No."+it.no));
    var body=el("div","flex-1 min-w-[15rem] space-y-1.5");

    if(duoMode===1){
      if(it.hook) body.appendChild(el("p","duo-hook",duoMarkKeywords(it.hook,it.keywords)));
      body.appendChild(el("p","text-[13px] sm:text-sm text-[#ede6d6] leading-relaxed",duoSentenceHtml(it)));
    } else if(duoMode===2){
      if(it.hook) body.appendChild(el("p","duo-hook",duoMarkKeywords(it.hook,it.keywords)));
      var coreBtn=el("button","duo-core-hide","核の文を表示する");coreBtn.type="button";
      var coreText=el("p","text-[13px] sm:text-sm text-[#ede6d6] leading-relaxed hidden",duoSentenceHtml(it));
      coreBtn.addEventListener("click",function(){
        var hidden=coreText.classList.toggle("hidden");
        coreBtn.textContent=hidden?"核の文を表示する":"核の文を隠す";
      });
      body.appendChild(coreBtn);
      body.appendChild(coreText);
    } else {
      var days=duoDaysAgo(rec.missAt);
      var hintLine=el("div","flex flex-wrap items-center gap-2");
      hintLine.appendChild(el("span","duo-mid-hint",esc(duoMidTitleOf(it.major,it.small))));
      hintLine.appendChild(el("span","duo-days","前回から"+days+"日"));
      body.appendChild(hintLine);
      if(it.hook) body.appendChild(el("p","duo-hook",esc(duoFirstSentence(it.hook))));
      var coreBtn3=el("button","duo-core-hide","核の文と全文を確認する");coreBtn3.type="button";
      var coreText3=el("div","space-y-1.5 hidden");
      if(it.hook) coreText3.appendChild(el("p","duo-hook",duoMarkKeywords(it.hook,it.keywords)));
      coreText3.appendChild(el("p","text-[13px] sm:text-sm text-[#ede6d6] leading-relaxed",duoSentenceHtml(it)));
      coreBtn3.addEventListener("click",function(){
        var hidden=coreText3.classList.toggle("hidden");
        coreBtn3.textContent=hidden?"核の文と全文を確認する":"核の文を隠す";
      });
      body.appendChild(coreBtn3);
      body.appendChild(coreText3);
    }

    var kws=el("div","flex flex-wrap gap-1.5 items-center");
    kws.appendChild(el("span","text-[10px] text-[#aba290]","重要語"));
    it.keywords.forEach(function(k,ki){kws.appendChild(el("span","kw-chip"+(ki<2?" duo-orange":""),esc(k)));});
    if(it.related.length)kws.appendChild(el("span","text-[11px] text-[#aba290]","関連　"+esc(it.related.join("・"))));
    kws.appendChild(el("span","text-[11px] text-[#aba290]","　"+esc(it.small)));
    body.appendChild(kws);
    row.appendChild(body);

    if(duoMode===2||duoMode===3){
      var judge=el("span","duo-judge");
      var okBtn=el("button","duo-judge-btn ok"+(rec.miss===false?" on":""),"言えた");okBtn.type="button";
      var ngBtn=el("button","duo-judge-btn ng"+(rec.miss===true?" on":""),"言えなかった");ngBtn.type="button";
      okBtn.addEventListener("click",function(){
        duoSetResult(it.no,true);
        if(duoMode===3) draw();
        else {okBtn.classList.add("on");ngBtn.classList.remove("on");}
      });
      ngBtn.addEventListener("click",function(){
        duoSetResult(it.no,false);
        if(duoMode===3) draw();
        else {ngBtn.classList.add("on");okBtn.classList.remove("on");}
      });
      judge.appendChild(okBtn);judge.appendChild(ngBtn);
      row.appendChild(judge);
    }

    row.appendChild(roundBtns(duoCheck,it.no,function(){save(K_DUO,duoCheck);updateDuoProgress();}));
    row.appendChild(jumpSet(it.no,"tan"));
    return row;
  }

  function draw(){
    list.innerHTML="";
    var q=search.value.trim(),major=+sel.value;

    if(duoMode===3){
      var missed=DATA.duo.items.filter(function(it){
        var rec=duoCheck[it.no];
        if(!rec||!rec.miss) return false;
        if(major&&it.major!==major) return false;
        return matchSearch(it,q);
      }).sort(function(a,b){
        var ta=(duoCheck[a.no]&&duoCheck[a.no].missAt)||0;
        var tb=(duoCheck[b.no]&&duoCheck[b.no].missAt)||0;
        return ta-tb;
      });
      if(!missed.length){
        list.appendChild(el("p","text-center text-xs text-[#aba290] py-8","言えなかった文はありません。2周目で記録した文がここに古い順で並びます。"));
        return;
      }
      var box=el("div","border border-amber-500/20 bg-[#0b1022]/75 rounded-sm");
      box.appendChild(el("p","px-3 py-2 text-xs text-amber-200/90","要復習 "+missed.length+"文（古い順）"));
      missed.forEach(function(it){box.appendChild(makeRow(it));});
      list.appendChild(box);
      return;
    }

    DATA.mind.majors.forEach(function(mj){
      if(major&&mj.no!==major)return;
      var items=DATA.duo.items.filter(function(it){
        if(it.major!==mj.no)return false;
        return matchSearch(it,q);
      });
      if(!items.length)return;
      var d=el("details","zu-major");
      d.appendChild(el("summary",null,'<span class="text-amber-300/85 text-sm">大項目'+mj.no+'</span><span>'+esc(mj.title)+'</span><span class="text-[11px] text-[#aba290]">'+items.length+'文</span>'));
      var audioBtn=jumpBtn("声。でこの大項目の音声を聴く",function(){gotoKoe(items[0].no);});
      var head=el("div","px-3 pt-2");head.appendChild(audioBtn);d.appendChild(head);
      items.forEach(function(it){d.appendChild(makeRow(it));});
      if(q||major)d.open=true;
      list.appendChild(d);
    });
    if(!list.children.length)list.appendChild(el("p","text-center text-xs text-[#aba290] py-8","該当する例文がありません。"));
  }

  list.addEventListener("click",function(ev){var k=ev.target.closest(".duo-kw");if(k&&k.closest(".duo-hide"))k.classList.toggle("revealed");});
  sel.addEventListener("change",draw);
  search.addEventListener("input",draw);
  draw();updateDuoProgress();
}

function updateDuoProgress(){
  var done=0,review=0;
  Object.keys(duoCheck).forEach(function(k){
    var rec=duoCheck[k]||{};
    if((rec.round||0)>=3)done++;
    if(rec.miss)review++;
  });
  var p=document.getElementById("duo-progress");
  if(p)p.textContent="3周完了 "+done+" ／ 962文　要復習 "+review+"文";
  updateSummary();
}

/* ---------- 聴。① 声。DUO音声棚 ---------- */
var duoVoice="ryusei",duoTrack=1;
function duoAudioEl(){return document.getElementById("duo-audio");}
function playDuoTrack(major,autoplay){
  duoTrack=Math.max(1,Math.min(21,major||1));
  var a=duoAudioEl();if(!a)return;
  var src="audio/duo/"+duoVoice+"/"+String(duoTrack).padStart(2,"0")+".mp3?v=20261220c";
  if(a.getAttribute("src")!==src)a.src=src;
  var rate=document.getElementById("duo-rate");a.playbackRate=rate?+rate.value:1;
  $$("#duo-track-list .tag-chip").forEach(function(c,i){c.classList.toggle("on",i+1===duoTrack);});
  var now=document.getElementById("duo-now");
  var mj=DATA.mind&&DATA.mind.majors[duoTrack-1];
  if(now)now.textContent="大項目"+duoTrack+(mj?"　"+mj.title:"")+"　"+(duoVoice==="ryusei"?"青山龍星":"四国めたん");
  if(autoplay)a.play().catch(function(){});
}
function renderKoeShelf(){
  var panel=document.getElementById("subpanel-kiku-koe");if(!panel||!DATA.mind)return;
  var shelf=null;
  $$(".orb-frame",panel).forEach(function(f){if(f.textContent.indexOf("962文の読み上げ")>=0)shelf=f;});
  if(!shelf){shelf=el("div","orb-frame p-5 space-y-3");panel.appendChild(shelf);}
  shelf.id="duo-audio-shelf";shelf.innerHTML="";panel.prepend(shelf);
  shelf.appendChild(el("p","font-cinzel text-[10px] tracking-[0.3em] text-amber-400/85","DUO 962 — READ ALOUD"));shelf.appendChild(el("h3","font-mincho text-xl sm:text-2xl tracking-[0.16em] text-[#f5efe2]","★ 例。　核の文と手がかりの文　962文の読み上げ"));
  shelf.appendChild(el("p","text-[11px] text-[#aba290] leading-relaxed","話。① 例。の962文を、手がかりの文から核の文の順に、大項目1〜21に分けて読み上げた音声です。青山龍星・四国めたん各21トラック。話者と再生速度を選んで、連続再生できます。"));
  var tools=el("div","flex flex-wrap gap-2 items-center");
  [["ryusei","青山龍星"],["metan","四国めたん"]].forEach(function(v){
    var b=el("button","tag-chip"+(duoVoice===v[0]?" on":""),v[1]);b.type="button";b.dataset.voice=v[0];
    b.addEventListener("click",function(){
      duoVoice=v[0];
      $$("#duo-audio-shelf [data-voice]").forEach(function(x){x.classList.toggle("on",x.dataset.voice===duoVoice);});
      var wasPlaying=duoAudioEl()&&!duoAudioEl().paused;
      playDuoTrack(duoTrack,wasPlaying);
    });
    tools.appendChild(b);
  });
  var rate=el("select","bg-[#070b18] border border-amber-500/30 rounded-sm px-2 py-2 text-xs text-[#ede6d6] min-h-[44px]");
  rate.id="duo-rate";rate.setAttribute("aria-label","再生速度");
  rate.innerHTML=[0.75,1,1.25,1.5,1.75,2].map(function(r){return '<option value="'+r+'"'+(r===1?" selected":"")+">"+r+"倍速</option>";}).join("");
  rate.addEventListener("change",function(){var a=duoAudioEl();if(a)a.playbackRate=+rate.value;});
  tools.appendChild(rate);
  var contLabel=el("label","inline-flex items-center gap-2 text-xs text-[#aba290] cursor-pointer min-h-[44px]");
  var cont=el("input");cont.type="checkbox";cont.id="duo-continuous";cont.checked=true;
  contLabel.appendChild(cont);contLabel.appendChild(document.createTextNode("連続再生"));
  tools.appendChild(contLabel);
  var toTan=jumpBtn("話。① 例。で例文を読む",function(){goView("yomi");selectSub("hanashi","tan");});
  tools.appendChild(toTan);
  shelf.appendChild(tools);
  shelf.appendChild(el("p","text-xs text-amber-200/90"));shelf.lastChild.id="duo-now";
  var audio=el("audio","w-full");audio.id="duo-audio";audio.controls=true;audio.preload="none";
  audio.addEventListener("ended",function(){
    var c=document.getElementById("duo-continuous");
    if(c&&c.checked&&duoTrack<21)playDuoTrack(duoTrack+1,true);
  });
  shelf.appendChild(audio);
  var list=el("div","flex flex-wrap gap-1.5");list.id="duo-track-list";
  DATA.mind.majors.forEach(function(mj){
    var b=el("button","tag-chip","大項目"+mj.no+"　"+esc(mj.title));b.type="button";
    b.addEventListener("click",function(){playDuoTrack(mj.no,true);});
    list.appendChild(b);
  });
  shelf.appendChild(list);
  playDuoTrack(1,false);
}

/* ---------- 話。② 説。基本書962 ---------- */
var setsuNo="001",setsuStage=0;
function renderSetsuBasic(){
  var panel=document.getElementById("subpanel-hanashi-setsu");if(!panel)return;
  if(document.getElementById("setsu-basic"))return;
  var box=el("div","orb-frame p-5 sm:p-6 space-y-4");box.id="setsu-basic";
  box.innerHTML='<div class="text-center space-y-1.5"><h3 class="font-mincho text-xl tracking-[0.16em] text-[#f5efe2]">説。　スピーカーノート　全962例示</h3>'+
   '<p class="text-xs text-[#aba290] leading-relaxed">症例の内容を空雨傘のフレームワークで語ります。出題基準の例示ごとに、事実である空、解釈である雨、行動である傘の順に、自分の言葉で説明します。先に自分で話してから、空から順に開いて確かめてください。</p></div>';
  var tools=el("div","flex flex-wrap justify-center gap-2 items-center");
  var input=el("input","bg-[#070b18] border border-amber-500/30 rounded-sm px-3 py-2 text-sm text-[#ede6d6] w-28 min-h-[44px]");
  input.id="setsu-no-input";input.type="number";input.min="1";input.max="962";input.value="1";input.setAttribute("aria-label","例示番号");
  var show=el("button","tag-chip on","表示する");show.type="button";
  show.addEventListener("click",function(){
    var n=Math.max(1,Math.min(962,parseInt(input.value,10)||1));
    showSetsu(String(n).padStart(3,"0"));
  });
  var prev=el("button","tag-chip","前の例示");prev.type="button";
  prev.addEventListener("click",function(){showSetsu(String(Math.max(1,parseInt(setsuNo,10)-1)).padStart(3,"0"));});
  var next=el("button","tag-chip","次の例示");next.type="button";
  next.addEventListener("click",function(){showSetsu(String(Math.min(962,parseInt(setsuNo,10)+1)).padStart(3,"0"));});
  tools.appendChild(input);tools.appendChild(show);tools.appendChild(prev);tools.appendChild(next);
  box.appendChild(tools);
  var body=el("div","space-y-3");body.id="setsu-basic-body";box.appendChild(body);
  panel.appendChild(box);
  showSetsu("001");
}
function showSetsu(no){
  setsuNo=no;setsuStage=0;
  var input=document.getElementById("setsu-no-input");if(input)input.value=parseInt(no,10);
  var body=document.getElementById("setsu-basic-body");if(!body)return;
  var ex=exByNo[no],L=linkOf(no),duo=duoByNo[no];
  body.innerHTML="";
  body.appendChild(el("h4","font-mincho text-base text-[#f2d784]","No."+no+(ex?"　大項目"+ex.major+"　"+esc(ex.small):"")));
  if(ex)body.appendChild(el("p","text-sm text-[#ede6d6] leading-relaxed",esc(ex.text)));
  if(duo)body.appendChild(el("p","text-xs text-[#aba290] leading-relaxed","重要語　"+esc(duo.keywords.join("・"))));
  var stages=[["空","事実として確かめられること",L.setsu&&L.setsu.sora],
              ["雨","事実から読み取れる解釈",L.setsu&&L.setsu.ame],
              ["傘","解釈をもとにした行動と判断",L.setsu&&L.setsu.kasa]];
  var stageWrap=el("div","grid grid-cols-1 md:grid-cols-3 gap-3");
  stages.forEach(function(st,i){
    var card=el("div","stage-card space-y-2"+(i>0?" opacity-60":""));
    card.innerHTML='<p class="font-mincho text-lg text-[#f2d784]">'+st[0]+'</p><p class="text-[11px] text-[#aba290]">'+st[1]+'</p>'+
      (st[2]?'<p class="text-xs sm:text-sm text-[#ede6d6] leading-relaxed stage-text hidden">'+esc(st[2])+"</p>"
           :'<p class="text-xs text-[#aba290]">この例示の'+st[0]+'は準備中です。まず自分の言葉で話してみてください。</p>');
    stageWrap.appendChild(card);
  });
  body.appendChild(stageWrap);
  var tools=el("div","flex flex-wrap gap-2");
  var reveal=el("button","tag-chip","空から順に開く");reveal.type="button";
  reveal.addEventListener("click",function(){
    var cards=$$(".stage-card",stageWrap);
    if(setsuStage<3){
      var card=cards[setsuStage];card.classList.remove("opacity-60");
      var t=card.querySelector(".stage-text");if(t)t.classList.remove("hidden");
      setsuStage++;
      reveal.textContent=setsuStage>=3?"すべて開きました":"次を開く";
    }
  });
  if(stages.some(function(st){return !!st[2];}))tools.appendChild(reveal);
  var copy=el("button","tag-chip","Gemini Liveで説明する練習プロンプトをコピー");copy.type="button";
  copy.addEventListener("click",function(){
    var prompt="薬剤師国家試験の出題基準の例示を題材に、空・雨・傘の枠組みで説明する練習をしたいです。例示は「"+(ex?ex.text:"")+"」です。まず私に、事実である空、解釈である雨、行動である傘の順で説明させてください。私の説明が終わったら、抜けている論点と誤りを指摘し、最後に模範となる説明を短く示してください。";
    function done(){copy.textContent="コピーしました";setTimeout(function(){copy.textContent="Gemini Liveで説明する練習プロンプトをコピー";},2000);}
    function fallback(){var ta=document.createElement("textarea");ta.value=prompt;document.body.appendChild(ta);ta.select();try{if(document.execCommand("copy"))done();else copy.textContent="コピーできませんでした";}catch(e){copy.textContent="コピーできませんでした";}ta.remove();}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(prompt).then(done,fallback);else fallback();
  });
  tools.appendChild(copy);
  tools.appendChild(jumpSet(no,"setsu"));
  body.appendChild(tools);
}

/* ---------- 解。③ 書。計算メモ ---------- */
function renderKeisan(){
  var panel=document.getElementById("subpanel-kai-sho");if(!panel||!DATA.keisan)return;
  if(document.getElementById("keisan-box"))return;
  var box=el("div","space-y-4");box.id="keisan-box";
  box.appendChild(el("div","text-center space-y-1.5",
    '<h3 class="font-mincho text-xl tracking-[0.16em] text-[#f5efe2]">計算・公式・数値・書き分けのメモ</h3>'+
    '<p class="text-xs text-[#aba290]">'+DATA.keisan.categories.map(function(c){return c.title+c.count+'件';}).join('、')+'を、手で書いて3周します。</p>'));
  DATA.keisan.categories.forEach(function(cat){
    var d=el("details","zu-major");
    var done=cat.items.filter(function(it){return (keiCheck[it.id]&&keiCheck[it.id].round||0)>=3;}).length;
    d.appendChild(el("summary",null,'<span>'+esc(cat.title)+'</span><span class="text-[11px] text-[#aba290]">全'+cat.count+'件　3周完了 '+done+'件</span>'));
    cat.items.forEach(function(it,i){
      var row=el("div","zu-ex");
      row.appendChild(el("span","no",cat.title+" "+(i+1)));
      row.appendChild(el("span","txt",it.title?esc(it.title):esc(cat.title+' '+(i+1))));
      if(it.note)row.appendChild(el("span","text-[11px] text-[#aba290]",esc(it.note)));
      row.appendChild(roundBtns(keiCheck,it.id,function(){save(K_KEI,keiCheck);}));
      d.appendChild(row);
    });
    box.appendChild(d);
  });
  panel.appendChild(box);
}


/* ---------- 解。③ 書。区分ごとの問題（過去問チェックリスト1,725問） ---------- */
function renderShoChecklist(){
  var panel=document.getElementById("subpanel-kai-sho");if(!panel||!DATA.checklist)return;
  if(document.getElementById("sho-checklist-box"))return;
  var cats=["計算","構造式","数値","書き分け"];
  var byCat={};cats.forEach(function(c){byCat[c]=[];});
  DATA.checklist.items.forEach(function(it){if(byCat[it[9]])byCat[it[9]].push(it);});
  var total=cats.reduce(function(s,c){return s+byCat[c].length;},0);
  var box=el("div","space-y-4");box.id="sho-checklist-box";
  box.appendChild(el("div","text-center space-y-1.5",
    '<h3 class="font-mincho text-xl tracking-[0.16em] text-[#f5efe2]">書。区分ごとの問題</h3>'+
    '<p class="text-xs text-[#aba290]">'+cats.map(function(c){return c+byCat[c].length+'問';}).join('、')+'の全'+total+'問です。対象外の問は含めていません。手で書いて3周します。</p>'));
  cats.forEach(function(cat){
    var items=byCat[cat];
    var d=el("details","zu-major");
    var done=items.filter(function(it){return (keiCheck["sho-"+it[2]+"-"+it[3]]&&keiCheck["sho-"+it[2]+"-"+it[3]].round||0)>=3;}).length;
    var sum=el("summary",null,'<span>'+esc(cat)+'</span><span class="text-[11px] text-[#aba290]">全'+items.length+'問　3周完了 <span class="sho-done">'+done+'</span>問</span>');
    d.appendChild(sum);
    var rendered=false;
    d.addEventListener("toggle",function(){
      if(!d.open||rendered)return;rendered=true;
      items.forEach(function(it){
        var row=el("div","zu-ex");
        row.appendChild(el("span","no","第"+it[2]+"回 問"+it[3]));
        row.appendChild(el("span","txt",esc(it[4])));
        row.appendChild(el("span","text-[11px] text-[#aba290]",esc(DATA.checklist.books[it[0]-1].title+" "+it[1]+"番　"+it[5])));
        if(it[8])row.appendChild(el("span","badge-prep",esc(it[8])));
        row.appendChild(roundBtns(keiCheck,"sho-"+it[2]+"-"+it[3],function(){
          save(K_KEI,keiCheck);
          var dn=items.filter(function(x){return (keiCheck["sho-"+x[2]+"-"+x[3]]&&keiCheck["sho-"+x[2]+"-"+x[3]].round||0)>=3;}).length;
          var sp=sum.querySelector(".sho-done");if(sp)sp.textContent=dn;
        }));
        d.appendChild(row);
      });
    });
    box.appendChild(d);
  });
  panel.appendChild(box);
}

/* ---------- 読。① 描。生涯の書の表紙棚 ---------- */
function renderLifeCovers(){
  var panel=document.getElementById("subpanel-yomu-e");if(!panel)return;
  if(document.getElementById("life-covers"))return;
  var books=[
    ["astrea","第1巻","楽譜を聴く者","アストレア"],
    ["leonhardt","第2巻","受容体の向こう側","レオンハルト"],
    ["clara","第3巻","明日を守る設計図","クララ"],
    ["johannes","第4巻","薬の正典","ヨハネス"]];
  var box=el("div","space-y-4");box.id="life-covers";
  box.appendChild(el("h3","font-mincho text-xl tracking-[0.16em] text-[#f5efe2] text-center","観測者の生涯の書"));
  var grid=el("div","grid grid-cols-2 lg:grid-cols-4 gap-4");
  books.forEach(function(b){
    var card=el("button","cover-card canon-card text-left rounded-sm overflow-hidden group");card.type="button";
    card.innerHTML='<img src="l/'+b[0]+'-c.webp" alt="観測者の生涯の書 '+b[1]+' '+esc(b[2])+'" loading="lazy">'+
      '<div class="p-3"><p class="text-[11px] text-amber-300/85">'+b[1]+'</p>'+
      '<p class="font-mincho text-sm text-[#f5efe2] group-hover:text-[#f2d784] transition">'+esc(b[2])+'</p>'+
      '<p class="text-[11px] text-[#aba290] mt-0.5">'+esc(b[3])+'</p></div>';
    card.addEventListener("click",function(){
      if(window.SouLife&&window.SouLife.open)window.SouLife.open(b[0]);
    });
    grid.appendChild(card);
  });
  box.appendChild(grid);
  panel.appendChild(box);
}

/* ---------- 遊。③ 型。へ五千語の迷宮（ラビリンス）を移す ---------- */
function arrangeAsobi(){
  var shi=document.getElementById("subpanel-asobi-shi");
  var kata=document.getElementById("subpanel-asobi-kata");
  if(!shi||!kata)return;
  var link=$('a[href*="gosen"]',shi);
  if(link){
    var grid=$(".grid",kata);
    if(!grid){grid=el("div","grid grid-cols-1 sm:grid-cols-2 gap-4");kata.appendChild(grid);}
    grid.appendChild(link);
  }
}

/* ---------- トップ進捗サマリーと六つの柱 ---------- */
var summaryEls=null;
function barRow(label){
  var row=el("div","space-y-1.5");
  row.innerHTML='<div class="flex items-baseline justify-between gap-3"><span class="font-mincho text-sm text-[#ede6d6] tracking-[0.08em]">'+esc(label)+'</span><span class="text-xs text-amber-200/90 bar-num"></span></div>'+
    '<div class="bar-wrap"><div class="bar-fill" style="width:0%"></div></div><p class="text-[11px] text-[#aba290] bar-sub"></p>';
  return row;
}
function setBar(row,done,total,sub){
  if(!row)return;
  var pct=total?done/total*100:0;row.querySelector(".bar-num").textContent=done.toLocaleString()+" ／ "+total.toLocaleString()+"　"+(done&&pct<0.1?pct.toFixed(2):Math.round(pct*10)/10)+"%";
  row.querySelector(".bar-fill").style.width=(total?done/total*100:0)+"%";
  row.querySelector(".bar-sub").textContent=sub||"";
}
function updateSummary(){
  if(!summaryEls)return;
  var zuDone=Object.keys(zuCheck).filter(function(k){return (zuCheck[k].round||0)>=3;}).length;
  var duoDone=Object.keys(duoCheck).filter(function(k){return (duoCheck[k].round||0)>=3;}).length;
  var prog=load("sou_orb_progress_v1");
  var mastered=0,once=0,review=0;
  Object.keys(prog).forEach(function(k){
    if(prog[k]==="mastered")mastered++;else if(prog[k]==="once")once++;else if(prog[k]==="review")review++;
  });
  setBar(summaryEls.zu,zuDone,962,"出題基準チェックリストの3周完了");
  setBar(summaryEls.q,mastered,3450,"過去問の卒業　1回正解 "+once.toLocaleString()+"問　要復習 "+review.toLocaleString()+"問　重点は1,725問");
  setBar(summaryEls.duo,duoDone,962,"例文962文の3周完了");
}
function renderTopSummary(){
  var top=document.getElementById("view-top");if(!top)return;
  if(document.getElementById("top-summary"))return;
  var pillarH=null;
  $$("h2",top).forEach(function(h){if(h.textContent.indexOf("六つの柱")>=0)pillarH=h;});
  var box=el("div","max-w-5xl mx-auto px-4 sm:px-6 pt-10");
  box.id="top-summary";
  var panel=el("div","orb-frame p-5 sm:p-7 space-y-5");
  panel.appendChild(el("div","text-center space-y-1",
    '<p class="text-[11px] tracking-[0.34em] text-amber-400/85">全体進捗</p>'+
    '<h2 class="font-mincho text-xl sm:text-2xl tracking-[0.2em] text-[#f5efe2]">学習の進み具合</h2>'));
  summaryEls={zu:barRow("基。幹。　出題基準962例示"),q:barRow("解。問。　過去問3,450問"),duo:barRow("話。例。　例文962文")};
  panel.appendChild(summaryEls.zu);panel.appendChild(summaryEls.q);panel.appendChild(summaryEls.duo);
  var shortcuts=el("div","grid grid-cols-3 sm:grid-cols-6 gap-2");
  [["zu","基。"],["manga","読。"],["archive","解。"],["kiku","聴。"],["yomi","話。"],["trial","遊。"]].forEach(function(s){
    var b=el("button","tag-chip font-mincho text-base",s[1]);b.type="button";b.dataset.nav=s[0];
    shortcuts.appendChild(b);
  });
  panel.appendChild(shortcuts);
  box.appendChild(panel);
  if(pillarH){
    var anchor=pillarH;
    while(anchor.parentElement&&anchor.parentElement!==top&&!anchor.classList.contains("max-w-5xl"))anchor=anchor.parentElement;
    anchor.parentNode.insertBefore(box,anchor);
  }else top.appendChild(box);
  updateSummary();
}
function addZuPillarCard(){
  var grid=document.getElementById("six-canons-grid");if(!grid)return;
  if($('[data-nav="zu"]',grid))return;
  var card=el("button","canon-card text-left rounded-sm p-6 group border-amber-400/45");card.type="button";card.dataset.nav="zu";
  card.innerHTML='<div class="flex items-start justify-between gap-3">'+
    '<div class="canon-emblem w-12 h-12 rounded-full flex items-center justify-center font-mincho text-xl font-bold text-[#f2d784] shrink-0">基。</div>'+
    '<span class="text-[10px] tracking-[0.2em] text-amber-300/85 border border-amber-500/30 px-2 py-0.5 rounded-full">21大項目・962例示</span></div>'+
    '<h3 class="font-mincho text-lg text-[#f5efe2] tracking-[0.14em] mt-4 group-hover:text-[#f2d784] transition">幹。の出題基準のマインドマップ・型。のアプローチシリーズ（本）</h3>'+
    '<p class="text-xs text-amber-200/85 font-mincho mt-1">「幹から、すべての教材へ。」</p>'+
    '<p class="text-[11px] text-[#aba290] mt-2 leading-relaxed">①幹。 出題基準のマインドマップ（図解版を含む）、②型。 アプローチシリーズ（本）。例示番号から例。・声。・説。へ渡れます。</p>';
  grid.insertBefore(card,grid.firstChild);
}

/* ---------- 設定と記録の控え ---------- */
function backupKeys(){
  var keys=[];
  for(var i=0;i<localStorage.length;i++){
    var k=localStorage.key(i);
    if(k&&(k.indexOf("sou_")===0||k.indexOf("sou-")===0||k.indexOf("yaku_")===0||k.indexOf("kt-")===0))keys.push(k);
  }
  return keys.sort();
}
function openSettings(){
  var old=document.getElementById("yaku-settings-modal");if(old)old.remove();
  var box=el("div","fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4");
  box.id="yaku-settings-modal";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
  var panel=el("div","w-full max-w-lg rounded-sm border border-amber-400/50 bg-[#090d1b] p-6 space-y-4 max-h-[90vh] overflow-y-auto");
  panel.innerHTML='<div class="flex items-center justify-between gap-3"><h3 class="font-mincho text-lg tracking-[0.16em] text-[#f5efe2]">記録の控え</h3>'+
    '<button type="button" class="tag-chip" id="yaku-settings-close">閉じる</button></div>'+
    '<p class="text-xs text-[#aba290] leading-relaxed">学習記録はこの端末に保存されます。周回記録、チェック状態、お気に入り、聴了をまとめて書き出し、別の端末で読み込めます。</p>'+
    '<p class="text-[11px] text-[#aba290]">保存されている項目　'+backupKeys().length+'件</p>';
  var row=el("div","flex flex-wrap gap-2");
  var exp=el("button","tag-chip on","記録を書き出す");exp.type="button";
  exp.addEventListener("click",function(){
    var data={app:"薬。",version:1,exportedAt:new Date().toISOString(),records:{}};
    backupKeys().forEach(function(k){data.records[k]=localStorage.getItem(k);});
    var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download="yaku-backup.json";document.body.appendChild(a);a.click();a.remove();
    try{localStorage.setItem("yaku_last_backup_ts_v1",String(Date.now()));}catch(e){}
  });
  var label=el("label","tag-chip cursor-pointer inline-flex items-center","記録を読み込む");
  var input=el("input","hidden");input.type="file";input.accept=".json,application/json";
  input.addEventListener("change",function(){
    var f=input.files&&input.files[0];if(!f)return;
    var reader=new FileReader();
    reader.onload=function(){
      try{
        var data=JSON.parse(reader.result);
        var records=data.records||data;
        var n=0;
        var known=Object.keys(records).some(function(k){return k.indexOf("sou_")===0||k.indexOf("sou-")===0||k.indexOf("yaku_")===0||k.indexOf("kt-")===0;});
        if(!known&&records&&typeof records==="object"&&!Array.isArray(records)){
          localStorage.setItem("sou_orb_progress_v1",JSON.stringify(records));n=Object.keys(records).length;
        }
        Object.keys(records).forEach(function(k){
          if(k.indexOf("sou_")===0||k.indexOf("sou-")===0||k.indexOf("yaku_")===0||k.indexOf("kt-")===0){
            localStorage.setItem(k,typeof records[k]==="string"?records[k]:JSON.stringify(records[k]));n++;
          }
        });
        alert("記録を"+n+"件読み込みました。画面を更新します。");
        location.reload();
      }catch(e){alert("記録の形式が正しくありません。");}
    };
    reader.readAsText(f);
  });
  label.appendChild(input);
  row.appendChild(exp);row.appendChild(label);
  panel.appendChild(row);
  box.appendChild(panel);
  box.addEventListener("click",function(ev){if(ev.target===box)box.remove();});
  panel.querySelector("#yaku-settings-close").addEventListener("click",function(){box.remove();});
  document.body.appendChild(box);
}
function addSettingsButtons(){
  var footer=document.querySelector("footer");
  if(footer&&!document.getElementById("footer-settings-btn")){
    var b=el("button","tag-chip mt-2","設定と記録の控え");b.type="button";b.id="footer-settings-btn";
    b.addEventListener("click",openSettings);
    footer.appendChild(b);
  }
  var mm=document.getElementById("mobile-menu");
  if(mm&&!document.getElementById("mobile-settings-btn")){
    var m=el("button","w-full text-left px-3 py-2 rounded text-sm tracking-[0.12em] text-[#ede6d6] hover:bg-amber-500/10","設定と記録の控え");
    m.type="button";m.id="mobile-settings-btn";
    m.addEventListener("click",function(){mm.classList.add("hidden");openSettings();});
    mm.appendChild(m);
  }
}

/* ---------- 初期化 ---------- */
function init(){
  renderTopSummary();addZuPillarCard();addSettingsButtons();arrangeAsobi();renderLifeCovers();
  Promise.all([
    fetch("data/mindmap.json?v=20261219b").then(function(r){return r.json();}),
    fetch("data/duo962.json?v=20261220c").then(function(r){return r.json();}),
    fetch("data/zu-links.json?v=20261219b").then(function(r){return r.json();}).catch(function(){return{items:{}};}),
    fetch("data/keisan.json?v=20261219b").then(function(r){return r.json();}).catch(function(){return null;}),
    fetch("data/checklist1725.json?v=20261219b").then(function(r){return r.json();}).catch(function(){return null;})
  ]).then(function(res){
    DATA.mind=res[0];DATA.duo=res[1];DATA.links=res[2]||{items:{}};DATA.keisan=res[3];DATA.checklist=res[4];
    DATA.mind.majors.forEach(function(mj){
      mj.middles.forEach(function(md){md.smalls.forEach(function(sm){
        sm.examples.forEach(function(ex){
          exByNo[ex.no]={no:ex.no,text:ex.text,major:mj.no,small:sm.title,subject:mj.subject};
          majorOfNo[ex.no]=mj.no;
        });
      });});
    });
    DATA.duo.items.forEach(function(it){duoByNo[it.no]=it;});
    renderMiki();renderChika();renderTan();renderKoeShelf();renderSetsuBasic();renderKeisan();renderShoChecklist();
    updateSummary();
  }).catch(function(){
    zuPanels.miki.appendChild(el("p","text-center text-xs text-[#aba290] py-8","出題基準データを読み込めませんでした。通信状態を確認して再読み込みしてください。"));
  });
  document.addEventListener("click",function(ev){
    if(ev.target.closest&&ev.target.closest('[data-nav="top"]'))setTimeout(updateSummary,300);
  });
}
/* ---------- 入口とトップ操作の確実化 ---------- */
(function(){
  var fixStyle=el("style",null,[
    "#entrance-gate.gate-closing{pointer-events:none!important}",
    ".nav-link[data-nav='zu']{color:#f2d784}",
    "header nav{overflow-x:auto;scrollbar-width:none}",
    "header nav::-webkit-scrollbar{display:none}",
    ".loc-btn{min-height:44px;touch-action:manipulation}",
    "#backup-nudge-badge.hidden{display:none!important}"
  ].join("\n"));
  document.head.appendChild(fixStyle);
  window.YakuSettings={open:openSettings};
})();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* 薬。聴。② 詩。疾患アルバム全18枚・119曲 */
(function(){
"use strict";
var VERSION="20261221g";
var root=document.getElementById("shi-app");
if(!root)return;
function esc(s){return String(s==null?"":s).replace(/[&<>\"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function fmt(sec){sec=Math.round(sec||0);return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");}
var style=document.createElement("style");
style.textContent=[
".shi-wrap{padding:0 .25rem}",
".shi-head{text-align:center;margin-bottom:1.5rem}",
".shi-eyebrow{font-size:.68rem;letter-spacing:.3em;color:rgba(251,191,36,.85)}",
".shi-h{font-family:'Hiragino Mincho ProN','Yu Mincho',serif;font-size:1.45rem;letter-spacing:.16em;color:#f5efe2;margin:.4rem 0}",
".shi-desc{font-size:.75rem;color:#aba290;line-height:1.8;max-width:42rem;margin:0 auto .9rem}",
".shi-note{font-size:.75rem;color:#aba290;text-align:center;padding:2rem 0}",
".shi-album-head{display:flex;flex-direction:column;align-items:center;gap:1.1rem;margin-bottom:1.5rem;text-align:center}",
"@media(min-width:640px){.shi-album-head{flex-direction:row;text-align:left;align-items:flex-start}}",
".shi-jacket{width:11rem;height:11rem;object-fit:cover;border:1px solid rgba(245,158,11,.35);flex:none}",
"@media(min-width:640px){.shi-jacket{width:14rem;height:14rem}}",
".shi-album-name{font-family:'Hiragino Mincho ProN','Yu Mincho',serif;font-size:1.7rem;letter-spacing:.14em;color:#f5efe2;margin:.35rem 0}",
".shi-album-meta{font-size:.75rem;color:#aba290;margin-bottom:.8rem}",
".shi-btn{padding:.55rem 1.1rem;border-radius:2px;font-size:.75rem;cursor:pointer}",
".shi-back{margin-bottom:1.1rem}",
".shi-player-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.6rem;margin-bottom:.6rem}",
".shi-now-album{font-size:.65rem;letter-spacing:.24em;color:rgba(252,211,77,.85)}",
".shi-now-title{font-family:'Hiragino Mincho ProN','Yu Mincho',serif;font-size:1rem;color:#f5efe2;margin-top:.15rem;overflow-wrap:anywhere}",
".shi-audio{width:100%;height:2.5rem}",
".shi-cont{display:flex;align-items:center;gap:.5rem;font-size:.7rem;color:#aba290;margin-top:.5rem;cursor:pointer}",
".shi-tracks{display:flex;flex-direction:column;gap:.55rem}",
".shi-row{display:flex;flex-direction:column;gap:.45rem}",
".shi-summary{margin-top:1.5rem}",
".shi-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:.9rem}",
"@media(min-width:640px){.shi-grid{grid-template-columns:repeat(3,1fr)}}",
"@media(min-width:1024px){.shi-grid{grid-template-columns:repeat(4,1fr)}}",
".shi-card{text-align:left;border:1px solid rgba(245,158,11,.28);background:rgba(11,16,34,.9);border-radius:2px;padding:.6rem;cursor:pointer;transition:border-color .2s,transform .2s;color:#ede6d6;width:100%}",
".shi-card:hover{border-color:rgba(251,191,36,.75)}",
".shi-card:active{transform:scale(.98)}",
".shi-card img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;border:1px solid rgba(245,158,11,.2)}",
".shi-card .shi-name{font-family:'Hiragino Mincho ProN','Yu Mincho',serif;font-size:.95rem;letter-spacing:.06em;color:#f5efe2;margin-top:.55rem;line-height:1.45;overflow-wrap:anywhere}",
".shi-card .shi-meta{font-size:.7rem;color:#aba290;margin-top:.2rem}",
".shi-card .shi-hit{font-size:.68rem;color:#f2d784;margin-top:.3rem;line-height:1.5;overflow-wrap:anywhere}",
".shi-track{display:flex;align-items:center;gap:.7rem;width:100%;text-align:left;padding:.65rem .8rem;border:1px solid rgba(245,158,11,.16);background:rgba(11,16,34,.75);border-radius:2px;color:#ede6d6;cursor:pointer;min-height:52px}",
".shi-track:hover{border-color:rgba(251,191,36,.6)}",
".shi-track.playing{border-color:rgba(251,191,36,.9);background:rgba(245,158,11,.14)}",
".shi-track .shi-no{font-family:serif;color:#f2d784;min-width:2em;text-align:center}",
".shi-track .shi-title{flex:1 1 auto;font-size:.88rem;line-height:1.5;overflow-wrap:anywhere}",
".shi-track .shi-dur{font-size:.72rem;color:#aba290;white-space:nowrap}",
".shi-lyric-btn{min-height:40px;padding:.3rem .8rem;border-radius:999px;border:1px solid rgba(125,211,252,.45);background:rgba(8,47,73,.35);color:#bae6fd;font-size:.72rem;cursor:pointer;white-space:nowrap}",
".shi-card-text{border:1px solid rgba(245,158,11,.2);background:rgba(7,11,24,.85);border-radius:2px;padding:1rem 1.1rem;font-size:.85rem;line-height:1.9;color:#ede6d6;white-space:pre-wrap;overflow-wrap:anywhere}",
".shi-card-text h4{font-family:'Hiragino Mincho ProN','Yu Mincho',serif;color:#f2d784;font-size:.95rem;letter-spacing:.12em;margin:1rem 0 .35rem}",
".shi-card-text h4:first-child{margin-top:0}",
".shi-search{width:100%;max-width:28rem;margin:0 auto;display:block;background:#070b18;border:1px solid rgba(245,158,11,.35);border-radius:2px;padding:.6rem .9rem;font-size:.85rem;color:#ede6d6}",
".shi-player{position:sticky;top:.5rem;z-index:5;border:1px solid rgba(251,191,36,.45);background:rgba(9,13,29,.97);border-radius:2px;padding:.9rem}",
"@media(prefers-reduced-motion:reduce){.shi-card{transition:none}}"
].join("\n");
document.head.appendChild(style);

var DATA=null,lyricsCache={},current={album:null,index:-1};
root.innerHTML='<p class="shi-note">疾患アルバムを読み込んでいます。</p>';

fetch("data/shi.json?v="+VERSION).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d){
  DATA=d;renderShelf("");
}).catch(function(){
  root.innerHTML='<p class="shi-note">疾患アルバムを読み込めませんでした。通信を確認して開き直してください。</p>';
});

function renderShelf(query){
  var q=(query||"").trim();
  var html='';
  html+='<div class="shi-wrap"><div class="shi-head">';
  html+='<p class="shi-eyebrow">疾患アルバム　全18枚・119曲</p>';
  html+='<h3 class="shi-h">詩。　疾患アルバム</h3>';
  html+='<p class="shi-desc">疾患ごとにまとめた邦ロックのアルバムです。ジャケットを選ぶと曲目が開き、歌詞カードで歌詞と学習ポイント、対応する回と問番号を確かめられます。</p>';
  html+='<input id="shi-search" class="shi-search" type="search" placeholder="アルバム名や曲名で探す" value="'+esc(q)+'">';
  html+='</div><div class="shi-grid" id="shi-grid"></div></div>';
  root.innerHTML=html;
  var grid=document.getElementById("shi-grid");
  var shown=0;
  DATA.albums.forEach(function(alb){
    var hits=alb.tracks.filter(function(t){return q&&t.title.indexOf(q)>=0;});
    if(q&&alb.name.indexOf(q)<0&&!hits.length)return;
    shown++;
    var total=alb.tracks.reduce(function(s,t){return s+t.duration;},0);
    var btn=document.createElement("button");
    btn.type="button";btn.className="shi-card";
    btn.innerHTML='<img src="'+esc(alb.jacket)+'?v='+VERSION+'" alt="'+esc(alb.name)+'のジャケット" loading="lazy">'
      +'<div class="shi-name">'+esc(alb.name)+'</div>'
      +'<div class="shi-meta">全'+alb.count+'曲　'+fmt(total)+'</div>'
      +(hits.length?'<div class="shi-hit">'+hits.map(function(t){return esc(t.n+". "+t.title);}).join("<br>")+'</div>':"");
    btn.addEventListener("click",function(){renderAlbum(alb);});
    grid.appendChild(btn);
  });
  if(!shown)grid.innerHTML='<p class="shi-note" style="grid-column:1/-1">見つかりませんでした。</p>';
  var input=document.getElementById("shi-search");
  input.addEventListener("input",function(){
    var v=input.value,pos=input.selectionStart;
    renderShelf(v);
    var next=document.getElementById("shi-search");
    next.focus();try{next.setSelectionRange(pos,pos);}catch(e){}
  });
}

function renderAlbum(alb){
  var total=alb.tracks.reduce(function(s,t){return s+t.duration;},0);
  var html='';
  html+='<div class="shi-wrap"><button type="button" id="shi-back" class="btn-ghost shi-btn shi-back">← アルバム一覧へ戻る</button>';
  html+='<div class="shi-album-head">';
  html+='<img src="'+esc(alb.jacket)+'?v='+VERSION+'" alt="'+esc(alb.name)+'のジャケット" class="shi-jacket">';
  html+='<div>';
  html+='<p class="shi-eyebrow">疾患アルバム　'+String(alb.no).padStart(2,"0")+' ／ 18</p>';
  html+='<h3 class="shi-album-name">'+esc(alb.name)+'</h3>';
  html+='<p class="shi-album-meta">全'+alb.count+'曲　合計'+fmt(total)+'</p>';
  html+='<button type="button" id="shi-play-all" class="btn-gold shi-btn">最初から通して聴く</button>';
  html+='</div></div>';
  html+='<div class="shi-player" id="shi-player" hidden style="margin-bottom:1.1rem">';
  html+='<div class="shi-player-head"><div style="min-width:0"><p class="shi-now-album" id="shi-now-album"></p><p class="shi-now-title" id="shi-now-title"></p></div>';
  html+='<div style="display:flex;gap:.5rem"><button type="button" id="shi-prev" class="btn-ghost shi-btn">◀ 前の曲</button><button type="button" id="shi-next" class="btn-ghost shi-btn">次の曲 ▶</button></div></div>';
  html+='<audio id="shi-audio" controls preload="none" class="shi-audio"></audio>';
  html+='<label class="shi-cont"><input type="checkbox" id="shi-continuous" checked>曲が終わったら次の曲へ進む</label>';
  html+='</div>';
  html+='<div class="shi-tracks" id="shi-tracks"></div>';
  html+='<div id="shi-summary" class="shi-summary"></div></div>';
  root.innerHTML=html;
  root.scrollIntoView({behavior:"smooth",block:"start"});

  var list=document.getElementById("shi-tracks");
  alb.tracks.forEach(function(t,i){
    var row=document.createElement("div");
    row.className="shi-row";
    var btn=document.createElement("button");
    btn.type="button";btn.className="shi-track";btn.dataset.index=i;
    btn.innerHTML='<span class="shi-no">'+String(t.n).padStart(2,"0")+'</span><span class="shi-title">'+esc(t.title)+'</span><span class="shi-dur">'+fmt(t.duration)+'</span><span aria-hidden="true">▶</span>';
    btn.setAttribute("aria-label",t.title+"を再生する");
    btn.addEventListener("click",function(){play(alb,i);});
    var lyricWrap=document.createElement("div");
    var lyricBtn=document.createElement("button");
    lyricBtn.type="button";lyricBtn.className="shi-lyric-btn";lyricBtn.textContent="歌詞カードを開く";
    var lyricBox=document.createElement("div");lyricBox.hidden=true;
    lyricBtn.addEventListener("click",function(){
      if(!lyricBox.hidden){lyricBox.hidden=true;lyricBtn.textContent="歌詞カードを開く";return;}
      lyricBtn.textContent="歌詞カードを読み込んでいます";
      loadLyrics(alb).then(function(data){
        var lt=data.tracks[i];
        var h='<div class="shi-card-text">';
        if(lt.scope)h+='<h4>対応範囲</h4>'+esc(lt.scope);
        if(lt.refs)h+='<h4>対応する回と問番号</h4>'+esc(lt.refs);
        if(lt.points)h+='<h4>学習ポイント</h4>'+esc(lt.points);
        if(lt.lyrics)h+='<h4>歌詞</h4>'+esc(lt.lyrics);
        h+='</div>';
        lyricBox.innerHTML=h;lyricBox.hidden=false;lyricBtn.textContent="歌詞カードを閉じる";
      }).catch(function(){lyricBtn.textContent="歌詞カードを開く";});
    });
    lyricWrap.appendChild(lyricBtn);lyricWrap.appendChild(lyricBox);
    lyricBox.style.marginTop=".5rem";
    row.appendChild(btn);row.appendChild(lyricWrap);
    list.appendChild(row);
  });

  loadLyrics(alb).then(function(data){
    if(!data.summary)return;
    var box=document.getElementById("shi-summary");
    if(!box)return;
    box.innerHTML='<button type="button" id="shi-summary-btn" class="shi-lyric-btn">アルバムのまとめを開く</button><div id="shi-summary-box" hidden style="margin-top:.5rem"><div class="shi-card-text">'+esc(data.summary)+'</div></div>';
    var b=document.getElementById("shi-summary-btn"),s=document.getElementById("shi-summary-box");
    b.addEventListener("click",function(){
      s.hidden=!s.hidden;
      b.textContent=s.hidden?"アルバムのまとめを開く":"アルバムのまとめを閉じる";
    });
  }).catch(function(){});

  document.getElementById("shi-back").addEventListener("click",function(){
    var audio=document.getElementById("shi-audio");
    if(audio)audio.pause();
    current={album:null,index:-1};
    renderShelf("");
    root.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("shi-play-all").addEventListener("click",function(){play(alb,0);});
  document.getElementById("shi-prev").addEventListener("click",function(){
    if(current.index>0)play(alb,current.index-1);
  });
  document.getElementById("shi-next").addEventListener("click",function(){
    if(current.index<alb.tracks.length-1)play(alb,current.index+1);
  });
  var audio=document.getElementById("shi-audio");
  audio.addEventListener("ended",function(){
    var cont=document.getElementById("shi-continuous");
    if(cont&&cont.checked&&current.index<alb.tracks.length-1)play(alb,current.index+1);
  });
  audio.addEventListener("play",function(){
    if(window.SouCore&&typeof window.SouCore.pauseBgm==="function"){try{window.SouCore.pauseBgm();}catch(e){}}
  });
}

function loadLyrics(alb){
  if(lyricsCache[alb.no])return Promise.resolve(lyricsCache[alb.no]);
  return fetch("data/shi-lyrics/"+String(alb.no).padStart(2,"0")+".json?v="+VERSION)
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
    .then(function(d){lyricsCache[alb.no]=d;return d;});
}

function play(alb,i){
  var audio=document.getElementById("shi-audio");
  var player=document.getElementById("shi-player");
  if(!audio||!player)return;
  current={album:alb,index:i};
  var t=alb.tracks[i];
  player.hidden=false;
  document.getElementById("shi-now-album").textContent=alb.name+"　"+String(t.n).padStart(2,"0")+" ／ "+alb.count;
  document.getElementById("shi-now-title").textContent=t.title;
  Array.prototype.forEach.call(document.querySelectorAll(".shi-track"),function(row){
    row.classList.toggle("playing",Number(row.dataset.index)===i);
  });
  audio.src=DATA.audioBase+t.file+"?v="+VERSION;
  if(window.SouCore&&typeof window.SouCore.pauseBgm==="function"){try{window.SouCore.pauseBgm();}catch(e){}}
  audio.play().catch(function(){});
  if("mediaSession" in navigator){
    try{
      navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:"薬。詩。",album:alb.name});
      navigator.mediaSession.setActionHandler("previoustrack",function(){if(i>0)play(alb,i-1);});
      navigator.mediaSession.setActionHandler("nexttrack",function(){if(i<alb.tracks.length-1)play(alb,i+1);});
    }catch(e){}
  }
}
})();

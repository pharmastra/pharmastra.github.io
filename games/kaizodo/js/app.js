'use strict';
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuffle(a).slice(0,n);
const DAY=86400000;
let INDEX=null,MEI=null; const cache={};
let state=load();
function load(){try{return JSON.parse(localStorage.getItem('kaizodo_v1'))||{terms:{},diag:{}}}catch(e){return{terms:{},diag:{}}}}
function save(){localStorage.setItem('kaizodo_v1',JSON.stringify(state));}
function tstate(key){return state.terms[key]||(state.terms[key]={lv:0,ok:0,ng:0,due:0,last:0});}
function partner(){return CHARS.find(c=>c.work+'/'+c.id===state.partner)||CHARS[0];}
function voice(){return VOICES[partner().voice]||VOICES.polite_m;}
/* ---------- 舞台の背景（作品ごとに20枚、相手ごとに固定） ---------- */
let sceneFront=0,sceneUrl='';
function sceneIndex(seed){let h=0;for(const ch of String(seed))h=(h*31+ch.codePointAt(0))>>>0;return h%20+1;}
function applyScene(work){
  const p=partner();
  const w=work||p.work;
  const n=work?sceneIndex(w):sceneIndex(p.work+'/'+p.id);
  const url='assets/bg/'+w+'_'+String(n).padStart(2,'0')+'.webp?v=20261217f';
  if(url===sceneUrl)return;
  sceneUrl=url;
  const img=new Image();
  img.onload=()=>{
    if(sceneUrl!==url)return;
    const layers=[$('#sceneA'),$('#sceneB')];
    const next=layers[1-sceneFront],cur=layers[sceneFront];
    next.style.backgroundImage='url("'+url+'")';
    next.classList.add('on');cur.classList.remove('on');
    sceneFront=1-sceneFront;
  };
  img.src=url;
}

let lineSeed=0;
function vline(stage,extra){
  const p=partner(),v=voice();
  const arr=v[stage]||[''];
  let s=arr[(lineSeed++)%arr.length];
  s=s.replaceAll('{name}',p.name).replaceAll('{trait}',p.trait).replaceAll('{call}',v.call||'');
  if(extra)for(const k in extra)s=s.replaceAll('{'+k+'}',extra[k]);
  return s;
}


function answerLine(term){
  const v=partner().voice;
  const end={'polite_m':'です','polite_f':'です','polite_kid':'です','formal_f':'です','gentle_m':'だよ','gentle_f':'だよ','kid':'だよ','cheerful_m':'だよ','cheerful_f':'だよ','ojou_f':'よ','cool_f':'よ','rough_f':'だよ','kansai_f':'や','kansai_m':'や','elder_m':'じゃ','empress':'じゃ','onigiri':'しゃけ'}[v]||'だ';
  return end==='しゃけ'?'しゃけ。正解は「'+term+'」。':'正解は「'+term+'」'+end+'。';
}
function scoreLine(score,total){
  const v=partner().voice;
  const end={'polite_m':'でした','polite_f':'でした','polite_kid':'でした','formal_f':'でした','gentle_m':'だったね','gentle_f':'だったね','kid':'だったね','cheerful_m':'だったね','cheerful_f':'だったね','ojou_f':'だったわね','cool_f':'だったわね','rough_f':'だったね','kansai_f':'やったな','kansai_m':'やったな','elder_m':'じゃったのう','empress':'じゃったのう','onigiri':'しゃけ'}[v]||'だった';
  return score+' / '+total+' 問'+end+'。';
}

/* ---------- 名セリフ ---------- */
async function getMei(){
  if(!MEI){try{MEI=await(await fetch('data/meiserifu.json?v=20261217c')).json();}catch(e){MEI={works:{}};}}
  return MEI;
}
const MEI_ALIAS={'コラソン':'ドンキホーテ・ロシナンテ（コラソン）','ボン・クレー':'ベンサム（ボンクレー）','軍子':'マンマイヤー・軍子宮','マリアンヌ':'マリアンヌ（ミス・ゴールデンウィーク）','高羽史彦':'髙羽史彦'};
function meiQuotes(p){
  if(!MEI||!MEI.works[p.work])return[];
  const chars=MEI.works[p.work].chars;
  const norm=n=>n.replace(/（[^）]+）/g,'').replace('サー・','').replace(/・/g,'');
  let key=MEI_ALIAS[p.name]&&chars[MEI_ALIAS[p.name]]?MEI_ALIAS[p.name]:Object.keys(chars).find(k=>norm(k)===norm(p.name));
  if(!key)return[];
  const others=CHARS.filter(c=>c.work===p.work&&c.id!==p.id).map(c=>c.name.replace(/（[^）]+）/g,''));
  const shortNames=others.flatMap(n=>[n,n.split('・').pop()]).filter(n=>n.length>=2);
  return (chars[key]||[]).filter(e=>e.confirmed&&e.q.length>=5&&e.q.length<=72
    &&!/殺す|殺し|死ね|好きだから|愛して|結婚|キス/.test(e.q)
    &&!shortNames.some(n=>e.q.includes(n)));
}
/* 1話で最大3回、同じ文は通算2回まで */
function takeQuote(session){
  if(session&&session.quotes>=3)return null;
  const p=partner();
  const used=state.meiUsed||(state.meiUsed={});
  const cand=meiQuotes(p).filter(e=>(used[p.work+'/'+p.id+'/'+e.q]||0)<2);
  if(!cand.length)return null;
  const e=cand[Math.floor(Math.random()*cand.length)];
  used[p.work+'/'+p.id+'/'+e.q]=(used[p.work+'/'+p.id+'/'+e.q]||0)+1;
  save();
  if(session)session.quotes++;
  return e.q;
}
function quoteHtml(q){
  if(!q)return'';
  const p=partner();
  return '<div class="msg partner-msg"><img class="msg-img" src="'+p.img('smile')+'" alt=""><div class="bubble quote-bubble"><p class="msg-name">'+esc(p.name)+'</p><p class="quote-text">「'+esc(q)+'」</p></div></div>';
}

/* ---------- 会話の部品 ---------- */
function partnerHtml(line,expr){
  const p=partner();
  return '<div class="partner"><img class="partner-img" id="partnerImg" src="'+p.img(expr||'normal')+'" alt="'+esc(p.name)+'"><div class="partner-body"><p class="partner-name">'+esc(p.name)+'<span class="small">　'+esc(WORKS[p.work])+'　'+esc(p.trait)+'</span></p><p class="partner-line" id="partnerLine">'+esc(line)+'</p></div></div>';
}
function msgPartner(line,expr){
  const p=partner();
  return '<div class="msg partner-msg"><img class="msg-img" src="'+p.img(expr||'normal')+'" alt=""><div class="bubble"><p class="msg-name">'+esc(p.name)+'</p><p>'+esc(line)+'</p></div></div>';
}
function msgPartnerHtml(html,expr){
  const p=partner();
  return '<div class="msg partner-msg"><img class="msg-img" src="'+p.img(expr||'normal')+'" alt=""><div class="bubble"><p class="msg-name">'+esc(p.name)+'</p>'+html+'</div></div>';
}
function msgUser(text){
  return '<div class="msg user-msg"><div class="bubble user-bubble"><p>'+esc(text)+'</p></div></div>';
}
function appendChat(html){
  const chat=$('#chat');if(!chat)return;
  const before=chat.children.length;
  chat.insertAdjacentHTML('beforeend',html);
  const added=[...chat.children].slice(before);
  added.forEach((el,i)=>{el.classList.add('enter');el.style.animationDelay=(i*90)+'ms';});
  const last=chat.lastElementChild;
  if(last)last.scrollIntoView({behavior:'smooth',block:'nearest'});
}

/* ---------- 対話相手（作品タグ→人物） ---------- */
function partnerScreen(tab){
  setNav('');
  const cur=partner();
  const work=tab||cur.work;
  applyScene(work);
  app.innerHTML='<h1>対話相手を選ぶ</h1><p class="lead">まず作品を選び、次に相手を選んでください。選んだ相手と話しながら問いかけに答えます。</p>'
    +'<div class="worktabs" role="tablist">'+Object.keys(WORKS).map(w=>{
        const n=CHARS.filter(c=>c.work===w).length;
        return '<button class="worktab'+(w===work?' on':'')+'" data-work="'+w+'" role="tab" aria-selected="'+(w===work)+'">'+esc(WORKS[w])+'<span class="small">　'+n+'名</span></button>';
      }).join('')+'</div>'
    +'<div class="chargrid">'
    +CHARS.filter(c=>c.work===work).map((c,i)=>'<button class="charcard'+(c===cur?' on':'')+'" style="animation-delay:'+Math.min(i,18)*28+'ms" data-p="'+c.work+'/'+c.id+'"><img src="'+c.img('normal')+'" alt="" loading="lazy"><span>'+esc(c.name)+'</span><span class="small">'+esc(c.trait)+'</span></button>').join('')
    +'</div>'
    +'<div class="btnrow"><button class="btn ghost" id="backBtn">戻る</button></div>';
  app.querySelectorAll('[data-work]').forEach(b=>b.onclick=()=>partnerScreen(b.dataset.work));
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{state.partner=b.dataset.p;save();home();});
  $('#backBtn').onclick=home;
  window.scrollTo(0,0);
}

async function getIndex(){if(!INDEX)INDEX=await(await fetch('data/index.json?v=20261217a')).json();return INDEX;}
async function getSubject(slug){
  if(cache[slug])return cache[slug];
  const d=await(await fetch('data/'+slug+'.json?v=20261217a')).json();
  const flat=[];let idx=0;
  d.chu.forEach(c=>c.sho.forEach(s=>s.t.forEach(t=>{
    flat.push({key:slug+':'+(idx++),slug,subject:d.subject,chu:c.name,sho:s.name,haikei:s.h,name:t[0],star:!!t[1],def:t[2],kaizo:t[3]});
  })));
  d.flat=flat;cache[slug]=d;return d;
}
function setNav(name){document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav===name));}
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{const n=b.dataset.nav;if(n==='home')home();else if(n==='map')mapScreen();else if(n==='browse')browse();else weakScreen();});
$('#brandBtn').onclick=home;

/* ---------- 7つの観点の解説 ---------- */
function splitHaikei(h){
  if(!h)return{cause:'',bg:''};
  const m=h.split('／背景として、');
  return{cause:(m[0]||'').replace(/^必然性として、/,''),bg:m[1]||''};
}
function etymology(t){
  const parts=[];
  const paren=t.name.match(/（([^）]+)）/);
  if(paren)parts.push('括弧の中は「'+paren[1]+'」で、読みや言い換えの手がかりになる。');
  const base=t.name.replace(/（[^）]+）/g,'');
  if(base.includes('・'))parts.push('「'+base.split('・').join('」と「')+'」の組み合わせでできている。');
  const alpha=base.match(/[A-Za-z][A-Za-z0-9\-]*/g);
  if(alpha)parts.push('英字の部分は '+alpha.join('、')+'。略語は元の言葉を思い出す入口になる。');
  const kata=base.match(/[ァ-ヶー]{3,}/g);
  if(kata&&!alpha)parts.push('カタカナの部分は「'+kata.join('」「')+'」。外来語は音のまま覚えず、定義の言い換えと結ぶ。');
  if(!parts.length)parts.push('名前そのものが意味を圧縮している。「'+base+'」を一字ずつほどいて、定義のどの言葉に対応するか確かめる。');
  return parts.join('');
}
function siblings(t,pool){return pool.filter(x=>x.sho===t.sho&&x.key!==t.key);}
function viewsHtml(t,pool){
  const h=splitHaikei(t.haikei);
  const sib=siblings(t,pool||[]);
  const v=[
    ['語源・名前の手がかり',etymology(t)],
    ['文脈',(t.chu?t.chu+'。':'')+(t.sho||'')],
    ['例文',t.def],
    ['背景',h.bg||'この用語が置かれた小項目の流れの中で押さえる。'],
    ['類比',sib.length?'同じ小項目の仲間は '+sib.slice(0,6).map(x=>x.name).join('、')+'。並べて見ると、共通する骨格と違う点が見える。':'同じ小項目の仲間と並べて、共通する骨格を確かめる。'],
    ['対比',t.kaizo?t.kaizo.replace(/［[^］]+］/g,''):(sib.length?'近い用語「'+sib[0].name+'」は、'+sib[0].def+' ここと取り違えない。':'近い用語と取り違えないよう、定義の主語と条件を確かめる。')],
    ['因果',h.cause||'定義の条件が変わると結論がどう変わるか、主語と条件から追う。']
  ];
  return '<div class="views">'+v.map(x=>'<div class="view"><h3>'+x[0]+'</h3><p>'+esc(x[1])+'</p></div>').join('')+'</div>';
}

/* ---------- ホーム ---------- */
async function home(){
  setNav('home');
  applyScene();
  const idx=await getIndex();
  await getMei();
  const now=Date.now();
  const due=Object.values(state.terms).filter(x=>x.due&&x.due<=now&&(x.ok+x.ng)>0).length;
  const weak=Object.values(state.terms).filter(x=>x.ng>x.ok).length;
  const p=partner();
  const cand=meiQuotes(p);
  const dayQuote=cand.length?cand[Math.floor(now/DAY)%cand.length].q:null;
  app.innerHTML='<h1>対話の解像度 ― Socratic Method ―</h1><p class="lead">答えを先に読むのではなく、相手と話しながら問いかけに答えて、用語の解像度を上げます。間違えたら答えは言わず、問いを狭めます。正解したら反対側から突きます。</p>'
    +'<div class="panel"><div class="chat">'+msgPartner(vline('greet'))+quoteHtml(dayQuote)+'</div>'
    +'<div class="btnrow"><button class="btn" id="partnerBtn">対話相手を変える</button></div></div>'
    +(due?'<div class="panel center"><p>復習の時期が来た用語が <b>'+due+'</b> 語あります。</p><button class="btn primary" id="reviewBtn">間隔復習を始める</button></div>':'')
    +'<div class="grid">'+idx.map(s=>{
        const done=Object.keys(state.terms).filter(k=>k.startsWith(s.slug+':')&&state.terms[k].lv>=4).length;
        return '<button class="card" data-slug="'+s.slug+'"><span class="subj">'+s.subject+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span><span class="lv">'+(done?'レベル4以上 '+done+' 語':'診断から始める')+'</span></button>';
      }).join('')+'</div>'
    +'<div class="btnrow"><button class="btn ghost" id="weakBtn">弱点一覧'+(weak?'（'+weak+'語）':'')+'</button><button class="btn ghost" id="exportBtn">進捗を書き出す</button><button class="btn ghost" id="importBtn">進捗を読み込む</button></div>'
    +'<input type="file" id="importFile" accept=".json,application/json" hidden>';
  app.querySelectorAll('[data-slug]').forEach(b=>b.onclick=()=>subjectHome(b.dataset.slug));
  $('#partnerBtn').onclick=()=>partnerScreen();
  const rb=$('#reviewBtn');if(rb)rb.onclick=()=>reviewSession();
  $('#weakBtn').onclick=weakScreen;
  $('#exportBtn').onclick=()=>{
    const blob=new Blob([JSON.stringify(state)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='対話の解像度_進捗.json';a.click();URL.revokeObjectURL(a.href);
  };
  $('#importBtn').onclick=()=>$('#importFile').click();
  $('#importFile').onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    f.text().then(txt=>{try{const s=JSON.parse(txt);if(s&&s.terms){state=s;save();home();}}catch(err){alert('読み込めませんでした。');}});
  };
  window.scrollTo(0,0);
}

async function subjectHome(slug){
  setNav('home');
  const d=await getSubject(slug);
  const diag=state.diag[slug];
  app.innerHTML='<h1>'+esc(d.subject)+'</h1><p class="lead">用語 '+d.count.toLocaleString()+' 語。'+(diag?'診断は済んでいます。続きから鍛えられます。':'まず診断で5問だけ確かめ、技能地図を作ります。')+'</p>'
    +'<div class="panel"><div class="chat">'+msgPartner(partner().ask)+'</div><div class="btnrow">'
    +(diag?'<button class="btn primary" id="trainBtn">問いかけで鍛える</button><button class="btn" id="diagBtn">診断をやり直す</button>'
          :'<button class="btn primary" id="diagBtn">診断を始める（5問）</button>')
    +'<button class="btn" id="finalBtn">最終試験（10問）</button></div></div>'
    +mapHtml(d)
    +'<div class="btnrow"><button class="btn ghost" id="backBtn">科目へ戻る</button></div>';
  const tb=$('#trainBtn');if(tb)tb.onclick=()=>trainSession(slug);
  $('#diagBtn').onclick=()=>diagSession(slug);
  $('#finalBtn').onclick=()=>finalSession(slug);
  $('#backBtn').onclick=home;
  window.scrollTo(0,0);
}

function chuLevel(d,chuName){
  const ts=d.flat.filter(t=>t.chu===chuName);
  if(!ts.length)return 0;
  const avg=ts.reduce((a,t)=>a+(state.terms[t.key]?.lv||0),0)/ts.length;
  return Math.round(avg*10)/10;
}
function mapHtml(d){
  return '<h2>技能地図　'+esc(d.subject)+'</h2><div class="panel">'
    +d.chu.map(c=>{const lv=chuLevel(d,c.name);const n=d.flat.filter(t=>t.chu===c.name).length;
      return '<div class="maprow"><span class="name">'+esc(c.name)+'<span class="small">　'+n+'語</span></span><span class="barwrap"><span class="bar" style="display:block;width:'+(lv/5*100)+'%"></span></span><span class="score">'+lv.toFixed(1)+' / 5</span></div>';}).join('')
    +'<p class="small">レベル4は一人で解ける、5は対比や境界まで説明できる目安です。間隔復習で落ちたら下がります。</p></div>';
}
async function mapScreen(){
  setNav('map');
  const idx=await getIndex();
  app.innerHTML='<h1>技能地図</h1><p class="lead">科目を選ぶと、中項目ごとのレベルが見えます。</p><div class="grid">'
    +idx.map(s=>'<button class="card" data-slug="'+s.slug+'"><span class="subj">'+s.subject+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span></button>').join('')+'</div><div id="mapBox"></div>';
  app.querySelectorAll('[data-slug]').forEach(b=>b.onclick=async()=>{const d=await getSubject(b.dataset.slug);$('#mapBox').innerHTML=mapHtml(d);});
  window.scrollTo(0,0);
}

/* ---------- 出題（会話の形） ---------- */
function makeQuestion(t,pool,type){
  type=type||pick(['def2term','term2def','blank'],1)[0];
  const sameChu=pool.filter(x=>x.chu===t.chu&&x.key!==t.key);
  const distract=pick(sameChu.length>=2?sameChu:pool.filter(x=>x.key!==t.key),2);
  let body,choices;
  if(type==='term2def'){
    body='「'+t.name+'」って、どういう意味だったか覚えてる？';
    choices=shuffle([{text:t.def,ok:true},...distract.map(x=>({text:x.def,ok:false}))]);
  }else if(type==='blank'){
    const masked=t.def.includes(t.name)?t.def.replace(t.name,'＿＿＿＿'):t.def;
    body='この文の空欄には、何が入ると思う？\n'+masked;
    choices=shuffle([{text:t.name,ok:true},...distract.map(x=>({text:x.name,ok:false}))]);
  }else{
    body='「'+t.def.replace(t.name,'この用語')+'」\n'+vline('qtail');
    choices=shuffle([{text:t.name,ok:true},...distract.map(x=>({text:x.name,ok:false}))]);
  }
  return{term:t,pool,type,body,choices};
}
function hintsFor(t,pool){
  const h=splitHaikei(t.haikei);const sib=siblings(t,pool);
  return[
    ['文脈で狭める',(t.chu||'')+'。'+(t.sho||'')],
    ['背景と因果で狭める',(h.cause||'')+(h.bg?' '+h.bg:'')],
    ['対比で狭める',t.kaizo?t.kaizo.replace(/［[^］]+］/g,''):(sib.length?'近い用語「'+sib[0].name+'」ではない。そちらは、'+sib[0].def:'定義の主語と条件だけを読み直す。')]
  ];
}

/* セッション共通。mode: diag / train / review / final */
async function runSession(opts){
  const {title,queue,pool,mode,slug,onDone}=opts;
  await getMei();
  const session={quotes:0};
  let pos=0,score=0;const results=[];
  const label=mode==='diag'?'診断':mode==='final'?'最終試験':mode==='review'?'間隔復習':'問いかけ';
  function next(){
    if(pos>=queue.length){onDone(score,results,session);return;}
    ask(queue[pos]);
  }
  function shell(item,extraTag){
    const t=item.term;
    app.innerHTML='<div class="qmeta"><span class="tag">'+label+'</span><span>'+(pos+1)+' / '+queue.length+' 問</span>'
      +(extraTag?'<span class="tag star">'+extraTag+'</span>':'')
      +'<span>'+esc(t.subject)+'</span>'+(t.star?'<span class="tag star">★重要</span>':'')+'</div>'
      +'<div class="progressline"><div style="width:'+(pos/queue.length*100)+'%"></div></div>'
      +'<div class="panel"><div class="chat" id="chat"></div><div id="choiceBox"></div><div id="fb"></div>'
      +'<div class="btnrow"><button class="btn ghost" id="tellBtn">答えを言って</button><button class="btn ghost" id="quitBtn">ここで終わる</button></div></div>';
    window.scrollTo(0,0);
  }
  function record(t,correct,wrongOnce){
    const st=tstate(t.key);st.last=Date.now();
    if(correct){st.ok++;st.lv=Math.min(5,st.lv+(wrongOnce?0:1));st.due=Date.now()+[1,3,7,7,14][Math.min(4,st.lv)]*DAY;}
    else{st.ng++;st.lv=Math.max(0,st.lv-1);st.due=Date.now()+DAY;}
    save();
  }
  function reveal(t,pool,correct){
    appendChat(msgPartner(vline('explain')+answerLine(t.name),correct?'smile':'tense'));
    $('#fb').innerHTML=viewsHtml(t,pool)
      +'<div class="btnrow"><button class="btn primary" id="nextBtn">'+(pos+1>=queue.length?'結果を見る':'次の問いへ')+'</button></div>';
    const tb=$('#tellBtn');if(tb)tb.disabled=true;
    $('#nextBtn').onclick=()=>{pos++;next();};
    $('#nextBtn').scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  function ask(item){
    const t=item.term;
    const hints=hintsFor(t,pool);
    let hintStage=0,wrongOnce=false;
    shell(item,'');
    if(pos===0){
      appendChat(msgPartner(vline('greet')));
      appendChat(quoteHtml(takeQuote(session)));
    }
    appendChat(msgPartner(partner().ask));
    appendChat(msgPartner(item.body));
    renderChoices(item);
    function renderChoices(it){
      $('#choiceBox').innerHTML='<div class="choices">'
        +it.choices.map((c,i)=>'<button class="choice" data-i="'+i+'">'+esc(c.text)+'</button>').join('')+'</div>';
      $('#choiceBox').querySelectorAll('.choice').forEach(btn=>{
        btn.onclick=()=>{
          const c=it.choices[+btn.dataset.i];
          appendChat(msgUser(c.text));
          if(c.ok){
            btn.classList.add('right');
            $('#choiceBox').querySelectorAll('.choice').forEach(b=>b.disabled=true);
            if(!wrongOnce&&mode!=='final'&&mode!=='diag'){
              appendChat(msgPartner(partner().ok+' '+vline('push'),'smile'));
              const rev=makeQuestion(t,pool,it.type==='term2def'?'def2term':'term2def');
              appendChat(msgPartner(rev.body));
              renderPush(rev);
              return;
            }
            score+=wrongOnce?0:1;results.push({term:t,ok:!wrongOnce});
            if(mode!=='diag')record(t,!wrongOnce,wrongOnce);
            appendChat(msgPartner(partner().ok,'smile'));
            reveal(t,pool,true);
          }else{
            btn.classList.add('wrong');btn.disabled=true;wrongOnce=true;
            if(mode==='final'||mode==='diag'){
              results.push({term:t,ok:false});
              if(mode==='final')record(t,false,true);
              appendChat(msgPartner(partner().ng,'tense'));
              reveal(t,pool,false);return;
            }
            if(hintStage<hints.length){
              const h=hints[hintStage++];
              appendChat(msgPartner(partner().ng,'tense'));
              appendChat(msgPartnerHtml('<p>'+esc(vline('hint'))+'</p><div class="hint"><span class="hlabel">'+esc(h[0])+'</span><p style="margin:4px 0 0">'+esc(h[1])+'</p></div>','tense'));
            }else{
              results.push({term:t,ok:false});record(t,false,true);
              appendChat(msgPartner(partner().ng,'tense'));
              reveal(t,pool,false);
            }
          }
        };
      });
    }
    function renderPush(rev){
      let wrong=false;
      $('#choiceBox').innerHTML='<div class="choices">'
        +rev.choices.map((c,i)=>'<button class="choice" data-i="'+i+'">'+esc(c.text)+'</button>').join('')+'</div>';
      $('#choiceBox').querySelectorAll('.choice').forEach(btn=>{
        btn.onclick=()=>{
          const c=rev.choices[+btn.dataset.i];
          appendChat(msgUser(c.text));
          if(c.ok){
            btn.classList.add('right');
            $('#choiceBox').querySelectorAll('.choice').forEach(b=>b.disabled=true);
            score+=wrong?0:1;results.push({term:t,ok:!wrong});record(t,!wrong,wrong);
            appendChat(msgPartner(partner().ok,'smile'));
            reveal(t,pool,true);
          }else{
            btn.classList.add('wrong');btn.disabled=true;wrong=true;
            appendChat(msgPartner(partner().ng,'tense'));
            appendChat(msgPartnerHtml('<p>'+esc(vline('hint'))+'</p><div class="hint"><span class="hlabel">対比で狭める</span><p style="margin:4px 0 0">'+esc(hints[2][1])+'</p></div>','tense'));
          }
        };
      });
    }
    $('#tellBtn').onclick=()=>{
      appendChat(msgUser('答えを言って'));
      appendChat(msgPartner(vline('tell'),'tense'));
      results.push({term:t,ok:false});
      if(mode!=='diag')record(t,false,true);
      $('#choiceBox').querySelectorAll('.choice').forEach(b=>b.disabled=true);
      reveal(t,pool,false);
    };
    $('#quitBtn').onclick=()=>onDone(score,results,session,true);
  }
  next();
}

async function resultScreen(title,score,total,results,slug,session){
  await getMei();
  const weak=results.filter(r=>!r.ok);
  app.innerHTML='<h1>'+esc(title)+'</h1><div class="panel">'
    +'<div class="chat">'+msgPartner(vline('close')+' '+scoreLine(score,total),'smile')
    +quoteHtml(takeQuote(session||{quotes:0}))+'</div>'
    +(weak.length?'<h2>弱点</h2>'+weak.map(r=>'<p><b>'+esc(r.term.name)+'</b><span class="small">　'+esc(r.term.subject)+'　'+esc(r.term.chu||'')+'</span><br><span class="small">'+esc(r.term.def)+'</span></p>').join('')
                 :'<p class="center">弱点はありませんでした。</p>')
    +'<div class="btnrow">'+(slug?'<button class="btn primary" id="againBtn">続けて鍛える</button><button class="btn" id="subjBtn">科目の画面へ</button>':'')
    +'<button class="btn ghost" id="homeBtn">科目へ戻る</button></div></div>';
  const ab=$('#againBtn');if(ab)ab.onclick=()=>trainSession(slug);
  const sb=$('#subjBtn');if(sb)sb.onclick=()=>subjectHome(slug);
  $('#homeBtn').onclick=home;
  window.scrollTo(0,0);
}

async function diagSession(slug){
  const d=await getSubject(slug);
  const star=d.flat.filter(t=>t.star);
  const queue=pick(star.length>=5?star:d.flat,5).map(t=>makeQuestion(t,d.flat));
  runSession({title:'診断',queue,pool:d.flat,mode:'diag',slug,onDone:async(score,results,session)=>{
    state.diag[slug]={score,at:Date.now()};save();
    await getMei();
    app.innerHTML='<h1>診断の結果</h1><div class="panel"><div class="chat">'
      +msgPartner(vline('close')+' '+scoreLine(score,5),'smile')+quoteHtml(takeQuote(session))+'</div>'
      +'<p class="small center">ここを出発点に、技能地図を育てます。</p></div>'
      +mapHtml(d)
      +'<div class="btnrow"><button class="btn primary" id="trainBtn">問いかけで鍛える</button><button class="btn ghost" id="homeBtn">科目へ戻る</button></div>';
    $('#trainBtn').onclick=()=>trainSession(slug);
    $('#homeBtn').onclick=home;
  }});
}
async function trainSession(slug){
  const d=await getSubject(slug);
  const now=Date.now();
  const due=d.flat.filter(t=>{const s=state.terms[t.key];return s&&s.due&&s.due<=now&&(s.ok+s.ng)>0;});
  const weak=d.flat.filter(t=>{const s=state.terms[t.key];return s&&s.ng>s.ok;});
  const fresh=d.flat.filter(t=>!state.terms[t.key]||(state.terms[t.key].ok+state.terms[t.key].ng)===0);
  const rest=d.flat.filter(t=>!due.includes(t)&&!weak.includes(t)&&!fresh.includes(t));
  const chosen=[...pick(due,4),...pick(weak,3),...pick(fresh,3),...pick(rest,10)].slice(0,10);
  const queue=chosen.map(t=>makeQuestion(t,d.flat));
  runSession({title:'問いかけ',queue,pool:d.flat,mode:'train',slug,onDone:(score,results,session)=>resultScreen('今回の結果',score,results.length,results,slug,session)});
}
async function finalSession(slug){
  const d=await getSubject(slug);
  const queue=pick(d.flat,10).map(t=>makeQuestion(t,d.flat));
  runSession({title:'最終試験',queue,pool:d.flat,mode:'final',slug,onDone:(score,results,session)=>{
    resultScreen(score>=8?'最終試験　合格':'最終試験　あと少し',score,results.length,results,slug,session);
  }});
}
async function reviewSession(){
  const idx=await getIndex();const now=Date.now();let pool=[],due=[];
  for(const s of idx){
    const d=await getSubject(s.slug);pool=pool.concat(d.flat);
    due=due.concat(d.flat.filter(t=>{const st=state.terms[t.key];return st&&st.due&&st.due<=now&&(st.ok+st.ng)>0;}));
  }
  if(!due.length){home();return;}
  const queue=pick(due,Math.min(10,due.length)).map(t=>makeQuestion(t,pool.filter(x=>x.slug===t.slug)));
  runSession({title:'間隔復習',queue,pool,mode:'review',onDone:(score,results,session)=>resultScreen('間隔復習の結果',score,results.length,results,null,session)});
}

/* ---------- 弱点・検索 ---------- */
async function weakScreen(){
  setNav('weak');
  const idx=await getIndex();let weak=[];
  for(const s of idx){
    const d=await getSubject(s.slug);
    weak=weak.concat(d.flat.filter(t=>{const st=state.terms[t.key];return st&&st.ng>st.ok;}).map(t=>({t,st:state.terms[t.key],pool:d.flat})));
  }
  app.innerHTML='<h1>弱点一覧</h1>'+(weak.length
    ?'<div class="panel">'+weak.map((w,i)=>'<button class="result" data-i="'+i+'"><span class="rname">'+esc(w.t.name)+'</span><span class="rmeta">'+esc(w.t.subject)+'　誤り '+w.st.ng+' 回　レベル '+w.st.lv+'</span></button>').join('')+'</div><div id="detail"></div>'
    :'<div class="panel center"><p>弱点はまだありません。問いかけで鍛えると、ここに集まります。</p></div>');
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
    const w=weak[+b.dataset.i];
    $('#detail').innerHTML='<div class="panel"><h2 style="margin-top:0">'+esc(w.t.name)+'</h2>'+viewsHtml(w.t,w.pool)+'</div>';
    $('#detail').scrollIntoView({behavior:'smooth'});
  });
  window.scrollTo(0,0);
}
async function browse(){
  setNav('browse');
  const idx=await getIndex();
  app.innerHTML='<h1>用語を引く</h1><p class="lead">科目を選んで、用語名で探します。解説は語源・文脈・例文・背景・類比・対比・因果の7つの観点で出ます。</p>'
    +'<div class="grid">'+idx.map(s=>'<button class="card" data-slug="'+s.slug+'"><span class="subj">'+s.subject+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span></button>').join('')+'</div>'
    +'<div id="browseBox" style="margin-top:18px"></div>';
  app.querySelectorAll('[data-slug]').forEach(b=>b.onclick=async()=>{
    const d=await getSubject(b.dataset.slug);
    const box=$('#browseBox');
    box.innerHTML='<input type="search" id="q" placeholder="'+esc(d.subject)+'の用語名で探す" aria-label="用語名で探す"><div id="hits"></div><div id="detail"></div>';
    const q=$('#q');q.focus();
    q.oninput=()=>{
      const v=q.value.trim();
      const hits=v?d.flat.filter(t=>t.name.includes(v)).slice(0,30):[];
      $('#hits').innerHTML=hits.length?'<div class="panel">'+hits.map((t,i)=>'<button class="result" data-k="'+esc(t.key)+'"><span class="rname">'+esc(t.name)+'</span><span class="rmeta">'+esc(t.chu||'')+'</span></button>').join('')+'</div>'
        :(v?'<p class="small">見つかりませんでした。</p>':'');
      $('#hits').querySelectorAll('[data-k]').forEach(btn=>btn.onclick=()=>{
        const t=d.flat.find(x=>x.key===btn.dataset.k);
        $('#detail').innerHTML='<div class="panel"><h2 style="margin-top:0">'+esc(t.name)+(t.star?' <span class="tag star">★重要</span>':'')+'</h2>'+viewsHtml(t,d.flat)+'</div>';
        $('#detail').scrollIntoView({behavior:'smooth'});
      });
    };
  });
  window.scrollTo(0,0);
}
applyScene();
home();

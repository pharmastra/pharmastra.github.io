'use strict';
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuffle(a).slice(0,n);
const DAY=86400000;
let INDEX=null,MEI=null,FUKU=null; const cache={};
let state=load();
function load(){try{const s=JSON.parse(localStorage.getItem('kaizodo_v1'))||{};s.terms=s.terms||{};s.diag=s.diag||{};s.learned=s.learned||{};s.spot=s.spot||{};return s;}catch(e){return{terms:{},diag:{},learned:{},spot:{}}}}
function save(){localStorage.setItem('kaizodo_v1',JSON.stringify(state));}
function tstate(key){return state.terms[key]||(state.terms[key]={lv:0,ok:0,ng:0,due:0,last:0});}
function isLearned(key){return !!(state.learned&&state.learned[key]);}
function setLearned(key,v){if(!state.learned)state.learned={};if(v)state.learned[key]=Date.now();else delete state.learned[key];save();}
function learnedCount(slug){return Object.keys(state.learned||{}).filter(k=>!slug||k.startsWith(slug+':')).length;}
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

let lineSeed=Math.floor(Math.random()*997);
function vline(stage,extra){
  const p=partner(),v=voice();
  const arr=v[stage]||[''];
  let s=arr[(lineSeed++)%arr.length];
  s=s.replaceAll('{name}',p.name).replaceAll('{call}',v.call||'');
  if(extra)for(const k in extra)s=s.replaceAll('{'+k+'}',extra[k]);
  return s;
}



/* ---------- 名セリフ ---------- */
async function getMei(){
  if(!MEI){try{MEI=await(await fetch('data/meiserifu.json?v=20261217w')).json();}catch(e){MEI={works:{}};}}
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
/* 名セリフは締めの吹き出しの中だけに置く。挨拶や問いかけの途中に割り込ませない。 */
function quoteInline(q){
  if(!q)return'';
  return '<p class="quote-text">「'+esc(q)+'」</p>';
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
let chatScrollBatch=null;
function appendChat(html){
  const chat=$('#chat');if(!chat)return;
  const before=chat.children.length;
  chat.insertAdjacentHTML('beforeend',html);
  const added=[...chat.children].slice(before);
  added.forEach((el,i)=>{el.classList.add('enter');el.style.animationDelay=(i*90)+'ms';});
  if(!added.length||before===0)return;
  /* 同じ操作で続けて出た吹き出しはまとめて扱い、最後の吹き出しの下端が
     画面に入る分だけ、少しだけ滑らかに送る。下部へ一気に飛ばさない。 */
  if(chatScrollBatch){chatScrollBatch.last=added[added.length-1];return;}
  chatScrollBatch={last:added[added.length-1]};
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const el=chatScrollBatch&&chatScrollBatch.last;chatScrollBatch=null;
    if(!el||!el.isConnected)return;
    const bar=document.querySelector('.topbar');
    const viewTop=(bar?bar.offsetHeight:0)+10;
    const r=el.getBoundingClientRect();
    if(r.bottom<=window.innerHeight-14)return;
    let delta=r.bottom-(window.innerHeight-14);
    if(r.height>window.innerHeight-viewTop-24)delta=r.top-viewTop;
    delta=Math.min(delta,window.innerHeight*0.45);
    if(delta>4)window.scrollBy({top:delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }));
}

/* ---------- 対話相手（作品タグ→人物） ---------- */
function partnerScreen(tab){
  setNav('');
  const cur=partner();
  const work=tab||cur.work;
  applyScene(work);
  app.innerHTML='<h1>対話相手を選ぶ</h1><p class="lead">まず作品を選び、次に相手を選んでください。選んだ相手の問いかけに答えます。</p>'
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

async function getIndex(){if(!INDEX)INDEX=await(await fetch('data/index.json?v=20261217w')).json();return INDEX;}
const normName=n=>String(n).replace(/（[^）]*）/g,'').replace(/[\s　]/g,'').toLowerCase();
async function getFuku(){
  if(!FUKU){try{FUKU=await(await fetch('data/fukushu.json?v=20261217g')).json();}catch(e){FUKU={};}}
  return FUKU;
}
async function getSubject(slug){
  if(cache[slug])return cache[slug];
  const [d,fuku]=await Promise.all([
    fetch('data/'+slug+'.json?v=20261217w').then(r=>r.json()),
    getFuku()
  ]);
  const fmap=(fuku&&fuku[slug])||{};
  const flat=[];let idx=0;
  d.chu.forEach(c=>c.sho.forEach(s=>s.t.forEach(t=>{
    const f=fmap[normName(t[0])]||null;
    flat.push({key:slug+':'+(idx++),slug,subject:d.subject,chu:c.name,sho:s.name.split(' ― ')[0],shoFull:s.name,haikei:s.h,name:t[0],star:!!t[1],def:t[2],kaizo:t[3],
      fuku:f,marks:f?f.m:'',short:f?f.s:'',fpage:f?f.p:''});
  })));
  d.flat=flat;d.slug=slug;cache[slug]=d;return d;
}
const chuLabel=n=>String(n||'').replace(/^中項目\S+\s/,'');
function setNav(name){document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav===name));}
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{const n=b.dataset.nav;if(n==='home')home();else if(n==='map')mapScreen();else if(n==='browse')browse();else if(n==='spot')spotScreen();else if(n==='fukushu')fukushuScreen();else weakScreen();});
$('#brandBtn').onclick=home;

/* ---------- 5つの観点の解説 ---------- */
function splitHaikei(h){
  if(!h)return{cause:'',bg:''};
  /* 「必然性として、…／背景として、…」の区切りごとに分け、見出しの言葉は残さない */
  const parts=String(h).split('／').map(x=>x.trim()).filter(Boolean);
  const cause=[],bg=[];
  for(const part of parts){
    const m=part.match(/^(必然性|背景|由来|ステム|趣旨)として、([\s\S]*)$/);
    if(m&&m[1]==='背景')bg.push(m[2]);
    else cause.push(m?m[2]:part);
  }
  return{cause:cause.join(''),bg:bg.join('')};
}
/* 定義文を1文として読める形に整える。名詞で終わる定義には「です」を付ける */
function sentenceOf(text){
  const core=String(text||'').trim().replace(/（p\.[^）]*）$/,'').trim().replace(/。$/,'');
  if(!core)return'';
  return /(る|ない|たい|しい|だ|ます|です)$/.test(core)?core+'。':core+'です。';
}
/* 近い用語の対比文。定義の主語と重ねず、文末まで言い切る */
function contrastOf(sib){
  if(!sib)return'';
  const def=String(sib.def||'').trim();
  const stripped=def.startsWith(sib.name+'は、')?def.slice(sib.name.length+2)
    :def.startsWith(sib.name+'は')?def.slice(sib.name.length+1):null;
  if(stripped!==null)return '近い用語「'+sib.name+'」は、'+sentenceOf(stripped)+'取り違えないようにしましょう。';
  if(/^[^、。]{1,25}は/.test(def))return '近い用語に「'+sib.name+'」があります。'+sentenceOf(def)+'取り違えないようにしましょう。';
  return '近い用語「'+sib.name+'」は、'+sentenceOf(def)+'取り違えないようにしましょう。';
}
function etymology(t){
  const parts=[];
  const paren=t.name.match(/（([^）]+)）/);
  if(paren)parts.push('括弧の中の「'+paren[1]+'」も、名前と一緒に確かめる。');
  const base=t.name.replace(/（[^）]+）/g,'');
  if(base.includes('・'))parts.push('「'+base.split('・').join('」と「')+'」に分けて読める。');
  const alpha=base.match(/[A-Za-z][A-Za-z0-9\-]*/g);
  if(alpha)parts.push('英字の部分は '+alpha.join('、')+'。略語なら、元の言葉も合わせて思い出す。');
  const kata=base.match(/[ァ-ヶー]{3,}/g);
  if(kata&&!alpha)parts.push('カタカナの部分は「'+kata.join('」「')+'」。音だけでなく、定義の言葉と結び付けて覚える。');
  if(!parts.length)parts.push('「'+base+'」の各部分が、定義のどの言葉に対応するか確かめる。');
  return parts.join('');
}
function siblings(t,pool){return pool.filter(x=>(x.shoFull||x.sho)===(t.shoFull||t.sho)&&x.key!==t.key);}
function marksLabel(t){
  if(!t.marks)return'';
  const m=[];
  if(t.marks.includes('★'))m.push('★ 集中講義の重要印');
  if(t.marks.includes('や'))m.push('や やまかけ収載');
  if(t.marks.includes('ア'))m.push('ア アプローチ収載');
  return m.join('　');
}
function fukuHtml(t){
  if(!t.short)return'';
  return '<div class="view fuku"><h3>復習版の要点</h3><p class="fuku-short">'+esc(t.short)+'</p>'
    +'<p class="small">'+[esc(marksLabel(t)),t.fpage?'復習版 '+esc(String(t.fpage).replaceAll('/','・'))+'ページ':''].filter(Boolean).join('　')+'</p></div>';
}
function viewsHtml(t,pool){
  const h=splitHaikei(t.haikei);
  const sib=siblings(t,pool||[]);
  const v=[
    ['語源・名前の手がかり',etymology(t)],
    ['背景',h.bg],
    ['類比',sib.length?'同じ小項目の用語には '+sib.slice(0,6).map(x=>x.name).join('、')+(sib.length>6?'など':'')+'がある。並べて、共通する点と違う点を確かめる。':''],
    ['対比',t.kaizo?t.kaizo.replace(/［[^］]+］/g,'').replace(/。\s+/g,'。').trim():(sib.length?contrastOf(sib[0]):'')],
    ['因果',h.cause]
  ].filter(x=>x[1]);
  return '<div class="views">'+fukuHtml(t)+v.map(x=>'<div class="view"><h3>'+x[0]+'</h3><p>'+esc(x[1])+'</p></div>').join('')+'</div>';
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
  const learned=Object.values(state.terms).filter(x=>(x.ok+x.ng)>0).length;
  const grad=Object.values(state.terms).filter(x=>x.lv>=4).length;
  const totOk=Object.values(state.terms).reduce((a,x)=>a+x.ok,0);
  const totNg=Object.values(state.terms).reduce((a,x)=>a+x.ng,0);
  const rate=(totOk+totNg)?Math.round(totOk/(totOk+totNg)*100):null;
  const p=partner();
  const step=(n,t,d)=>'<li class="flow-step"><span class="flow-num">'+n+'</span><span class="flow-txt"><b>'+t+'</b><span>'+d+'</span></span></li>';
  const flow='<section class="panel flow" aria-label="このアプリの進み方">'
    +'<h2 class="flow-title">このアプリの進み方</h2>'
    +'<div class="flow-layout"><ol class="flow-list">'
    +step(1,'診断','小項目ごとに3〜5問。易しいものから答えます')
    +step(2,'問いかけ','相手と話しながら、1問ずつ答えます')
    +'<li class="flow-branch"><span class="flow-branch-box"><b>間違えたら</b><span>答えはすぐには言わず、問いを狭めます</span></span><span class="flow-branch-box"><b>正解したら</b><span>反対側から突いて、確かめます</span></span></li>'
    +step(3,'抜き打ち復習','レベル3以上の用語を予告なく聞き直します。外せばレベルが下がります')
    +step(4,'卒業試験','中項目の平均レベルが4以上で、抜き打ち復習に合格すると受けられます')
    +step(5,'弱点一覧','いつでも弱点を確認できます')
    +'</ol></div></section>';
  app.innerHTML='<section class="hero"><div class="chat">'+msgPartner(vline('greet'))+'</div>'
    +'<div class="hero-actions"><span class="hero-label">科目を選んで始める</span><button class="btn ghost hero-partner" id="partnerBtn">対話相手を変える</button></div>'
    +'<div class="grid subjgrid">'+idx.map(s=>{
        const done=Object.keys(state.terms).filter(k=>k.startsWith(s.slug+':')&&state.terms[k].lv>=4).length;
        const tried=Object.keys(state.terms).filter(k=>k.startsWith(s.slug+':')&&(state.terms[k].ok+state.terms[k].ng)>0).length;
        return '<button class="card" data-slug="'+s.slug+'"><span class="subj">'+s.subject+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span><span class="lv">'+(done?'レベル4以上 '+done.toLocaleString()+' 語':tried?'学習した用語 '+tried.toLocaleString()+' 語':'診断から始める')+'</span></button>';
      }).join('')+'</div></section>'
    +'<div class="stats-strip" aria-label="進捗"><span><b>'+learned.toLocaleString()+'</b> 学習した用語</span><span><b>'+grad.toLocaleString()+'</b> レベル4以上の用語</span><span><b>'+(rate===null?'―':rate+'%')+'</b> 一発正解率</span><span><b>'+due.toLocaleString()+'</b> 復習時期の用語</span></div>'
    +flow
    +'<div class="btnrow"><button class="btn ghost" id="weakBtn">弱点一覧'+(weak?'（'+weak.toLocaleString()+'語）':'')+'</button></div>';
  app.querySelectorAll('[data-slug]').forEach(b=>b.onclick=()=>subjectHome(b.dataset.slug));
  $('#partnerBtn').onclick=()=>partnerScreen();
  $('#weakBtn').onclick=weakScreen;
  window.scrollTo(0,0);
}

async function subjectHome(slug){
  setNav('home');
  const d=await getSubject(slug);
  const diag=state.diag[slug];
  const diagDone=Object.keys(state.diag).filter(k=>k.startsWith(slug+'|')).length;
  app.innerHTML='<h1>'+esc(d.subject)+'</h1><p class="lead">用語 '+d.count.toLocaleString()+' 語。診断は小項目ごとに3〜5問です。'+(diagDone?'診断済みの小項目は '+diagDone.toLocaleString()+' 小項目です。':'')+'</p>'
    +'<div class="panel"><div class="btnrow">'
    +'<button class="btn primary" id="diagBtn">小項目を選んで診断する</button>'
    +(diag||diagDone?'<button class="btn" id="trainBtn">問いかけで鍛える</button>':'')
    +(()=>{const g=gradReady(d);return g.ready?'<button class="btn" id="finalBtn">卒業試験（10問・8問以上で合格）</button>'
      :'<button class="btn" id="finalBtn" disabled title="中項目ごとに3語以上確認し、平均レベルが4以上で、抜き打ち復習に合格すると開きます">卒業試験（'+[g.rest.length?'残り'+g.rest.length+'中項目が条件未達':'',g.spot?'':'抜き打ち復習が未合格'].filter(Boolean).join('・')+'）</button>';})()
    +'<button class="btn" id="spotBtn">抜き打ち復習'+(state.spot&&state.spot[slug]&&state.spot[slug].passedAt?'（合格済み）':'')+'</button></div></div>'
    +mapHtml(d)
    +'<div class="btnrow"><button class="btn ghost" id="backBtn">科目へ戻る</button></div>';
  const tb=$('#trainBtn');if(tb)tb.onclick=()=>trainSession(slug);
  $('#diagBtn').onclick=()=>diagPicker(slug);
  $('#finalBtn').onclick=()=>finalSession(slug);
  $('#spotBtn').onclick=()=>spotScreen(slug);
  $('#backBtn').onclick=home;
  window.scrollTo(0,0);
}

function shoGroups(d){
  const groups=[];const seen={};
  for(const t of d.flat){
    if(t.chu==='やまかけのみ')continue;
    const id=t.chu+'|'+t.sho;
    if(!seen[id]){seen[id]={chu:t.chu,sho:t.sho,terms:[]};groups.push(seen[id]);}
    seen[id].terms.push(t);
  }
  return groups;
}
function termStats(ts){
  const att=ts.filter(t=>{const st=state.terms[t.key];return st&&(st.ok+st.ng)>0;});
  const avg=att.length?att.reduce((a,t)=>a+(state.terms[t.key].lv||0),0)/att.length:0;
  return{n:ts.length,att:att.length,lv:Math.round(avg*10)/10};
}
function chuStats(d,chuName){
  const ts=d.flat.filter(t=>t.chu===chuName);
  const att=ts.filter(t=>{const st=state.terms[t.key];return st&&(st.ok+st.ng)>0;});
  const avg=att.length?att.reduce((a,t)=>a+(state.terms[t.key].lv||0),0)/att.length:0;
  return{n:ts.length,att:att.length,lv:Math.round(avg*10)/10};
}
function chuLevel(d,chuName){return chuStats(d,chuName).lv;}
/* 卒業試験は、全部の中項目がレベル4以上で、抜き打ち復習に通ってから */
function spotTargets(d){return d.flat.filter(t=>{const st=state.terms[t.key];return st&&st.lv>=3&&(st.ok+st.ng)>0;});}
function spotPassed(slug){return !!(state.spot&&state.spot[slug]&&state.spot[slug].passedAt);}
function gradReady(d){
  const parts=d.chu.map(c=>({name:c.name,...chuStats(d,c.name)})).filter(x=>x.n>=5);
  const rest=parts.filter(x=>x.att<3||x.lv<4);
  const spot=spotPassed(d.slug);
  return{ready:rest.length===0&&spot,rest,parts,spot};
}
function mapHtml(d,openChu){
  const groups=shoGroups(d);
  const row=(name,cs,cls)=>'<div class="maprow '+(cls||'')+'"><span class="name">'+esc(name)+'<span class="small">　'+cs.n.toLocaleString()+'語中 '+cs.att.toLocaleString()+'語に回答済み</span></span><span class="barwrap"><span class="bar" style="display:block;width:'+(cs.lv/5*100)+'%"></span></span><span class="score">'+cs.lv.toFixed(1)+' / 5</span></div>';
  return '<h2>技能地図　'+esc(d.subject)+'</h2><div class="panel">'
    +d.chu.filter(c=>c.name!=='やまかけのみ').map(c=>{
      const cs=chuStats(d,c.name);
      const shos=groups.filter(g=>g.chu===c.name);
      return '<details class="mapchu"'+(openChu===c.name?' open':'')+'><summary>'+row(chuLabel(c.name),cs,'maprow-chu')+'</summary>'
        +shos.map(g=>row(g.sho,termStats(g.terms),'maprow-sho')).join('')
        +'</details>';
    }).join('')
    +'<p class="small">中項目を押すと、小項目ごとのレベルが見えます。レベル4は一人で答えられる目安、5は人に教えられる目安です。レベルは、別の日に1回ずつ、途中で間違えずに正解すると上がります。抜き打ち復習と卒業試験で外すと下がります。</p></div>';
}
async function mapScreen(){
  setNav('map');
  const idx=await getIndex();
  app.innerHTML='<h1>技能地図</h1><p class="lead">科目を選ぶと、中項目と小項目ごとのレベルが見えます。</p><div class="grid">'
    +idx.map(s=>'<button class="card" data-slug="'+s.slug+'"><span class="subj">'+s.subject+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span></button>').join('')+'</div><div id="mapBox"></div>';
  app.querySelectorAll('[data-slug]').forEach(b=>b.onclick=async()=>{const d=await getSubject(b.dataset.slug);$('#mapBox').innerHTML=mapHtml(d);});
  window.scrollTo(0,0);
}

/* ---------- 出題（会話の形） ---------- */
/* 用語名の表記のゆれ（括弧の中・「AとB」の各部）も含めて伏せる対象にする */
function nameVariants(t){
  const base=t.name.replace(/（[^）]*）/g,'');
  const parts=[t.name,base];
  (t.name.match(/（([^）]+)）/g)||[]).forEach(p=>{
    const inner=p.slice(1,-1);
    if(inner.length>=2&&!/^[IVX0-9]+$/.test(inner))parts.push(inner);
  });
  base.split('と').forEach(p=>{if(p.length>=2)parts.push(p);});
  return [...new Set(parts.filter(p=>p&&p.length>=2))].sort((a,b)=>b.length-a.length);
}
function maskName(text,t,repl){
  let out=String(text||'');
  for(const v of nameVariants(t))out=out.split(v).join(repl);
  return out;
}
/* 選択肢の説明から「○○は、」の主語を外し、残った用語名も伏せる */
function defChoice(x){
  let s=String(x.def||'');
  for(const v of nameVariants(x)){
    if(s.startsWith(v+'は、')){s=s.slice(v.length+2);break;}
    if(s.startsWith(v+'は')){s=s.slice(v.length+1);break;}
  }
  return maskName(s,x,'この用語');
}
function endingOf(s){const m=String(s).replace(/。$/,'');return m.slice(-3);}
function scriptOf(s){
  if(/[A-Za-z]/.test(s))return'latin';
  if(/^[ァ-ヶー・]+$/.test(s.replace(/（[^）]*）/g,'')))return'kata';
  return'kanji';
}
function makeQuestion(t,pool,type){
  if(!type)type=pick(t.short?['def2term','term2def','blank','short','short']:['def2term','term2def','blank'],1)[0];
  if(type==='blank'&&!nameVariants(t).some(v=>t.def.includes(v)))type='def2term';
  if(type==='short'&&!t.short)type='def2term';
  const sameSho=pool.filter(x=>(x.shoFull||x.sho)===(t.shoFull||t.sho)&&x.key!==t.key);
  const sameChu=pool.filter(x=>x.chu===t.chu&&x.key!==t.key);
  const candPool=sameSho.length>=2?sameSho:(sameChu.length>=2?sameChu:pool.filter(x=>x.key!==t.key));
  /* 長さや言い回しで答えが透けないよう、似た長さ・似た終わり方の候補を優先する */
  const correctDef=defChoice(t);
  const score=x=>{
    if(type==='term2def'){
      const d=defChoice(x);
      return Math.abs(d.length-correctDef.length)
        +(endingOf(d)===endingOf(correctDef)?0:18)
        +((d.includes('（')===correctDef.includes('（'))?0:6);
    }
    return Math.abs(x.name.length-t.name.length)*4
      +(scriptOf(x.name)===scriptOf(t.name)?0:10)
      +((x.name.includes('（')===t.name.includes('（'))?0:5);
  };
  const seen=new Set([t.name,correctDef]);
  const distract=[];
  const ranked=[...candPool].sort((a,b)=>score(a)-score(b));
  for(const x of shuffle(ranked.slice(0,10))){
    if(distract.length>=2)break;
    const d=defChoice(x);
    if(seen.has(x.name)||seen.has(d))continue;
    seen.add(x.name);seen.add(d);distract.push(x);
  }
  for(const x of shuffle(pool)){
    if(distract.length>=2)break;
    if(x.key===t.key||seen.has(x.name))continue;
    seen.add(x.name);distract.push(x);
  }
  let body,choices;
  if(type==='term2def'){
    body=vline('qterm',{term:t.name});
    choices=shuffle([{text:correctDef,ok:true},...distract.map(x=>({text:defChoice(x),ok:false}))]);
  }else if(type==='short'){
    body=vline('qdef',{def:maskName(t.short,t,'この用語')});
    choices=shuffle([{text:t.name,ok:true},...distract.map(x=>({text:x.name,ok:false}))]);
  }else if(type==='blank'){
    body=vline('qblank',{masked:maskName(t.def,t,'＿＿＿＿')});
    choices=shuffle([{text:t.name,ok:true},...distract.map(x=>({text:x.name,ok:false}))]);
  }else{
    body=vline('qdef',{def:maskName(t.def,t,'この用語')});
    choices=shuffle([{text:t.name,ok:true},...distract.map(x=>({text:x.name,ok:false}))]);
  }
  return{term:t,pool,type,body,choices};
}
/* 答えは出さず、矛盾に気づくための狭い問いだけを返す */
function hintsFor(t,pool){
  const sib=siblings(t,pool);
  return[
    ['背景と因果','原因と結果の向きが逆になっていないか、確かめてください。'],
    ['対比',sib.length?'同じ小項目の「'+sib[0].name+'」と取り違えていないか、その用語との違いを確かめてください。':'定義の主語と条件を読み直し、合わない選択肢を消してください。']
  ];
}

/* セッション共通。mode: diag / train / review / final */
async function runSession(opts){
  const {title,queue,pool,mode,slug,onDone}=opts;
  await getMei();
  const session={quotes:0};
  let pos=0,score=0;const results=[];
  const label=mode==='diag'?'診断':mode==='final'?'卒業試験':mode==='review'?'間隔復習':mode==='spot'?'抜き打ち復習':'問いかけ';
  function next(){
    if(pos>=queue.length){onDone(score,results,session);return;}
    ask(queue[pos]);
  }
  function shell(item,extraTag){
    const t=item.term;
    app.innerHTML='<div class="qmeta"><span class="tag">'+label+'</span><span>'+(pos+1)+' / '+queue.length+' 問</span>'
      +(extraTag?'<span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">'+extraTag+'</span>':'')
      +'<span>'+esc(t.subject)+'</span>'+(t.sho?'<span>'+esc(t.sho)+'</span>':'')+(t.marks?'<span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">'+esc(t.marks)+'</span>':(t.star?'<span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">★</span>':''))+'</div>'
      +'<div class="progressline"><div style="width:'+(pos/queue.length*100)+'%"></div></div>'
      +'<div class="panel"><div class="chat" id="chat"></div><div id="choiceBox"></div><div id="fb"></div>'
      +'<div class="btnrow"><button class="btn ghost" id="tellBtn">'+(mode==='train'||mode==='review'?'問いを絞って':'分からない')+'</button><button class="btn ghost" id="quitBtn">ここで終わる</button></div></div>';
    window.scrollTo(0,0);
  }
  /* レベルは独立した確認2回で上がる。うち1回は別の日の思い出しでなければならない。
     同じ日に何回正解しても確認は1回分。あいまいな正解（途中で間違えた・逆向きで外した）は数えない。 */
  function record(t,correct,opts){
    opts=opts||{};
    const st=tstate(t.key);st.last=Date.now();
    st.conf=st.conf||0;
    if(correct){
      st.ok++;
      const today=new Date().toDateString();
      if(opts.clean&&st.confDay!==today){
        st.conf++;st.confDay=today;
        if(st.conf>=2&&st.lv<5){st.lv++;st.conf=0;}
      }
      st.due=Date.now()+[1,3,7,7,14][Math.min(4,st.lv)]*DAY;
    }else{
      st.ng++;st.conf=0;st.confDay='';
      if(opts.drop)st.lv=Math.max(0,st.lv-1);
      st.due=Date.now()+DAY;
    }
    save();
  }
  function reveal(t,pool,correct,reaction){
    document.querySelectorAll('#choiceBox .choice').forEach(b=>b.disabled=true);
    appendChat(msgPartner((reaction?reaction+' ':'')+vline(correct?'revealOk':'revealNg',{term:t.name}),correct?'smile':'tense'));
    $('#fb').innerHTML=viewsHtml(t,pool)
      +'<div class="btnrow"><button class="btn primary" id="nextBtn">'+(pos+1>=queue.length?'結果を見る':'次の問いへ')+'</button></div>';
    const tb=$('#tellBtn');if(tb)tb.disabled=true;
    $('#nextBtn').onclick=()=>{pos++;next();};
  }
  function ask(item){
    const t=item.term;
    const hints=hintsFor(t,pool);
    let hintStage=0,wrongOnce=false,finished=false;
    shell(item,'');
    appendChat(msgPartner((pos===0?partner().ask:vline('next'))+'\n'+item.body));
    renderChoices(item);
    function finish(ok,clean,drop){
      if(finished)return;finished=true;
      score+=ok&&clean?1:0;
      results.push({term:t,ok:!!(ok&&clean)});
      record(t,!!(ok&&clean),{clean:mode!=='diag'&&!!clean,drop:!!drop});
      reveal(t,pool,ok,ok?partner().ok:partner().ng);
    }
    /* 2〜3回つまずいて初めて短い説明。その直後に別の角度から再テストする */
    function explainThenRetest(){
      appendChat(msgPartnerHtml('<p>'+esc(partner().ng)+'</p><div class="hint"><span class="hlabel">短い説明</span><p style="margin:4px 0 0">'
        +esc('「'+t.name+'」は、'+sentenceOf(t.short||defChoice(t)))+'</p></div>','tense'));
      const rev=makeQuestion(t,pool,item.type==='term2def'?'def2term':'term2def');
      appendChat(msgPartner(vline('push')+'\n'+rev.body));
      renderRetest(rev);
    }
    function renderRetest(rev){
      let wrong=false;
      $('#choiceBox').innerHTML='<div class="choices">'
        +rev.choices.map((c,i)=>'<button class="choice" data-i="'+i+'">'+esc(c.text)+'</button>').join('')+'</div>';
      $('#choiceBox').querySelectorAll('.choice').forEach(btn=>{
        btn.onclick=()=>{
          const c=rev.choices[+btn.dataset.i];
          appendChat(msgUser(rev.type==='term2def'?'その説明だと思います。':'「'+c.text+'」だと思います。'));
          if(c.ok){
            btn.classList.add('right');
            $('#choiceBox').querySelectorAll('.choice').forEach(b=>b.disabled=true);
            finish(true,false,false);
          }else{
            btn.classList.add('wrong');btn.disabled=true;
            if(wrong){finish(false,false,mode==='final');return;}
            wrong=true;
            appendChat(msgPartnerHtml('<p>'+esc(partner().ng+' '+vline('hint'))+'</p><div class="hint"><span class="hlabel">対比</span><p style="margin:4px 0 0">'+esc(hints[1][1])+'</p></div>','tense'));
          }
        };
      });
    }
    function renderChoices(it){
      $('#choiceBox').innerHTML='<div class="choices">'
        +it.choices.map((c,i)=>'<button class="choice" data-i="'+i+'">'+esc(c.text)+'</button>').join('')+'</div>';
      $('#choiceBox').querySelectorAll('.choice').forEach(btn=>{
        btn.onclick=()=>{
          const c=it.choices[+btn.dataset.i];
          appendChat(msgUser(it.type==='term2def'?'その説明だと思います。':'「'+c.text+'」だと思います。'));
          if(c.ok){
            btn.classList.add('right');
            $('#choiceBox').querySelectorAll('.choice').forEach(b=>b.disabled=true);
            /* 正解しても揺さぶる。逆向きの問いを通って初めて確認になる */
            if(mode!=='final'&&mode!=='diag'&&mode!=='spot'){
              const rev=makeQuestion(t,pool,it.type==='term2def'?'def2term':'term2def');
              appendChat(msgPartner(partner().ok+' 本当に？ '+vline('push')+'\n'+rev.body,'smile'));
              renderPush(rev);
              return;
            }
            finish(true,!wrongOnce,false);
          }else{
            btn.classList.add('wrong');btn.disabled=true;wrongOnce=true;
            if(mode==='final'||mode==='diag'||mode==='spot'){
              finish(false,false,mode==='final'||mode==='spot');return;
            }
            if(hintStage<hints.length){
              const h=hints[hintStage++];
              appendChat(msgPartnerHtml('<p>'+esc(partner().ng+' '+vline('hint'))+'</p><div class="hint"><span class="hlabel">'+esc(h[0])+'</span><p style="margin:4px 0 0">'+esc(h[1])+'</p></div>','tense'));
            }else{
              explainThenRetest();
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
          appendChat(msgUser(rev.type==='term2def'?'その説明だと思います。':'「'+c.text+'」だと思います。'));
          if(c.ok){
            btn.classList.add('right');
            $('#choiceBox').querySelectorAll('.choice').forEach(b=>b.disabled=true);
            finish(true,!wrong&&!wrongOnce,false);
          }else{
            btn.classList.add('wrong');btn.disabled=true;
            if(wrong){finish(false,false,false);return;}
            wrong=true;
            appendChat(msgPartnerHtml('<p>'+esc(partner().ng+' '+vline('hint'))+'</p><div class="hint"><span class="hlabel">対比</span><p style="margin:4px 0 0">'+esc(hints[1][1])+'</p></div>','tense'));
          }
        };
      });
    }
    /* 「答えを言って」でも、まず問いを狭める。説明は3回目から */
    let tellCount=0;
    $('#tellBtn').onclick=()=>{
      if(finished)return;
      if(mode==='final'||mode==='diag'||mode==='spot'){finish(false,false,mode==='final'||mode==='spot');return;}
      tellCount++;wrongOnce=true;
      if(tellCount<=2&&hintStage<hints.length){
        const h=hints[hintStage++];
        appendChat(msgUser('問いを絞ってください。'));
        appendChat(msgPartnerHtml('<p>'+esc(vline('hint'))+'</p><div class="hint"><span class="hlabel">'+esc(h[0])+'</span><p style="margin:4px 0 0">'+esc(h[1])+'</p></div>','tense'));
        if(tellCount===2)$('#tellBtn').textContent='答えを言って';
        return;
      }
      appendChat(msgUser('答えを言ってください。'));
      $('#tellBtn').disabled=true;
      explainThenRetest();
    };
    $('#quitBtn').onclick=()=>onDone(score,results,session,true);
  }
  next();
}

async function resultScreen(title,score,total,results,slug,session){
  await getMei();
  const weak=results.filter(r=>!r.ok);
  app.innerHTML='<h1>'+esc(title)+'</h1><div class="panel">'
    +'<div class="chat">'+msgPartnerHtml('<p>'+esc(vline('result',{score,total})+' '+vline('close'))+'</p>'
    +(total&&score/total>=0.8?quoteInline(takeQuote(session||{quotes:0})):'') ,'smile')+'</div>'
    +(weak.length?'<h2>弱点</h2>'+weak.map(r=>'<p><b>'+esc(r.term.name)+'</b><span class="small">　'+esc(r.term.subject)+'　'+esc(chuLabel(r.term.chu))+'</span><br><span class="small">'+esc(r.term.def)+'</span></p>').join('')
                 :'<p class="center">'+(total?'回答した問題に弱点はありませんでした。':'まだ回答していません。')+'</p>')
    +'<div class="btnrow">'+(slug?'<button class="btn primary" id="againBtn">続けて鍛える</button><button class="btn" id="subjBtn">この科目の画面へ</button>':'')
    +'<button class="btn ghost" id="homeBtn">科目一覧へ戻る</button></div></div>';
  const ab=$('#againBtn');if(ab)ab.onclick=()=>trainSession(slug);
  const sb=$('#subjBtn');if(sb)sb.onclick=()=>subjectHome(slug);
  $('#homeBtn').onclick=home;
  window.scrollTo(0,0);
}

async function diagPicker(slug){
  setNav('home');
  const d=await getSubject(slug);
  const groups=shoGroups(d);
  let lastChu='',rows='';
  groups.forEach((g,i)=>{
    if(g.chu!==lastChu){rows+='<h3 class="termgroup">'+esc(chuLabel(g.chu))+'</h3>';lastChu=g.chu;}
    const cs=termStats(g.terms);
    const done=state.diag[slug+'|'+g.chu+'|'+g.sho];
    rows+='<button class="shorow" data-diag="'+i+'"><span class="shorow-main"><span class="shorow-name">'+esc(g.sho)+'</span>'
      +'<span class="small">'+g.terms.length.toLocaleString()+'語中 '+cs.att.toLocaleString()+'語に回答済み'+(done?'　診断 '+done.score+' / '+done.total+' 問':'')+'</span></span>'
      +'<span class="barwrap"><span class="bar" style="display:block;width:'+(cs.lv/5*100)+'%"></span></span>'
      +'<span class="score">'+cs.lv.toFixed(1)+' / 5</span></button>';
  });
  app.innerHTML='<h1>'+esc(d.subject)+'の診断</h1><p class="lead">小項目を選んでください。選んだ小項目から、易しいものから3〜5問出します。</p>'
    +'<div class="panel">'+rows+'</div>'
    +'<div class="btnrow"><button class="btn ghost" id="backBtn">この科目の画面へ戻る</button></div>';
  app.querySelectorAll('[data-diag]').forEach(b=>b.onclick=()=>diagSession(slug,groups[+b.dataset.diag]));
  $('#backBtn').onclick=()=>subjectHome(slug);
  window.scrollTo(0,0);
}
async function diagSession(slug,group){
  const d=await getSubject(slug);
  if(!group){diagPicker(slug);return;}
  /* 診断は選んだ小項目から、易しい順に3〜5問。印のある短い用語から、印のない長い用語へ */
  const diff=t=>(t.star||t.marks?0:2)+(t.def.length>60?1:0)+(t.name.length>8?1:0);
  const sorted=[...group.terms].sort((a,b)=>diff(a)-diff(b));
  const n=Math.min(5,sorted.length);
  const chosen=[];
  for(let i=0;i<n;i++)chosen.push(sorted[Math.floor(i*sorted.length/n)]);
  const queue=[...new Set(chosen)].map(t=>makeQuestion(t,d.flat));
  runSession({title:'診断',queue,pool:d.flat,mode:'diag',slug,onDone:async(score,results,session)=>{
    state.diag[slug+'|'+group.chu+'|'+group.sho]={score,total:queue.length,at:Date.now()};
    state.diag[slug]={score,at:Date.now()};save();
    await getMei();
    app.innerHTML='<h1>診断の結果</h1><div class="panel"><div class="chat">'
      +msgPartner(vline('result',{score,total:queue.length})+' '+vline('close'),'smile')+'</div>'
      +'<p class="center small">'+esc(d.subject)+'　'+esc(chuLabel(group.chu))+'　'+esc(group.sho)+'</p>'
      +'</div>'
      +mapHtml(d,group.chu)
      +'<div class="btnrow"><button class="btn primary" id="trainBtn">この小項目で鍛える</button><button class="btn" id="pickerBtn">別の小項目を診断する</button><button class="btn ghost" id="homeBtn">科目一覧へ戻る</button></div>';
    $('#trainBtn').onclick=()=>trainSession(slug,group);
    $('#pickerBtn').onclick=()=>diagPicker(slug);
    $('#homeBtn').onclick=home;
    window.scrollTo(0,0);
  }});
}
async function trainSession(slug,group){
  const d=await getSubject(slug);
  const base=group?group.terms:d.flat;
  const now=Date.now();
  const due=base.filter(t=>{const s=state.terms[t.key];return s&&s.due&&s.due<=now&&(s.ok+s.ng)>0;});
  const weak=base.filter(t=>{const s=state.terms[t.key];return s&&s.ng>s.ok;});
  const fresh=base.filter(t=>!state.terms[t.key]||(state.terms[t.key].ok+state.terms[t.key].ng)===0);
  const rest=base.filter(t=>!due.includes(t)&&!weak.includes(t)&&!fresh.includes(t));
  const freshMarked=fresh.filter(t=>t.marks.includes('や')||t.marks.includes('ア'));
  const chosen=[...pick(due,3),...pick(weak,3),...pick(freshMarked,2),...pick(fresh,3),...pick(rest,10)]
    .filter((t,i,a)=>a.indexOf(t)===i).slice(0,10);
  const queue=shuffle(chosen.map(t=>makeQuestion(t,d.flat)));
  runSession({title:'問いかけ',queue,pool:d.flat,mode:'train',slug,onDone:(score,results,session)=>resultScreen('今回の結果',score,results.length,results,slug,session)});
}
async function finalSession(slug){
  const d=await getSubject(slug);
  if(!gradReady(d).ready){subjectHome(slug);return;}
  const marked=d.flat.filter(t=>t.marks.includes('や')||t.marks.includes('ア'));
  const starred=d.flat.filter(t=>t.star||t.marks.includes('★'));
  const chosen=[...pick(marked,4),...pick(starred,6),...pick(d.flat,10)].filter((t,i,a)=>a.indexOf(t)===i).slice(0,10);
  const queue=chosen.map(t=>makeQuestion(t,d.flat));
  runSession({title:'卒業試験',queue,pool:d.flat,mode:'final',slug,onDone:(score,results,session)=>{
    resultScreen(results.length<10?'卒業試験　途中終了':score>=8?'卒業試験　合格':'卒業試験　不合格',score,results.length,results,slug,session);
  }});
}
async function fukushuScreen(){
  setNav('fukushu');
  const idx=await getIndex();const now=Date.now();
  const due=Object.values(state.terms).filter(x=>x.due&&x.due<=now&&(x.ok+x.ng)>0).length;
  const weak=Object.values(state.terms).filter(x=>x.ng>x.ok).length;
  app.innerHTML='<h1>復習版</h1><p class="lead">要点のある用語は要点から、ない用語は定義から問い直します。1回に最大10問です。</p>'
    +'<div class="stats-strip" aria-label="復習の状況"><span><b>'+due.toLocaleString()+'</b> 復習時期の用語</span><span><b>'+weak.toLocaleString()+'</b> 弱点</span></div>'
    +'<div class="btnrow"><button class="btn primary" id="reviewBtn">要点で復習する</button>'
    +(weak?'<button class="btn" id="weakReviewBtn">弱点だけ復習（最大10問）</button>':'')+'</div>'
    +'<h2>科目から復習する</h2><div class="grid">'+idx.map(s=>'<button class="card" data-fukushu="'+s.slug+'"><span class="subj">'+esc(s.subject)+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span><span class="lv">要点・定義で問い直す</span></button>').join('')+'</div>';
  $('#reviewBtn').onclick=()=>reviewSession();
  const wrb=$('#weakReviewBtn');if(wrb)wrb.onclick=()=>weakReviewSession();
  app.querySelectorAll('[data-fukushu]').forEach(b=>b.onclick=()=>reviewSession(b.dataset.fukushu));
  window.scrollTo(0,0);
}
async function reviewSession(onlySlug){
  const idx=(await getIndex()).filter(s=>!onlySlug||s.slug===onlySlug);const now=Date.now();let pool=[],due=[];
  for(const s of idx){
    const d=await getSubject(s.slug);pool=pool.concat(d.flat);
    due=due.concat(d.flat.filter(t=>{const st=state.terms[t.key];return st&&st.due&&st.due<=now&&(st.ok+st.ng)>0;}));
  }
  let targets=due;
  if(!targets.length){
    const marked=pool.filter(t=>t.short&&(t.marks.includes('や')||t.marks.includes('ア')));
    const starred=pool.filter(t=>t.short&&t.marks.includes('★'));
    targets=[...pick(marked,6),...pick(starred,6)].filter((t,i,a)=>a.indexOf(t)===i);
  }
  const queue=pick(targets,Math.min(10,targets.length)).map(t=>makeQuestion(t,pool.filter(x=>x.slug===t.slug),'short'));
  runSession({title:'間隔復習',queue,pool,mode:'review',onDone:(score,results,session)=>resultScreen('復習の結果',score,results.length,results,null,session)});
}

async function weakReviewSession(){
  const idx=await getIndex();let pool=[],weak=[];
  for(const s of idx){
    const d=await getSubject(s.slug);pool=pool.concat(d.flat);
    weak=weak.concat(d.flat.filter(t=>{const st=state.terms[t.key];return st&&st.ng>st.ok;}));
  }
  if(!weak.length){weakScreen();return;}
  const queue=pick(weak,Math.min(10,weak.length)).map(t=>makeQuestion(t,pool.filter(x=>x.slug===t.slug),t.short?'short':undefined));
  runSession({title:'弱点復習',queue,pool,mode:'review',onDone:(score,results,session)=>resultScreen('弱点復習の結果',score,results.length,results,null,session)});
}

/* ---------- 抜き打ち復習 ---------- */
async function spotScreen(focusSlug){
  setNav('spot');
  const idx=await getIndex();
  const rows=[];
  for(const s of idx){
    const d=await getSubject(s.slug);
    const g=gradReady(d);
    rows.push({s,d,targets:spotTargets(d).length,passed:spotPassed(s.slug),rest:g.rest.length});
  }
  app.innerHTML='<h1>抜き打ち復習</h1><p class="lead">レベル3以上の用語を、予告なく聞き直します。手がかりは出ません。外せばレベルが下がります。8割以上で合格し、合格が卒業試験を受ける条件の1つになります。再受験して8割を切ると、合格は取り消されます。</p>'
    +'<div class="grid">'+rows.map(({s,targets,passed,rest})=>{
        const can=targets>=5;
        return '<div class="card spotcard'+(focusSlug===s.slug?' on':'')+'"><span class="subj">'+esc(s.subject)+'</span>'
          +'<span class="meta">対象はレベル3以上の '+targets.toLocaleString()+' 語</span>'
          +'<span class="lv">'+(passed?'合格済み':can?'未合格':'対象が5語以上になると受けられます')
          +(rest?'　卒業試験まで残り'+rest+'中項目が条件未達':'　中項目の条件は満たしています')+'</span>'
          +'<button class="btn'+(can?' primary':'')+'" data-spot="'+s.slug+'"'+(can?'':' disabled')+'>'+(can?'受ける（'+Math.min(10,targets)+'問）':'まだ受けられません')+'</button></div>';
      }).join('')+'</div>';
  app.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>spotSession(b.dataset.spot));
  window.scrollTo(0,0);
}
async function spotSession(slug){
  const d=await getSubject(slug);
  const targets=spotTargets(d);
  if(targets.length<5){spotScreen(slug);return;}
  const queue=pick(targets,Math.min(10,targets.length)).map(t=>makeQuestion(t,d.flat));
  runSession({title:'抜き打ち復習',queue,pool:d.flat,mode:'spot',slug,onDone:async(score,results,session,quit)=>{
    if(quit||results.length<queue.length){spotScreen(slug);return;}
    const passed=score>=Math.ceil(queue.length*0.8);
    state.spot=state.spot||{};
    const prev=state.spot[slug]||{};
    state.spot[slug]={passedAt:passed?Date.now():(prev.passedAt||0),score,total:queue.length,at:Date.now(),attempts:(prev.attempts||0)+1};
    if(!passed)state.spot[slug].passedAt=0;
    save();
    await getMei();
    const weak=results.filter(r=>!r.ok);
    app.innerHTML='<h1>抜き打ち復習　'+(passed?'合格':'不合格')+'</h1><div class="panel">'
      +'<div class="chat">'+msgPartnerHtml('<p>'+esc(vline('result',{score,total:queue.length})+' '+(passed?'これで卒業試験を受ける条件が1つそろいました。':'外した用語はレベルが下がりました。鍛え直してから、また受けてください。'))+'</p>'
      +(passed?quoteInline(takeQuote(session||{quotes:0})):''),passed?'smile':'tense')+'</div>'
      +(weak.length?'<h2>弱点</h2>'+weak.map(r=>'<p><b>'+esc(r.term.name)+'</b><span class="small">　'+esc(r.term.subject)+'　'+esc(chuLabel(r.term.chu))+'</span><br><span class="small">'+esc(r.term.def)+'</span></p>').join('')
                   :'<p class="center">回答した問題に弱点はありませんでした。</p>')
      +'<div class="btnrow"><button class="btn primary" id="subjBtn">この科目の画面へ</button><button class="btn" id="spotBackBtn">抜き打ち復習へ戻る</button><button class="btn ghost" id="homeBtn">科目一覧へ戻る</button></div></div>';
    $('#subjBtn').onclick=()=>subjectHome(slug);
    $('#spotBackBtn').onclick=()=>spotScreen(slug);
    $('#homeBtn').onclick=home;
    window.scrollTo(0,0);
  }});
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
    ?'<div class="panel center"><p>弱点が <b>'+weak.length.toLocaleString()+'</b> 語あります。要点・定義で問い直します。</p><button class="btn primary" id="weakReviewBtn">弱点だけ復習する（最大10問）</button></div><div class="panel">'+weak.map((w,i)=>'<button class="result" data-i="'+i+'"><span class="rname">'+esc(w.t.name)+(w.t.marks?' <span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">'+esc(w.t.marks)+'</span>':'')+'</span><span class="rmeta">'+esc(w.t.subject)+'　苦戦 '+w.st.ng.toLocaleString()+' 回　レベル '+w.st.lv+(w.t.fpage?'　復習版 '+esc(String(w.t.fpage).replaceAll('/','・'))+'ページ':'')+'</span></button>').join('')+'</div><div id="detail"></div>'
    :'<div class="panel center"><p>弱点はまだありません。問いかけで鍛えると、ここに集まります。</p></div>');
  const wrb2=$('#weakReviewBtn');if(wrb2)wrb2.onclick=()=>weakReviewSession();
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
    const w=weak[+b.dataset.i];
    $('#detail').innerHTML='<div class="panel"><h2 style="margin-top:0">'+esc(w.t.name)+'</h2>'+viewsHtml(w.t,w.pool)+'</div>';
    $('#detail').scrollIntoView({behavior:'smooth'});
  });
  window.scrollTo(0,0);
}
let ALLPOOL=null;
async function getAllPool(){
  if(ALLPOOL)return ALLPOOL;
  const idx=await getIndex();
  const ds=await Promise.all(idx.map(s=>getSubject(s.slug)));
  ALLPOOL=ds.flatMap(d=>d.flat);
  return ALLPOOL;
}
async function browse(){
  setNav('browse');
  const idx=await getIndex();
  const total=idx.reduce((a,s)=>a+s.count,0);
  app.innerHTML='<h1>用語を引く</h1><p class="lead">科目を押すとキーワード一覧が出ます。検索は科目を問わず、全'+total.toLocaleString()+'語の用語名から探せます。既習は自分で付ける印で、問題の成績とは別にこの端末へ保存されます。</p>'
    +'<input type="search" id="q" placeholder="キーワードで探す" aria-label="キーワードで探す" autocomplete="off">'
    +'<div class="filtertabs" role="tablist" aria-label="既習の絞り込み">'
    +[['all','すべて'],['todo','未習'],['done','既習']].map(([v,l])=>'<button class="filtertab'+(v==='all'?' on':'')+'" data-filter="'+v+'" role="tab" aria-selected="'+(v==='all')+'">'+l+'</button>').join('')
    +'</div>'
    +'<p class="small center" id="learnSummary"></p>'
    +'<div class="grid" id="subjGrid">'+idx.map(s=>'<button class="card" data-slug="'+s.slug+'"><span class="subj">'+s.subject+'</span><span class="meta">用語 '+s.count.toLocaleString()+' 語</span><span class="lv" data-learn-count="'+s.slug+'"></span><span class="learnbar"><span data-learn-bar="'+s.slug+'"></span></span></button>').join('')+'</div>'
    +'<div id="browseBox" style="margin-top:18px"><div class="panel center"><p>科目を選ぶと、その科目のキーワードが一覧で出ます。</p></div></div>';
  const box=$('#browseBox');
  let filter='all',current=null,shown=150,query='',searchSeq=0;
  function refreshCounts(){
    $('#learnSummary').textContent='既習 '+learnedCount().toLocaleString()+' / '+total.toLocaleString()+' 語';
    idx.forEach(s=>{
      const n=learnedCount(s.slug);
      const c=app.querySelector('[data-learn-count="'+s.slug+'"]');
      if(c)c.textContent='既習 '+n.toLocaleString()+' / '+s.count.toLocaleString()+' 語';
      const b=app.querySelector('[data-learn-bar="'+s.slug+'"]');
      if(b)b.style.width=(s.count?n/s.count*100:0)+'%';
    });
    const lh=$('#listLearnCount');
    if(lh&&current)lh.textContent='既習 '+learnedCount(current.slug).toLocaleString()+' / '+current.count.toLocaleString()+' 語';
  }
  function passFilter(t){return filter==='all'||(filter==='done')===isLearned(t.key);}
  function termRow(t,showSubject){
    const done=isLearned(t.key);
    return '<div class="termrow'+(done?' done':'')+'" data-row="'+esc(t.key)+'">'
      +'<label class="learncheck"><input type="checkbox" data-learn="'+esc(t.key)+'"'+(done?' checked':'')+' aria-label="'+esc(t.name)+'を既習にする"><span aria-hidden="true"></span></label>'
      +'<button class="term-main" data-open="'+esc(t.key)+'"><span class="rname">'+esc(t.name)+'</span>'
      +(t.marks?' <span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">'+esc(t.marks)+'</span>':(t.star?' <span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">★</span>':''))
      +'<span class="rmeta">'+(showSubject?esc(t.subject)+'　':'')+esc(t.sho||chuLabel(t.chu))+'</span></button></div>';
  }
  async function openDetail(t){
    const d=await getSubject(t.slug);
    let det=$('#detail');
    if(!det){box.insertAdjacentHTML('beforeend','<div id="detail"></div>');det=$('#detail');}
    det.innerHTML='<div class="panel"><div class="detailhead"><h2>'+esc(t.name)+(t.marks?' <span class="tag star" title="★ 集中講義の重要印　や やまかけ収載　ア アプローチ収載">'+esc(t.marks)+'</span>':'')+'</h2>'
      +'<button class="btn'+(isLearned(t.key)?' primary':'')+'" id="detailLearnBtn">'+(isLearned(t.key)?'既習を外す':'既習にする')+'</button></div>'
      +'<p class="small">'+esc(t.subject)+'　'+esc(chuLabel(t.chu))+(t.sho?'　'+esc(t.sho):'')+'</p>'
      +viewsHtml(t,d.flat)+'</div>';
    $('#detailLearnBtn').onclick=()=>{
      setLearned(t.key,!isLearned(t.key));
      syncRow(t.key);refreshCounts();openDetail(t);
    };
    det.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function syncRow(key){
    const row=box.querySelector('[data-row="'+CSS.escape(key)+'"]');
    if(!row)return;
    const done=isLearned(key);
    row.classList.toggle('done',done);
    const cb=row.querySelector('[data-learn]');if(cb)cb.checked=done;
  }
  function bindRows(pool){
    box.querySelectorAll('[data-learn]').forEach(cb=>cb.onchange=()=>{
      setLearned(cb.dataset.learn,cb.checked);
      syncRow(cb.dataset.learn);refreshCounts();
    });
    box.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=()=>{
      const t=pool.find(x=>x.key===btn.dataset.open);
      if(t)openDetail(t);
    });
  }
  function renderSubjectList(){
    if(!current)return;
    const list=current.flat.filter(passFilter);
    const slice=list.slice(0,shown);
    let lastGroup='',rows='';
    for(const t of slice){
      const g=chuLabel(t.chu)+(t.sho?'　'+t.sho:'');
      if(g&&g!==lastGroup){rows+='<h3 class="termgroup">'+esc(g)+'</h3>';lastGroup=g;}
      rows+=termRow(t,false);
    }
    box.innerHTML='<div class="panel"><div class="listhead"><h2>'+esc(current.subject)+'のキーワード</h2><span class="small" id="listLearnCount"></span></div>'
      +'<p class="small">'+list.length.toLocaleString()+' 語'+(filter==='todo'?'（未習）':filter==='done'?'（既習）':'')+'　チェックで既習の印を付け外しできます。用語を押すと解説が出ます。</p>'
      +(rows||'<p class="center">該当する用語はありません。</p>')
      +(list.length>shown?'<div class="btnrow center"><button class="btn" id="moreBtn">さらに表示する（残り '+(list.length-shown).toLocaleString()+' 語）</button></div>':'')
      +'</div><div id="detail"></div>';
    refreshCounts();bindRows(current.flat);
    const mb=$('#moreBtn');if(mb)mb.onclick=()=>{shown+=300;renderSubjectList();};
  }
  async function renderSearch(){
    const seq=++searchSeq;
    box.innerHTML='<div class="panel center"><p>全科目から探しています…</p></div>';
    const pool=await getAllPool();
    if(seq!==searchSeq||!query)return;
    const q=query.toLowerCase();
    const hits=pool.filter(t=>passFilter(t)&&t.name.toLowerCase().includes(q));
    const slice=hits.slice(0,100);
    box.innerHTML='<div class="panel"><div class="listhead"><h2>「'+esc(query)+'」の検索結果</h2><span class="small">全科目</span></div>'
      +'<p class="small">'+hits.length.toLocaleString()+' 語見つかりました。'+(hits.length>100?'先頭100語を表示しています。言葉を絞ると、ほかの用語も探せます。':'')+'</p>'
      +(slice.length?slice.map(t=>termRow(t,true)).join(''):'<p class="center">該当する用語はありません。</p>')
      +'</div><div id="detail"></div>';
    bindRows(pool);
  }
  app.querySelectorAll('#subjGrid [data-slug]').forEach(b=>b.onclick=async()=>{
    app.querySelectorAll('#subjGrid .card').forEach(c=>c.classList.toggle('on',c===b));
    query='';$('#q').value='';searchSeq++;
    box.innerHTML='<div class="panel center"><p>読み込んでいます…</p></div>';
    current=await getSubject(b.dataset.slug);
    shown=150;renderSubjectList();
    box.scrollIntoView({behavior:'smooth',block:'start'});
  });
  app.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    filter=b.dataset.filter;
    app.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b);});
    shown=150;
    if(query)renderSearch();else if(current)renderSubjectList();
  });
  let timer=null;
  $('#q').oninput=e=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      query=e.target.value.trim();
      if(query)renderSearch();
      else{searchSeq++;if(current)renderSubjectList();else box.innerHTML='<div class="panel center"><p>科目を選ぶと、その科目のキーワードが一覧で出ます。</p></div>';}
    },180);
  };
  refreshCounts();
  window.scrollTo(0,0);
}
applyScene();
home();

"use strict";
const $=id=>document.getElementById(id);
const BGS=["bg-43","bg-14","photo-01","bg-22","bg-10","bg-44","photo3d-photo01","bg-45","bg-15","bg-23","app-fields","bg-30","bg-46","photo-02","bg-19","bg-24","bg-47","app-paddy","bg-13","bg-41","photo3d-photo02","bg-25","bg-26","app-sky","bg-16","bg-17","bg-18","app-mountains","app-treeline","bg-20","bg-21","bg-27","bg-28","bg-29","bg-31","bg-32","bg-33","bg-34","bg-35","bg-36","bg-37","bg-38","bg-39","bg-40","photo-03","photo3d-photo03","rebuild-01","rebuild-02","rebuild-03","app-title","app-cockpit","rebuild-cockpit","bg-42","app-wheel","bg-05","bg-06","bg-07","bg-08","bg-09","bg-11","bg-12","real-asphalt","app-asphalt"];
const CAST={
 haibara:{name:"灰原哀",role:"ナビゲーター"},
 conan:{name:"江戸川コナン",role:"同乗者"},ran:{name:"毛利蘭",role:"同乗者"},kogoro:{name:"毛利小五郎",role:"運転手"},
 agasa:{name:"阿笠博士",role:"発明家"},heiji:{name:"服部平次",role:"西の高校生探偵"},kazuha:{name:"遠山和葉",role:"同乗者"},
 kid:{name:"怪盗キッド",role:"同乗者"},akai:{name:"赤井秀一",role:"ライバル"},amuro:{name:"安室透",role:"ライバル"},
 ayumi:{name:"吉田歩美",role:"同乗者"},sonoko:{name:"鈴木園子",role:"同乗者"},sera:{name:"世良真純",role:"女子高生探偵"},
 mitsuhiko:{name:"円谷光彦",role:"同乗者"},genta:{name:"小嶋元太",role:"同乗者"},
 gin:{name:"ジン",role:"黒の組織の幹部"},vodka:{name:"ウォッカ",role:"黒の組織の運転手"},vermouth:{name:"ベルモット",role:"黒の組織の幹部"},
 sato:{name:"佐藤美和子",role:"警視庁捜査一課"},takagi:{name:"高木渉",role:"警視庁捜査一課"}};
const PARTNERS=["conan","ran","heiji","agasa","amuro","akai","sera","kazuha","sonoko","kid","kogoro","sato","takagi","mitsuhiko","ayumi","genta","gin","vermouth","vodka"];
const ASK={
 conan:"ここ、どう考える？　正しいものを選んでみて。",ran:"私も一緒に考えます。正しいのはどれでしょう？",
 heiji:"ほな、ここや。正しいんはどれやと思う？",agasa:"ここで一つ、確かめておこうかのう。正しいのはどれじゃ？",
 amuro:"落ち着いて見てください。正しい記述はどれですか。",akai:"……選べ。正しいのはどれだ。",
 sera:"ここ、面白いところだよ。正しいのはどれ？",kazuha:"平次に負けへんように考えよ。正しいんはどれ？",
 sonoko:"ここは私に任せて。正しいのはどれかしら？",kid:"さて、真実は一つ。正しい記述を選んでください。",
 kogoro:"名探偵の推理を聞かせてもらおう。正しいのはどれだ？",sato:"確認します。正しい記述はどれですか。",
 takagi:"一緒に整理しましょう。正しいのはどれでしょう？",mitsuhiko:"ぼくも考えます。正しいのはどれですか？",
 ayumi:"あゆみも考えるね。正しいのはどれ？",genta:"うな重の前に、まずこれだ。正しいのはどれだ？",
 gin:"間違えるな。正しいのはどれだ。",vermouth:"秘密は、選ぶ手つきに表れるの。正しいのはどれ？",
 vodka:"兄貴の前で間違えるなよ。正しいのはどれだ？"};
let INDEX=null,currentPillar=null,course=null,scenes=[],pos=0,log=[],score=0,answered=0,bgSeed=0;
const store=JSON.parse(localStorage.getItem("highway-novel-v1")||"{}");
store.cleared=store.cleared||{};
function save(){localStorage.setItem("highway-novel-v1",JSON.stringify(store));}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===id));$("app").dataset.screen=id;}
function setBg(name){$("bg").style.backgroundImage=`url(assets/bg/${name}.webp)`;}
function setChar(key,expr){const img=$("char");if(!key){img.style.opacity=0;return;}img.src=`assets/chars/${key}-${expr||"normal"}.webp`;img.alt=CAST[key].name;img.style.opacity=1;}
function shuffle(a,seed){a=a.slice();let s=seed||7;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function chunks(text,n){text=(text||"").trim();const out=[];while(text.length>n){let cut=text.lastIndexOf("。",n);if(cut<80)cut=n;else cut+=1;out.push(text.slice(0,cut));text=text.slice(cut);}if(text)out.push(text);return out;}
async function loadIndex(){
 if(INDEX)return INDEX;
 INDEX=await(await fetch("data/index.json?v=20261217b")).json();return INDEX;
}
async function openSelect(){
 await loadIndex();show("select");setChar(null);setBg("bg-43");$("place").textContent="行き先を選ぶ";
 if(!currentPillar)currentPillar=INDEX.pillars[0].id;
 renderPillars();renderCourses();updateTitleProgress();
}
function renderPillars(){
 $("pillars").innerHTML="";
 INDEX.pillars.forEach(p=>{const b=document.createElement("button");b.className="pillar"+(p.id===currentPillar?" on":"");b.textContent=p.name;
  b.onclick=()=>{currentPillar=p.id;renderPillars();renderCourses();};$("pillars").appendChild(b);});
}
function renderCourses(){
 const p=INDEX.pillars.find(x=>x.id===currentPillar);
 $("courses").innerHTML="";
 INDEX.courses.filter(c=>c.pillar===currentPillar).forEach(c=>{
  const b=document.createElement("button");b.className="course";
  b.innerHTML=`<span class="code">${p.name}　${c.code}</span><b></b><small></small><span class="done">${store.cleared[c.id]?"走行済み　":""}問題${c.qs}問</span>`;
  b.querySelector("b").textContent=c.name;b.querySelector("small").textContent=(c.sub||"").replace(/\|/g,"・");
  b.onclick=()=>startCourse(c);$("courses").appendChild(b);});
}
function updateTitleProgress(){
 const n=Object.keys(store.cleared).length;
 $("titleProgress").textContent=n?`走行済みの区間　${n}区間`:"";
}
async function startCourse(meta){
 $("place").textContent="読み込み中";
 const list=await(await fetch(`data/${meta.pillar}.json?v=20261217b`)).json();
 course=list.find(c=>c.id===meta.id);buildScenes();pos=0;log=[];score=0;answered=0;
 show("novel");renderScene();
}
function buildScenes(){
 scenes=[];bgSeed=course.id.split("").reduce((a,c)=>a+c.charCodeAt(0),0);
 const partner=PARTNERS[bgSeed%PARTNERS.length];
 const bg=i=>BGS[(bgSeed+i)%BGS.length];
 let step=0;
 const push=(type,text,who,expr,extra)=>scenes.push(Object.assign({type,text,who:who||null,expr:expr||"normal",bg:bg(step++)},extra||{}));
 push("narration",`夕方の東関東自動車道。${course.name}の区間に入る。\n${course.range||course.sub||""}`);
 if(course.preRei)push("line",course.preRei,"haibara");
 push("line",`今日の相方は${CAST[partner].name}。要点を確かめながら進むわよ。`,"haibara");
 const qs=course.qs||[],study=course.study||[];
 qs.forEach((q,i)=>{
   if(i>0&&i%6===0&&study.length){
     const st=study[Math.floor(i/6-1)%study.length];
     push("narration",`標識が近づく。${st.t}`);
     chunks(st.body,220).forEach(t=>push("line",t,"haibara"));
   }
   push("line",`${q.ref?q.ref+"。":""}${q.title}`,"haibara");
   push("quiz",ASK[partner]||"正しい記述はどれでしょう？",partner,"normal",{q});
 });
 if(course.postRei)push("line",course.postRei,"haibara","smile");
 push("narration","千葉北方面の街明かりが見えてきた。この区間はここまで。");
}
function renderScene(){
 const sc=scenes[pos];if(!sc)return finish();
 setBg(sc.bg);setChar(sc.who,sc.expr);
 $("place").textContent=`${course.name}　${pos+1} / ${scenes.length}`;
 $("nameplate").hidden=!sc.who;
 if(sc.who)$("nameplate").textContent=CAST[sc.who].name;
 $("text").textContent=sc.text;$("text").scrollTop=0;
 $("counter").textContent=`${pos+1} / ${scenes.length}`;
 $("btnPrev").disabled=pos===0;
 const box=$("choices");box.innerHTML="";box.hidden=sc.type!=="quiz";$("app").classList.toggle("quiz",sc.type==="quiz");
 $("btnNext").disabled=sc.type==="quiz";
 if(sc.type==="quiz")renderChoices(sc);
 log.push({who:sc.who?CAST[sc.who].name:"",text:sc.text});
}
function renderChoices(sc){
 const q=sc.q,correct=q.correct.map(n=>q.options[n-1]).filter(Boolean);
 const wrong=q.options.filter((o,i)=>!q.correct.includes(i+1));
 if(!correct.length||wrong.length<2){sc.type="line";sc.text=q.explain||q.title;$("choices").hidden=true;$("btnNext").disabled=false;$("text").textContent=sc.text;return;}
 const opts=shuffle([{t:correct[0],ok:true},{t:wrong[0],ok:false},{t:wrong[1],ok:false}],bgSeed+pos*13);
 opts.forEach(o=>{
  const b=document.createElement("button");b.className="choice";b.textContent=o.t;
  b.onclick=()=>{
    answered++;if(o.ok)score++;
    [...$("choices").children].forEach(x=>x.disabled=true);
    b.classList.add(o.ok?"correct":"wrong");
    const partner=sc.who;
    const head=o.ok?"正解。そのとおり。":"そこは違うわ。正しいのは、こちら。";
    const explain=[head+(o.ok?"":"\n"+correct.join("\n"))].concat(chunks(q.explain,220));
    if(q.point)explain.push("急所は、"+q.point.replace(/\s*\*\s*$/,""));
    const add=explain.map((t,i)=>({type:"line",text:t,who:i===0?"haibara":partner,expr:o.ok?"smile":"tense",bg:sc.bg}));
    scenes.splice(pos+1,0,...add);
    setTimeout(()=>{pos++;renderScene();},650);
  };
  $("choices").appendChild(b);
 });
}
function finish(){$("app").classList.remove("quiz");
 store.cleared[course.id]={score,answered,at:new Date().toISOString()};save();
 show("result");setChar("haibara","smile");setBg("bg-47");$("place").textContent=course.name;
 $("resultTitle").textContent=course.name;
 $("resultBody").textContent=`知識確認　${answered}問中 ${score}問正解\n夕方の道を走り切った。要点は、次に標識を見たときにも思い出せる形で残っている。`;
}
function openSheet(title,html){$("sheetTitle").textContent=title;$("sheetBody").innerHTML=html;$("overlay").hidden=false;}
$("btnStart").onclick=openSelect;
$("btnHome").onclick=()=>{if($("title").classList.contains("active"))return;openSelect();};
$("btnSelect").onclick=openSelect;
$("btnAgain").onclick=()=>startCourse(course);
$("btnNext").onclick=()=>{if(pos<scenes.length-1){pos++;renderScene();}else finish();};
$("btnPrev").onclick=()=>{if(pos>0){pos--;renderScene();}};
$("btnClose").onclick=()=>$("overlay").hidden=true;
$("btnLog").onclick=()=>{
 const html=log.length?log.map(l=>`<div class="log-line">${l.who?`<b>${l.who}</b><br>`:""}${l.text.replace(/</g,"&lt;")}</div>`).join(""):"<p>まだ記録はありません。</p>";
 openSheet("ログ",html);};
$("btnCast").onclick=()=>{
 const html=`<div class="cast-grid">${Object.entries(CAST).map(([k,v])=>`<div class="cast-card"><img src="assets/chars/${k}-normal.webp" alt=""><p><b>${v.name}</b><br><small>${v.role}</small></p></div>`).join("")}</div>`;
 openSheet("登場人物",html);};
document.addEventListener("keydown",e=>{
 if(!$("novel").classList.contains("active"))return;
 if(e.key==="ArrowRight"&&!$("btnNext").disabled)$("btnNext").click();
 if(e.key==="ArrowLeft")$("btnPrev").click();
});
$("app").dataset.screen="title";setBg("bg-43");setChar("haibara","normal");updateTitleProgress();


      "use strict";
      var DATA = window.GAME_DATA;
      var ERRS = ["禁忌","適応","相互作用","用法用量"];
      var CHARS = {
        doraemon:{name:"ドラえもん", full:"ドラえもん", role:"案内役 ひみつ道具で解読を支える", age:"—", aff:"野比家", debut:"本編 第1回",
          intro:"22世紀から来たネコ型ロボット。のび太くんの相棒として、処方箋の手がかり集めとひみつ道具での助け舟を担う。どら焼きが大好物で、道具は正しく使うよういつも声をかける。",
          img:"assets/dora-doraemon-normal.webp", smile:"assets/dora-doraemon-smile.webp", tense:"assets/dora-doraemon-tense.webp", tag:"doraemon", trump:"ひみつ道具"},
        nobita:{name:"のび太", full:"野比のび太", role:"学習者の視点 素朴な疑問と勘違い役", age:"10", aff:"月見台すすきヶ原小学校", debut:"本編 第1回",
          intro:"小学5年生。普段はのんびり屋だが、人の痛みに寄り添う優しさと、ここ一番の集中力を持つ。分からないことをそのままにせず言葉にして確かめる。",
          img:"assets/dora-nobita-normal.webp", smile:"assets/dora-nobita-smile.webp", tense:"assets/dora-nobita-tense.webp", tag:"nobita", trump:"ここ一番の集中力"},
        shizuka:{name:"しずかちゃん", full:"源静香", role:"患者さんへの寄り添い役", age:"10", aff:"月見台すすきヶ原小学校", debut:"本編 第1回",
          intro:"小学5年生。優しく芯が強く、患者さんの話を丁寧に聞き、暮らしぶりから手がかりを拾う。のび太とは友達同士、気取らずに話す。",
          img:"assets/dora-shizuka-normal.webp", smile:"assets/dora-shizuka-smile.webp", tense:"assets/dora-shizuka-tense.webp", tag:"shizuka", trump:"寄り添う観察力"},
        gian:{name:"ジャイアン", full:"剛田武", role:"掛け合いとボス戦の相手役", age:"10", aff:"月見台すすきヶ原小学校", debut:"本編 第1回",
          intro:"小学5年生のガキ大将。普段は威張っているが、ピンチでは誰より義理堅く仲間を守る。良問集では最初のボスとして立ちはだかる。",
          img:"assets/dora-gian-normal.webp", smile:"assets/dora-gian-smile.webp", tense:"assets/dora-gian-tense.webp", tag:"gian", trump:"心の友の直感"},
        suneo:{name:"スネ夫", full:"骨川スネ夫", role:"情報通の掛け合い役", age:"10", aff:"月見台すすきヶ原小学校", debut:"本編 第1回",
          intro:"小学5年生。自慢好きだが情報通で手先が器用。集めた情報を並べて見せるのが得意で、掛け合いの中で見落としを拾う。",
          img:"assets/dora-suneo-normal.webp", smile:"assets/dora-suneo-smile.webp", tense:"assets/dora-suneo-tense.webp", tag:"suneo", trump:"情報通の目利き"},
        dorami:{name:"ドラミ", full:"ドラミ", role:"記録と照合の確認役", age:"—", aff:"22世紀", debut:"本編 第1回",
          intro:"ドラえもんの妹ロボット。兄より優秀なしっかり者で、薬歴や検査値など記録同士の照合を担う。ドラえもんのことは「お兄ちゃん」と呼ぶ。メロンパンが好き。",
          img:"assets/dora-dorami-normal.webp", smile:"assets/dora-dorami-smile.webp", tense:"assets/dora-dorami-tense.webp", tag:"dorami", trump:"未来の記録照合"},
        dekisugi:{name:"出木杉くん", full:"出木杉英才", role:"正確な助言役", age:"10", aff:"月見台すすきヶ原小学校", debut:"本編 第1回",
          intro:"小学5年生。学業もスポーツも万能で、誰にでも誠実な優等生。あいまいな暗記を正し、根拠のある助言を静かに返す。",
          img:"assets/dora-dekisugi-normal.webp", smile:"assets/dora-dekisugi-smile.webp", tense:"assets/dora-dekisugi-tense.webp", tag:"dekisugi", trump:"正確な知識"},
        sewashi:{name:"セワシ", full:"セワシ", role:"未来からの相談役", age:"10", aff:"22世紀", debut:"本編 第2回",
          intro:"22世紀に住む、のび太の玄孫。未来からのび太の幸せを願い、長い目で見た助言をくれる。のび太のことは「おじいちゃん」と呼ぶ。",
          img:"assets/dora-sewashi-normal.webp", smile:"assets/dora-sewashi-smile.webp", tense:"assets/dora-sewashi-tense.webp", tag:"sewashi", trump:"未来からの手紙"},
        tamako:{name:"玉子", full:"野比玉子", role:"患者役と相談役", age:"38", aff:"野比家", debut:"本編 第1回",
          intro:"のび太のママ。普段は優しいが、怠け癖には厳しい。服用を続ける暮らしの側からの相談役として登場する。ドラえもんのことは「ドラちゃん」と呼ぶ。",
          img:"assets/dora-tamako-normal.webp", smile:"assets/dora-tamako-smile.webp", tense:"assets/dora-tamako-tense.webp", tag:"tamako", trump:"暮らしの目線"},
        nobisuke:{name:"のび助", full:"野比のび助", role:"患者役と相談役", age:"41", aff:"野比家", debut:"本編 第1回",
          intro:"のび太のパパ。おっとりした会社員だが、大事な場面では温かい助言をくれる。仕事と服用の両立の相談役として登場する。",
          img:"assets/dora-nobisuke-normal.webp", smile:"assets/dora-nobisuke-smile.webp", tense:"assets/dora-nobisuke-tense.webp", tag:"nobisuke", trump:"温かい助言"},
        sensei:{name:"先生", full:"先生", role:"担任教師とボス戦の相手役", age:"45", aff:"月見台すすきヶ原小学校", debut:"本編 第1回",
          intro:"のび太たちの担任教師。遅刻や宿題忘れには厳しいが、努力は真っ直ぐに認めて励ます。良問集では2番目のボスとして登場する。のび太のことは「野比」と呼ぶ。",
          img:"assets/dora-sensei-normal.webp", smile:"assets/dora-sensei-smile.webp", tense:"assets/dora-sensei-tense.webp", tag:"sensei", trump:"積み重ねの確認"},
        jaiko:{name:"ジャイ子", full:"剛田ジャイ子", role:"患者役と相談役", age:"8", aff:"剛田家", debut:"本編 第2回",
          intro:"ジャイアンの妹。ペンネームはクリスチーネ剛田で、漫画を描く努力家。記録を絵と言葉で残す相談役として登場する。ジャイアンのことは「お兄ちゃん」と呼ぶ。",
          img:"assets/dora-jaiko-normal.webp", smile:"assets/dora-jaiko-smile.webp", tense:"assets/dora-jaiko-tense.webp", tag:"jaiko", trump:"描き留める記録"},
        minidora:{name:"ミニドラ", full:"ミニドラ", role:"小さな相棒役", age:"—", aff:"22世紀", debut:"本編 第3回",
          intro:"小型のネコ型ロボット。「ドララ〜」と鳴き、ミニサイズのひみつ道具でピンチを助ける小さな相棒。",
          img:"assets/dora-minidora-normal.webp", smile:"assets/dora-minidora-smile.webp", tense:"assets/dora-minidora-tense.webp", tag:"minidora", trump:"ミニひみつ道具"},
        grandma:{name:"おばあちゃん", full:"のび太のおばあちゃん", role:"心の支えの相談役", age:"78", aff:"野比家", debut:"本編 第3回",
          intro:"のび助の母。どんなときも温かく包み込む心の支え。のび太のことは「のびちゃん」と呼ぶ。昔ながらの暮らしの知恵を分けてくれる。",
          img:"assets/dora-grandma-normal.webp", smile:"assets/dora-grandma-smile.webp", tense:"assets/dora-grandma-tense.webp", tag:"grandma", trump:"包み込む優しさ"},
        sunekichi:{name:"スネ吉兄さん", full:"スネ吉", role:"器用なお兄さんの相談役", age:"20", aff:"骨川家", debut:"本編 第3回",
          intro:"スネ夫の従兄で大学生。プラモデルやラジコンからドライブまで多趣味で器用。道具や機械の仕組みの相談役として登場する。",
          img:"assets/dora-sunekichi-normal.webp", smile:"assets/dora-sunekichi-smile.webp", tense:"assets/dora-sunekichi-tense.webp", tag:"sunekichi", trump:"器用な仕組み読み"}
      };
      var CHAR_ORDER = ["doraemon","nobita","shizuka","gian","suneo","dorami","dekisugi","sewashi","tamako","nobisuke","sensei","jaiko","minidora","grandma","sunekichi"];
      var SPEAKER_KEYS = [["ドラえもん","doraemon"],["出木杉","dekisugi"],["ドラミ","dorami"],["ミニドラ","minidora"],["しずかちゃん","shizuka"],["しずか","shizuka"],["のび太","nobita"],["のび助","nobisuke"],["ジャイアン","gian"],["ジャイ子","jaiko"],["スネ吉兄さん","sunekichi"],["スネ吉","sunekichi"],["スネ夫","suneo"],["セワシ","sewashi"],["玉子","tamako"],["おばあちゃん","grandma"],["先生","sensei"]];
      var GROUP_UI = {
        honpen:{icon:"本", desc:"国家試験に頻出の医薬品を、全12回で網羅する中心の編", listName:"医薬品", listUnit:"品目"},
        kanpo:{icon:"漢", desc:"漢方製剤を題材にした編。生薬の重複や証のずれが誤りの中心になる", listName:"漢方製剤", listUnit:"品目"},
        yakuri:{icon:"用", desc:"薬理用語の理解が誤りの見抜き方に直結する編。全2回", listName:"薬理用語", listUnit:"語"}
      };
      var STAGES = [
        {id:"dispensary", name:"薬局の調剤室", img:"assets/stage-dispensary.webp"},
        {id:"otc", name:"薬局のOTC売り場", img:"assets/stage-otc.webp"},
        {id:"ward", name:"病院の病棟", img:"assets/stage-ward.webp"},
        {id:"home", name:"患者さんの自宅（訪問）", img:"assets/stage-home.webp"},
        {id:"drugstore", name:"ドラッグストア", img:"assets/stage-drugstore.webp"},
        {id:"care", name:"介護施設", img:"assets/stage-care.webp"},
        {id:"school", name:"学校の保健室", img:"assets/stage-school.webp"},
        {id:"health", name:"保健所", img:"assets/stage-health.webp"},
        {id:"lab", name:"大学の研究室", img:"assets/stage-lab.webp"},
        {id:"seizai", name:"製剤室", img:"assets/stage-seizai.webp"}
      ];
      var STAGE_BY_ID = {};
      STAGES.forEach(function(st){ STAGE_BY_ID[st.id] = st; });
      /* ---------- automatic stage assignment ----------
         There is no stage-select screen. Each story's stage is decided
         automatically from that story's own material: its group, the
         patient setting, the prescription and the story text (flow).
         assignStageFor returns the primary stage plus the exact story
         element that decided it (reason), so the assignment of every
         story can be counted and audited. Within a story, stageForAct
         moves the background at one act boundary: in the 反撃 act
         (記録と証言の照合) a story set out in the field (home, care
         facility, school, health office, OTC counter, drugstore)
         returns to the dispensary to check the records, and the
         決着 act is back at the story's own stage. No other act
         moves: a generic place name in the text never contradicts
         the setting that decided the story's stage. Everything is
         a pure function of the story, so moving between stories and
         restoring a bookmark always reproduce the same stages. */
      var STORY_GROUP = null;
      function storyGroupKey(story){
        if (!STORY_GROUP){
          STORY_GROUP = {};
          DATA.groups.forEach(function(g){ g.rounds.forEach(function(r){
            r.stories.forEach(function(s){ STORY_GROUP[s.code] = g.key; });
          });});
        }
        return STORY_GROUP[story.code] || "";
      }
      function assignStageFor(story){
        var gkey = storyGroupKey(story);
        var pat = story.patient || "", flow = story.flow || "";
        var rx = (story.rx || []).join(" ");
        var hay = pat + " " + flow;
        function done(id, reason){ return {id:id, stage:STAGE_BY_ID[id], reason:reason}; }
        var m;
        if (gkey === "kanpo") return done("seizai", "漢方編の話で、漢方製剤の調合が中心になるため製剤室");
        if (gkey === "yakuri") return done("lab", "薬理用語編の話で、用語と記録の検証が中心になるため大学の研究室");
        if ((m = hay.match(/介護施設|老人ホーム|特別養護老人ホーム|老健|グループホーム|施設に入所|施設入所|入所中/)))
          return done("care", "患者設定・本文に「" + m[0] + "」の記述があるため介護施設");
        if ((m = hay.match(/在宅|訪問|自宅で|自宅療養|往診/)))
          return done("home", "患者設定・本文に「" + m[0] + "」の記述があるため患者さんの自宅（訪問）");
        if ((m = hay.match(/入院|病棟|ICU|集中治療|救急搬送|救命/)))
          return done("ward", "患者設定・本文に「" + m[0] + "」の記述があるため病院の病棟");
        if ((m = hay.match(/学校|保健室/)))
          return done("school", "患者設定・本文に「" + m[0] + "」の記述があるため学校の保健室");
        if ((m = hay.match(/保健所|集団健診|健康診断|予防接種/)))
          return done("health", "患者設定・本文に「" + m[0] + "」の記述があるため保健所");
        if (hay.indexOf("ドラッグストア") >= 0)
          return done("drugstore", "患者設定・本文にドラッグストアの記述があるためドラッグストア");
        if ((m = hay.match(/市販/)))
          return done("otc", "患者設定・本文に「" + m[0] + "」の記述があるため薬局のOTC売り場");
        if (/新生児|乳児/.test(pat))
          return done("home", "患者が新生児・乳児で、家庭での様子が中心になるため患者さんの自宅（訪問）");
        var ageM = pat.match(/(\d+)\s*歳/);
        var age = ageM ? parseInt(ageM[1], 10) : null;
        if (age !== null && age <= 2)
          return done("home", "患者が" + age + "歳の乳幼児で、家庭での様子が中心になるため患者さんの自宅（訪問）");
        if (age !== null && age <= 15)
          return done("school", "患者が" + age + "歳で学童期にあたるため学校の保健室");
        if ((age === null || age >= 65) && (m = hay.match(/認知症|嚥下/)))
          return done("care", "高齢の患者で「" + m[0] + "」の要素があるため介護施設");
        if ((m = hay.match(/独居|一人暮らし|お薬カレンダー|服薬管理/)))
          return done("home", "患者設定・本文に「" + m[0] + "」の記述があり、暮らしの中での服薬が中心になるため患者さんの自宅（訪問）");
        if ((m = (hay + " " + rx).match(/点滴|注射|静注|化学療法室|透析/)))
          return done("ward", "患者設定・処方に「" + m[0] + "」があり、病院での治療が中心になるため病院の病棟");
        if (/手術/.test(hay))
          return done("ward", "患者設定・本文に手術の記述があり、入院治療が中心になるため病院の病棟");
        if ((m = (hay + " " + rx).match(/一包化|粉砕|懸濁|調合|煎じ/)))
          return done("seizai", "患者設定・処方に「" + m[0] + "」があり、製剤作業が中心になるため製剤室");
        return done("dispensary", "外来の処方箋を薬局で受け付ける話のため薬局の調剤室");
      }
      var FIELD_STAGE_IDS = {home:1, care:1, school:1, health:1, otc:1, drugstore:1};
      function stageForAct(assign, act){
        var id = assign.id;
        if (act === 2 && FIELD_STAGE_IDS[id]) id = "dispensary";
        return STAGE_BY_ID[id];
      }
      /* Preload stage backgrounds so a story never waits on its
         background: all ten images together are small, and each
         story's own stages (plus the next story's) are warmed again
         when the story starts. */
      var stagePreloaded = {};
      function preloadStageImg(img){
        if (!img || stagePreloaded[img]) return;
        stagePreloaded[img] = 1;
        var im = new Image();
        im.decoding = "async";
        im.src = img;
      }
      function preloadAllStages(){ STAGES.forEach(function(st){ preloadStageImg(st.img); }); }
      var state = {
        screen:"title", castFrom:"title",
        mode:null, gi:-1, ri:-1, si:-1, qStart:0,
        play:null
      };
      /* progress (exercise mode), saved on this device */
      var PKEY = "decipherer_progress_v1";
      function loadProgress(){ try{ return JSON.parse(localStorage.getItem(PKEY) || "{}"); }catch(e){ return {}; } }
      function saveProgress(p){ try{ localStorage.setItem(PKEY, JSON.stringify(p)); }catch(e){} }
      function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
      var MENU_SCREENS = ["mode","group","round","stories","list","cast",
        "kai-rounds","kai-booklets","kai-qlist","kai-extras","kai-detail","kai-search","flash","session-result",
        "km-rounds","km-groups","km-qlist"];
      var screenHistory = [];
      var navBackFlag = false;
      function refreshForScreen(name){
        try{
          if (name === "stories") renderStories();
          else if (name === "group") renderGroups();
          else if (name === "round") renderRounds();
          else if (name === "km-qlist") renderKmQList();
          else if (name === "km-groups") renderKmGroups();
          else if (name === "kai-qlist") renderKaiQList();
          else if (name === "kai-booklets") renderKaiBooklets();
          else if (name === "kai-rounds") renderKaiRounds();
          else if (name === "play" && state.play) renderPlay();
        }catch(e){}
      }
      function goBackScreen(fallback){
        var target = null;
        while (screenHistory.length){
          var cand = screenHistory.pop();
          if (cand && cand !== state.screen){ target = cand; break; }
        }
        if (!target) target = fallback || "mode";
        if (target === "play" && !state.play) target = fallback || "stories";
        refreshForScreen(target);
        navBackFlag = true;
        show("screen-" + target);
        navBackFlag = false;
      }
      function show(id){
        var newScreen = id.replace("screen-","");
        if (!navBackFlag && state.screen && state.screen !== newScreen){
          screenHistory.push(state.screen);
          if (screenHistory.length > 40) screenHistory.shift();
        }
        var secs = document.querySelectorAll(".screen");
        for (var i=0;i<secs.length;i++) secs[i].classList.remove("active");
        var sec = document.getElementById(id);
        sec.classList.add("active");
        state.screen = newScreen;
        document.body.classList.toggle("menu-bg", MENU_SCREENS.indexOf(state.screen) >= 0);
        window.scrollTo(0,0);
        /* move focus to the screen heading on transition */
        var hd = sec.querySelector("h1,h2");
        if (hd){
          if (!hd.hasAttribute("tabindex")) hd.setAttribute("tabindex", "-1");
          try { hd.focus({preventScroll:true}); } catch(e){ hd.focus(); }
        }
      }
      /* announce a fully displayed dialogue line (speaker + full text) */
      function announce(msg){
        var lr = document.getElementById("liveRegion");
        if (!lr) return;
        lr.textContent = "";
        setTimeout(function(){ lr.textContent = msg; }, 50);
      }

      /* ---------- story helpers ---------- */
      function shortCode(s){ return s.code.split("「")[0].trim(); }
      function displayTitle(s){
        if (s.title) return s.title;
        var i = s.code.indexOf("「");
        return i >= 0 ? s.code.slice(i) : "";
      }
      function storySynopsis(s){
        var d0 = (s.drugs || "").split("、")[0];
        return patientHead(s.patient) + "のもとに届いた処方箋。" + d0 + "をめぐる違和感の正体を、仲間と追う。";
      }
      function patientHead(p){
        var m = p.match(/(\d+)\s*歳[、，]?\s*(男性|女性|男児|女児)/);
        if (m) return m[1] + "歳" + m[2];
        if (/妊婦|妊娠/.test(p)) return "妊婦";
        return p.slice(0, 10);
      }
      function patientImage(story){
        var p = story.patient;
        if (/新生児|乳児/.test(p)) return null;
        var ageM = p.match(/(\d+)\s*歳/);
        var age = ageM ? parseInt(ageM[1], 10) : null;
        var boy = /男児/.test(p), girl = /女児/.test(p);
        var male = !girl && /男性|男児|男子/.test(p);
        var female = !boy && /女性|女児|女子|妊婦|妊娠/.test(p);
        if (boy || (male && age !== null && age <= 12)) return "assets/patient-boy.webp";
        if (girl || (female && age !== null && age < 15)) return null;
        if (female && /妊娠|妊婦/.test(p)) return "assets/patient-p3.webp";
        if (male && /喫煙/.test(p)) return "assets/patient-smoker.webp";
        if (male){
          if (age === null) return "assets/patient-p1.webp";
          if (age < 35) return "assets/patient-pb.webp";
          if (age < 60) return "assets/patient-pa.webp";
          if (age < 80) return "assets/patient-p4.webp";
          return "assets/patient-p2.webp";
        }
        if (female){
          if (age !== null && age >= 65) return "assets/patient-f74.webp";
          return "assets/patient-p5.webp";
        }
        return null;
      }

      /* ---------- title poster cast ---------- */
      (function(){
        var order = ["gian","nobita","doraemon","shizuka","suneo"];
        document.getElementById("posterCast").innerHTML = order.map(function(k){
          if (k === "doraemon") return '<img src="' + CHARS[k].img + '" alt="' + esc(CHARS[k].name) + '" fetchpriority="high" decoding="async" />';
          return '<img src="' + CHARS[k].img + '" alt="' + esc(CHARS[k].name) + '" loading="lazy" decoding="async" />';
        }).join("");
      })();

      /* ---------- cast screen ---------- */
      (function(){
        document.getElementById("castList").innerHTML = CHAR_ORDER.map(function(k){
          var c = CHARS[k];
          return '<div class="ccard castcard"><div class="ph"><img src="' + c.img + '" alt="' + esc(c.full) + '" loading="lazy" decoding="async" /></div><div>' +
            '<h3>' + esc(c.full) + '</h3>' +
            '<div class="castmeta"><span>' + esc(c.role) + '</span><span>年齢 ' + esc(c.age) + '</span><span>' + esc(c.aff) + '</span><span>初登場 ' + esc(c.debut) + '</span></div>' +
            '<p>' + esc(c.intro) + '</p></div></div>';
        }).join("");
      })();
      function openCast(from){
        state.castFrom = from;
        show("screen-cast");
      }
      document.getElementById("btnCastFromTitle").addEventListener("click", function(){ openCast("title"); });
      document.getElementById("btnCastFromMode").addEventListener("click", function(){ openCast("mode"); });
      document.getElementById("btnCastBack").addEventListener("click", function(){
        show(state.castFrom === "mode" ? "screen-mode" : "screen-title");
      });

      /* ---------- navigation helpers ---------- */
      function groupAt(gi){ return DATA.groups[gi]; }
      function roundAt(gi,ri){ return DATA.groups[gi].rounds[ri]; }
      function roundDisplayName(gi, ri){
        var g = groupAt(gi);
        if (g.key === "yakuri") return "第" + (ri + 1) + "回";
        return g.rounds[ri].name;
      }
      function countsFor(gi,ri){
        var p = loadProgress(), total = roundAt(gi,ri).stories.length, done = 0, ok = 0;
        roundAt(gi,ri).stories.forEach(function(s){
          var r = p[s.code];
          if (r){ done++; if (r.ok) ok++; }
        });
        return {total:total, done:done, ok:ok};
      }
      function allCounts(){
        var p = loadProgress(), total = 0, done = 0, ok = 0;
        DATA.groups.forEach(function(g){ g.rounds.forEach(function(r){ r.stories.forEach(function(s){
          total++; var rec = p[s.code]; if (rec){ done++; if (rec.ok) ok++; }
        });});});
        return {total:total, done:done, ok:ok};
      }
      function refreshModeProgress(){
        var c = allCounts();
        document.getElementById("modeProgress").innerHTML =
          "学習モードの進捗 全" + c.total + "話中 <b>" + c.done + "話</b> 判定済み（正解 " + c.ok + "話）";
      }
      function modeLabel(){ return "学習モード"; }

      function goMode(){
        refreshModeProgress();
        refreshKmModeLine();
        show("screen-mode");
      }
      document.querySelectorAll("[data-back]").forEach(function(b){
        b.addEventListener("click", function(){
          var t = b.getAttribute("data-back");
          if (t === "round" && groupAt(state.gi).rounds.length === 1) t = "group";
          show("screen-" + t);
        });
      });
      function startStoryMode(){ state.mode = "drill"; preloadAllStages(); renderGroups(); show("screen-group"); }
      document.getElementById("btnModeStudy").addEventListener("click", startStoryMode);
      document.getElementById("btnTitleStudy").addEventListener("click", startStoryMode);
      document.getElementById("btnTitleKai").addEventListener("click", function(){ renderKaiRounds(); show("screen-kai-rounds"); });

      function renderGroups(){
        document.getElementById("groupSub").textContent =
          "「" + modeLabel() + "」で進める編を選びます。本編・漢方編・薬理用語編の3つから選び、回→話の順に辿ります。";
        var html = "";
        DATA.groups.forEach(function(g, gi){
          var ui = GROUP_UI[g.key] || {icon:"編", desc:g.sub, listName:"医薬品", listUnit:"品目"};
          var n = 0; g.rounds.forEach(function(r){ n += r.stories.length; });
          html += '<button class="ccard groupcard" data-gi="' + gi + '" type="button">' +
            '<span class="groupicon">' + ui.icon + '</span>' +
            '<span class="tx"><h3>' + esc(g.name) + '</h3><p>' + esc(ui.desc) + '</p></span>' +
            '<span class="countpill">全' + g.rounds.length + '回／話 ' + n + '話</span></button>';
        });
        var el = document.getElementById("groupList");
        el.innerHTML = html;
        el.querySelectorAll("[data-gi]").forEach(function(b){
          b.addEventListener("click", function(){
            state.gi = parseInt(b.getAttribute("data-gi"), 10);
            if (groupAt(state.gi).rounds.length === 1){
              state.ri = 0; renderStories(); show("screen-stories");
            } else {
              renderRounds(); show("screen-round");
            }
          });
        });
      }

      function renderRounds(){
        var g = groupAt(state.gi), ui = GROUP_UI[g.key];
        document.getElementById("roundTitle").textContent = g.name + " ― 回を選ぶ";
        var html = "";
        g.rounds.forEach(function(r, ri){
          var desc;
          if (g.key === "yakuri"){
            desc = "この回で網羅する薬理用語 用語 " + r.items.length + "語（" + (ri === 0 ? "3分野" : "2分野") + "）";
          } else {
            desc = "この回で網羅する医薬品 医薬品 " + r.items.length + "品目";
          }
          html += '<button class="ccard roundcard" data-ri="' + ri + '" type="button">' +
            '<h3>' + esc(roundDisplayName(state.gi, ri)) + '</h3><p>' + esc(desc) + '</p>' +
            '<span class="storypill">話 ' + r.stories.length + '話</span></button>';
        });
        var el = document.getElementById("roundList");
        el.innerHTML = html;
        el.querySelectorAll("[data-ri]").forEach(function(b){
          b.addEventListener("click", function(){
            state.ri = parseInt(b.getAttribute("data-ri"), 10);
            renderStories(); show("screen-stories");
          });
        });
      }

      /* ---------- stories / list screens ---------- */
      function renderStories(){
        preloadAllStages();
        var g = groupAt(state.gi), r = roundAt(state.gi, state.ri), ui = GROUP_UI[g.key];
        document.getElementById("storiesTitle").textContent = g.name + " " + roundDisplayName(state.gi, state.ri) + " ― 話を選ぶ";
        document.getElementById("storiesSub").textContent =
          "話を選ぶと、その話から順に進みます。「" + modeLabel() + "」で読み解きます。";
        document.getElementById("btnShowList").textContent =
          "網羅するリストを見る（" + ui.listName + " " + r.items.length + ui.listUnit + "）";
        document.getElementById("btnStoriesBack").textContent =
          g.rounds.length === 1 ? "← 編の選択にもどる" : "← 回の選択にもどる";
        var p = loadProgress();
        var nrecAll = loadNovelRec();
        var bmStory = loadBookmark();
        var html = "";
        r.stories.forEach(function(s, si){
          var st = "";
          if (state.mode === "drill"){
            var rec = p[s.code];
            if (rec) st = '<span class="st2 ' + (rec.ok ? "ok" : "ng") + '">' + (rec.ok ? "判定済み 正解" : "判定済み 再挑戦") + '</span>';
          }
          var nrec = nrecAll[s.code];
          if (nrec) st += '<span class="st2 ok">前回 正解 ' + nrec.s + ' / ' + nrec.t + '問</span>';
          if (bmStory && bmStory.code === s.code) st += '<span class="st2">しおりあり（途中から再開できます）</span>';
          var isCurrent = state.play && state.play.story && state.play.story.code === s.code;
          html += '<button class="ccard storycard' + (isCurrent ? " current" : "") + '" data-si="' + si + '" type="button"' + (isCurrent ? ' aria-current="true"' : "") + '>' +
            '<span class="storynum">' + ("0" + (si + 1)).slice(-2) + '</span>' +
            '<span class="tx"><span class="ttl">' + esc(shortCode(s)) + "　" + esc(displayTitle(s)) + (isCurrent ? '<span class="current-badge">今いる話</span>' : "") + '</span>' +
            '<span class="pt">患者 ' + esc(patientHead(s.patient)) + '</span>' +
            '<span class="syn">' + esc(storySynopsis(s)) + '</span>' + st + '</span>' +
            '<span class="gopill">' + (state.mode === "drill" ? "解読する" : "読む") + '</span></button>';
        });
        var el = document.getElementById("storyList");
        el.innerHTML = html;
        el.querySelectorAll("[data-si]").forEach(function(b){
          b.addEventListener("click", function(){
            state.si = parseInt(b.getAttribute("data-si"), 10);
            state.qStart = state.si;
            startPlay();
          });
        });
      }
      document.getElementById("btnStoriesBack").addEventListener("click", function(){
        show(groupAt(state.gi).rounds.length === 1 ? "screen-group" : "screen-round");
      });
      document.getElementById("btnShowList").addEventListener("click", function(){
        var g = groupAt(state.gi), r = roundAt(state.gi, state.ri), ui = GROUP_UI[g.key];
        document.getElementById("listTitle").textContent = g.name + " " + roundDisplayName(state.gi, state.ri);
        document.getElementById("listSub").textContent =
          "この回で網羅する" + ui.listName + "の一覧です。この回の話は、このリストの全" + ui.listUnit + "を使って作られます。";
        document.getElementById("listCount").textContent =
          "全" + r.items.length + ui.listUnit + "（登場する話番号つき）";
        document.getElementById("listGrid").innerHTML = r.items.map(function(it){
          var codes = [];
          r.stories.forEach(function(s){
            var hay = (s.drugs || "") + "、" + (s.extra1 || "") + "、" + (s.terms || "");
            if (hay.indexOf(it) >= 0) codes.push(shortCode(s));
          });
          return "<span>" + esc(it) + (codes.length ? "（" + esc(codes.join("、")) + "）" : "") + "</span>";
        }).join("");
        show("screen-list");
      });
      /* ---------- play ---------- */
      /* Decompose the third-person flow summary into narration and direct lines.
         A quoted part becomes the direct line of the person named just before it
         (quote text kept verbatim); everything else is narration in the source
         wording. Quoted terms / written records (「…」という・を・とある 等) stay
         inside the narration, since they are not spoken lines. Inner thoughts
         (「…」と思う／思った／考える／考えた) also stay narration: they are what
         the person thinks, never a spoken line with portrait and name tag. */
      var CITE_RE = /^(という|を|の|が|に|も|へ|こと|では|まで|だけ|など|され|と定|と書|と記|とあ|と明|として|とセット|と限定|と作用|とだけ|である|であ|と「)/;
      /* inner thought: a quote directly followed by と思う／思った／考える／考えた 等
         is what the person is thinking, not a spoken line — it stays narration. */
      var THOUGHT_RE = /^と(思|考)/;
      function splitSentences(flow){
        var out = [], cur = "", depth = 0;
        for (var i = 0; i < flow.length; i++){
          var ch = flow.charAt(i); cur += ch;
          if (ch === "「" || ch === "『") depth++;
          else if (ch === "」" || ch === "』") depth--;
          if (ch === "。" && depth === 0){ out.push(cur); cur = ""; }
        }
        if (cur.replace(/\s/g, "")) out.push(cur);
        return out;
      }
      function scanQuotes(sent){
        var spans = [], stack = [], start = -1;
        for (var i = 0; i < sent.length; i++){
          var ch = sent.charAt(i);
          if (ch === "「" || ch === "『"){
            if (!stack.length) start = i;
            stack.push(ch);
          } else if (ch === "」" || ch === "』"){
            if (stack.length){
              stack.pop();
              if (!stack.length && start >= 0){
                spans.push({start:start, end:i + 1, inner:sent.slice(start + 1, i)});
                start = -1;
              }
            }
          }
        }
        return spans;
      }
      function parseFlow(flow){
        var steps = [], lastSpeaker = null;
        splitSentences(flow).forEach(function(sent){
          var spans = scanQuotes(sent);
          var events = [], pos = 0;
          spans.forEach(function(sp){
            if (sp.start > pos) events.push({t:"text", s:sent.slice(pos, sp.start)});
            events.push({t:"span", sp:sp});
            pos = sp.end;
          });
          if (pos < sent.length) events.push({t:"text", s:sent.slice(pos)});
          var narrParts = [], speeches = [], sentSpeaker = lastSpeaker;
          events.forEach(function(ev, idx){
            if (ev.t === "text"){
              narrParts.push(ev.s);
              var best = -1, bk = null;
              SPEAKER_KEYS.forEach(function(sk){
                var p = ev.s.lastIndexOf(sk[0]);
                if (p > best){ best = p; bk = sk[1]; }
              });
              if (bk) sentSpeaker = bk;
            } else {
              var after = sent.slice(ev.sp.end, ev.sp.end + 6);
              var isSpeech = !CITE_RE.test(after) && !THOUGHT_RE.test(after) && !!sentSpeaker &&
                (after.charAt(0) === "と" || after === "" || after.charAt(0) === "。");
              if (isSpeech){
                speeches.push({kind:"line", speaker:sentSpeaker, text:ev.sp.inner});
                var nx = events[idx + 1];
                if (nx && nx.t === "text" && nx.s.charAt(0) === "と") nx.s = nx.s.slice(1);
              } else {
                narrParts.push(sent.slice(ev.sp.start, ev.sp.end));
              }
            }
          });
          var narr = narrParts.join("").replace(/、、/g, "、").replace(/。。/g, "。").replace(/^\s+|\s+$/g, "");
          if (narr && narr.replace(/。$/, "").length >= 4) steps.push({kind:"narr", text:narr});
          speeches.forEach(function(sp){ steps.push(sp); });
          lastSpeaker = sentSpeaker;
        });
        return steps;
      }
      /* ---------- novel engine (学習モード 第19章 多幕構成) ----------
         Each story is rebuilt as a four-act novel (導入・急転・反撃・決着)
         from its own data: the parsed flow lines, the patient, the
         prescription, the error explanation and the exam point. Question
         blocks of two are interleaved between acts, one 2-choice branch
         sits in 急転, and the finale delivers the full explanation.
         Progress is kept in decipherer_progress_v1 as before; the
         per-story question score lives in decipherer_novel_v1 and the
         resumable bookmark (act / line / question position) in
         decipherer_bookmark_v1. */
      var NOVEL_KEY = "decipherer_novel_v1";
      var BM_KEY = "decipherer_bookmark_v1";
      function loadNovelRec(){ try{ return JSON.parse(localStorage.getItem(NOVEL_KEY) || "{}"); }catch(e){ return {}; } }
      function saveNovelRec(r){ try{ localStorage.setItem(NOVEL_KEY, JSON.stringify(r)); }catch(e){} }
      function loadBookmark(){ try{ return JSON.parse(localStorage.getItem(BM_KEY) || "null"); }catch(e){ return null; } }
      function clearBookmark(){ try{ localStorage.removeItem(BM_KEY); }catch(e){} }
      function saveBookmark(){
        var P = state.play;
        if (!P || P.finished) return;
        try{
          localStorage.setItem(BM_KEY, JSON.stringify({
            gi: state.gi, ri: state.ri, si: state.si, code: P.story.code,
            pos: P.pos, answers: P.answers, branchPick: P.branchPick,
            qi: P.qi, qphase: P.qphase, qsel: P.qsel
          }));
        }catch(e){}
      }
      function storyHash(code){ var h = 0; for (var i = 0; i < code.length; i++) h += code.charCodeAt(i); return h; }
      function firstSent(t){
        t = String(t || "");
        var i = t.indexOf("。");
        var s = i >= 0 ? t.slice(0, i + 1) : t;
        if (s.length > 110) s = s.slice(0, 110) + "…";
        return s;
      }
      function distractors(story, field, n){
        var pool = [];
        DATA.groups.forEach(function(g){ g.rounds.forEach(function(r){ r.stories.forEach(function(s){
          if (s.code !== story.code) pool.push(s);
        });});});
        var h = storyHash(story.code), out = [], seen = {};
        seen[firstSent(story[field])] = 1;
        for (var k = 0; k < pool.length && out.length < n; k++){
          var v = firstSent(pool[(h * 7 + k * 13) % pool.length][field]);
          if (v && !seen[v]){ seen[v] = 1; out.push(v); }
        }
        return out;
      }
      function shuffledChoices(correct, ds, seed){
        var arr = [{t: correct, ok: true}].concat(ds.map(function(d){ return {t: d, ok: false}; }));
        for (var i = arr.length - 1; i > 0; i--){
          seed = (seed * 1103515245 + 12345) % 2147483648;
          var j = seed % (i + 1), tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
        return arr;
      }
      var PLACES = [
        {name:"野比家の居間", sub:"夕方の野比家。ちゃぶ台の上に、お薬手帳と処方箋が並んだ"},
        {name:"空き地", sub:"放課後の空き地。土管のそばに、みんなが集まった"},
        {name:"学校の教室", sub:"放課後の教室。黒板の前で、処方箋を広げた"},
        {name:"町内", sub:"夕暮れの町内。商店街の明かりが、ぽつぽつと灯り始めた"},
        {name:"22世紀", sub:"22世紀。セワシの部屋のモニターに、昔の処方箋が映し出された"},
        {name:"野比家の玄関", sub:"朝の野比家。玄関先で、届いたばかりの処方箋を受け取った"}
      ];
      /* The eight supporting characters speak only with the line written
         into each story's own flow (its final speech line, composed for
         that story's drugs, error type and patient). There is no shared
         template line for them anywhere in the novel engine. */
      var SIDE_KEYS = {gian:1, suneo:1, jaiko:1, tamako:1, nobisuke:1, grandma:1, minidora:1, sunekichi:1};
      function sideLineStep(F){
        for (var i = F.length - 1; i >= 0; i--){
          if (F[i].kind === "line" && F[i].speaker && SIDE_KEYS[F[i].speaker]) return {step:F[i], idx:i};
        }
        return null;
      }
      function buildQuestions(story){
        var h = storyHash(story.code);
        var drug0 = (story.drugs || "").split("、")[0];
        var pHead = patientHead(story.patient);
        var v = h % 3;
        var q1Intros = [
          "のび太くん、" + drug0 + "の処方箋だよ。手がかりは集まった。" + pHead + "さんの体と暮らしに照らして、この誤りはどの種類だと思う？",
          "のび太くん、確認だよ。" + pHead + "さんの処方箋に出ていた違和感は、" + drug0 + "のどこにあったかな。この誤りの種類を選んでごらん。",
          "さあ、のび太くん。" + drug0 + "をめぐる誤りの種類当てだよ。集めた手がかりを思い出して、どれか選んでごらん。"
        ];
        var q1 = {
          src:"オリジナル",
          speaker:"doraemon",
          intro:q1Intros[v],
          stem:"この処方箋の誤りの種類はどれか。",
          choices: ERRS.map(function(e){ return {t: e, ok: e === story.errType}; }),
          fbOk:"その通りだよ。" + drug0 + "の誤りの種類を外すと、直し方までずれてしまうんだ。この見分け方は、決着でもう一度確かめよう。",
          fbNg:"しょうがないなあ。正解は「" + story.errType + "」だよ。なぜその種類になるのか、決着で根拠まで確かめよう。"
        };
        var q2Intros = [
          "ぼくからも聞くよ。" + drug0 + "の誤りの内容を、正しく言い表したものはどれかな。根拠の言葉まで見比べて選んでごらん。",
          "次は内容の確認だよ、のび太くん。" + drug0 + "の何がどう間違っているのか、正しく述べたものを選んでごらん。",
          "種類の次は中身だよ。" + drug0 + "の誤りを自分の言葉で言えるか、選択肢と見比べて確かめよう。"
        ];
        var q2 = {
          src:"オリジナル",
          speaker:"dekisugi",
          intro:q2Intros[v],
          stem:"この処方箋の誤りの内容として、正しいものはどれか。",
          choices: shuffledChoices(firstSent(story.errBody), distractors(story, "errBody", 3), h + 2),
          fbOk:"正しいね。" + drug0 + "の誤りの内容まで言えてこそ、見抜いたことになるんだ。",
          fbNg:"惜しいな。" + drug0 + "の誤りの正しい内容は、決着で全文を確かめよう。"
        };
        var q3Intros = [
          "のび太、" + pHead + "さんのために正しい対応を選ぼう。放っておくとどうなるかまで考えて、どれが正しいかな。",
          "のび太、見つけた誤りにどう対応するかだよ。" + pHead + "さんの安全を守れるものを選んでね。",
          "対応の確認だよ、のび太。" + drug0 + "の誤りに気づいたあと、" + pHead + "さんのために取るべき対応はどれかな。"
        ];
        var q3 = {
          src:"オリジナル",
          speaker:"shizuka",
          intro:q3Intros[v],
          stem:"この処方箋への正しい対応はどれか。",
          choices: shuffledChoices(firstSent(story.explain), distractors(story, "explain", 3), h + 3),
          fbOk:"その通りだよ。その対応が、" + pHead + "さんを守るんだ。",
          fbNg:"違うよ、のび太。" + pHead + "さんのための正しい対応は、決着でもう一度一緒に確かめよう。"
        };
        var term0 = story.terms ? story.terms.split("、")[0] : "";
        var q4Intros = term0 ? [
          "最後は国試ポイントの確認だよ。「" + term0 + "」にも関わる話だったね。記録と照合して確かめたポイントとして、正しいのはどれかな。",
          "仕上げはポイント確認だよ、のび太。「" + term0 + "」の意味を取り違えていないか、正しいものを選んでごらん。",
          "あたしの記録から最後の確認だよ。「" + term0 + "」に関わる国試ポイントとして、正しいのはどれかな。"
        ] : [
          "最後は国試ポイントの確認だよ。" + drug0 + "の話で押さえるべきポイントとして、正しいのはどれかな。",
          "仕上げはポイント確認だよ、のび太。" + drug0 + "について、国試で問われる形で正しいものを選んでごらん。",
          "あたしの記録から最後の確認だよ。" + drug0 + "の国試ポイントとして、正しいのはどれかな。"
        ];
        var q4 = {
          src:"オリジナル",
          speaker:"dorami",
          intro:q4Intros[v],
          stem:"この話の国試ポイントとして、正しいものはどれか。",
          choices: shuffledChoices(firstSent(story.point), distractors(story, "point", 3), h + 4),
          fbOk:"ばっちりだよ。" + (term0 ? "「" + term0 + "」のポイント" : drug0 + "のポイント") + "は、国試でも何度も問われるんだ。決着で読み直して仕上げよう。",
          fbNg:"惜しいな。ポイントは決着で読み直そう。" + drug0 + "の決まりと並べて確かめると、覚え直せるよ。"
        };
        return [q1, q2, q3, q4];
      }
      function buildSeq(story, branchPick){
        var h = storyHash(story.code);
        var place = PLACES[h % PLACES.length];
        var drug0 = (story.drugs || "").split("、")[0];
        var pHead = patientHead(story.patient);
        var F = parseFlow(story.flow);
        var labels = [
          "導入 " + place.name + "に届いた処方箋",
          "急転 " + drug0 + "への疑い",
          "反撃 記録と証言の照合",
          "決着 " + place.name + "の約束"
        ];
        var seq = [];
        function L(act, kind, speaker, text){ seq.push({t:"line", act:act, kind:kind, speaker:speaker, text:text, label:labels[act]}); }
        function N(act, text){ L(act, "narr", null, text); }
        function S(act, sp, text){ L(act, "line", sp, text); }
        function Fstep(act, st){ if (st) seq.push({t:"line", act:act, kind:st.kind, speaker:st.speaker || null, text:st.text, label:labels[act]}); }
        function actLines(act){ return seq.filter(function(x){ return x.t === "line" && x.act === act; }).length; }
        /* 導入 (8行以上) */
        N(0, place.sub + "。そこへ、" + pHead + "さんの処方箋が届いた。");
        S(0, "doraemon", "解読ファイル「" + shortCode(story) + "　" + displayTitle(story) + "」を開くよ。処方箋には誤りが1つ隠れているんだ。手がかりを全部集めてから読み解こう。");
        if (patientImage(story)) S(0, "patient", story.patient); else N(0, story.patient);
        var nobitaOpen = [
          "ドラえもん、この処方箋だね。" + pHead + "さんの薬だ。ぼく、がんばるよ。",
          "ドラえもん、見て。" + pHead + "さんの処方箋だよ。" + drug0 + "のことが気になるんだ。ぼく、最後まで確かめるよ。",
          "この処方箋、" + pHead + "さんのだね。ドラえもん、ぼくも一緒に読み解くよ。"
        ];
        S(0, "nobita", nobitaOpen[h % 3]);
        var shizukaOpen = [
          "のび太、まずは患者さんのお話をよく聞こう。暮らしぶりの中にも、手がかりがあるはずだよ。",
          "のび太、" + pHead + "さんが毎日どう過ごしているかも、大事な手がかりだよ。処方箋と並べて聞こう。",
          "焦らなくていいよ、のび太。患者さんの言葉を一つずつ、処方箋と照らしていこう。"
        ];
        S(0, "shizuka", shizukaOpen[h % 3]);
        N(0, "処方箋には、こう書かれている。「" + story.rx[0] + "」");
        Fstep(0, F[0]);
        var side = sideLineStep(F);
        if (side && side.idx >= 6) S(0, side.step.speaker, side.step.text);
        var dekisugiOpen = [
          drug0 + "は、まず名前と働きを正確に押さえることが大事だよ。あいまいなまま進むと、誤りに気づけない。",
          "まず" + drug0 + "の働きを言葉にしてみよう。根拠がはっきりすれば、誤りの場所も見えてくるよ。",
          drug0 + "の決まりを、暗記ではなく理由から確かめよう。それが見抜く力になるんだ。"
        ];
        S(0, "dekisugi", dekisugiOpen[h % 3]);
        /* 急転 (5行以上) と会話分岐 */
        var narrTurn = [
          "ところが、処方箋を読み進めるうちに、場の空気が変わった。",
          "ところが、" + drug0 + "の決まりと処方箋を見比べるうちに、場の空気が変わった。",
          "ところが、記録と処方箋の食い違いが見え始め、場の空気が変わった。"
        ];
        N(1, narrTurn[h % 3]);
        Fstep(1, F[1]);
        Fstep(1, F[2]);
        var doramiMid = [
          "お兄ちゃん、記録の照合はあたしに任せて。お薬手帳と処方箋、1行ずつつき合わせたよ。",
          "記録はあたしが見ているよ、お兄ちゃん。処方箋とお薬手帳の食い違いは、必ずどこかに残るはずだよ。",
          "お兄ちゃん、" + drug0 + "の記録はあたしが照合したよ。処方箋との食い違いは、必ずどこかに残るはずだよ。"
        ];
        S(1, "dorami", doramiMid[h % 3]);
        /* ジャイアン・スネ夫ら脇役9名の幕間セリフは、各話の flow に
           その話専用に書かれた本人のセリフだけを使う。薬名と患者名を
           差し替えるだけの定型文は、ここでは生成しない。 */
        if (actLines(1) < 5) S(1, "nobita", [
          "あれ、なんだか引っかかるぞ。" + drug0 + "のこの書き方、ぼくの知っている決まりと違う気がする。",
          "あれ、待って。" + drug0 + "の書き方、さっき確かめた決まりと食い違っている気がする。",
          "なんだか引っかかるな。" + pHead + "さんの処方箋だよ。決まりと並べると、ここが合わない気がする。"
        ][h % 3]);
        var branch = {
          t:"branch", act:1, label:labels[1],
          prompt:{speaker:"doraemon", text: h % 2 ? "のび太くん、" + drug0 + "への違和感の正体を追うよ。まず、どこから確かめる？" : "のび太くん、違和感の正体を追うよ。まず、どこから確かめる？"},
          options:[
            {label:"処方箋の文字を、もう一度確かめる", lines:[
              {kind:"line", speaker:"nobita", text:"ぼく、処方箋に戻るよ。「" + story.rx[0] + "」……やっぱり、ここが引っかかる。"},
              {kind:"line", speaker:"dekisugi", text:[
                "いい目だね、のび太くん。文字の並びと決まりを並べると、違和感の場所が見えてくる。",
                "その見方だよ、のび太くん。処方箋の文字と" + drug0 + "の決まりを並べると、食い違いが浮かんでくる。",
                "うん、文字から追うのが確実だね。決まりと1行ずつ照らしていこう。"
              ][h % 3]},
              {kind:"line", speaker:"doraemon", text:[
                "その調子。記録に残る文字は、ごまかしが利かないんだ。",
                "その調子だよ、のび太くん。文字の記録は、正直なんだ。",
                "いいぞ、のび太くん。処方箋の文字は、後からでも確かめ直せる手がかりだよ。"
              ][h % 3]}
            ]},
            {label:"患者さんの話を、もう一度聞き直す", lines:[
              {kind:"line", speaker:"shizuka", text:"のび太、患者さんの言葉に戻ろう。" + pHead + "さんの毎日の様子が、答えの近くにあるよ。"},
              {kind:"line", speaker:"nobita", text:[
                "うん。飲む人の暮らしと並べると、さっきの違和感の意味が変わって見えるよ。",
                "うん。" + pHead + "さんの毎日に並べると、違和感の意味が変わって見えるよ。",
                "そうだね。患者さんの言葉を聞き直すと、処方箋の見え方が変わるよ。"
              ][h % 3]},
              {kind:"line", speaker:"dorami", text:[
                "証言と記録、両方そろったね。あとは並べて確かめるだけだよ。",
                "証言と記録、両方そろったよ。あたしの照合と並べて確かめよう。",
                "患者さんの言葉と記録がそろったね。食い違いの場所を追おう。"
              ][h % 3]}
            ]}
          ]
        };
        seq.push(branch);
        if (branchPick && branchPick.b1 != null){
          branch.resolved = true;
          branch.options[branchPick.b1].lines.forEach(function(ln){
            seq.push({t:"line", act:1, kind:ln.kind, speaker:ln.speaker, text:ln.text, label:labels[1]});
          });
        }
        var qs = buildQuestions(story);
        seq.push({t:"qblock", act:1, label:labels[1], bno:1, qs:[qs[0], qs[1]]});
        /* 反撃 (5行以上) */
        var narrCounter = [
          "手がかりがそろい始めた。ここからが反撃だ。",
          "手がかりがそろい始めた。" + pHead + "さんの証言と記録を並べる、反撃の時間だ。",
          "集めた手がかりが線になってきた。ここからが反撃だ。"
        ];
        N(2, narrCounter[h % 3]);
        Fstep(2, F[3]);
        Fstep(2, F[4]);
        Fstep(2, F[5]);
        var doraemonMid = [
          "のび太くん、手がかりを並べてみよう。登場する薬は" + story.drugs + "だよ。",
          "のび太くん、ここまでの手がかりを並べるよ。登場する薬は" + story.drugs + "。この並びの中に、違和感の答えがあるはずだよ。"
        ];
        S(2, "doraemon", doraemonMid[h % 2]);
        if (story.terms){
          var doramiTerms = [
            "用語の記録もそろえたよ。この話で扱うのは「" + story.terms + "」。意味を取り違えると、判断までずれてしまう。",
            "用語の意味は、あたしが記録で確かめたよ。この話で扱うのは「" + story.terms + "」。取り違えると、判断までずれてしまうんだ。"
          ];
          S(2, "dorami", doramiTerms[h % 2]);
        } else if (story.extra1){
          S(2, "dorami", "構成生薬の記録もそろえたよ。「" + story.extra1 + "」。重なりや証のずれが、鍵になるはずだ。");
        }
        var shizukaMid = [
          "患者さんの証言と記録の食い違いは、もう少しで全部つながるよ。最後まで丁寧に見よう。",
          pHead + "さんの言葉と記録を並べると、食い違いの輪郭が見えてきたよ。あと一歩だね、のび太。"
        ];
        S(2, "shizuka", shizukaMid[h % 2]);
        if (actLines(2) < 5) S(2, "sensei", h % 2
          ? "野比、あわてるな。" + drug0 + "の決まりを正確に言えるか。そこが見抜く力だ。"
          : "野比、あわてるな。決まりを正確に押さえた者だけが、誤りを見抜ける。");
        if (actLines(2) < 5) S(2, "nobita", h % 2
          ? "ぼく、処方箋と記録をもう一度並べるよ。" + drug0 + "の食い違いは、必ずどこかに残っているはずだ。"
          : "ぼく、もう一度だけ処方箋と記録を並べてみる。食い違いは、必ずどこかに残っているはずだよ。");
        seq.push({t:"qblock", act:2, label:labels[2], bno:2, qs:[qs[2], qs[3]]});
        /* 決着 (6行以上) と次回への引き */
        S(3, "doraemon", "のび太くん、見えたよ。この処方箋の誤りは「" + story.errType + "」の誤りだ。根拠を順に確かめよう。");
        var eb = splitSentences(story.errBody), ebsp = ["dekisugi", "dorami", "dekisugi"];
        eb.slice(0, 3).forEach(function(sent, i){ S(3, ebsp[i % ebsp.length], sent); });
        var ex = splitSentences(story.explain);
        if (ex[0]) S(3, "shizuka", ex[0]);
        S(3, "doraemon", "国試ポイントだよ。" + firstSent(story.point));
        var injOnly = story.rx.length > 0 && story.rx.every(function(l){ return /注射|点滴|静注|筋注|皮下注|吸入|点眼|点鼻|外用|貼付|坐剤|注入/.test(l); });
        S(3, "shizuka", pHead + "さんには、正しい" + (injOnly ? "使い方" : "飲み方") + "を丁寧に伝えよう。それが解読の仕上げだね。");
        var r = roundAt(state.gi, state.ri);
        var next = state.si < r.stories.length - 1 ? r.stories[state.si + 1] : null;
        if (next){
          S(3, "sewashi", "おじいちゃん、未来から知らせだよ。次は「" + displayTitle(next) + "」の処方箋に、妙な影が見えるんだ。気をつけて。");
        } else {
          S(3, "doraemon", "今日の解読はここまで。道具は正しく、薬は根拠を持って使う。それが約束だよ、のび太くん。");
        }
        seq.push({t:"finale", act:3, label:labels[3]});
        /* Automatic stage for this story, decided from the story
           itself (see assignStageFor / stageForAct). */
        var assign = assignStageFor(story);
        var actStages = [0, 1, 2, 3].map(function(a){ return stageForAct(assign, a); });
        return {seq: seq, labels: labels, totalQ: 4, assign: assign, actStages: actStages};
      }
      function currentStage(item){
        var P = state.play;
        if (P && item && P.actStages && P.actStages[item.act]) return P.actStages[item.act];
        if (P && P.assign) return P.assign.stage;
        return STAGES[0];
      }
      function startPlay(){
        var story = roundAt(state.gi, state.ri).stories[state.si];
        var bm = loadBookmark();
        var resume = bm && bm.code === story.code && bm.gi === state.gi && bm.ri === state.ri && bm.si === state.si;
        var branchPick = resume ? (bm.branchPick || {}) : {};
        var built = buildSeq(story, branchPick);
        state.play = {
          story: story, seq: built.seq, labels: built.labels, totalQ: built.totalQ,
          assign: built.assign, actStages: built.actStages,
          pos: resume ? Math.min(bm.pos || 0, built.seq.length - 1) : 0,
          answers: resume ? (bm.answers || {}) : {},
          branchPick: branchPick,
          qi: resume ? (bm.qi || 0) : 0,
          qphase: resume ? (bm.qphase || "ask") : "ask",
          qsel: resume && bm.qsel != null ? bm.qsel : null,
          log: [], pimg: patientImage(story), finished: false, recorded: false
        };
        /* Warm this story's backgrounds and the next story's primary
           background before the first paint, so the text never waits
           for a background image. */
        built.actStages.forEach(function(st){ preloadStageImg(st.img); });
        var rNext = roundAt(state.gi, state.ri);
        if (state.si < rNext.stories.length - 1)
          preloadStageImg(assignStageFor(rNext.stories[state.si + 1]).stage.img);
        renderPlayHead();
        renderPlay();
        show("screen-play");
      }
      /* Persistent navigation for play screens. Previous-page only moves
         the position inside the novel; saved results are never touched. */
      function playToStories(){
        renderStories();
        show("screen-stories");
      }
      function playGoBack(){
        var P = state.play;
        if (!P){ goBackScreen("stories"); return; }
        var item = P.seq[P.pos];
        if (item && item.t === "qblock" && (P.qi > 0 || P.qphase !== "ask")){
          P.qi = 0; P.qphase = "ask"; P.qsel = null; renderPlay(); return;
        }
        if (P.pos > 0){
          P.pos--; P.qi = 0; P.qphase = "ask"; P.qsel = null;
          renderPlay(); return;
        }
        goBackScreen("stories");
      }
      function kmGoBack(){
        if (kmState.answered && kmState.session && kmState.session.answers){
          delete kmState.session.answers[kmState.idx];
        }
        if (kmState.answered){
          /* back to the answering page of the same question; the saved
             answer in storage is left as-is */
          kmState.answered = false; renderKmQuestion(); return;
        }
        renderKmQList(); show("screen-km-qlist");
      }
      /* bind persistent nav buttons (elements live outside playBody) */
      (function(){
        var b1 = document.getElementById("btnNavToStories");
        if (b1) b1.addEventListener("click", playToStories);
        var b2 = document.getElementById("btnNavBackPlay");
        if (b2) b2.addEventListener("click", playGoBack);
        var r1 = document.getElementById("btnResultToStories");
        if (r1) r1.addEventListener("click", playToStories);
        var r2 = document.getElementById("btnResultBack");
        if (r2) r2.addEventListener("click", function(){ goBackScreen("stories"); });
        var lc = document.getElementById("btnLogClose");
        if (lc) lc.addEventListener("click", function(){
          var dlg = document.getElementById("logDialog");
          if (dlg.close) dlg.close(); else dlg.removeAttribute("open");
        });
        var k1 = document.getElementById("btnKmNavToList");
        if (k1) k1.addEventListener("click", function(){ renderKmQList(); show("screen-km-qlist"); });
        var k2 = document.getElementById("btnKmNavBack");
        if (k2) k2.addEventListener("click", kmGoBack);
        var a1 = document.getElementById("btnKaiNavToList");
        if (a1) a1.addEventListener("click", function(){ renderKaiQList(); show("screen-kai-qlist"); });
        var a2 = document.getElementById("btnKaiNavBack");
        if (a2) a2.addEventListener("click", function(){
          /* previous page = the screen the user actually came from
             (question list or search results); previous-question movement
             stays on the existing "← 前の問" button */
          goBackScreen("kai-qlist");
        });
      })();
      function renderPlayHead(){
        var P = state.play, r = roundAt(state.gi, state.ri);
        var pos = state.si - state.qStart + 1;
        var total = r.stories.length - state.qStart;
        var item = P.seq[P.pos];
        var h = '<span class="hpill">学習 ' + shortCode(P.story) + " " + pos + "/" + total + '</span>';
        if (item) h += '<span class="hpill">第' + (item.act + 1) + '幕・' + ["導入", "急転", "反撃", "決着"][item.act] + '</span>';
        if (item) h += '<span class="hpill hpill-stage">' + esc(currentStage(item).name) + '</span>';
        h += '<span class="hpill" title="解読度">★×' + allCounts().ok + '</span>';
        document.getElementById("playHead").innerHTML = h;
      }
      function speakerInfo(key){
        if (key === "patient"){
          var head = patientHead(state.play.story.patient);
          return {name:"患者さん（" + head + "）", tag:"patient", img:state.play.pimg};
        }
        if (key && CHARS[key]) return {name:CHARS[key].name, tag:CHARS[key].tag, img:CHARS[key].img};
        return {name:"解読チーム", tag:"team", img:CHARS.doraemon.img};
      }
      function actHeadHTML(item){
        var P = state.play;
        var totalLines = P.seq.filter(function(x){ return x.t === "line"; }).length;
        var doneLines = 0;
        for (var i = 0; i < P.pos && i < P.seq.length; i++) if (P.seq[i].t === "line") doneLines++;
        if (item.t === "line") doneLines++;
        var pct = totalLines ? Math.round(100 * doneLines / totalLines) : 0;
        return '<div class="acthead"><span class="actlabel">' + esc(item.label || "") + '</span>' +
          '<span class="gauge" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
          '<span class="gaugenote">' + doneLines + '/' + totalLines + '</span></div>';
      }
      function logPush(item){
        var P = state.play;
        if (P.log.some(function(e){ return e.pos === P.pos; })) return;
        if (item.t === "line"){
          P.log.push({pos: P.pos, act: item.act, label: item.label, speaker: item.kind === "narr" ? null : item.speaker, text: item.text});
        } else if (item.t === "branch"){
          P.log.push({pos: P.pos, act: item.act, label: item.label, speaker: item.prompt.speaker, text: item.prompt.text});
        }
      }
      function openLog(){
        var P = state.play, dlg = document.getElementById("logDialog");
        if (!P || !dlg) return;
        var h = "", lastAct = -1;
        P.log.forEach(function(e){
          if (e.act !== lastAct){ h += '<p class="logact">' + esc(e.label || "") + '</p>'; lastAct = e.act; }
          if (!e.speaker) h += '<p class="lognarr">' + esc(e.text) + '</p>';
          else {
            var nm = e.speaker === "patient" ? "患者さん" : (CHARS[e.speaker] ? CHARS[e.speaker].name : "解読チーム");
            h += '<p class="logline"><b>' + esc(nm) + '</b>' + esc(e.text) + '</p>';
          }
        });
        document.getElementById("logList").innerHTML = h || '<p class="lognarr">まだ記録がありません。</p>';
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      }
      function playFooterHTML(canBack){
        return '<div class="playctrl">' +
          '<button class="mini-link" id="btnExitPlay" type="button">← 話一覧へもどる</button>' +
          '<button class="mini-link" id="btnLog" type="button">会話ログ</button>' +
          (canBack ? '<button class="mini-link" id="btnPrevStep" type="button">← 1つ戻る</button>' : '<span></span>') +
        '</div>';
      }
      function bindPlayFooter(){
        var ex = document.getElementById("btnExitPlay");
        if (ex) ex.addEventListener("click", playToStories);
        var lg = document.getElementById("btnLog");
        if (lg) lg.addEventListener("click", openLog);
        var pv = document.getElementById("btnPrevStep");
        if (pv) pv.addEventListener("click", playGoBack);
      }
      function dialogueHTML(stepObj){
        var stage, box;
        var bgImg = currentStage(stepObj).img;
        if (stepObj.kind === "narr"){
          stage = '<div class="stagearea narrstage"><div class="stagebg" style="background-image:url(&quot;' + bgImg + '&quot;)"></div></div>';
          box = '<button class="dialogue narration" id="dlgBox" type="button">' +
              '<p class="dlgtext">' + esc(stepObj.text) + '</p>' +
              '<span class="dlgnext">▼</span>' +
            '</button>';
        } else {
          var sp = speakerInfo(stepObj.speaker);
          stage = '<div class="stagearea"><div class="stagebg" style="background-image:url(&quot;' + bgImg + '&quot;)"></div>' +
            (sp.img ? '<img class="actor" src="' + sp.img + '" alt="' + esc(sp.name) + '" decoding="async" />' : "") +
          '</div>';
          box = '<button class="dialogue" id="dlgBox" type="button">' +
              '<span class="nametag ' + sp.tag + '">' + esc(sp.name) + '</span>' +
              '<p class="dlgtext">' + esc(stepObj.text) + '</p>' +
              '<span class="dlgnext">▼</span>' +
            '</button>';
        }
        return stage +
          '<div class="playbody"><div class="dlgwrap">' + box + playFooterHTML(state.play.pos > 0) + '</div></div>';
      }
      function rxCardHTML(story, withDrugs){
        var h = '<div class="rxcard"><div class="rxflex"><div class="rxlabel">処方箋</div><div class="rxmain">' +
          '<div>' + esc(story.patient) + '</div>' +
          story.rx.map(function(l){ return '<div class="pline">' + esc(l) + '</div>'; }).join("") +
          '</div></div></div>';
        if (withDrugs){
          h += '<div class="subcard"><h4>登場する医薬品</h4><p>' + esc(story.drugs) + '</p></div>';
          if (story.extra1) h += '<div class="subcard"><h4>話に関わる構成生薬</h4><p>' + esc(story.extra1) + '</p></div>';
          if (story.terms) h += '<div class="subcard"><h4>この話で扱う薬理用語</h4><p>' + esc(story.terms) + '</p></div>';
          if (story.termNote) h += '<div class="subcard"><h4>用語の解説</h4><p>' + esc(story.termNote) + '</p></div>';
        }
        return h;
      }
      function renderPlay(){
        var P = state.play, body = document.getElementById("playBody");
        if (!P || !body) return;
        var item = P.seq[P.pos];
        if (!item){ return; }
        renderPlayHead();
        if (item.t === "line") renderLineItem(item);
        else if (item.t === "branch") renderBranchItem(item);
        else if (item.t === "qblock") renderQBlock(item);
        else if (item.t === "finale") renderFinale();
        saveBookmark();
        window.scrollTo(0, 0);
      }
      /* 長いセリフ・地の文は、表示枠の実寸で測って文の切れ目でページ分けする。
         固定高さの枠の中でスクロールしないと末尾が読めない状態をなくすため。 */
      function splitDialoguePages(text, dlgEl){
        var cap = parseFloat(window.getComputedStyle(dlgEl).maxHeight);
        if (!cap || !isFinite(cap) || dlgEl.scrollHeight <= dlgEl.clientHeight + 1) return [text];
        var clone = document.createElement("p");
        clone.className = "dlgtext";
        clone.setAttribute("aria-hidden", "true");
        clone.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;max-height:none;min-height:0;overflow:hidden;width:" + dlgEl.clientWidth + "px";
        dlgEl.parentNode.appendChild(clone);
        function fits(t){
          clone.textContent = t;
          return clone.scrollHeight <= cap + 1;
        }
        var chunks = [], cur = "";
        function flush(){ if (cur){ chunks.push(cur); cur = ""; } }
        function addUnit(unit){
          if (fits(cur + unit)){ cur += unit; return; }
          if (cur && !/[。！？、，・：；）」』はがをにへとでもやの]$/.test(cur)){
            for (var i = Math.max(1, cur.length - 16); i < cur.length; i++){
              if (!/[、，・はがをにへとでもやの：；）」』]/.test(cur[i - 1])) continue;
              var head = cur.slice(0, i), tail = cur.slice(i);
              if (fits(head) && fits(tail + unit)){ chunks.push(head); cur = tail + unit; return; }
            }
          }
          flush();
          if (fits(unit)){ cur = unit; return; }
          var clauses = unit.match(/[^、，；：・]+[、，；：・]?/g) || [unit];
          if (clauses.length > 1){ clauses.forEach(addUnit); return; }
          if (window.Intl && Intl.Segmenter){
            var words = Array.from(new Intl.Segmenter("ja", {granularity:"word"}).segment(unit), function(s){ return s.segment; });
            if (words.length > 1){ words.forEach(addUnit); return; }
          }
          var rest = unit;
          while (rest && !fits(rest)){
            var lo = 1, hi = rest.length;
            while (lo < hi){
              var mid = Math.ceil((lo + hi) / 2);
              if (fits(rest.slice(0, mid))) lo = mid; else hi = mid - 1;
            }
            chunks.push(rest.slice(0, lo));
            rest = rest.slice(lo);
          }
          cur = rest;
        }
        (text.match(/[^。！？\n]+[。！？]+[」』）)]*|[^。！？\n]+/g) || [text]).forEach(addUnit);
        flush();
        clone.remove();
        return chunks.length ? chunks : [text];
      }
      function renderLineItem(item){
        var P = state.play, body = document.getElementById("playBody");
        logPush(item);
        body.innerHTML = actHeadHTML(item) + dialogueHTML(item) + '<div class="bottom-space"></div>';
        var dlgText = body.querySelector(".dlgtext");
        var pages = splitDialoguePages(item.text, dlgText);
        var page = 0;
        if (pages.length > 1) dlgText.textContent = pages[0];
        document.getElementById("dlgBox").addEventListener("click", function(){
          if (page < pages.length - 1){
            page++;
            dlgText.textContent = pages[page];
            return;
          }
          P.pos++; renderPlay();
        });
        bindPlayFooter();
        announce(item.kind === "narr" ? item.text : speakerInfo(item.speaker).name + " " + item.text);
      }
      function renderBranchItem(item){
        var P = state.play, body = document.getElementById("playBody");
        logPush(item);
        if (item.resolved){
          body.innerHTML = actHeadHTML(item) + dialogueHTML({kind:"line", act:item.act, speaker:item.prompt.speaker, text:item.prompt.text}) + '<div class="bottom-space"></div>';
          document.getElementById("dlgBox").addEventListener("click", function(){ P.pos++; renderPlay(); });
          bindPlayFooter();
          return;
        }
        var sp = speakerInfo(item.prompt.speaker);
        var h = actHeadHTML(item) +
          '<div class="stagearea"><div class="stagebg" style="background-image:url(&quot;' + currentStage(item).img + '&quot;)"></div>' +
            (sp.img ? '<img class="actor" src="' + sp.img + '" alt="' + esc(sp.name) + '" decoding="async" />' : "") + '</div>' +
          '<div class="playbody"><div class="dlgwrap">' +
            '<div class="dialogue" style="cursor:default">' +
              '<span class="nametag ' + sp.tag + '">' + esc(sp.name) + '</span>' +
              '<p class="dlgtext">' + esc(item.prompt.text) + '</p>' +
            '</div>' +
            '<div style="margin-top:14px">' +
              item.options.map(function(op, i){
                return '<button class="branchbtn" data-branch="' + i + '" type="button">' + esc(op.label) + '</button>';
              }).join("") +
            '</div>' +
            playFooterHTML(P.pos > 0) +
          '</div></div><div class="bottom-space"></div>';
        body.innerHTML = h;
        body.querySelectorAll("[data-branch]").forEach(function(b){
          b.addEventListener("click", function(){
            P.branchPick.b1 = parseInt(b.getAttribute("data-branch"), 10);
            var built = buildSeq(P.story, P.branchPick);
            P.seq = built.seq; P.labels = built.labels;
            renderPlay();
          });
        });
        bindPlayFooter();
        announce(sp.name + " " + item.prompt.text);
      }
      function renderQBlock(item){
        var P = state.play, body = document.getElementById("playBody");
        var q = item.qs[P.qi];
        var key = "b" + item.bno + "q" + P.qi;
        var c = CHARS[q.speaker];
        var answered = P.qphase === "feedback";
        var ok = answered && P.answers[key];
        var h = actHeadHTML(item) + '<div class="playbody">' +
          '<div class="introline"><img src="' + (answered ? (ok ? c.smile : c.tense) : c.img) + '" alt="' + esc(c.name) + '" loading="lazy" decoding="async" /><div>' +
            '<span class="in2">' + esc(c.name) + '</span><p>' + esc(answered ? (ok ? q.fbOk : q.fbNg) : q.intro) + '</p></div></div>' +
          '<div class="qstem"><p>' + esc(q.stem) + '</p></div>' +
          '<p class="qsrc" style="margin-top:0"><span class="src">出典 ' + esc(q.src || "オリジナル") + '</span></p>';
        q.choices.forEach(function(ch, i){
          var cls = "qchoice", mark = "";
          if (answered){
            if (ch.ok){ cls += " correct"; mark = '<span class="qmark ok">○</span>'; }
            else if (P.qsel === i){ cls += " wrong"; mark = '<span class="qmark ng">×</span>'; }
          } else if (P.qsel === i) cls += " sel";
          h += '<button class="' + cls + '" data-qc="' + i + '" type="button"' + (answered ? " disabled" : "") + '>' +
            '<span class="cno">' + (i + 1) + '</span><span class="ctx">' + esc(ch.t) + '</span>' + mark + '</button>';
        });
        if (!answered){
          h += '<button class="navybtn" id="btnQAnswer" type="button"' + (P.qsel == null ? " disabled" : "") + '>回答する</button>';
        } else {
          h += '<div class="verdict ' + (ok ? "ok" : "ng") + '">' + (ok ? "正解" : "不正解") + '</div>';
          h += '<button class="navybtn" id="btnQNext" type="button">' +
            (P.qi < item.qs.length - 1 ? "次の問題へ" : "ストーリーの続きへ →") + '</button>';
        }
        h += playFooterHTML(true) + '</div><div class="bottom-space"></div>';
        body.innerHTML = h;
        body.querySelectorAll("[data-qc]").forEach(function(b){
          b.addEventListener("click", function(){
            P.qsel = parseInt(b.getAttribute("data-qc"), 10);
            renderPlay();
          });
        });
        var ab = document.getElementById("btnQAnswer");
        if (ab) ab.addEventListener("click", function(){
          if (P.qsel == null) return;
          P.answers[key] = !!q.choices[P.qsel].ok;
          P.qphase = "feedback";
          renderPlay();
        });
        var nb = document.getElementById("btnQNext");
        if (nb) nb.addEventListener("click", function(){
          if (P.qi < item.qs.length - 1){ P.qi++; P.qphase = "ask"; P.qsel = null; }
          else { P.pos++; P.qi = 0; P.qphase = "ask"; P.qsel = null; }
          renderPlay();
        });
        bindPlayFooter();
      }
      function renderFinale(){
        var P = state.play, body = document.getElementById("playBody");
        var story = P.story;
        var score = 0, total = P.totalQ;
        Object.keys(P.answers).forEach(function(k){ if (P.answers[k]) score++; });
        if (!P.recorded){
          P.recorded = true; P.finished = true;
          var p = loadProgress();
          p[story.code] = { ok: score === total, at: Date.now() };
          saveProgress(p);
          var rec = loadNovelRec();
          rec[story.code] = { s: score, t: total, at: Date.now() };
          saveNovelRec(rec);
          recordHist({kind:"story", key:story.code, ok: score === total, life:false, at:Date.now()});
          clearBookmark();
        }
        var h = actHeadHTML(P.seq[P.pos]) + '<div class="playbody">' +
          '<p class="dochead">決着 ― ' + esc(shortCode(story)) + "　" + esc(displayTitle(story)) + '</p>' +
          '<div class="sectcard"><h3>確認問題の結果</h3><p>正解 ' + score + ' / ' + total + '問</p></div>' +
          '<div class="reactbox"><img src="' + (score === total ? CHARS.doraemon.smile : CHARS.doraemon.tense) + '" alt="ドラえもん" loading="lazy" decoding="async" /><div>' +
            '<div class="rn">ドラえもん</div><p>' + (score === total
              ? "全問見抜いたね。道具を正しく使うのと同じで、処方箋も根拠まで確かめるのが大事なんだ。"
              : "しょうがないなあ。間違えたところこそ覚えるチャンスだよ。下の解説で、根拠をもう一度確かめよう。") + '</p></div></div>' +
          studyDocHTML(story) + resultSectionsHTML(story);
        var r = roundAt(state.gi, state.ri);
        if (state.si < r.stories.length - 1) h += '<button class="goldbtn" id="btnNextStory" type="button">次の話へ →</button>';
        h += '<button class="navybtn" id="btnRetry" type="button" style="margin-bottom:10px">もう一度挑戦する</button>' +
          '<button class="navybtn" id="btnToStories" type="button">話一覧へ戻る</button>' +
          '</div><div class="bottom-space"></div>';
        body.innerHTML = h;
        var nx = document.getElementById("btnNextStory");
        if (nx) nx.addEventListener("click", function(){ state.si++; startPlay(); });
        document.getElementById("btnRetry").addEventListener("click", function(){ startPlay(); });
        document.getElementById("btnToStories").addEventListener("click", playToStories);
      }
      function studyDocHTML(story){
        var h = '<div class="doccard-main"><div class="docband">' + esc(shortCode(story)) + '</div><div class="docinner">' +
          '<p class="ttl">' + esc(displayTitle(story)) + '</p>' +
          '<div class="docbox"><h4>登場する医薬品</h4><p>' + esc(story.drugs) + '</p></div>';
        if (story.extra1) h += '<div class="docbox"><h4>話に関わる構成生薬</h4><p>' + esc(story.extra1) + '</p></div>';
        if (story.terms) h += '<div class="docbox"><h4>この話で扱う薬理用語</h4><p>' + esc(story.terms) + '</p></div>';
        if (story.termNote) h += '<div class="docbox"><h4>用語の解説</h4><p>' + esc(story.termNote) + '</p></div>';
        h += '<div class="docbox"><p class="rxp">処方箋（' + esc(story.patient) + '）</p>' +
          '<p class="shohou">処方</p>' +
          story.rx.map(function(l){ return '<div class="rxline">' + esc(l) + '</div>'; }).join("");
        if (story.extra1) h += '<p class="summary">登場する医薬品・構成生薬　' + esc(story.drugs) + '<br />構成生薬 ' + esc(story.extra1) + '</p>';
        h += '</div></div></div>';
        return h;
      }
      function resultSectionsHTML(story){
        var h = '<p class="errhead">この処方箋の誤り 「' + esc(story.errType) + '」の誤り</p>';
        h += '<div class="sectcard"><h3>誤りの内容と根拠</h3><p>' + esc(story.errBody) + '</p></div>';
        h += '<div class="sectcard"><h3>解説</h3><p>' + esc(story.explain) + '</p></div>';
        if (story.termNote) h += '<div class="sectcard"><h3>用語の解説</h3><p>' + esc(story.termNote) + '</p></div>';
        h += '<div class="sectcard"><h3>国試ポイント</h3><p>' + esc(story.point) + '</p></div>';
        return h;
      }
      function nextButtonsHTML(){
        var r = roundAt(state.gi, state.ri);
        var hasNext = state.si < r.stories.length - 1;
        var h = "";
        if (hasNext) h += '<button class="goldbtn" id="btnNextStory" type="button">次の話へ →</button>';
        h += '<button class="navybtn" id="btnToStories" type="button">話一覧へ戻る</button>';
        return h;
      }
      function bindNextButtons(){
        var nx = document.getElementById("btnNextStory");
        if (nx) nx.addEventListener("click", function(){ state.si++; startPlay(); });
        document.getElementById("btnToStories").addEventListener("click", function(){
          renderStories(); show("screen-stories");
        });
      }

      /* Story results are delivered by the novel finale (renderFinale):
         score, explanation document and next-story navigation. */
      /* ---------- kaisetsu (past-exam explanations, 第102〜111回) ---------- */
      /* Explanation data lives in per-round files (assets/kaisetsu-<round>.js …
         kaisetsu-111.js) and is loaded on demand: only the chosen round is
         fetched, so the first paint stays light. Bodies are the source
         markdown verbatim; mdHTML only formats headings, lists, tables and
         line breaks for display. */
      var KAI_BOOKLETS = [
        {id:"b1", name:"1日目① 必須", icon:"必", desc:"必須問題 問1〜問90"},
        {id:"b2", name:"1日目② 理論", icon:"理", desc:"理論問題 問91〜問150"},
        {id:"b3", name:"1日目③ 理論", icon:"理", desc:"理論問題 問151〜問195"},
        {id:"b4", name:"2日目① 実践", icon:"実", desc:"実践問題 問196〜問245"},
        {id:"b5", name:"2日目② 実践", icon:"実", desc:"実践問題 問246〜問285"},
        {id:"b6", name:"2日目③ 実践", icon:"実", desc:"実践問題 問286〜問345"}
      ];
      var KAI_ROUNDS = [102,103,104,105,106,107,108,109,110,111];
      window.KAISETSU_DATA = window.KAISETSU_DATA || {};
      var kaiWaiters = {}; /* round -> [callbacks] while its file loads */
      var kaiState = { round:null, booklet:null, list:[], idx:-1 };
      function kaiBookletMeta(id){
        for (var i = 0; i < KAI_BOOKLETS.length; i++) if (KAI_BOOKLETS[i].id === id) return KAI_BOOKLETS[i];
        return KAI_BOOKLETS[0];
      }
      function kaiQLabel(q){ return "問" + q.n.join("・問"); }
      function loadKaiRound(r, cb){
        if (window.KAISETSU_DATA[r]){ cb(null, window.KAISETSU_DATA[r]); return; }
        if (kaiWaiters[r]){ kaiWaiters[r].push(cb); return; }
        kaiWaiters[r] = [cb];
        var sc = document.createElement("script");
        sc.src = "assets/kaisetsu-" + r + ".js";
        sc.onload = function(){
          var ws = kaiWaiters[r] || []; delete kaiWaiters[r];
          ws.forEach(function(f){ f(null, window.KAISETSU_DATA[r]); });
        };
        sc.onerror = function(){
          var ws = kaiWaiters[r] || []; delete kaiWaiters[r];
          ws.forEach(function(f){ f(new Error("load failed"), null); });
        };
        document.head.appendChild(sc);
      }
      /* --- minimal markdown rendering (display formatting only) --- */
      function mdInline(s){
        var out = esc(s);
        out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        out = out.replace(/\\([=+\-.,()\[\]{}#*_<>|~^$%&\/\\])/g, "$1");
        return out;
      }
      function mdTableHTML(rows){
        var parsed = rows.map(function(r){
          var cells = r.split("|");
          if (cells.length && cells[0].trim() === "") cells.shift();
          if (cells.length && cells[cells.length - 1].trim() === "") cells.pop();
          return cells.map(function(c){ return c.trim(); });
        }).filter(function(cells){
          return !(cells.length && cells.every(function(c){ return /^:?-+:?$/.test(c); }));
        });
        if (!parsed.length) return "";
        var h = "<table>";
        parsed.forEach(function(cells, ri){
          var tag = ri === 0 ? "th" : "td";
          h += "<tr>" + cells.map(function(c){ return "<" + tag + ">" + mdInline(c) + "</" + tag + ">"; }).join("") + "</tr>";
        });
        return h + "</table>";
      }
      function mdHTML(text){
        var lines = String(text == null ? "" : text).split("\n");
        var html = "", listOpen = false, i = 0;
        function closeList(){ if (listOpen){ html += "</ul>"; listOpen = false; } }
        while (i < lines.length){
          var raw = lines[i];
          var t = raw.replace(/\s+$/, "").trim();
          if (!t){ closeList(); i++; continue; }
          if (t.charAt(0) === "|"){
            closeList();
            var rows = [];
            while (i < lines.length && lines[i].trim().charAt(0) === "|"){ rows.push(lines[i].trim()); i++; }
            html += mdTableHTML(rows);
            continue;
          }
          var hm = t.match(/^(#{1,4})\s+(.*)$/);
          if (hm){
            closeList();
            if (hm[2].replace(/\*\*/g, "").trim() === "---"){ html += "<hr />"; i++; continue; }
            var lv = hm[1].length === 1 ? "kh1" : (hm[1].length === 2 ? "kh2" : "kh3");
            html += '<p class="' + lv + '">' + mdInline(hm[2]) + "</p>";
            i++; continue;
          }
          if (/^(-{3,}|={3,}|\*{3,}|_{3,})$/.test(t)){ closeList(); html += "<hr />"; i++; continue; }
          if (t.charAt(0) === "|" || t.indexOf("\\|") === 0){
            /* a table separator row that got merged into a text line in the
               source: drop only the separator run, keep the text after it */
            var probe = t.replace(/\\\|/g, "|");
            var sep = probe.match(/^\|(?:\s*:?-+:?\s*\|)+/) || probe.match(/^\|-{2,}\|/);
            if (sep){
              t = probe.slice(sep[0].length).trim();
              if (!t){ i++; continue; }
            }
          }
          var bm = raw.replace(/\s+$/, "").match(/^(\s*)[*-]\s+(.*)$/);
          if (bm){
            if (!listOpen){ html += "<ul>"; listOpen = true; }
            html += "<li" + (bm[1].length >= 2 ? ' class="lv2"' : "") + ">" + mdInline(bm[2].trim()) + "</li>";
            i++; continue;
          }
          closeList();
          html += "<p" + (/^\s{2,}\S/.test(raw) ? ' class="ind"' : "") + ">" + mdInline(t) + "</p>";
          i++;
        }
        closeList();
        return html;
      }
      /* --- screens --- */
      document.getElementById("btnModeKai").addEventListener("click", function(){
        renderKaiRounds();
        show("screen-kai-rounds");
      });
      function renderKaiRounds(){
        var html = "";
        KAI_ROUNDS.forEach(function(r){
          html += '<button class="ccard groupcard" data-kround="' + r + '" type="button">' +
            '<span class="groupicon" style="font-size:21px">' + r + '</span>' +
            '<span class="tx"><h3>第' + r + '回</h3><p>必須・理論・実践の全冊子（問1〜問345）の解説</p></span>' +
            '<span class="countpill">全345問</span></button>';
        });
        var el = document.getElementById("kaiRoundList");
        el.innerHTML = html;
        el.querySelectorAll("[data-kround]").forEach(function(b){
          b.addEventListener("click", function(){
            openKaiRound(parseInt(b.getAttribute("data-kround"), 10));
          });
        });
      }
      function openKaiRound(r){
        kaiState.round = r;
        document.getElementById("kaiBookletTitle").textContent = "第" + r + "回 ― 冊子を選ぶ";
        document.getElementById("kaiBookletList").innerHTML = "";
        document.getElementById("kaiBookletNote").textContent = "第" + r + "回の解説を開いています…";
        show("screen-kai-booklets");
        loadKaiRound(r, function(err){
          if (kaiState.round !== r || state.screen !== "kai-booklets") return;
          if (err){
            document.getElementById("kaiBookletNote").textContent = "読み込みに失敗しました。通信環境を確認して、もう一度お試しください。";
            return;
          }
          document.getElementById("kaiBookletNote").textContent = "";
          renderKaiBooklets();
        });
      }
      function kaiBookletQs(r, bid){
        var d = window.KAISETSU_DATA[r];
        return d ? d.qs.filter(function(q){ return q.b === bid; }) : [];
      }
      function renderKaiBooklets(){
        var r = kaiState.round;
        var html = "";
        KAI_BOOKLETS.forEach(function(bk){
          var qs = kaiBookletQs(r, bk.id);
          var covered = 0;
          qs.forEach(function(q){ covered += q.n.length; });
          html += '<button class="ccard groupcard" data-kbooklet="' + bk.id + '" type="button">' +
            '<span class="groupicon">' + bk.icon + '</span>' +
            '<span class="tx"><h3>' + esc(bk.name) + '</h3><p>' + esc(bk.desc) + '</p></span>' +
            '<span class="countpill">' + covered + '問</span></button>';
        });
        var el = document.getElementById("kaiBookletList");
        el.innerHTML = html;
        el.querySelectorAll("[data-kbooklet]").forEach(function(b){
          b.addEventListener("click", function(){
            kaiState.booklet = b.getAttribute("data-kbooklet");
            renderKaiQList();
            show("screen-kai-qlist");
          });
        });
      }
      function renderKaiQList(){
        var r = kaiState.round, bk = kaiBookletMeta(kaiState.booklet);
        var qs = kaiBookletQs(r, bk.id);
        kaiState.list = qs;
        document.getElementById("kaiQListTitle").textContent = "第" + r + "回 " + bk.name + " ― 問を選ぶ";
        var d = window.KAISETSU_DATA[r];
        var extras = (d && d.extras && d.extras[bk.id]) || [];
        var exBtn = document.getElementById("btnKaiExtras");
        if (extras.length){
          exBtn.style.display = "";
          exBtn.textContent = "この冊子の資料・まとめを見る（" + extras.length + "件）";
        } else {
          exBtn.style.display = "none";
        }
        var html = "";
        qs.forEach(function(q, i){
          var meta = [];
          if (q.s) meta.push(q.s);
          if (q.a) meta.push("正答 " + q.a);
          var isCurKai = !!kaiState.currentQ && kaiState.currentQ === q;
          html += '<button class="ccard qbtn' + (isCurKai ? " current" : "") + '" data-kqi="' + i + '" type="button">' + (isCurKai ? ' aria-current="true"' : "") + '>' +
            '<span class="qn">' + esc(kaiQLabel(q)) + (isCurKai ? '<span class="current-badge">今いる問</span>' : "") + '</span>' +
            (meta.length ? '<span class="qm">' + esc(meta.join("　")) + '</span>' : "") + '</button>';
        });
        var el = document.getElementById("kaiQGrid");
        el.innerHTML = html;
        el.querySelectorAll("[data-kqi]").forEach(function(b){
          b.addEventListener("click", function(){
            openKaiQuestion(parseInt(b.getAttribute("data-kqi"), 10));
          });
        });
      }
      function openKaiQuestion(idx){
        kaiState.idx = idx;
        var q = kaiState.list[idx];
        if (!q) return;
        kaiState.currentQ = q;
        var bk = kaiBookletMeta(q.b);
        document.getElementById("kaiDetailTitle").textContent = "第" + kaiState.round + "回 " + kaiQLabel(q);
        var sub = bk.name;
        if (q.s) sub += "（" + q.s + "）";
        if (q.a) sub += "　正答 " + q.a;
        document.getElementById("kaiDetailSub").textContent = sub;
        var html = "";
        if (q.pre) html += '<div class="mdcase">' + mdHTML(q.pre) + "</div>";
        html += mdHTML(q.body);
        document.getElementById("kaiDetailBody").innerHTML = html;
        document.getElementById("btnKaiPrev").disabled = idx <= 0;
        document.getElementById("btnKaiNext").disabled = idx >= kaiState.list.length - 1;
        show("screen-kai-detail");
      }
      document.getElementById("btnKaiPrev").addEventListener("click", function(){
        if (kaiState.idx > 0) openKaiQuestion(kaiState.idx - 1);
      });
      document.getElementById("btnKaiNext").addEventListener("click", function(){
        if (kaiState.idx < kaiState.list.length - 1) openKaiQuestion(kaiState.idx + 1);
      });
      document.getElementById("btnKaiDetailBack").addEventListener("click", function(){
        renderKaiQList();
        show("screen-kai-qlist");
      });
      document.getElementById("btnKaiQListBack").addEventListener("click", function(){
        renderKaiBooklets();
        show("screen-kai-booklets");
      });
      document.getElementById("btnKaiBookletsBack").addEventListener("click", function(){
        renderKaiRounds();
        show("screen-kai-rounds");
      });
      document.getElementById("btnKaiExtras").addEventListener("click", function(){
        var r = kaiState.round, bk = kaiBookletMeta(kaiState.booklet);
        var d = window.KAISETSU_DATA[r];
        var extras = (d && d.extras && d.extras[bk.id]) || [];
        document.getElementById("kaiExtrasTitle").textContent = "第" + r + "回 " + bk.name + " ― 冊子の資料";
        document.getElementById("kaiExtrasBody").innerHTML = extras.map(function(ex){
          return '<div class="kaidoc"><div class="md">' + mdHTML(ex.body) + "</div></div>";
        }).join("");
        show("screen-kai-extras");
      });
      document.getElementById("btnKaiExtrasBack").addEventListener("click", function(){
        renderKaiQList();
        show("screen-kai-qlist");
      });
      document.getElementById("btnKaiSearchBack").addEventListener("click", function(){
        renderKaiRounds();
        show("screen-kai-rounds");
      });
      /* --- keyword search across all rounds --- */
      function kaiPlain(q){
        var s = q.h + "\n" + (q.pre ? q.pre + "\n" : "") + q.body;
        return s.replace(/[#*]/g, "").replace(/\s+/g, " ");
      }
      document.getElementById("kaiSearchForm").addEventListener("submit", function(e){
        e.preventDefault();
        var kw = document.getElementById("kaiSearchInput").value.trim();
        if (!kw) return;
        var sub = document.getElementById("kaiSearchSub");
        var resEl = document.getElementById("kaiSearchResults");
        sub.textContent = "「" + kw + "」を検索しています…";
        resEl.innerHTML = "";
        show("screen-kai-search");
        var matches = [], pos = 0;
        function step(){
          if (pos >= KAI_ROUNDS.length){
            renderKaiSearchResults(kw, matches);
            return;
          }
          var r = KAI_ROUNDS[pos++];
          sub.textContent = "「" + kw + "」を検索しています…";
          loadKaiRound(r, function(err, d){
            if (!err && d){
              d.qs.forEach(function(q){
                var raw = q.h + "\n" + (q.pre ? q.pre + "\n" : "") + q.body;
                var idx = raw.toLowerCase().indexOf(kw.toLowerCase());
                if (idx >= 0) matches.push({round: r, q: q, plain: kaiPlain(q), kwIdx: -1});
              });
            }
            step();
          });
        }
        step();
      });
      function renderKaiSearchResults(kw, matches){
        var sub = document.getElementById("kaiSearchSub");
        var resEl = document.getElementById("kaiSearchResults");
        var CAP = 300;
        sub.textContent = "「" + kw + "」の検索結果 " + matches.length + "件" +
          (matches.length > CAP ? "（先頭" + CAP + "件まで表示します）" : "");
        if (!matches.length){
          resEl.innerHTML = '<p class="loadnote">見つかりませんでした。言葉を変えてお試しください。</p>';
          return;
        }
        var kwLow = kw.toLowerCase();
        var html = "";
        matches.slice(0, CAP).forEach(function(m, i){
          var plain = m.plain;
          var idx = plain.toLowerCase().indexOf(kwLow);
          var snip;
          if (idx >= 0){
            var from = Math.max(0, idx - 34), to = Math.min(plain.length, idx + kw.length + 52);
            snip = (from > 0 ? "…" : "") + esc(plain.slice(from, idx)) +
              "<mark>" + esc(plain.slice(idx, idx + kw.length)) + "</mark>" +
              esc(plain.slice(idx + kw.length, to)) + (to < plain.length ? "…" : "");
          } else {
            snip = esc(plain.slice(0, 90)) + "…";
          }
          var bk = kaiBookletMeta(m.q.b);
          var head = "第" + m.round + "回 " + kaiQLabel(m.q) + "（" + bk.name + (m.q.s ? "・" + m.q.s : "") + "）";
          html += '<button class="ccard rescard" data-kres="' + i + '" type="button">' +
            '<span class="rh">' + esc(head) + '</span><span class="rs">' + snip + "</span></button>";
        });
        resEl.innerHTML = html;
        var shown = matches.slice(0, CAP);
        resEl.querySelectorAll("[data-kres]").forEach(function(b){
          b.addEventListener("click", function(){
            var m = shown[parseInt(b.getAttribute("data-kres"), 10)];
            kaiState.round = m.round;
            kaiState.booklet = m.q.b;
            kaiState.list = kaiBookletQs(m.round, m.q.b);
            var idx = kaiState.list.indexOf(m.q);
            openKaiQuestion(idx >= 0 ? idx : 0);
          });
        });
      }

      /* ---------- attempt history (shared by story, enshu, flash; feeds boss) ---------- */
      var HIST_KEY = "decipherer_hist_v1";
      function loadHist(){ try{ return JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); }catch(e){ return []; } }
      function recordHist(rec){
        try{
          var h = loadHist(); h.push(rec); if (h.length > 400) h = h.slice(h.length - 400);
          localStorage.setItem(HIST_KEY, JSON.stringify(h));
        }catch(e){}
      }
      var STORYON_KEY = "decipherer_storyon_v1";
      function storyOn(){
        try{ return localStorage.getItem(STORYON_KEY) !== "off"; }catch(e){ return true; }
      }
      function setStoryOn(on){ try{ localStorage.setItem(STORYON_KEY, on ? "on" : "off"); }catch(e){} }

      /* ---------- kakomon (past-exam questions reconstructed from the
         explanation books) ---------- */
      /* Data files are generated mechanically from select2_shohosen.json
         (977 questions: 第107〜111回, drug-related subjects) and
         select2_kaibetsu.json (1,524 questions: all subjects, by round),
         and are loaded on demand like the kaisetsu files. Stems, choices,
         answers and explanations are rendered as stored; only display
         formatting (【】 sections, "* " bullets) is applied. */
      var KM_FILES = {
        enshu:{src:"assets/kakomon-enshu.js", key:"KAKOMON_ENSHU", label:"過去問演習"},
        kaibetsu:{src:"assets/kakomon-kaibetsu.js", key:"KAKOMON_KAIBETSU", label:"過去問（回別）"}
      };
      var KM_ROUNDS = [107,108,109,110,111];
      var KM_SUBJECT_ORDER = ["薬理","薬剤","実務","病態","病態・薬物治療",
        "物理","化学","生物","衛生","法規","法規・制度・倫理","物理・化学・生物"];
      var KM_BOOKLETS = [
        {name:"1日目①必須", kai:"b1", icon:"必", desc:"必須問題 問1〜問90"},
        {name:"1日目②理論", kai:"b2", icon:"理", desc:"理論問題 問91〜問150"},
        {name:"1日目③理論", kai:"b3", icon:"理", desc:"理論問題 問151〜問195"},
        {name:"2日目①実践", kai:"b4", icon:"実", desc:"実践問題 問196〜問245"},
        {name:"2日目②実践", kai:"b5", icon:"実", desc:"実践問題 問246〜問285"},
        {name:"2日目③実践", kai:"b6", icon:"実", desc:"実践問題 問286〜問345"}
      ];
      var kmState = { section:null, exam:null, group:null, list:[], idx:-1, sel:[], answered:false, ok:false, setId:null, session:null, qs:{}, lifeOpen:false, bossOpp:null, bossMock:false };
      var kmWaiters = {};
      function kmData(section){ return window[KM_FILES[section].key] || null; }
      function loadKm(section, cb){
        if (kmData(section)){ cb(null, kmData(section)); return; }
        if (kmWaiters[section]){ kmWaiters[section].push(cb); return; }
        kmWaiters[section] = [cb];
        var sc = document.createElement("script");
        sc.src = KM_FILES[section].src;
        sc.onload = function(){
          var ws = kmWaiters[section] || []; delete kmWaiters[section];
          ws.forEach(function(f){ f(null, kmData(section)); });
        };
        sc.onerror = function(){
          var ws = kmWaiters[section] || []; delete kmWaiters[section];
          ws.forEach(function(f){ f(new Error("load failed"), null); });
        };
        document.head.appendChild(sc);
      }
      /* progress for the two kakomon sections, kept separate from the story
         progress key */
      var KM_PKEY = "shohosen_kakomon2_v1";
      function loadKmProgress(){ try{ return JSON.parse(localStorage.getItem(KM_PKEY) || "{}"); }catch(e){ return {}; } }
      function saveKmProgress(p){ try{ localStorage.setItem(KM_PKEY, JSON.stringify(p)); }catch(e){} }
      function kmKey(section, q){ return section + ":" + q.exam + "-" + q.no; }
      function kmSubject(q){
        if (q.subject) return q.subject;
        for (var i = 0; i < KM_BOOKLETS.length; i++)
          if (KM_BOOKLETS[i].name === q.booklet) return KM_BOOKLETS[i].name;
        return q.booklet || "";
      }
      function kmSource(q){
        if (q.bossStory) return "学習モード " + q.no;
        return "第" + q.exam + "回 問" + q.no + "（" + kmSubject(q) + "）";
      }
      function refreshKmModeLine(){
        var el = document.getElementById("kmModeProgress");
        if (!el) return;
        var p = loadKmProgress(), e = 0, eo = 0, k = 0, ko = 0;
        Object.keys(p).forEach(function(key){
          var rec = p[key];
          if (key.indexOf("enshu:") === 0){ e++; if (rec.ok) eo++; }
          else if (key.indexOf("kaibetsu:") === 0){ k++; if (rec.ok) ko++; }
        });
        el.innerHTML = "過去問の進捗  演習 <b>" + e + "</b>問（正解 " + eo + "問）／ 回別 <b>" + k + "</b>問（正解 " + ko + "問）回答済み";
      }
      function refreshKmProgressLine(){
        var el = document.getElementById("kmProgress");
        if (!el || !kmState.section) return;
        var data = kmData(kmState.section);
        if (!data){ el.textContent = ""; return; }
        var p = loadKmProgress(), done = 0, ok = 0;
        data.forEach(function(q){
          var rec = p[kmKey(kmState.section, q)];
          if (rec){ done++; if (rec.ok) ok++; }
        });
        el.innerHTML = KM_FILES[kmState.section].label + "の進捗  全" + data.length + "問中 <b>" + done + "問</b> 回答済み（正解 " + ok + "問）";
      }

      document.getElementById("btnModeEnshu").addEventListener("click", function(){ openKmRounds("enshu"); });
      var _kb = document.getElementById("btnKmKaibetsuBrowse");
      if (_kb) _kb.addEventListener("click", function(){ openKmRounds("kaibetsu"); });
      document.getElementById("btnTitleEnshu").addEventListener("click", function(){ openKmRounds("enshu"); });
      document.getElementById("btnModeBoss").addEventListener("click", startBoss);
      document.getElementById("btnTitleBoss").addEventListener("click", startBoss);
      document.getElementById("btnModeFlash").addEventListener("click", startFlash);
      document.getElementById("btnTitleFlash").addEventListener("click", startFlash);
      function refreshStoryToggle(){
        var on = storyOn();
        var bOn = document.getElementById("btnStoryOn"), bOff = document.getElementById("btnStoryOff");
        if (bOn) bOn.classList.toggle("on", on);
        if (bOff) bOff.classList.toggle("on", !on);
      }
      (function(){
        var bOn = document.getElementById("btnStoryOn"), bOff = document.getElementById("btnStoryOff");
        if (bOn) bOn.addEventListener("click", function(){ setStoryOn(true); refreshStoryToggle(); });
        if (bOff) bOff.addEventListener("click", function(){ setStoryOn(false); refreshStoryToggle(); });
        var sm = document.getElementById("btnSessResMode");
        if (sm) sm.addEventListener("click", goMode);
      })();
      function openKmRounds(section){
        kmState.section = section; kmState.exam = null; kmState.group = null;
        var isE = section === "enshu";
        document.getElementById("kmRoundsTitle").textContent = KM_FILES[section].label + " ― 回を選ぶ";
        document.getElementById("kmRoundsSub").textContent = isE
          ? "第107回から第111回までの、薬物に関わる科目（薬理・薬剤・実務・病態・薬物治療）の問題です。回を選ぶと、その回の科目の一覧が開きます。"
          : "第107回〜第111回の問題です。回を選ぶと冊子の一覧が開き、冊子→問の順に選んで学習・演習できます。";
        document.getElementById("kmRoundList").innerHTML = "";
        var tg = document.getElementById("kmStoryToggle");
        if (tg) tg.style.display = isE ? "flex" : "none";
        var bb = document.getElementById("btnKmKaibetsuBrowse");
        if (bb) bb.style.display = isE ? "inline-block" : "none";
        refreshStoryToggle();
        document.getElementById("kmRoundsNote").textContent = "問題を開いています…";
        document.getElementById("kmProgress").textContent = "";
        show("screen-km-rounds");
        loadKm(section, function(err){
          if (kmState.section !== section || state.screen !== "km-rounds") return;
          if (err){
            document.getElementById("kmRoundsNote").textContent = "読み込みに失敗しました。通信環境を確認して、もう一度お試しください。";
            return;
          }
          document.getElementById("kmRoundsNote").textContent = "";
          renderKmRounds();
          refreshKmProgressLine();
        });
      }
      function renderKmRounds(){
        var data = kmData(kmState.section);
        var html = "";
        KM_ROUNDS.forEach(function(r){
          var n = 0;
          data.forEach(function(q){ if (q.exam === r) n++; });
          html += '<button class="ccard groupcard" data-kmround="' + r + '" type="button">' +
            '<span class="groupicon" style="font-size:21px">' + r + '</span>' +
            '<span class="tx"><h3>第' + r + '回</h3><p>' +
            (kmState.section === "enshu" ? "薬物に関わる科目の問題" : "必須・理論・実践の全冊子の問題") + '</p></span>' +
            '<span class="countpill">' + n + '問</span></button>';
        });
        var el = document.getElementById("kmRoundList");
        el.innerHTML = html;
        el.querySelectorAll("[data-kmround]").forEach(function(b){
          b.addEventListener("click", function(){
            kmState.exam = parseInt(b.getAttribute("data-kmround"), 10);
            renderKmGroups();
            show("screen-km-groups");
          });
        });
      }
      function renderKmGroups(){
        var data = kmData(kmState.section);
        var isE = kmState.section === "enshu";
        document.getElementById("kmGroupsTitle").textContent =
          "第" + kmState.exam + "回 ― " + (isE ? "科目を選ぶ" : "冊子を選ぶ");
        document.getElementById("kmGroupsSub").textContent = isE
          ? "科目を選ぶと、その科目の問題一覧が開きます。"
          : "冊子を選ぶと、その冊子の問の一覧が開きます。";
        var html = "";
        if (isE){
          KM_SUBJECT_ORDER.forEach(function(s){
            var n = 0;
            data.forEach(function(q){ if (q.exam === kmState.exam && q.subject === s) n++; });
            if (!n) return;
            html += '<button class="ccard groupcard" data-kmgroup="' + esc(s) + '" type="button">' +
              '<span class="groupicon">' + esc(s.charAt(0)) + '</span>' +
              '<span class="tx"><h3>' + esc(s) + '</h3><p>第' + kmState.exam + '回の' + esc(s) + 'の問題</p></span>' +
              '<span class="countpill">' + n + '問</span></button>';
          });
        } else {
          KM_BOOKLETS.forEach(function(bk){
            var n = 0;
            data.forEach(function(q){ if (q.exam === kmState.exam && q.booklet === bk.name) n++; });
            if (!n) return;
            html += '<button class="ccard groupcard" data-kmgroup="' + esc(bk.name) + '" type="button">' +
              '<span class="groupicon">' + bk.icon + '</span>' +
              '<span class="tx"><h3>' + esc(bk.name) + '</h3><p>' + esc(bk.desc) + '</p></span>' +
              '<span class="countpill">' + n + '問</span></button>';
          });
        }
        var el = document.getElementById("kmGroupList");
        el.innerHTML = html;
        el.querySelectorAll("[data-kmgroup]").forEach(function(b){
          b.addEventListener("click", function(){
            kmState.group = b.getAttribute("data-kmgroup");
            renderKmQList();
            show("screen-km-qlist");
          });
        });
      }
      document.getElementById("btnKmGroupsBack").addEventListener("click", function(){
        renderKmRounds();
        refreshKmProgressLine();
        show("screen-km-rounds");
      });
      function renderKmQList(){
        var data = kmData(kmState.section);
        var isE = kmState.section === "enshu";
        var list = data.filter(function(q){
          return q.exam === kmState.exam && (isE ? q.subject === kmState.group : q.booklet === kmState.group);
        });
        list.sort(function(a, b){ return a.no - b.no; });
        kmState.list = list;
        initKmSession(kmState.section + "-" + kmState.exam + "-" + kmState.group);
        document.getElementById("kmQListTitle").textContent =
          "第" + kmState.exam + "回 " + kmState.group + " ― 問を選ぶ";
        document.getElementById("kmQListSub").textContent =
          "全" + list.length + "問。問を選ぶと問題が開きます。出典（第○回 問○・科目）は、問題画面と解答・解説にも常時表示されます。";
        document.getElementById("btnKmQListBack").textContent =
          isE ? "← 科目の選択にもどる" : "← 冊子の選択にもどる";
        var p = loadKmProgress();
        var html = "";
        list.forEach(function(q, i){
          var rec = p[kmKey(kmState.section, q)];
          var st = rec
            ? '<span class="st2 ' + (rec.ok ? "ok" : "ng") + '">' + (rec.ok ? "回答済み 正解" : "回答済み 再挑戦") + "</span>"
            : "";
          var preview = q.stem.length > 72 ? q.stem.slice(0, 72) + "…" : q.stem;
          var meta = q.booklet + (q.pick > 1 ? "　" + q.pick + "つ選べ" : "");
          var isCurKm = !!kmState.currentKey && kmState.currentKey === kmKey(kmState.section, q);
          html += '<button class="ccard storycard qcard' + (isCurKm ? " current" : "") + '" data-kmqi="' + i + '" type="button"' + (isCurKm ? ' aria-current="true"' : "") + '>' +
            '<span class="qnum">問' + q.no + '</span>' +
            '<span class="tx"><span class="ttl">' + esc(preview) + (isCurKm ? '<span class="current-badge">今いる問</span>' : "") + '</span>' +
            '<span class="pt">' + esc(meta) + '</span>' + st + '</span>' +
            '<span class="gopill">解く</span></button>';
        });
        var el = document.getElementById("kmQListBody");
        el.innerHTML = html;
        el.querySelectorAll("[data-kmqi]").forEach(function(b){
          b.addEventListener("click", function(){
            openKmQuestion(parseInt(b.getAttribute("data-kmqi"), 10));
          });
        });
      }
      document.getElementById("btnKmQListBack").addEventListener("click", function(){
        renderKmGroups();
        show("screen-km-groups");
      });

      /* --- explanation formatting (display only; text kept as stored) --- */
      /* Some explanations embed a markdown table inside a text segment
         ("…特徴| 列1 | 列2 | | :---- | :---- | | 値 | 値 |…"). kmRichHTML
         detects the separator row and renders a real <table>, so no raw
         "|" or ":----" reaches the reader. With inline=true the surrounding
         text is returned unwrapped (for use inside <li>). */
      function kmRichHTML(seg, inline){
        function plain(t){
          t = t.trim();
          if (!t) return "";
          return inline ? esc(t) : "<p>" + esc(t) + "</p>";
        }
        var cells = String(seg == null ? "" : seg).split("|");
        var start = -1, end = -1, i;
        for (i = 0; i < cells.length; i++){
          if (/^\s*:?-{2,}:?\s*$/.test(cells[i])){
            if (start < 0) start = i;
            end = i + 1;
          } else if (start >= 0) break;
        }
        if (start < 0) return plain(seg);
        /* a separator row that cannot form a table (e.g. a leftover
           "|---|---|" fragment in the text) is dropped, not shown raw */
        function plainClean(t){
          return plain(String(t).replace(/\|\s*(?::?-{2,}:?\s*\|?)+/g, ""));
        }
        var ncol = end - start;
        if (ncol < 2) return plainClean(seg);
        var head = [], j = start - 1;
        while (j >= 0 && head.length < ncol){
          var t = cells[j].trim();
          if (t) head.unshift(t);
          j--;
        }
        if (head.length < ncol) return plainClean(seg);
        var before = cells.slice(0, j + 1).join("|");
        var rest = [];
        for (i = end; i < cells.length; i++){
          var c = cells[i].trim();
          if (c) rest.push(c);
        }
        var rows = [], k = 0;
        while (k + ncol <= rest.length){ rows.push(rest.slice(k, k + ncol)); k += ncol; }
        if (!rows.length) return plainClean(seg);
        var after = rest.slice(k).join(" ");
        var h = plain(before);
        h += "<table><thead><tr>" +
          head.map(function(c){ return "<th>" + esc(c) + "</th>"; }).join("") +
          "</tr></thead><tbody>";
        rows.forEach(function(r){
          h += "<tr>" + r.map(function(c){ return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
        });
        h += "</tbody></table>";
        if (after.trim()) h += kmRichHTML(after, inline);
        return h;
      }
      function kmExpBodyHTML(body){
        var h = "";
        var chunks = String(body == null ? "" : body).split("* ");
        var first = chunks.shift() || "";
        first.split("\n").forEach(function(line){
          if (line.trim()) h += kmRichHTML(line, false);
        });
        var items = chunks.map(function(c){ return c.trim(); }).filter(function(c){ return c; });
        if (items.length){
          h += "<ul>" + items.map(function(c){ return "<li>" + kmRichHTML(c, true) + "</li>"; }).join("") + "</ul>";
        }
        return h;
      }
      function kmExpHTML(text){
        var parts = String(text == null ? "" : text).split(/【([^】]+)】/);
        if (parts.length === 1)
          return '<div class="expsec"><h3>解説</h3>' + kmExpBodyHTML(parts[0]) + "</div>";
        var html = "";
        if (parts[0].trim())
          html += '<div class="expsec"><h3>解説</h3>' + kmExpBodyHTML(parts[0]) + "</div>";
        for (var i = 1; i < parts.length; i += 2){
          html += '<div class="expsec"><h3>' + esc(parts[i]) + "</h3>" +
            kmExpBodyHTML(parts[i + 1] || "") + "</div>";
        }
        return html;
      }

      function initKmSession(setId){
if (kmState.setId === setId && kmState.session) return;
kmState.setId = setId;
kmState.session = { answers:{}, life:{box:false, small:false, meter:false, trump:false}};
kmState.qs = {};
kmState.lifeOpen = false;
}
function qState(idx){
if (!kmState.qs[idx]) kmState.qs[idx] = { hidden:[], boxText:null, meter:null, trumpCore:null, lifeUsed:false};
return kmState.qs[idx];
}
function qHash(q){
var h = 0, t = String(q.exam) + "-" + String(q.no) + "-" + (q.stem || "");
for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
return h;
}
function qSpeakerKey(q){ return CHAR_ORDER[qHash(q) % CHAR_ORDER.length];}
function effectiveSpeakerKey(q){
  /* Boss battles have a declared opponent (kmState.bossOpp, cycling
     gian -> sensei -> doraemon). Every person shown for a boss question
     -- intro portrait/name/line, reaction, and lifeline helper -- must be
     that opponent, not the hash-chosen speaker used in enshu mode.
     The opponent label in the header and the person who actually
     appears must never diverge. */
  if (typeof kmState !== "undefined" && kmState && kmState.section === "boss" && kmState.bossOpp && CHARS[kmState.bossOpp]) return kmState.bossOpp;
  return qSpeakerKey(q);
}
function expSection(q, name){
var parts = String(q.explanation || "").split(/【([^】]+)】/);
for (var i = 1; i < parts.length; i += 2) if (parts[i] === name) return (parts[i + 1] || "").trim();
return "";
}
function cleanExpText(t){
return String(t || "").replace(/\*\s*/g, "").replace(/\s+/g, " ").trim();
}
function techniqueText(q){
var t = cleanExpText(expSection(q, "アプローチのテクニック"));
if (!t) t = cleanExpText(String(q.explanation || "").split("【")[0]);
if (t.length > 260) t = t.slice(0, 260) + "…";
return t;
}
function coreText(q){
var t = cleanExpText(expSection(q, "必要な知識"));
if (!t) t = techniqueText(q);
if (t.length > 240) t = t.slice(0, 240) + "…";
return t;
}
function trapIndex(q){
var best = -1, bestLen = -1;
q.choices.forEach(function(c, i){
if (q.answer_indices.indexOf(i) >= 0) return;
if (c.length > bestLen){ bestLen = c.length; best = i;}
});
return best;
}
function meterData(q){
var n = q.choices.length, shares = [], i;
for (i = 0; i < n; i++) shares.push(0);
var correctShare = 42 + (qHash(q) % 19);
var per = Math.floor(correctShare / q.answer_indices.length);
q.answer_indices.forEach(function(ai, k){
shares[ai] = (k === q.answer_indices.length - 1)? correctShare - per * (q.answer_indices.length - 1): per;
});
var rest = 100 - correctShare;
var wrong = [];
for (i = 0; i < n; i++) if (q.answer_indices.indexOf(i) < 0) wrong.push(i);
if (wrong.length){
var trap = trapIndex(q);
var trapShare = Math.max(6, Math.round(rest * 0.5));
var others = wrong.filter(function(w){ return w!== trap;});
shares[trap] = trapShare;
var left = rest - trapShare;
others.forEach(function(w, k){
shares[w] = (k === others.length - 1)? left: Math.floor(left / Math.max(1, others.length));
left -= shares[w];
});
if (!others.length) shares[trap] = rest;
}
var sum = shares.reduce(function(x, y){ return x + y;}, 0);
if (sum!== 100 && shares.length) shares[trapIndex(q) >= 0? trapIndex(q): 0] += (100 - sum);
return shares;
}
var VOICE_OPEN = {
doraemon:"ぼくにまかせて。", nobita:"ぼくが思うに、", shizuka:"わたしが思うのはね、", gian:"おれに言わせればだな、",
suneo:"ぼくの情報だとね、", dorami:"あたしが確かめた記録ではね、", dekisugi:"根拠から言うとね、", sewashi:"未来の記録ではね、",
tamako:"ママが思うのはね、", nobisuke:"パパの経験ではね、", sensei:"先生から言おう。", jaiko:"わたしのネタ帳ではね、",
minidora:"ドララ〜。ミニドラが差し出したカードには、こう書かれているよ。", grandma:"おばあちゃんが思うのはね、", sunekichi:"ぼくの見立てではね、"
};
/* ---------- content-aware dialogue for kakomon questions ----------
   Intros and reactions are composed from what each question actually
   asks: the fact stated in its theme (rewritten as a noun phrase, never
   read aloud verbatim after a fixed "テーマは" frame), the trap named
   in its own explanation (よく出る誤りの形), its subject and its
   pick/negative shape. The speaker's frame follows the character book
   (first person and how they address のび太). In boss battles the
   opponent addresses the learner alone, so 先生 says 野比, never
   野比たち. No generated line contains a fullwidth or halfwidth
   colon, and every line ends with 。 or ？. */
function ensureSentenceEnd(s){
s = String(s == null ? "" : s).replace(/\s+$/g, "");
if (!s) return s;
if (/[。！？…」]$/.test(s)) return s;
s = s.replace(/[、，]$/g, "");
return s + "。";
}
function dlgSanitize(s){
return String(s == null ? "" : s).replace(/：/g, "、").replace(/:/g, "").replace(/\s+/g, " ").trim();
}
function qThemeCore(q){
var t = String(q.stem || "").replace(/^テーマ\s*[：:]?\s*/, "");
var i = t.indexOf("。");
if (i >= 0) t = t.slice(0, i);
t = t.replace(/^\s*\d+\s*[.．]\s*/, "");
t = t.replace(/（選択肢[^）]*）/g, "").replace(/\(選択肢[^)]*\)/g, "");
return dlgSanitize(t);
}
var Q_NAME_STOP = {公式:1, 主要:1, 次:1, 患者:1, 症例:1, 図:1, 表:1, 以下:1, 摘出:1, 円錐:1};
function qSubjectName(q){
var t = qThemeCore(q);
var m = t.match(/^(.{2,26}?)(?:は|が|を|の|に)/);
if (!m) return "";
var name = m[1].replace(/[、,（(].*$/, "").trim();
if (!name || Q_NAME_STOP[name] || /[=＝<>]/.test(name)) return "";
return name;
}
function cutOutsideParens(t, limit){
if (t.length <= limit) return t;
var depth = 0, lastCut = -1, openAt = -1, i, ch;
for (i = 0; i < t.length && i < limit; i++){
ch = t.charAt(i);
if (ch === "（" || ch === "("){ if (depth === 0) openAt = i; depth++; }
else if (ch === "）" || ch === ")"){ depth--; if (depth === 0) openAt = -1; }
else if (ch === "、" && depth === 0) lastCut = i;
}
if (depth > 0 && openAt >= 18) return t.slice(0, openAt);
if (lastCut >= 22) return t.slice(0, lastCut);
for (i = limit; i < t.length && i < limit + 18; i++){
ch = t.charAt(i);
if (ch === "（" || ch === "(") depth++;
else if (ch === "）" || ch === ")") depth--;
else if (ch === "、" && depth === 0) return t.slice(0, i);
}
if (t.length <= limit + 18) return t;
if (depth > 0 && openAt > 0) return t.slice(0, openAt);
return t.slice(0, limit).replace(/[、・（(\s]+$/g, "");
}
function qFocusNoun(q){
var t = qThemeCore(q);
if (!t) return "";
if (t.length > 54) t = cutOutsideParens(t, 54);
if (/[=＝]/.test(t)){
if (t.length > 30){
var pre = t.split(/[=＝]/)[0].replace(/^公式は、?/, "").replace(/\s*\((mg|g|mL)\)\s*$/, "").replace(/（[^）]*）/g, "").replace(/（.*$/, "").replace(/\([^)]*\)/g, "").replace(/\(.*$/, "").trim();
if (pre.length >= 2 && pre.length <= 20) return "「" + pre + "」の計算の進め方";
}
return "「" + t + "」の読み取り方";
}
var hm = t.match(/^([^、。]{2,30}?)は、?/);
if (hm) t = hm[1] + "が" + t.slice(hm[0].length);
if (t.length <= 3) return "「" + t + "」の読み取り方";
if (/である$/.test(t)) return t + "こと";
if (/だ$/.test(t)) return t.slice(0, -1) + "であること";
if (/(する|なる|いる|ある|ない|れる|せる|できる|うる|得る|示す|含む|関与する|起こす|高める|下げる|防ぐ|治す|使う|読む|選ぶ)$/.test(t)) return t + "こと";
if (/[るうくぐすつぬぶむい]$/.test(t)) return t + "こと";
return t + "の正誤";
}
function qTrapClause(q){
var m = String(q.explanation || "").match(/よく出る誤りの形は、?([^。]+)。/);
if (!m) m = String(q.explanation || "").match(/よく出る誤りの形、?([^。]+)。/);
if (!m) return "";
var t = dlgSanitize(m[1].replace(/（選択肢[^）]*）/g, "").replace(/^は、/, ""));
t = t.replace(/^[\*＊・\s]+/, "");
t = (function(s){
var out = "", i = 0;
while (i < s.length){
var ch = s.charAt(i);
if (ch === "（" || ch === "("){
var depth = 0, j = i, seg = "";
while (j < s.length){
var cj = s.charAt(j);
if (cj === "（" || cj === "(") depth++;
else if (cj === "）" || cj === ")"){ depth--; if (depth === 0){ j++; break; } }
seg += cj; j++;
}
if (!/[ぁ-んァ-ヶ]/.test(seg)) out += s.slice(i, j);
i = j;
} else { out += ch; i++; }
}
return out;
})(t);
t = t.replace(/\s+/g, " ").trim();
if (t.length > 48) t = cutOutsideParens(t, 48);
t = t.replace(/[、（(\s]+$/g, "").trim();
return t;
}
function trapCorePhrase(trap){
if (!trap) return "";
if (/(誤り|ひっかけ|混同|誤解|取り違え|表記|記述|パターン)$/.test(trap)) return trap;
if (trap.indexOf("という誤った") >= 0) return trap;
return trap + "という形";
}
function qFocus(q){
return { name:qSubjectName(q), focus:qFocusNoun(q), trap:qTrapClause(q),
subject:q.subject || "", pick:q.pick || 1, negative:!!q.negative, bossStory:!!q.bossStory };
}
function qPatientHead(q){
var m = String(q.stem || "").match(/^(\d+歳(?:男性|女性|男児|女児))/);
return m ? m[1] : "";
}
var SUBJECT_FOCUS = {"薬理":"薬の作用の仕組み", "薬剤":"体内での薬の動きと数値の読み取り", "実務":"患者情報の読み取りと現場での対応", "病態":"病態と薬の結びつき", "病態・薬物治療":"病態と薬の結びつき"};
function introLineFor(key, q){
var F = qFocus(q), v = qHash(q) % 3;
var focusCore = F.focus, trapCore = F.trap;
var trapP = trapCorePhrase(trapCore);
var trapS = trapCore ? "引っかけは、" + trapP + "だ。" : "";
var trapS2 = trapCore ? "引っかけは、" + trapP + "じゃ。" : "";
var trapQ = trapCore ? "引っかけは、" + trapP + "だよ。" : "";
if (F.bossStory){
var ph = qPatientHead(q);
var who = ph ? ph + "の処方箋だ。" : "1枚の処方箋だ。";
var bossLines = {
nobita:["ドラえもん、" + who + "誤りの種類を当てよう。薬の並びと患者さんの状態を照らして考えるよ。",
"ドラえもん、" + who + "ぼく、誤りの種類を見抜くよ。手がかりを一つずつ並べよう。",
"ドラえもん、" + who + "どこに誤りが隠れているか、ぼくが確かめるよ。"],
doraemon:["のび太くん、" + who + "誤りは1つ隠れているよ。薬の組み合わせと患者さんの状態を照らして、種類を見抜いてごらん。",
"のび太くん、" + who + "道具に頼る前に、目で確かめるんだ。誤りの種類はどれだと思う。",
"のび太くん、" + who + "処方箋の違和感の正体を追うよ。種類を外すと直し方までずれるから、慎重に選んでごらん。"],
dekisugi:["のび太くん、" + who + "誤りの種類を根拠から絞ろう。薬同士の関係と患者さんの状態、両方を見るんだよ。",
"のび太くん、" + who + "種類当ては暗記じゃないよ。処方の並びが何とぶつかっているか、順に確かめよう。",
"のび太くん、" + who + "まず患者さんの状態を押さえよう。そのうえで、誤りの種類を考えてみて。"],
shizuka:["のび太、" + who + "患者さんの安全に関わる誤りが隠れているよ。種類を丁寧に見分けよう。",
"のび太、" + who + "飲む人の暮らしと並べて考えると、誤りの種類が見えてくるよ。",
"のび太、" + who + "焦らず一つずつ確かめよう。誤りの種類はどれかな。"],
gian:["おい、" + who + "誤りの種類当てだ。おれは勢いで決めたりしねえ。根拠を並べて見抜くぞ。",
"おい、" + who + "隠れた誤りは1つだ。おれと一緒に、種類まで言い当ててみせろ。",
"おい、" + who + "薬の並びをよく見ろ。誤りの種類を見抜けるか、勝負だ。"],
sensei:["野比、" + who + "誤りの種類を一つ見抜きなさい。薬の組み合わせと患者の状態を照らして考えなさい。",
"野比、" + who + "種類を言い当てる問題だ。根拠のない勘で答えてはいけない。",
"野比、" + who + "処方箋の誤りは1つだ。何の誤りか、順序立てて考えなさい。"],
dorami:["のび太、" + who + "記録と照合しながら、誤りの種類を確かめよう。",
"のび太、" + who + "あたしの記録と並べると、誤りの種類が見えてくるよ。",
"のび太、" + who + "処方と記録の食い違いから、種類を絞っていこう。"],
suneo:["ぼくの情報だとね、" + who + "誤りの種類当てだよ。並べて比べれば、違和感の場所が見えてくるんだ。",
"ねえ、" + who + "種類を見抜く勝負だよ。ぼくが見比べてあげるから、根拠まで言ってごらん。",
"ぼくの集めた情報ではね、" + who + "誤りは種類ごとに直し方が違うんだ。まず種類を当てよう。"],
sewashi:["おじいちゃん、" + who + "未来の記録でも大事な見分け方だよ。誤りの種類を落ち着いて考えて。",
"おじいちゃん、" + who + "種類を外すと先の対応までずれるんだ。じっくり確かめよう。",
"おじいちゃん、" + who + "誤りの種類当てだよ。患者さんの状態から順に追ってみて。"],
tamako:["のび太、" + who + "誤りの種類を見分けなさい。飲む人の暮らしと照らして考えるのよ。",
"のび太、" + who + "種類当てよ。分からないところは、そのままにしないで確かめなさい。",
"のび太、" + who + "薬の並びと患者さんの様子、両方を見て種類を考えなさい。"],
nobisuke:["のび太、" + who + "誤りの種類当てだ。パパの経験からも、根拠まで確かめるのが大事だよ。",
"のび太、" + who + "種類を外すと対応までずれる。落ち着いて見分けてごらん。",
"のび太、" + who + "仕事と同じで、順序立てて見れば種類は絞れるよ。"],
jaiko:["この問題だよ。" + who + "誤りの種類を、記録に残しながら確かめよう。",
"わたしのネタ帳行きの問題だよ。" + who + "種類を見抜くところを、順に見ていこう。",
"この問題だよ。" + who + "誤りの種類を当てるところまで、絵日記に残せるように確かめよう。"],
minidora:["ドララ〜。" + who + "ミニドラが、誤りのありかを指さしているよ。",
"ドラララ〜。" + who + "種類当てのお手伝いだと言いたげに、処方箋を見つめているよ。",
"ドララ〜。" + who + "小さな指が、薬の並びの一角をとんとんと叩いたよ。"],
grandma:["のびちゃん、" + who + "誤りの種類を、ゆっくり見分けようね。",
"のびちゃん、" + who + "種類当てだよ。患者さんの様子と並べて、落ち着いて考えようね。",
"のびちゃん、" + who + "急がなくて大丈夫だよ。誤りの種類を一つずつ絞っていこうね。"],
sunekichi:["ぼくが思うに、" + who + "誤りの種類当てだよ。仕組みから考えると見えてくるよ。",
"この問題だよ。" + who + "薬の並びを仕組みで読むと、種類が絞れてくるよ。",
"ぼくの見立てでは、" + who + "誤りは種類ごとに直し方が違う。まず種類を見抜こう。"]
};
var bl = bossLines[key] || bossLines.doraemon;
return bl[v % bl.length];
}
var focusS = focusCore ? "問われているのは、" + focusCore + "だ。" : ("焦点は、" + (SUBJECT_FOCUS[F.subject] || "この問題の核心") + "だ。");
var focusS2 = focusCore ? "問われているのは、" + focusCore + "じゃ。" : ("焦点は、" + (SUBJECT_FOCUS[F.subject] || "この問題の核心") + "じゃ。");
var focusQ = focusCore ? "焦点は、" + focusCore + "だよ。" : ("焦点は、" + (SUBJECT_FOCUS[F.subject] || "この問題の核心") + "だよ。");
var pickS = F.pick > 1 ? "正しいものは" + F.pick + "つある。" : "";
var pickS2 = F.pick > 1 ? "正しいものは" + F.pick + "つあるぞ。" : "";
var negS = F.negative ? "誤っているものを選ぶ問題だ。" : "";
var negS2 = F.negative ? "誤っているものを選ぶ問題じゃ。" : "";
var L = {
nobita:[
"ドラえもん、この問題だよ。" + focusQ + trapQ + "ぼく、根拠まで考えて選ぶよ。",
"ドラえもん、見て。" + focusQ + trapQ + "ぼく、がんばって見抜くよ。",
"ドラえもん、この問題だよ。" + focusQ + trapQ + "引っかからないように、落ち着いて読むよ。"],
doraemon:[
"のび太くん、この問題だよ。" + focusQ + trapQ + "道具を正しく使うときみたいに、根拠まで確かめよう。",
"のび太くん、確認だよ。" + focusQ + trapQ + "あいまいな暗記では見抜けないよ。理由から考えてごらん。",
"のび太くん、この問題だよ。" + focusQ + trapQ + "手がかりは選択肢の中にあるんだ。並べて確かめよう。"],
dekisugi:[
"のび太くん、この問題だよ。" + focusQ + trapQ + "あいまいな暗記ではなく、根拠から確かめよう。",
"この問題だよ。" + focusQ + trapQ + "似た言葉との違いまで見ると、答えが絞れてくるよ。",
"のび太くん、考えてみよう。" + focusQ + trapQ + "理由を言葉にできれば、迷いは減るよ。"],
shizuka:[
"のび太、この問題だよ。" + focusQ + trapQ + "患者さんの立場も思いながら読んでみよう。",
"のび太、一緒に確かめよう。" + focusQ + trapQ + "飲む人の暮らしと並べると、見え方が変わるよ。",
"のび太、この問題だよ。" + focusQ + trapQ + "一つずつ丁寧に見ていこう。"],
gian:[
"おい、この問題だ。" + focusS + trapS + pickS2 + "おれは勢いで決めたりしねえ。根拠を並べて確かめるぞ。",
"おい、勝負だ。" + focusS + trapS + "心の友のおれが見ているぞ。根拠まで言ってみせろ。",
"おい、この問題だ。" + focusS + trapS + "引っかけに乗るなよ。選択肢を一つずつ潰していけ。"],
sensei:[
"野比、この問題だ。" + focusS + trapS + pickS + negS + "選択肢を根拠から見極めなさい。",
"野比、よく聞きなさい。" + focusS + trapS + "似た決まりとの違いまで押さえるのが、本当の理解だ。",
"野比、この問題だ。" + focusS + trapS + "暗記で済ませず、理由を言えるまで考えなさい。"],
dorami:[
"のび太、この問題だよ。" + focusQ + trapQ + "記録と照らし合わせながら確かめよう。",
"のび太、記録から確認だよ。" + focusQ + trapQ + "あたしが並べた記録と見比べてごらん。",
"のび太、この問題だよ。" + focusQ + trapQ + "記録に残る形で、根拠まで確かめよう。"],
suneo:[
"ぼくの情報だとね、この問題だよ。" + focusQ + trapQ + "よく見比べて確かめよう。",
"ねえ、この問題だよ。" + focusQ + trapQ + "ぼくの集めた情報と並べると、違いが見えてくるんだ。",
"ぼくの情報ではね、この問題だよ。" + focusQ + trapQ + "見比べるのがコツだよ。根拠まで言ってごらん。"],
sewashi:[
"おじいちゃん、この問題だよ。" + focusQ + trapQ + "未来の記録でも大事なところだよ。落ち着いて確かめよう。",
"おじいちゃん、未来から知らせだよ。" + focusQ + trapQ + "長い目で見ても大事な決まりだよ。確かめてごらん。",
"おじいちゃん、この問題だよ。" + focusQ + trapQ + "ここを押さえると、この先の勉強まで楽になるよ。"],
tamako:[
"のび太、この問題よ。" + focusQ + trapQ + "暮らしの中でどう使うかも思いながら確かめなさい。",
"のび太、よく見なさい。" + focusQ + trapQ + "飲む人の毎日にどう関わるかまで考えるのよ。",
"のび太、この問題よ。" + focusQ + trapQ + "分からないところは、そのままにしないこと。"],
nobisuke:[
"のび太、この問題だ。" + focusQ + trapQ + "パパの経験からも、根拠まで確かめるのが大事だよ。",
"のび太、落ち着いて考えてごらん。" + focusQ + trapQ + "仕事と同じで、順序立てると見えてくるよ。",
"のび太、この問題だ。" + focusQ + trapQ + "根拠を持って選ぶのが、大人の仕事だよ。"],
jaiko:[
"わたしが思うのはね、この問題だよ。" + focusQ + trapQ + "記録に残しながら確かめよう。",
"この問題だよ。" + focusQ + trapQ + "クリスチーネ剛田のネタ帳に残すつもりで、根拠まで見ていこう。",
"わたしの絵日記行きの問題だよ。" + focusQ + trapQ + "見抜くところを、順に確かめよう。"],
minidora:[
"ドララ〜。ミニドラが小さな指で選択肢を指さしたよ。" + focusQ + trapQ,
"ドラララ〜。焦点はここだと言いたげに、ミニドラが頷いたよ。" + focusQ + trapQ,
"ドララ〜。ミニドラが差し出した先にあるのは、この問題だよ。" + focusQ + trapQ],
grandma:[
"のびちゃん、この問題だよ。" + focusQ + trapQ + "ゆっくり根拠まで確かめようね。",
"のびちゃん、一緒に見ようね。" + focusQ + trapQ + "急がなくて大丈夫だよ。一つずつ確かめようね。",
"のびちゃん、この問題だよ。" + focusQ + trapQ + "昔からの決まりも、今の暮らしに生きているんだよ。"],
sunekichi:[
"ぼくが思うに、この問題だよ。" + focusQ + trapQ + "仕組みから考えると見えてくるよ。",
"この問題だよ。" + focusQ + trapQ + "仕組みを物作りに置き換えて考えると、筋道が見えるよ。",
"ぼくの見立てでは、この問題だよ。" + focusQ + trapQ + "部品同士の関わりから追ってみよう。"]
};
var arr = L[key] || L.doraemon;
return arr[v % arr.length];
}
function introLineHTML(q){
var key = effectiveSpeakerKey(q), c = CHARS[key];
var line = introLineFor(key, q);
return '<div class="introline"><img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy" decoding="async" /><div><span class="in2">' + esc(c.name) + '</span><p>' + esc(line) + '</p></div></div>';
}
function reactionLineFor(key, q, ok){
var F = qFocus(q), v = qHash(q) % 3;
var focusCore = F.focus, trapCore = F.trap;
var coreS = focusCore ? focusCore : (SUBJECT_FOCUS[F.subject] || "この問題の核心");
var trapP = trapCorePhrase(trapCore);
var trapNg = trapCore ? "引っかけは、" + trapP + "だった。" : "";
var trapNg2 = trapCore ? "引っかけは、" + trapP + "じゃった。" : "";
var trapNgQ = trapCore ? "引っかけは、" + trapP + "だったよ。" : "";
if (F.bossStory){
var bossOk = {
nobita:"やった。ぼく、誤りの種類を見抜けたよ。",
doraemon:"よく見抜いたね、のび太くん。その調子で進もう。",
dekisugi:"正しいね。根拠までそろった見分け方だったよ。",
shizuka:"その通りだよ。患者さんを守る見分け方ができたね。",
gian:"心の友よ、その調子だ。おれが見込んだとおりだ。",
sensei:"よく見極めたな、野比。その調子で進みなさい。",
dorami:"ばっちりだよ。記録との照合が決め手だったね。",
suneo:"さすがだね。見比べ方が当たっていたよ。",
sewashi:"よくできたね、おじいちゃん。未来の記録に残る見分け方だよ。",
tamako:"よく見分けたわね、のび太。その調子よ。",
nobisuke:"よくやったな、のび太。根拠まで確かめられたね。",
jaiko:"見抜けたね。ネタ帳に残す価値のある見分け方だったよ。",
minidora:"ドララ〜。",
grandma:"のびちゃん、よくできたね。",
sunekichi:"見事だね。仕組みから読む目が当たったよ。"};
var bossNg = {
nobita:"うーん、間違えちゃった。解説で種類の根拠を確かめ直すよ。",
doraemon:"しょうがないなあ、のび太くん。間違えたところこそ覚えるチャンスだよ。解説で確かめよう。",
dekisugi:"惜しいな。種類を分ける根拠は、解説で一緒に確かめよう。",
shizuka:"違うよ、のび太。解説で、患者さんを守る見分け方を確かめ直そう。",
gian:"おい、間違えたところは逃がすな。おれと一緒に、解説で根拠まで確かめるぞ。",
sensei:"野比、種類を取り違えたな。解説で根拠を正確に直しなさい。",
dorami:"惜しいな。記録と照合し直して、解説で確かめよう。",
suneo:"残念だったね。見比べ直す場所は解説にあるよ。",
sewashi:"惜しいな、おじいちゃん。解説で確かめ直せば、次は見抜けるよ。",
tamako:"間違えたところは、解説で確かめ直しなさい、のび太。",
nobisuke:"残念だったな、のび太。解説で根拠を確かめ直そう。",
jaiko:"惜しいな。間違えた場所は記録に残して、解説で確かめよう。",
minidora:"ドララ…。",
grandma:"のびちゃん、大丈夫だよ。解説でゆっくり確かめ直そうね。",
sunekichi:"惜しいな。仕組みから読み直す場所は、解説にあるよ。"};
return (ok ? bossOk : bossNg)[key] || (ok ? bossOk.doraemon : bossNg.doraemon);
}
if (ok){
var okLines = {
nobita:["やった。" + coreS + "、見抜けたよ。",
"やったね。" + coreS + "、そこが当たっていたんだ。ぼく、がんばれたよ。",
"見抜けた。" + coreS + "、そこが決め手だったんだね。"],
doraemon:["よく見抜いたね、のび太くん。" + coreS + "、そこが核心だったんだ。",
"その通りだよ。" + coreS + "まで押さえられたね、のび太くん。",
"ばっちりだよ、のび太くん。" + coreS + "を見抜く目が育っているよ。"],
dekisugi:["正しいね。" + coreS + "、根拠までそろっていたよ。",
"その通りだよ。" + coreS + "を理由から言えるのが、本当の理解だね。",
"よくできたね。" + coreS + "、あいまいな暗記では届かないところだよ。"],
shizuka:["その通りだよ、のび太。" + coreS + "を、よく見抜けたね。",
"よくできたね。" + coreS + "、患者さんの立場からも正しい判断だよ。",
"ばっちりだよ、のび太。" + coreS + "まで丁寧に確かめられたね。"],
gian:["心の友よ、その調子だ。" + coreS + "、おれが見込んだとおりだ。",
"よくやった。" + coreS + "を見抜くとは、なかなかやるじゃねえか。",
"その調子だ。" + coreS + "、勢いじゃなく根拠で取った一問だ。"],
sensei:["よく見極めたな、野比。" + coreS + "、そこが核心だった。",
"その通りだ、野比。" + coreS + "まで押さえられたな。その調子で進みなさい。",
"よくがんばったな。" + coreS + "は、理由から言えるようになったな。"],
dorami:["ばっちりだよ、のび太。" + coreS + "、記録とも合っていたよ。",
"その通りだよ。" + coreS + "、照合の決め手はそこだったね。",
"よくできたね、のび太。" + coreS + "まで記録で確かめられたね。"],
suneo:["さすがだね。" + coreS + "、ぼくの情報とも合っていたよ。",
"よく見抜いたね。" + coreS + "、見比べ方が当たっていたよ。",
"その調子だよ。" + coreS + "、情報通のぼくも納得だよ。"],
sewashi:["よくできたね、おじいちゃん。" + coreS + "、未来の記録に残る見抜き方だよ。",
"その通りだよ、おじいちゃん。" + coreS + "まで押さえられたね。",
"ばっちりだよ。" + coreS + "、この先の勉強でも生きる力だよ。"],
tamako:["よく見抜いたわね、のび太。" + coreS + "、そこが大事なところよ。",
"その通りよ、のび太。" + coreS + "まで確かめられたわね。",
"よくできたわね、のび太。" + coreS + "、暮らしに生きる知識よ。"],
nobisuke:["よくやったな、のび太。" + coreS + "、根拠まで確かめられたね。",
"その通りだ、のび太。" + coreS + "、パパも納得だよ。",
"よく見抜いたな。" + coreS + "、順序立てて考えた成果だね。"],
jaiko:["見抜けたね。" + coreS + "、ネタ帳に残す価値のある一問だったよ。",
"その通りだよ。" + coreS + "、記録に残しておくね。",
"よくできたね。" + coreS + "を見抜くところまで、絵日記に残せるよ。"],
minidora:["ドララ〜。","ドラララ〜。","ドララ〜。"],
grandma:["のびちゃん、よくできたね。" + coreS + "を、よく見抜けたね。",
"その通りだよ、のびちゃん。" + coreS + "、ゆっくり確かめた成果だね。",
"よくがんばったね、のびちゃん。" + coreS + "まで押さえられたね。"],
sunekichi:["見事だね。" + coreS + "、仕組みから読む目が当たったよ。",
"その通りだよ。" + coreS + "、部品同士の関わりまで見えたね。",
"よくできたね。" + coreS + "、物作りの目と同じだね。"]};
var oa = okLines[key] || okLines.doraemon;
return oa[v % oa.length];
}
var ngLines = {
nobita:["うーん、間違えちゃった。" + trapNgQ + "解説で" + coreS + "を確かめ直すよ。",
"残念だった。" + trapNgQ + "解説で確かめ直すよ、ドラえもん。",
"間違えちゃった。" + trapNgQ + coreS + "から読み直すよ。"],
doraemon:["しょうがないなあ、のび太くん。" + trapNgQ + "間違えたところこそ覚えるチャンスだよ。解説で確かめよう。",
"惜しいな、のび太くん。" + trapNgQ + coreS + "は、解説で一緒に確かめよう。",
"残念だったね。" + trapNgQ + "道具も薬も、間違えた場所を直すのが大事なんだ。"],
dekisugi:["惜しいな。" + trapNgQ + "解説で" + coreS + "を根拠から確かめ直そう。",
"残念だったね。" + trapNgQ + coreS + "の理由を、解説で一緒に追おう。",
"間違えた場所が分かったね。" + trapNgQ + "解説で確かめ直そう。"],
shizuka:["違うよ、のび太。" + trapNgQ + "解説で" + coreS + "を確かめ直そう。",
"惜しいな、のび太。" + trapNgQ + "患者さんのためにも、解説で確かめ直そう。",
"残念だったね。" + trapNgQ + coreS + "から、丁寧に読み直そう。"],
gian:["おい、間違えたところは逃がすな。" + trapNg + "おれと一緒に、解説で" + coreS + "まで確かめるぞ。",
"残念だったな。" + trapNg + "心の友のおれが付き合うぞ。解説で根拠まで確かめろ。",
"引っかかったな。" + trapNg + "次は見抜けるように、解説で潰しておくぞ。"],
sensei:["野比、取り違えたな。" + trapNg + "解説で" + coreS + "を正確に直しなさい。",
"残念だ、野比。" + trapNg + "間違えた箇所を正確に直すことが力になる。解説を開きなさい。",
"野比、ここは落とせないところだ。" + trapNg + "解説で根拠まで確かめ直しなさい。"],
dorami:["惜しいな、のび太。" + trapNgQ + "記録と照合し直して、解説で確かめよう。",
"残念だったね。" + trapNgQ + coreS + "は、あたしの記録と並べて確かめ直そう。",
"間違えた場所は記録に残したよ。" + trapNgQ + "解説で確かめ直そう、のび太。"],
suneo:["残念だったね。" + trapNgQ + "見比べ直す場所は解説にあるよ。",
"惜しいな。" + trapNgQ + "ぼくの情報と並べて、解説で確かめ直そう。",
"引っかかったね。" + trapNgQ + coreS + "から読み直そう。"],
sewashi:["惜しいな、おじいちゃん。" + trapNgQ + "解説で確かめ直せば、次は見抜けるよ。",
"残念だったね、おじいちゃん。" + trapNgQ + coreS + "は未来の記録でも大事なところだよ。",
"大丈夫だよ、おじいちゃん。" + trapNgQ + "解説で一緒に確かめ直そう。"],
tamako:["間違えたところは、解説で確かめ直しなさい、のび太。" + trapNgQ,
"残念だったわね、のび太。" + trapNgQ + coreS + "から確かめ直しなさい。",
"のび太、ここは落とせないところよ。" + trapNgQ + "解説で確かめ直しなさい。"],
nobisuke:["残念だったな、のび太。" + trapNgQ + "解説で" + coreS + "を確かめ直そう。",
"惜しいな、のび太。" + trapNgQ + "仕事と同じで、間違えた場所を直すのが大事だよ。",
"大丈夫だ、のび太。" + trapNgQ + "解説で根拠を確かめ直そう。"],
jaiko:["惜しいな。" + trapNgQ + "間違えた場所は記録に残して、解説で確かめよう。",
"残念だったね。" + trapNgQ + coreS + "から読み直そう。ネタ帳にも残しておくね。",
"間違えたところが宝物だよ。" + trapNgQ + "解説で確かめ直そう。"],
minidora:["ドララ…。","ドララ…。","ドララ…。"],
grandma:["のびちゃん、大丈夫だよ。" + trapNgQ + "解説でゆっくり確かめ直そうね。",
"残念だったね、のびちゃん。" + trapNgQ + coreS + "から読み直そうね。",
"間違えたところは宝物だよ、のびちゃん。" + trapNgQ + "解説で一緒に確かめようね。"],
sunekichi:["惜しいな。" + trapNgQ + "仕組みから読み直す場所は、解説にあるよ。",
"残念だったね。" + trapNgQ + coreS + "の関わりから追い直そう。",
"引っかかったね。" + trapNgQ + "部品の働きから、解説で確かめ直そう。"]};
var na = ngLines[key] || ngLines.doraemon;
return na[v % na.length];
}
var TRUMP_OPEN = {
doraemon:"核心はここだよ。", nobita:"核心はここだよ。", shizuka:"核心はここだよ。", gian:"核心はここだ。",
suneo:"核心はここだよ。", dorami:"核心はここだよ。", dekisugi:"核心はここだよ。", sewashi:"核心はここだよ。",
tamako:"核心はここよ。", nobisuke:"核心はここだ。", sensei:"核心はここだ。", jaiko:"核心はここだよ。",
minidora:"ドララ〜。ミニドラが指さした核心は、ここだよ。", grandma:"核心はここだよ。", sunekichi:"核心はここだよ。"
};
function reactionHTML(q, ok){
var key = effectiveSpeakerKey(q), c = CHARS[key];
var line = reactionLineFor(key, q, ok);
return '<div class="reactbox"><img src="' + (ok? c.smile: c.tense) + '" alt="' + esc(c.name) + '" loading="lazy" decoding="async" /><div>' +
'<div class="rn">' + esc(c.name) + '</div><p>' + esc(line) + '</p></div></div>';
}
function lifePanelHTML(q){
var L = kmState.session.life, qs = qState(kmState.idx);
var key = effectiveSpeakerKey(q), c = CHARS[key];
var wrongCount = q.choices.length - q.answer_indices.length;
var h = '<div class="lifepanel"><h3>助け舟 ひみつ道具の棚</h3>';
h += '<button class="lifeitem" id="lifeBox" type="button"' + (L.box? " disabled": "") + '>もしもボックス<small>その問題の担当に相談し、考え方の手がかりを聞く</small></button>';
h += '<button class="lifeitem" id="lifeSmall" type="button"' + ((L.small || q.choices.length <= 2)? " disabled": "") + '>スモールライト<small>誤りの選択肢を約半分、小さくして隠す</small></button>';
h += '<button class="lifeitem" id="lifeMeter" type="button"' + (L.meter? " disabled": "") + '>みんなの気持ちメーター<small>選択肢ごとの選ばれやすさをグラフで見る</small></button>';
h += '<button class="lifeitem" id="lifeTrump" type="button"' + ((L.trump || wrongCount < 2)? " disabled": "") + '>切り札 ' + esc(c.trump) + '<small>' + esc(c.name) + 'の持ち味で、最も紛らわしい誤答1つだけを残し、核心を示す</small></button>';
h += '<button class="mini-link" id="lifeClose" type="button">閉じる</button></div>';
return h;
}
function lifeHintsHTML(q){
var qs = qState(kmState.idx), key = effectiveSpeakerKey(q), c = CHARS[key], h = "";
if (qs.boxText){
h += '<div class="lifehint"><div class="lh-head"><img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy" decoding="async" /><b>もしもボックス ' + esc(c.name) + '</b></div><p>' + esc(qs.boxText) + '</p></div>';
}
if (qs.trumpCore){
h += '<div class="lifehint"><div class="lh-head"><img src="' + (qs.trumpOkImg || c.img) + '" alt="' + esc(c.name) + '" loading="lazy" decoding="async" /><b>切り札 ' + esc(c.trump) + '</b></div><p>' + esc(qs.trumpCore) + '</p></div>';
}
if (qs.meter){
h += '<div class="lifepanel"><h3>みんなの気持ちメーター</h3>';
qs.meter.forEach(function(v, i){
if (qs.hidden.indexOf(i) >= 0) return;
h += '<div class="meterrow"><span class="mn">' + (i + 1) + '</span><span class="meterbar"><i style="width:' + v + '%"></i></span><span class="mp">' + v + '%</span></div>';
});
h += '<p class="meternote">表示は演出です。実際の正答率ではありません。</p></div>';
}
return h;
}
function useLife(kind){
var q = kmState.list[kmState.idx]; if (!q || kmState.answered) return;
var L = kmState.session.life, qs = qState(kmState.idx);
if (L[kind]) return;
if (kind === "box"){
var key = effectiveSpeakerKey(q);
qs.boxText = (VOICE_OPEN[key] || "") + ensureSentenceEnd(techniqueText(q));
} else if (kind === "small"){
var wrong = [];
q.choices.forEach(function(c, i){ if (q.answer_indices.indexOf(i) < 0 && qs.hidden.indexOf(i) < 0) wrong.push(i);});
var hideN = Math.min(Math.ceil(wrong.length / 2), Math.max(0, wrong.length - 1));
wrong.slice(0, hideN).forEach(function(i){ qs.hidden.push(i);});
kmState.sel = kmState.sel.filter(function(i){ return qs.hidden.indexOf(i) < 0;});
} else if (kind === "meter"){
qs.meter = meterData(q);
} else if (kind === "trump"){
var trap = trapIndex(q);
q.choices.forEach(function(c, i){
if (q.answer_indices.indexOf(i) < 0 && i!== trap && qs.hidden.indexOf(i) < 0) qs.hidden.push(i);
});
kmState.sel = kmState.sel.filter(function(i){ return qs.hidden.indexOf(i) < 0;});
qs.trumpCore = (TRUMP_OPEN[effectiveSpeakerKey(q)] || "核心はここだよ。") + ensureSentenceEnd(coreText(q));
}
L[kind] = true; qs.lifeUsed = true;
kmState.lifeOpen = false;
renderKmQuestion();
}
function openKmQuestion(idx){
kmState.idx = idx;
var _q = kmState.list[idx];
if (_q) kmState.currentKey = kmKey(kmState.section === "boss"? "enshu": kmState.section, _q);
var saved = kmState.session && kmState.session.answers? kmState.session.answers[idx]: null;
if (saved){ kmState.sel = saved.sel.slice(); kmState.answered = true; kmState.ok = saved.ok;}
else { kmState.sel = []; kmState.answered = false; kmState.ok = false;}
kmState.lifeOpen = false;
renderKmQuestion();
show("screen-km-question");
}
function sessionDoneCount(){
if (!kmState.session) return 0;
return Object.keys(kmState.session.answers).length;
}
function renderKmQuestion(){
var q = kmState.list[kmState.idx];
if (!q) return;
var isBoss = kmState.section === "boss";
var isKai = kmState.section === "kaibetsu";
var label = isBoss? "良問集 ボス戦": KM_FILES[kmState.section].label;
var headH = '<span class="hpill">' + esc(label) + '</span>' +
'<span class="hpill">' + esc(kmSource(q)) + '</span>' +
'<span class="hpill">' + (kmState.idx + 1) + " / " + kmState.list.length + "問</span>";
if (isBoss && kmState.bossOpp) headH += '<span class="hpill">相手 ' + esc(CHARS[kmState.bossOpp].name) + '</span>';
document.getElementById("kmQHead").innerHTML = headH;
var qs = qState(kmState.idx);
var withStory =!isKai && storyOn();
var h = '<button class="mini-link" id="kmBtnOneBack" type="button">← 1つ戻る</button>';
if (isBoss && kmState.bossMock && kmState.idx === 0)
h += '<p class="note" style="margin-bottom:10px">履歴がないため、頻出の引っかけ問題で組んだ模擬ボス戦です</p>';
if (withStory &&!kmState.answered) h += introLineHTML(q);
h += '<div class="qsrc"><span class="src">' + esc(kmSource(q)) + '</span>' +
'<span class="meta">' + esc(q.booklet || "") + '</span></div>';
h += '<div class="qstem"><p>' + esc(q.stem) + "</p>";
if (q.figure_ref)
h += '<p class="fignote">この問題は、出典では図や表や構造式などを参照する問題です。</p>';
if (q.negative)
h += '<p class="fignote">否定形の問題です。誤っているものや不適切なものを選んでください。</p>';
h += "</div>";
if (!kmState.answered &&!isKai){
h += '<button class="lifebtn" id="kmBtnLife" type="button">助け舟を開く</button>';
if (kmState.lifeOpen) h += lifePanelHTML(q);
h += lifeHintsHTML(q);
}
h += '<p class="pickhint">' + (q.pick > 1
? "<b>" + q.pick + "つ選べ</b> 選択肢を" + q.pick + "つ選んで「回答する」を押してください"
: "選択肢を1つ選んで「回答する」を押してください") + "</p>";
q.choices.forEach(function(c, i){
if (!kmState.answered && qs.hidden.indexOf(i) >= 0) return;
var cls = "qchoice", mark = "";
if (kmState.answered){
var isAns = q.answer_indices.indexOf(i) >= 0;
var isSel = kmState.sel.indexOf(i) >= 0;
if (isAns){ cls += " correct"; mark = '<span class="qmark ok">○</span>';}
else if (isSel){ cls += " wrong"; mark = '<span class="qmark ng">×</span>';}
} else if (kmState.sel.indexOf(i) >= 0){
cls += " sel";
}
h += '<button class="' + cls + '" data-kmc="' + i + '" type="button"' +
(kmState.answered? " disabled": "") + '>' +
'<span class="cno">' + (i + 1) + '</span>' +
'<span class="ctx">' + esc(c) + "</span>" + mark + "</button>";
});
if (!kmState.answered){
h += '<button class="navybtn" id="kmBtnAnswer" type="button"' +
(kmState.sel.length === q.pick? "": " disabled") + ">回答する</button>";
} else {
h += '<div class="verdict ' + (kmState.ok? "ok": "ng") + '">' +
(kmState.ok? "正解": "不正解") + "</div>";
if (withStory) h += reactionHTML(q, kmState.ok);
h += '<div class="ansline"><span class="lab">正答</span>' + esc(q.answer) + (qs.lifeUsed? '<span class="lifemark">助け舟使用</span>': "") + "</div>";
h += '<div class="qsrc"><span class="src">' + esc(kmSource(q)) + '</span>' +
'<span class="meta">解答と解説</span></div>';
h += kmExpHTML(q.explanation);
if (!q.bossStory) h += '<button class="navybtn" id="kmBtnKai" type="button">過去問解説でこの問の全文を読む</button>';
h += '<div class="qnavrow">' +
'<button class="navybtn" id="kmBtnPrev" type="button"' + (kmState.idx <= 0? " disabled": "") + ">← 前の問</button>" +
'<button class="navybtn" id="kmBtnNext" type="button"' + (kmState.idx >= kmState.list.length - 1? " disabled": "") + ">次の問 →</button></div>";
if (!isKai && sessionDoneCount() >= kmState.list.length)
h += '<button class="goldbtn" id="kmBtnSessResult" type="button">結果を見る</button>';
}
h += '<button class="mini-link" id="kmBtnToList" type="button">← 問の一覧へもどる</button>';
var body = document.getElementById("kmQBody");
body.innerHTML = h;
body.querySelectorAll("[data-kmc]").forEach(function(b){
b.addEventListener("click", function(){
kmToggle(parseInt(b.getAttribute("data-kmc"), 10));
});
});
var ob = document.getElementById("kmBtnOneBack");
if (ob) ob.addEventListener("click", kmOneBack);
var lf = document.getElementById("kmBtnLife");
if (lf) lf.addEventListener("click", function(){ kmState.lifeOpen =!kmState.lifeOpen; renderKmQuestion();});
["Box","Small","Meter","Trump"].forEach(function(k){
var el = document.getElementById("life" + k);
if (el) el.addEventListener("click", function(){ useLife(k.toLowerCase());});
});
var lc = document.getElementById("lifeClose");
if (lc) lc.addEventListener("click", function(){ kmState.lifeOpen = false; renderKmQuestion();});
var ab = document.getElementById("kmBtnAnswer");
if (ab) ab.addEventListener("click", kmAnswer);
var kb = document.getElementById("kmBtnKai");
if (kb) kb.addEventListener("click", kmOpenKaisetsu);
var pv = document.getElementById("kmBtnPrev");
if (pv) pv.addEventListener("click", function(){ openKmQuestion(kmState.idx - 1);});
var nx = document.getElementById("kmBtnNext");
if (nx) nx.addEventListener("click", function(){ openKmQuestion(kmState.idx + 1);});
var sr = document.getElementById("kmBtnSessResult");
if (sr) sr.addEventListener("click", showSessionResult);
document.getElementById("kmBtnToList").addEventListener("click", function(){
if (kmState.section === "boss"){ goMode(); return;}
renderKmQList();
show("screen-km-qlist");
});
}
function kmOneBack(){
if (kmState.answered){
if (kmState.session && kmState.session.answers) delete kmState.session.answers[kmState.idx];
kmState.answered = false;
renderKmQuestion();
return;
}
if (kmState.idx > 0) openKmQuestion(kmState.idx - 1);
else if (kmState.section === "boss") goMode();
else { renderKmQList(); show("screen-km-qlist");}
}
 function kmToggle(i){
        if (kmState.answered) return;
        var q = kmState.list[kmState.idx];
        var pos = kmState.sel.indexOf(i);
        if (pos >= 0) kmState.sel.splice(pos, 1);
        else if (q.pick === 1) kmState.sel = [i];
        else {
          if (kmState.sel.length >= q.pick) kmState.sel.shift();
          kmState.sel.push(i);
        }
        renderKmQuestion();
        /* the re-render replaces the tapped button; put focus back on it */
        var nb = document.querySelector('[data-kmc="' + i + '"]');
        if (nb){ try { nb.focus({preventScroll:true}); } catch(e){ nb.focus(); } }
      }
      function kmAnswer(){
var q = kmState.list[kmState.idx];
if (!q || kmState.sel.length!== q.pick) return;
var sel = kmState.sel.slice().sort(function(a, b){ return a - b;});
var ans = q.answer_indices.slice().sort(function(a, b){ return a - b;});
var ok = sel.length === ans.length && sel.every(function(v, i){ return v === ans[i];});
kmState.answered = true;
kmState.ok = ok;
var qs = qState(kmState.idx);
if (kmState.session && kmState.session.answers)
kmState.session.answers[kmState.idx] = { sel: sel, ok: ok, lifeUsed:!!qs.lifeUsed};
if (kmState.section!== "boss"){
var p = loadKmProgress();
p[kmKey(kmState.section, q)] = { ok: ok, at: Date.now()};
saveKmProgress(p);
} else if (!q.bossStory){
var p2 = loadKmProgress();
p2[kmKey("enshu", q)] = { ok: ok, at: Date.now()};
saveKmProgress(p2);
}
recordHist({ kind:"km", key:(q.bossStory? String(q.no): kmKey("enshu", q)), ok: ok, life:!!qs.lifeUsed, at: Date.now()});
renderKmQuestion();
var vd = document.querySelector("#kmQBody.verdict");
if (vd){
vd.setAttribute("tabindex", "-1");
try { vd.focus();} catch(e){ window.scrollTo(0, 0);}
} else {
window.scrollTo(0, 0);
}
announce((ok? "正解": "不正解") + "。正答は " + q.answer + " です。" + kmSource(q));
}
 function kmOpenKaisetsu(){
        var q = kmState.list[kmState.idx];
        var bk = null;
        KM_BOOKLETS.forEach(function(b){ if (b.name === q.booklet) bk = b; });
        if (!bk) return;
        loadKaiRound(q.exam, function(err, d){
          if (err || !d) return;
          var list = d.qs.filter(function(x){ return x.b === bk.kai; });
          var idx = -1;
          list.forEach(function(x, i){ if (x.n.indexOf(q.no) >= 0) idx = i; });
          if (idx < 0) return;
          kaiState.round = q.exam;
          kaiState.booklet = bk.kai;
          kaiState.list = list;
          openKaiQuestion(idx);
        });
      }


      /* ---------- session result (enshu set / boss) ---------- */
      function showSessionResult(){
        var isBoss = kmState.section === "boss";
        var answers = kmState.session ? kmState.session.answers : {};
        var total = Object.keys(answers).length, okN = 0;
        Object.keys(answers).forEach(function(k){ if (answers[k].ok) okN++; });
        document.getElementById("sessResHead").textContent = isBoss ? "ボス戦の結果" : "演習の結果";
        document.getElementById("sessResSub").textContent = isBoss
          ? "相手 " + CHARS[kmState.bossOpp].name + "　全" + kmState.list.length + "問中 " + total + "問回答"
          : kmSource(kmState.list[0]) + " のセット　全" + kmState.list.length + "問中 " + total + "問回答";
        var h = '<div class="verdict ' + (total && okN === total ? "ok" : "") + '" style="color:var(--cream)">正解 ' + okN + " / " + total + "問</div>";
        var review = [];
        kmState.list.forEach(function(q, i){
          var a = answers[i];
          if (a && (!a.ok || a.lifeUsed)) review.push({ q: q, a: a });
        });
        if (review.length){
          h += '<div class="sectcard"><h3>復習リスト</h3>';
          review.forEach(function(r){
            h += '<p style="margin-bottom:10px"><b>' + esc(kmSource(r.q)) + '</b>' + (r.a.lifeUsed ? '<span class="lifemark">助け舟使用</span>' : "") +
              '<br />' + esc(r.q.stem.length > 90 ? r.q.stem.slice(0, 90) + "…" : r.q.stem) +
              '<br />正答 ' + esc(r.q.answer) + '</p>';
          });
          h += "</div>";
        } else {
          h += '<div class="sectcard"><p>復習リストはありません。全問を助け舟なしで正解しました。</p></div>';
        }
        if (isBoss && kmState.bossMock) h += '<p class="note">このボス戦は、履歴がないため頻出の引っかけ問題で組んだ模擬ボス戦でした</p>';
        document.getElementById("sessResBody").innerHTML = h;
        show("screen-session-result");
      }

      /* ---------- boss (良問集) ---------- */
      function findStoryByCode(code){
        var found = null;
        DATA.groups.forEach(function(g){ g.rounds.forEach(function(r){ r.stories.forEach(function(st){
          if (st.code === code) found = st;
        });});});
        return found;
      }
      function storyToBossItem(st){
        return {
          exam: 0, no: st.code, booklet: "学習モード", subject: "処方箋の解読",
          stem: st.patient + " 処方 " + st.rx.join(" / ") + " この処方箋の誤りの種類はどれか。",
          choices: ERRS.slice(), answer: st.errType,
          answer_indices: [ERRS.indexOf(st.errType)], pick: 1,
          explanation: st.errBody + "\n" + st.explain + "\n" + st.point,
          figure_ref: false, negative: false, bossStory: true
        };
      }
      function buildBossList(enshu){
        var hist = loadHist();
        var recent = hist.slice(-90);
        var seen = {}, items = [];
        for (var i = recent.length - 1; i >= 0 && items.length < 12; i--){
          var r = recent[i];
          if (r.ok && !r.life) continue;
          if (seen[r.key]) continue;
          seen[r.key] = true;
          if (r.kind === "km"){
            var m = String(r.key).match(/(\d+)-(\d+)$/);
            if (!m) continue;
            var q = null;
            enshu.forEach(function(x){ if (x.exam === parseInt(m[1], 10) && x.no === parseInt(m[2], 10)) q = x; });
            if (q) items.push(q);
          } else {
            var st = findStoryByCode(r.key);
            if (st) items.push(storyToBossItem(st));
          }
        }
        return items;
      }
      function startBoss(){
        loadKm("enshu", function(err){
          if (err || !kmData("enshu")){ goMode(); return; }
          var enshu = kmData("enshu");
          var items = buildBossList(enshu);
          var mock = false;
          if (items.length < 5){
            mock = true;
            items = [];
            enshu.forEach(function(q){
              if (items.length < 10 && String(q.explanation || "").indexOf("よく出る誤りの形") >= 0) items.push(q);
            });
          }
          var n = 0;
          try{ n = parseInt(localStorage.getItem("decipherer_boss_n") || "0", 10) || 0; localStorage.setItem("decipherer_boss_n", String(n + 1)); }catch(e){}
          var opps = ["gian", "sensei", "doraemon"];
          kmState.section = "boss";
          kmState.exam = null; kmState.group = null;
          kmState.list = items;
          kmState.bossOpp = opps[n % 3];
          kmState.bossMock = mock;
          initKmSession("boss-" + Date.now());
          kmState.setId = null; initKmSession("boss-" + Date.now());
          openKmQuestion(0);
        });
      }

      /* ---------- flash drill (一問一答) ---------- */
      var flashState = null;
      function buildFlashCards(){
        var cards = [];
        DATA.groups.forEach(function(g){ g.rounds.forEach(function(r){ r.stories.forEach(function(st){
          cards.push({ code: st.code, front: displayTitle(st) + "（" + st.drugs + "）", back: st.point, sub: shortCode(st) + " " + g.name });
        });});});
        return cards;
      }
      function startFlash(){
        var cards = buildFlashCards();
        var seed = 0; var today = new Date().toDateString();
        for (var i = 0; i < today.length; i++) seed += today.charCodeAt(i);
        var arr = cards.slice();
        for (var j = arr.length - 1; j > 0; j--){
          seed = (seed * 1103515245 + 12345) % 2147483648;
          var k = seed % (j + 1);
          var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
        }
        flashState = { cards: arr.slice(0, 20), idx: 0, flipped: false, judged: {} };
        renderFlash();
        show("screen-flash");
      }
      function renderFlash(){
        var F = flashState, body = document.getElementById("flashBody");
        if (!F){ body.innerHTML = ""; return; }
        if (F.idx >= F.cards.length){
          var okN = 0, still = [];
          F.cards.forEach(function(c, i){
            if (F.judged[i] === true) okN++;
            else if (F.judged[i] === false) still.push(c);
          });
          var h = '<div class="sectcard"><h3>ドリルの結果</h3><p>覚えた ' + okN + "枚 / 全" + F.cards.length + "枚</p></div>";
          if (still.length){
            h += '<div class="sectcard"><h3>まだのカード</h3>';
            still.forEach(function(c){ h += "<p style='margin-bottom:8px'><b>" + esc(c.sub) + "</b><br />" + esc(c.front) + "</p>"; });
            h += "</div>";
          }
          h += '<button class="goldbtn" id="btnFlashAgain" type="button">もう一度ドリルする</button>';
          body.innerHTML = h;
          var ag = document.getElementById("btnFlashAgain");
          if (ag) ag.addEventListener("click", startFlash);
          return;
        }
        var c = F.cards[F.idx];
        var h = '<p class="pickhint">カード ' + (F.idx + 1) + " / " + F.cards.length + "枚　" + esc(c.sub) + "</p>";
        h += '<button class="flashcard" id="flashCard" type="button"><span class="fl">問題</span><div class="fq">' + esc(c.front) + "</div>" +
          (F.flipped
            ? '<div class="fa">' + esc(c.back) + "</div>"
            : '<div class="ftap">タップで答えを表示</div>') +
          "</button>";
        if (F.flipped){
          h += '<div class="judgerow"><button class="goldbtn" id="btnFlashOk" type="button" style="margin-top:0">覚えた</button>' +
            '<button class="navybtn" id="btnFlashNg" type="button" style="margin-top:0">まだ</button></div>';
        }
        body.innerHTML = h;
        document.getElementById("flashCard").addEventListener("click", function(){
          if (!flashState.flipped){ flashState.flipped = true; renderFlash(); }
        });
        var okB = document.getElementById("btnFlashOk"), ngB = document.getElementById("btnFlashNg");
        if (okB) okB.addEventListener("click", function(){ judgeFlash(true); });
        if (ngB) ngB.addEventListener("click", function(){ judgeFlash(false); });
      }
      function judgeFlash(ok){
        var F = flashState, c = F.cards[F.idx];
        F.judged[F.idx] = ok;
        recordHist({ kind:"flash", key:c.code, ok:ok, life:false, at:Date.now() });
        F.idx++; F.flipped = false;
        renderFlash();
        window.scrollTo(0, 0);
      }

      /* ---------- BGM: gentle piano loop (WebAudio) ---------- */
      var bgm = { ctx:null, timer:null, playing:false, step:0 };
      var BGM_CHORDS = [
        [220.00, 261.63, 329.63],  /* Am */
        [174.61, 220.00, 261.63],  /* F  */
        [196.00, 246.94, 293.66],  /* G  */
        [164.81, 196.00, 246.94]   /* Em */
      ];
      function bgmNote(freq, t, dur, gainPeak){
        var ctx = bgm.ctx;
        var osc = ctx.createOscillator(); osc.type = "triangle"; osc.frequency.value = freq;
        var osc2 = ctx.createOscillator(); osc2.type = "sine"; osc2.frequency.value = freq * 2;
        var g = ctx.createGain(); var g2 = ctx.createGain();
        var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 2400;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(gainPeak, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
        g2.gain.setValueAtTime(0, t);
        g2.gain.linearRampToValueAtTime(gainPeak * 0.35, t + 0.01);
        g2.gain.exponentialRampToValueAtTime(0.0008, t + dur * 0.5);
        osc.connect(g); osc2.connect(g2); g.connect(f); g2.connect(f);
        f.connect(bgm.master);
        osc.start(t); osc2.start(t); osc.stop(t + dur + 0.05); osc2.stop(t + dur + 0.05);
      }
      function bgmTick(){
        if (!bgm.playing) return;
        var ctx = bgm.ctx;
        var bar = Math.floor(bgm.step / 4) % BGM_CHORDS.length;
        var chord = BGM_CHORDS[bar];
        var beat = bgm.step % 4;
        var t = ctx.currentTime + 0.06;
        if (beat === 0){
          bgmNote(chord[0] / 2, t, 2.6, 0.15);
          bgmNote(chord[0], t, 2.2, 0.07);
          bgmNote(chord[2], t, 2.2, 0.06);
        }
        var mel = chord[[0, 1, 2, 1][beat]] * 2;
        bgmNote(mel, t, 1.4, 0.085);
        if (beat === 2) bgmNote(chord[1] * 2, t + 0.34, 1.0, 0.05);
        bgm.step++;
      }
      function bgmSetUI(){
        var btn = document.getElementById("bgmBtn");
        btn.classList.toggle("on", bgm.playing);
        document.getElementById("bgmState").textContent = bgm.playing ? "再生中" : "停止中";
      }
      document.getElementById("bgmBtn").addEventListener("click", function(){
        if (!bgm.ctx){
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          bgm.ctx = new AC();
          bgm.master = bgm.ctx.createGain(); bgm.master.gain.value = 0.9;
          bgm.master.connect(bgm.ctx.destination);
        }
        if (bgm.playing){
          bgm.playing = false;
          if (bgm.timer){ clearInterval(bgm.timer); bgm.timer = null; }
          if (bgm.ctx.state === "running") bgm.ctx.suspend();
        } else {
          bgm.ctx.resume();
          bgm.playing = true; bgm.step = 0;
          bgmTick();
          bgm.timer = setInterval(bgmTick, 680);
        }
        bgmSetUI();
      });
      bgmSetUI();
    
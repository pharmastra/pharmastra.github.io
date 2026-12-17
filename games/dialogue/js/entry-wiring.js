// 学習の入口カードと対話相手カードの配線（カードが押しても何も起きない問題の修正）
    (function(){
      var intent = null;
      function $(id){ return document.getElementById(id); }
      function goTalk(){
        var b = $('btn-start-mode-practice');
        if (b) b.click();
        else { var m=$('mode-start-screen'); if(m) m.classList.add('hidden'); }
      }
      function watchSubject(){
        var tries = 0;
        var iv = setInterval(function(){
          tries++;
          var m = $('modal-subject-select');
          if (m && !m.classList.contains('hidden') && m.querySelector('[id$="-head"]')) {
            clearInterval(iv);
            if (!intent) return;
            if (intent === 'call') {
              intent = null;
              var all = [...m.querySelectorAll('button')].find(function(x){ return x.innerText.includes('全科目'); });
              if (all) all.click();
              setTimeout(function(){ var c=$('btn-call-voice'); if(c) c.click(); }, 1800);
            } else {
              var head = $(intent); intent = null;
              if (head) [60,300,700].forEach(function(d){ setTimeout(function(){ m.scrollTop = head.offsetTop - 8; }, d); });
            }
          }
          if (tries > 600) clearInterval(iv);
        }, 100);
      }
      function wire(){
        var screen = $('mode-start-screen');
        if (!screen || screen.dataset.entryWired) return;
        screen.dataset.entryWired = '1';
        var map = [
          ['必須問題（科目別）', 'exam-subject-head'],
          ['過去問（回別）', 'past-exam-head'],
          ['対話ラリー', 'rally-head'],
          ['キーワード相談', 'keyword'],
          ['通話で口頭確認', 'call']
        ];
        screen.querySelectorAll('div.rounded-2xl').forEach(function(card){
          var t = card.innerText || '';
          var hit = map.find(function(m){ return t.includes(m[0]); });
          if (!hit) return;
          card.style.cursor = 'pointer';
          card.setAttribute('role','button');
          card.setAttribute('tabindex','0');
          var act = function(){
            if (hit[1] === 'keyword') {
              screen.classList.add('hidden');
              if (window.openKeyword) window.openKeyword();
            } else {
              intent = hit[1];
              goTalk();
              watchSubject();
            }
          };
          card.addEventListener('click', act);
          card.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); act(); } });
        });
        // 対話相手カード
        var avatars = screen.querySelectorAll('div.w-\\[68px\\]');
        avatars.forEach(function(card, i){
          card.style.cursor = 'pointer';
          card.setAttribute('role','button');
          card.addEventListener('click', function(){
            goTalk();
            setTimeout(function(){
              var btns = document.querySelectorAll('#talk-list button');
              if (btns[i]) btns[i].click();
            }, 150);
          });
        });
      }
      new MutationObserver(wire).observe(document.body, {childList:true, subtree:true});
      wire();
    })();

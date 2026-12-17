/* 八大陸の薬師伝 演出エンジン
   Canvasパーティクル＋画面シェイク。外部ライブラリなしで軽量に動く。
   動きを減らす設定では全演出を止める（淡いフェードはCSS側）。 */
(function () {
  'use strict';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canvas = document.createElement('canvas');
  canvas.id = 'fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, DPR = 1;
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  addEventListener('resize', resize, { passive: true });

  var parts = [], rings = [], raf = 0, last = 0;
  var ambientOn = true, ambientAcc = 0;

  function loop(t) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    ctx.clearRect(0, 0, W, H);

    /* 環境光の粒子（タイトル・物語で常時ゆっくり漂う） */
    if (ambientOn && !reduced) {
      ambientAcc += dt;
      if (ambientAcc > 0.22 && parts.length < 260) {
        ambientAcc = 0;
        parts.push({
          kind: 'mote', x: Math.random() * W, y: H + 8,
          vx: (Math.random() - 0.5) * 14, vy: -18 - Math.random() * 26,
          life: 0, ttl: 5 + Math.random() * 4, size: 1 + Math.random() * 2.2,
          hue: 42 + Math.random() * 14
        });
      }
    }

    for (var i = rings.length - 1; i >= 0; i--) {
      var r = rings[i];
      r.life += dt;
      var p = r.life / r.ttl;
      if (p >= 1) { rings.splice(i, 1); continue; }
      if (p < 0) continue;
      var ease = 1 - Math.pow(1 - p, 3);
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r0 + (r.r1 - r.r0) * ease, 0, Math.PI * 2);
      ctx.strokeStyle = 'hsla(' + r.hue + ',95%,68%,' + (0.85 * (1 - p)) + ')';
      ctx.lineWidth = r.width * (1 - p) + 0.5;
      ctx.stroke();
    }

    for (var j = parts.length - 1; j >= 0; j--) {
      var q = parts[j];
      q.life += dt;
      if (q.life >= q.ttl) { parts.splice(j, 1); continue; }
      var lp = q.life / q.ttl;
      if (q.kind === 'spiral') {
        q.ang += q.spin * dt;
        q.rad *= Math.pow(0.32, dt);
        q.x = q.cx + Math.cos(q.ang) * q.rad;
        q.y = q.cy + Math.sin(q.ang) * q.rad * 0.72;
      } else {
        q.vy += (q.grav || 0) * dt;
        q.vx *= Math.pow(q.drag || 1, dt * 60);
        q.vy *= Math.pow(q.drag || 1, dt * 60);
        q.x += q.vx * dt + Math.sin((q.life + q.seed) * q.wob) * (q.wobAmp || 0);
        q.y += q.vy * dt;
        q.rot = (q.rot || 0) + (q.spin || 0) * dt;
      }
      var alpha = q.kind === 'mote'
        ? 0.34 * Math.sin(Math.PI * Math.min(1, lp))
        : Math.min(1, (1 - lp) * 1.6);
      ctx.save();
      ctx.translate(q.x, q.y);
      if (q.kind === 'shard' || q.kind === 'confetti') {
        ctx.rotate(q.rot || 0);
        ctx.fillStyle = 'hsla(' + q.hue + ',92%,' + q.light + '%,' + alpha + ')';
        var s = q.size * (q.kind === 'confetti' ? Math.abs(Math.sin(q.life * 7 + q.seed)) * 0.8 + 0.2 : 1);
        ctx.fillRect(-s / 2, -q.size / 4, s, q.size / 2);
      } else if (q.kind === 'streak') {
        ctx.rotate(Math.atan2(q.vy, q.vx));
        var grad = ctx.createLinearGradient(-q.size * 6, 0, 0, 0);
        grad.addColorStop(0, 'hsla(' + q.hue + ',95%,70%,0)');
        grad.addColorStop(1, 'hsla(' + q.hue + ',95%,76%,' + alpha + ')');
        ctx.fillStyle = grad;
        ctx.fillRect(-q.size * 6, -q.size / 2, q.size * 6, q.size);
      } else {
        var g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, q.size * 3.2);
        g2.addColorStop(0, 'hsla(' + q.hue + ',98%,84%,' + alpha + ')');
        g2.addColorStop(0.4, 'hsla(' + q.hue + ',95%,64%,' + alpha * 0.75 + ')');
        g2.addColorStop(1, 'hsla(' + q.hue + ',95%,55%,0)');
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(0, 0, q.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (!parts.length && !rings.length && !ambientOn) {
      cancelAnimationFrame(raf); raf = 0;
    }
  }
  function ensureLoop() { if (!raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  ensureLoop();

  function centerOf(el) {
    if (!el) return { x: W / 2, y: H / 2 };
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function burst(x, y, opt) {
    if (reduced) return;
    opt = opt || {};
    var n = opt.n || 46, hue = opt.hue != null ? opt.hue : 45;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = (opt.speed || 320) * (0.25 + Math.random() * 0.95);
      parts.push({
        kind: opt.kind || 'spark', x: x, y: y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (opt.lift || 60),
        grav: opt.grav != null ? opt.grav : 520, drag: 0.94,
        life: 0, ttl: 0.7 + Math.random() * 0.9,
        size: 1.6 + Math.random() * 3.2, hue: hue + (Math.random() - 0.5) * (opt.hueSpread || 26),
        light: 62 + Math.random() * 18, seed: Math.random() * 10,
        wob: 3 + Math.random() * 4, wobAmp: 0.6, spin: (Math.random() - 0.5) * 14
      });
    }
    if (opt.ring !== false) {
      rings.push({ x: x, y: y, r0: 8, r1: opt.ringR || 190, life: 0, ttl: 0.62, hue: hue, width: 5 });
      rings.push({ x: x, y: y, r0: 4, r1: (opt.ringR || 190) * 0.62, life: -0.09, ttl: 0.62, hue: hue, width: 3 });
    }
    ensureLoop();
  }

  var shakeUntil = 0;
  function shake(mag, ms) {
    if (reduced) return;
    var app = document.getElementById('app');
    if (!app) return;
    var start = performance.now(), dur = ms || 420;
    shakeUntil = start + dur;
    (function step(t) {
      var p = (t - start) / dur;
      if (p >= 1) { app.style.transform = ''; return; }
      var d = mag * Math.pow(1 - p, 1.6);
      app.style.transform = 'translate(' + ((Math.random() - 0.5) * 2 * d) + 'px,' + ((Math.random() - 0.5) * 2 * d) + 'px)';
      requestAnimationFrame(step);
    })(start);
  }

  function flash(color, ms) {
    if (reduced) return;
    var f = document.createElement('div');
    f.className = 'fx-flash';
    f.style.background = color;
    document.body.appendChild(f);
    requestAnimationFrame(function () {
      f.style.transition = 'opacity ' + (ms || 480) + 'ms ease-out';
      f.style.opacity = '0';
      setTimeout(function () { f.remove(); }, (ms || 480) + 60);
    });
  }

  window.FX = {
    burst: burst,
    shake: shake,
    flash: flash,
    setAmbient: function (on) { ambientOn = !!on; ensureLoop(); },

    /* 病魔登場：衝撃波＋火の粉＋画面シェイク＋赤い閃光 */
    encounter: function () {
      if (reduced) return;
      var cx = W / 2, cy = H * 0.44;
      flash('radial-gradient(circle at 50% 44%, rgba(255,70,50,0.55), rgba(20,0,0,0) 65%)', 700);
      shake(13, 560);
      burst(cx, cy, { n: 90, hue: 12, hueSpread: 34, speed: 560, grav: 240, ringR: Math.max(W, H) * 0.62, lift: 0 });
      for (var i = 0; i < 42; i++) {
        var a = Math.random() * Math.PI * 2, sp = 620 + Math.random() * 700;
        parts.push({
          kind: 'streak', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          grav: 0, drag: 0.9, life: 0, ttl: 0.55 + Math.random() * 0.4,
          size: 2 + Math.random() * 2.4, hue: 16 + Math.random() * 26, light: 70, seed: Math.random() * 10, wob: 0, wobAmp: 0
        });
      }
      setTimeout(function () {
        burst(cx, cy, { n: 40, hue: 36, speed: 300, grav: -60, ringR: 260, lift: 120 });
      }, 340);
      ensureLoop();
    },

    /* 正解：金の星屑と輪 */
    correct: function (el) {
      var c = centerOf(el);
      burst(c.x, c.y, { n: 58, hue: 46, speed: 380, grav: 420, ringR: 210 });
      burst(c.x, c.y, { n: 22, hue: 150, hueSpread: 40, speed: 240, grav: 300, ring: false });
    },

    /* 不正解：赤い破片と小さなシェイク */
    wrong: function (el) {
      var c = centerOf(el);
      burst(c.x, c.y, { n: 30, kind: 'shard', hue: 4, hueSpread: 18, speed: 300, grav: 760, ring: false });
      shake(6, 320);
    },

    /* 奥義：螺旋に集まる光＋大爆発 */
    special: function () {
      if (reduced) return;
      var cx = W / 2, cy = H * 0.42;
      for (var i = 0; i < 110; i++) {
        parts.push({
          kind: 'spiral', cx: cx, cy: cy,
          ang: Math.random() * Math.PI * 2,
          rad: 190 + Math.random() * Math.max(W, H) * 0.42,
          spin: 4.6 + Math.random() * 3.4,
          x: cx, y: cy, life: 0, ttl: 1.05 + Math.random() * 0.35,
          size: 1.8 + Math.random() * 2.8, hue: 44 + Math.random() * 26,
          light: 70, seed: Math.random() * 10, wob: 0, wobAmp: 0
        });
      }
      ensureLoop();
      setTimeout(function () {
        flash('radial-gradient(circle at 50% 42%, rgba(255,236,170,0.85), rgba(255,200,60,0) 62%)', 620);
        burst(cx, cy, { n: 120, hue: 46, speed: 640, grav: 300, ringR: Math.max(W, H) * 0.66, lift: 40 });
        shake(8, 420);
      }, 1080);
    },

    /* 章クリア・決戦終了：紙吹雪と金の雨 */
    celebrate: function () {
      if (reduced) return;
      var hues = [45, 150, 200, 330, 20];
      for (var wave = 0; wave < 3; wave++) {
        (function (w) {
          setTimeout(function () {
            burst(W * (0.2 + 0.3 * w), H * 0.3, {
              n: 70, kind: 'confetti', hue: hues[w % hues.length], hueSpread: 130,
              speed: 520, grav: 620, ringR: 240, lift: 260
            });
          }, w * 260);
        })(wave);
      }
      ensureLoop();
    }
  };
})();

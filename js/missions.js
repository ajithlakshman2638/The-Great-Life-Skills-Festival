/* ==========================================================
   missions.js – the 18 missions. Each one turns a signed-off
   EOS item into a task: equip, pack, switch on, stamp, build…
   Responses are stored in the original answer format
   (original option indices) so the scoring stays unchanged.
   No mission shows right/wrong feedback.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App, esc = App.esc, img = App.img, icon = App.icon;
  var M = App.Missions = [];

  /* ---------- shared patterns ---------- */

  /* ONE choice: tap an object (or drag it onto the target) */
  function single(play, q, api, cfg) {
    var order = App.order(q, q.options.length);
    function render() {
      var a = api.get(), sel = Array.isArray(a) && a.length ? a[0] : null;
      play.innerHTML =
        '<div class="m m--' + cfg.cls + '">' +
          '<div class="m-target" data-drop="target">' + cfg.target(sel) + '</div>' +
          '<div class="m-tray m-tray--' + order.length + '">' +
            order.map(function (oi, i) {
              return '<button type="button" class="pick' + (sel === oi ? ' is-picked' : '') + '" data-drag="' + oi + '" aria-pressed="' + (sel === oi) + '">' + cfg.option(oi, i) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      if (sel != null) App.pop(play.querySelector('.m-target .is-new'));
    }
    App.DnD(play, {
      onTapItem: function (id) { choose(+id); return true; },
      onDrop: function (id) { choose(+id); }
    });
    function choose(oi) { App.Sound.play(cfg.sound || 'place'); api.set([oi]); render(); if (cfg.onPick) cfg.onPick(oi); }
    render();
  }

  /* TWO choices: tap to put in / take out of the target sockets */
  function multi(play, q, api, cfg) {
    var order = App.order(q, q.options.length), need = q.requiredCount || 2;
    function render(note) {
      var a = (api.get() || []).slice();
      var sockets = '';
      for (var s = 0; s < need; s++) sockets += cfg.socket(a[s] != null ? a[s] : null, s);
      play.innerHTML =
        '<div class="m m--' + cfg.cls + '">' +
          '<div class="m-target" data-drop="target">' + cfg.target(sockets, a.length) + '</div>' +
          '<div class="m-tray m-tray--' + order.length + '">' +
            order.map(function (oi, i) {
              var on = a.indexOf(oi) > -1;
              return '<button type="button" class="pick' + (on ? ' is-picked' : '') + '" data-drag="' + oi + '" aria-pressed="' + on + '">' + cfg.option(oi, i) + (on ? '<span class="pick__flag">' + icon('check') + '</span>' : '') + '</button>';
            }).join('') +
          '</div>' +
          '<p class="m-note" role="status">' + (note || '') + '</p>' +
        '</div>';
    }
    function toggle(oi, fromDrop) {
      var a = (api.get() || []).slice(), at = a.indexOf(oi);
      if (at > -1) { if (fromDrop) return; a.splice(at, 1); App.Sound.play('tap'); api.set(a); render(); return; }
      if (a.length >= need) { render(cfg.full); return; }
      a.push(oi); App.Sound.play('place'); api.set(a); render();
    }
    App.DnD(play, {
      onTapItem: function (id) { toggle(+id); return true; },
      onDrop: function (id) { toggle(+id, true); },
      onTapZone: function () {}
    });
    play.addEventListener('click', function (e) {
      var s = e.target.closest('[data-out]'); if (s) toggle(+s.getAttribute('data-out'));
    });
    render();
  }

  /* ORDER: place tiles onto numbered slots */
  function sequence(play, q, api, cfg) {
    var n = q.options.length, order = App.order(q, n);
    function slots() { var a = api.get(); return Array.isArray(a) && a.length === n ? a.slice() : new Array(n).fill(null); }
    function render() {
      var sl = slots();
      var pool = order.filter(function (oi) { return sl.indexOf(oi) < 0; });
      play.innerHTML =
        '<div class="m m--' + cfg.cls + '">' +
          '<div class="seq-pool' + (pool.length ? '' : ' is-empty') + '" data-drop="pool">' +
            (pool.length ? pool.map(function (oi) { return '<button type="button" class="tile" data-drag="' + oi + '">' + esc(q.options[oi]) + '</button>'; }).join('') : '<p class="seq-pool__empty">All tiles placed. Tap a placed tile to move it back.</p>') +
          '</div>' +
          cfg.board(sl.map(function (oi, i) {
            return '<div class="seq-slot' + (oi != null ? ' is-filled' : '') + '" data-drop="s' + i + '"><span class="seq-slot__n">' + (i + 1) + '</span>' +
              (oi != null ? '<button type="button" class="tile tile--placed" data-drag="' + oi + '">' + esc(q.options[oi]) + '</button>' : '<span class="seq-slot__hint">Drop here</span>') + '</div>';
          })) +
        '</div>';
    }
    App.DnD(play, {
      onDrop: function (id, zone) {
        var oi = +id, sl = slots(), from = sl.indexOf(oi);
        if (zone === 'pool') { if (from > -1) sl[from] = null; }
        else {
          var to = +zone.slice(1), prev = sl[to];
          if (from > -1) sl[from] = prev; // swap when moving between slots
          sl[to] = oi;
        }
        App.Sound.play('place'); api.set(sl); render();
      },
      onTapItem: function (id, el) {
        if (el.classList.contains('tile--placed') && !play.querySelector('.is-armed')) {
          var sl = slots(); sl[sl.indexOf(+id)] = null; App.Sound.play('tap'); api.set(sl); render(); return true;
        }
        return false;
      }
    });
    render();
  }

  /* ======================= MILESTONE 1 ======================= */

  /* Q1 Skill Lens */
  M[0] = function (play, q, api) {
    var lens = ['lens_observation.png', 'lens_speed.png', 'lens_memory.png'];
    /* one flash per pick, for every option alike; never more than about 2 a second */
    var lastFlash = 0;
    function flash() {
      var now = Date.now(), cam = play.querySelector('.camera');
      if (!cam || now - lastFlash < 450) return;
      lastFlash = now;
      cam.classList.add('is-flash');
      var light = App.el('div', 'flash-light'); light.setAttribute('aria-hidden', 'true');
      play.querySelector('.m').appendChild(light);
      setTimeout(function () { cam.classList.remove('is-flash'); light.remove(); }, 800);
    }
    single(play, q, api, {
      cls: 'lens', sound: 'shutter', onPick: flash,
      target: function (sel) {
        return '<div class="camera">' +
          '<div class="camera__top"></div><div class="camera__body"><div class="camera__flash"><i></i></div>' +
          '<div class="camera__mount' + (sel != null ? ' is-on is-new' : '') + '">' + (sel != null ? img('Objects/' + lens[sel], '') : '<span>Lens<br>slot</span>') + '</div></div>' +
          '<p class="target-cap">' + (sel != null ? 'Equipped: <b>' + esc(q.options[sel]) + '</b>' : 'Tap a lens or drag it onto the camera') + '</p></div>';
      },
      option: function (oi) { return '<span class="pick__art pick__art--round">' + img('Objects/' + lens[oi], '') + '</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q2 Contest Journey */
  M[1] = function (play, q, api) {
    sequence(play, q, api, {
      cls: 'journey',
      board: function (slots) {
        return '<div class="journey"><div class="journey__flag">Start</div>' +
          '<svg class="journey__path" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path class="trail-base" d="M0 50 C 120 20, 200 80, 330 50 S 540 20, 660 50 S 880 80, 1000 50"/><path class="trail-dots" d="M0 50 C 120 20, 200 80, 330 50 S 540 20, 660 50 S 880 80, 1000 50"/></svg>' +
          '<div class="journey__stones">' + slots.join('') + '</div><div class="journey__goal">Contest<br>Day</div></div>';
      }
    });
  };

  /* Q3 Pack Your Future */
  M[2] = function (play, q, api) {
    var art = ['card_share.png', 'card_fun.png', 'card_careers.png', 'card_feedback.png'];
    multi(play, q, api, {
      cls: 'pack', full: 'The backpack has only two pockets. Tap a packed card to take it out first.',
      target: function (sockets, n) {
        return '<div class="bag"><div class="bag__handle"></div><div class="bag__body"><div class="bag__flap">Future backpack</div><div class="bag__pockets">' + sockets + '</div></div><p class="target-cap">' + n + ' of 2 pockets packed</p></div>';
      },
      socket: function (oi) {
        return oi == null ? '<div class="pocket">Empty pocket</div>' :
          '<button type="button" class="pocket is-full" data-out="' + oi + '" aria-label="Unpack: ' + esc(q.options[oi]) + '">' + img('Objects/' + art[oi], '') + '<span>' + esc(q.options[oi]) + '</span></button>';
      },
      option: function (oi) { return '<span class="pick__art">' + img('Objects/' + art[oi], '') + '</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q4 Emotion Signal */
  M[3] = function (play, q, api) {
    var hues = ['#f6a800', '#2a9dd8', '#e2558f'];
    single(play, q, api, {
      cls: 'dash',
      target: function (sel) {
        return '<div class="dash"><div class="dash__screen">' +
          '<div class="dash__gauge"><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M15 100 A85 85 0 0 1 185 100" class="g-arc"/><line x1="100" y1="100" x2="100" y2="28" class="g-needle' + (sel != null ? ' is-on' : '') + '"/><circle cx="100" cy="100" r="9" class="g-hub"/></svg><span>Rohan’s mood meter</span></div>' +
          '<div class="dash__read' + (sel != null ? ' is-new' : '') + '">' + (sel != null ? '<small>Signal switched on</small>' + esc(q.options[sel]) : '<small>No signal selected</small>Switch on one signal light below') + '</div>' +
          '</div></div>';
      },
      option: function (oi, i) { return '<span class="bulb" style="--h:' + hues[i] + '"></span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q5 Wellness Stations (match pairs) */
  M[4] = function (play, q, api) {
    var art = ['station_social.png', 'station_mindful.png', 'station_physical.png'];
    var order = App.order(q, q.options.length), L = q.leftItems.length;
    function slots() { var a = api.get(); return Array.isArray(a) && a.length === L ? a.slice() : new Array(L).fill(null); }
    function render() {
      var sl = slots();
      var free = q.leftItems.map(function (_, li) { return li; }).filter(function (li) { return sl[li] == null; });
      play.innerHTML = '<div class="m m--well">' +
        '<div class="well-pool' + (free.length ? '' : ' is-empty') + '" data-drop="pool"><span class="well-pool__who">Rohan’s struggles</span>' +
          (free.length ? free.map(function (li) { return '<button type="button" class="thought" data-drag="' + li + '">' + esc(q.leftItems[li]) + '</button>'; }).join('') : '<p class="seq-pool__empty">Every struggle has a station. Tap one to move it back.</p>') +
        '</div>' +
        '<div class="stations">' + order.map(function (oi) {
          var li = sl.indexOf(oi);
          return '<div class="station' + (li > -1 ? ' is-filled' : '') + '" data-drop="o' + oi + '">' + img('Objects/' + art[oi], '', 'station__art') +
            '<span class="station__name">' + esc(q.options[oi]) + '</span>' +
            '<div class="station__slot">' + (li > -1 ? '<button type="button" class="thought thought--placed" data-drag="' + li + '">' + esc(q.leftItems[li]) + '</button>' : '<span>Drop a struggle here</span>') + '</div></div>';
        }).join('') + '</div></div>';
    }
    App.DnD(play, {
      onDrop: function (id, zone) {
        var li = +id, sl = slots();
        if (zone === 'pool') sl[li] = null;
        else { var oi = +zone.slice(1), other = sl.indexOf(oi); if (other > -1 && other !== li) sl[other] = null; sl[li] = oi; }
        App.Sound.play('place'); api.set(sl); render();
      },
      onTapItem: function (id, el) {
        if (el.classList.contains('thought--placed') && !play.querySelector('.is-armed')) { var sl = slots(); sl[+id] = null; App.Sound.play('tap'); api.set(sl); render(); return true; }
        return false;
      }
    });
    render();
  };

  /* Q6 Calm Machine */
  M[5] = function (play, q, api) {
    multi(play, q, api, {
      cls: 'calm', full: 'The calm machine has only two sockets. Tap an installed cell to remove it first.',
      target: function (sockets, n) {
        return '<div class="machine"><div class="machine__head"><span class="machine__lamp' + (n >= 2 ? ' is-on' : '') + '"></span>Calm machine · 5-4-3-2-1 grounding</div>' +
          '<div class="machine__sockets">' + sockets + '</div><div class="machine__meter"><i style="width:' + (n * 50) + '%"></i></div><p class="target-cap">' + n + ' of 2 power cells installed</p></div>';
      },
      socket: function (oi) {
        return oi == null ? '<div class="socket">Empty socket</div>' :
          '<button type="button" class="socket is-full" data-out="' + oi + '" aria-label="Remove cell"><span class="cell cell--in"></span><span>' + esc(q.options[oi]) + '</span></button>';
      },
      option: function (oi) { return '<span class="cell"></span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* ======================= MILESTONE 2 ======================= */

  /* Q7 Missing Evidence – magnifying glass over a webpage.
     Evidence spots sit where each criterion lives on a real page. */
  M[6] = function (play, q, api) {
    var spot = { 0: 'banner', 1: 'byline', 2: 'claim' }; // option index -> page area
    function render() {
      var a = api.get(), sel = Array.isArray(a) && a.length ? a[0] : null;
      function hs(oi) {
        return '<button type="button" class="spot spot--' + spot[oi] + (sel === oi ? ' is-picked' : '') + '" data-pick="' + oi + '" aria-pressed="' + (sel === oi) + '">' +
          '<span class="spot__ring">' + (oi + 1) + '</span><span class="sr-only">' + esc(q.options[oi]) + '</span></button>';
      }
      play.innerHTML = '<div class="m m--web">' +
        '<div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">www.super-wellness-tips.blog/apples</span></div>' +
          '<div class="page">' +
            '<div class="page__banner">🍎 Super Wellness Tips' + hs(0) + '</div>' +
            '<h3 class="page__title">Eat an apple every day for a super memory!</h3>' +
            '<p class="page__byline">By a wellness blogger · 25.4K shares' + hs(1) + '</p>' +
            '<p class="page__body">Eating one apple a day will make your memory stronger. Everyone who tries it remembers more. Start today and see the magic!' + hs(2) + '</p>' +
          '</div>' +
          '<div class="magnifier" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="evidence"><div class="evidence__head">🔍 Detective notebook</div>' +
          '<p class="evidence__hint">Each glowing spot has an evidence tag. Flag ONE.</p>' +
          [0, 1, 2].map(function (oi) {
            return '<button type="button" class="etag' + (sel === oi ? ' is-picked' : '') + '" data-pick="' + oi + '" data-for="' + oi + '" aria-pressed="' + (sel === oi) + '"><span class="etag__n">' + (oi + 1) + '</span><span>' + esc(q.options[oi]) + '</span>' + (sel === oi ? '<em>Flagged</em>' : '') + '</button>';
          }).join('') +
        '</div></div>';
      var page = play.querySelector('.browser'), mag = play.querySelector('.magnifier');
      page.addEventListener('pointermove', function (e) {
        var r = page.getBoundingClientRect();
        mag.style.left = ((e.clientX - r.left) / App.scale) + 'px'; mag.style.top = ((e.clientY - r.top) / App.scale) + 'px'; mag.classList.add('is-on');
      });
      page.addEventListener('pointerleave', function () { mag.classList.remove('is-on'); });
      /* hovering a spot lights up its tag in the notebook */
      play.querySelectorAll('.spot').forEach(function (sp) {
        var tag = play.querySelector('.etag[data-for="' + sp.getAttribute('data-pick') + '"]');
        sp.addEventListener('pointerenter', function () { tag.classList.add('is-hot'); });
        sp.addEventListener('pointerleave', function () { tag.classList.remove('is-hot'); });
      });
    }
    play.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pick]'); if (!b) return;
      App.Sound.play('place'); api.set([+b.getAttribute('data-pick')]); render();
    });
    render();
  };

  /* Q8 Blogger Investigation – browser tools */
  M[7] = function (play, q, api) {
    var glyph = ['Aa', '🪪', '🔗'];
    single(play, q, api, {
      cls: 'tools',
      target: function (sel) {
        return '<div class="browser browser--mini"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">www.super-wellness-tips.blog/apples</span></div>' +
          '<div class="page page--mini"><h3 class="page__title">Eat an apple every day for a super memory!</h3><p class="page__byline">By a wellness blogger</p>' +
          '<div class="tool-out' + (sel != null ? ' is-new' : '') + '">' + (sel != null ? '<b>Tool loaded:</b> ' + esc(q.options[sel]) : 'Choose a REAL-method tool from the toolbox below to investigate the source.') + '</div></div></div>';
      },
      option: function (oi) { return '<span class="toolchip">' + glyph[oi] + '</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q9 Viral Rumour – editorial stamps */
  M[8] = function (play, q, api) {
    single(play, q, api, {
      cls: 'stamps',
      target: function (sel) {
        return '<div class="desk"><div class="article"><span class="article__viral">🔥 Shared 25,000+ times</span><h3>Apples every day improve memory!</h3><p>Thousands of readers have shared this post…</p>' +
          (sel != null ? '<div class="stampmark is-new"><b>EDITOR’S DECISION</b><span>' + esc(q.options[sel]) + '</span></div>' : '<div class="stampmark stampmark--empty">Stamp area</div>') + '</div></div>';
      },
      option: function (oi, i) { return '<span class="stamp" style="--h:' + ['#d64545', '#2878c8', '#7a3be0'][i] + '"><i></i></span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q10 Confidence Pose – animation cards */
  M[9] = function (play, q, api) {
    var art = ['pose_breath.png', 'pose_power.png', 'pose_skip.png'];
    single(play, q, api, {
      cls: 'poses',
      target: function (sel) {
        return '<div class="screen-tv"><div class="screen-tv__glass">' + (sel != null ? '<div class="is-new playing">' + img('Objects/' + art[sel], '') + '</div>' : '<span>Rehearsal screen<br><small>No animation loaded</small></span>') + '</div>' +
          '<p class="target-cap">' + (sel != null ? 'Loaded: <b>' + esc(q.options[sel]) + '</b>' : 'Tap an animation card to load it') + '</p></div>';
      },
      option: function (oi) { return '<span class="pick__art">' + img('Objects/' + art[oi], '') + '</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q11 Audience Engagement – stage console */
  M[10] = function (play, q, api) {
    single(play, q, api, {
      cls: 'console',
      target: function (sel) {
        var heads = ''; for (var i = 0; i < 9; i++) heads += '<i class="aud aud--' + (i % 3) + '"></i>';
        return '<div class="hall"><div class="hall__stage"><span class="hall__ray">🎤 Ray</span></div><div class="hall__aud">' + heads + '</div>' +
          '<div class="hall__cue' + (sel != null ? ' is-new' : '') + '">' + (sel != null ? 'Technique cued: <b>' + esc(q.options[sel]) + '</b>' : 'Some of the audience are looking away…') + '</div></div>';
      },
      option: function (oi, i) { return '<span class="switch"><i></i></span><span class="pick__label">' + esc(q.options[oi]) + '</span><span class="console-n">Control ' + (i + 1) + '</span>'; }
    });
  };

  /* Q12 Missing Preparation – backstage kit */
  M[11] = function (play, q, api) {
    var art = ['kit_script.png', 'kit_mirror.png', 'kit_dragon.png'];
    single(play, q, api, {
      cls: 'kit',
      target: function (sel) {
        return '<div class="kitbox"><div class="kitbox__lid">Ray’s preparation kit</div><div class="kitbox__in">' +
          (sel != null ? '<div class="is-new kitbox__item">' + img('Objects/' + art[sel], '') + '<span>' + esc(q.options[sel]) + '</span></div>' : '<span class="kitbox__empty">Something is missing… Find it in the backstage bag.</span>') + '</div></div>';
      },
      option: function (oi) { return '<span class="pick__art">' + img('Objects/' + art[oi], '') + '</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* ======================= MILESTONE 3 ======================= */

  /* Q13 Talking Stick */
  M[12] = function (play, q, api) {
    single(play, q, api, {
      cls: 'stick',
      target: function (sel) {
        return '<div class="circle"><div class="circle__ring">' +
          ['A', 'B', 'C', 'D', 'E'].map(function (n, i) { return '<span class="mate mate--' + i + '">' + n + '</span>'; }).join('') +
          '<span class="mate mate--misha' + (sel != null ? ' has-stick' : '') + '">' + App.img('Characters/misha.png', 'Misha') + (sel != null ? '<i class="stick-ico"></i>' : '') + '</span>' +
          '</div>' + (sel != null ? '<div class="say is-new">“' + esc(q.options[sel]) + '”</div>' : '<div class="say say--empty">Misha is waiting for the talking stick…</div>') + '</div>';
      },
      option: function (oi) { return '<span class="bubble">💬</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q14 Teamwork Bridge (drag categories: slots 0,1 = Helps, 2,3 = Hurts) */
  M[13] = function (play, q, api) {
    var order = App.order(q, q.options.length);
    function slots() { var a = api.get(); return Array.isArray(a) && a.length === 4 ? a.slice() : [null, null, null, null]; }
    function render() {
      var sl = slots(), pool = order.filter(function (oi) { return sl.indexOf(oi) < 0; });
      function slot(i) { var oi = sl[i]; return '<div class="plank' + (oi != null ? ' is-filled' : '') + '" data-drop="s' + i + '">' + (oi != null ? '<button type="button" class="tile tile--placed" data-drag="' + oi + '">' + esc(q.options[oi]) + '</button>' : '<span>Drop an action</span>') + '</div>'; }
      play.innerHTML = '<div class="m m--bridge">' +
        '<div class="seq-pool' + (pool.length ? '' : ' is-empty') + '" data-drop="pool">' + (pool.length ? pool.map(function (oi) { return '<button type="button" class="tile" data-drag="' + oi + '">' + esc(q.options[oi]) + '</button>'; }).join('') : '<p class="seq-pool__empty">All actions sorted. Tap a placed tile to move it back.</p>') + '</div>' +
        '<div class="river"><div class="bank bank--l"></div>' +
          '<div class="side side--help"><h4>' + esc(q.categories[0]) + '</h4>' + slot(0) + slot(1) + '</div>' +
          '<div class="side side--hurt"><h4>' + esc(q.categories[1]) + '</h4>' + slot(2) + slot(3) + '</div>' +
        '<div class="bank bank--r"></div></div></div>';
    }
    App.DnD(play, {
      onDrop: function (id, zone) {
        var oi = +id, sl = slots(), from = sl.indexOf(oi);
        if (zone === 'pool') { if (from > -1) sl[from] = null; }
        else { var to = +zone.slice(1), prev = sl[to]; if (from > -1) sl[from] = prev; sl[to] = oi; }
        App.Sound.play('place'); api.set(sl); render();
      },
      onTapItem: function (id, el) {
        if (el.classList.contains('tile--placed') && !play.querySelector('.is-armed')) { var sl = slots(); sl[sl.indexOf(+id)] = null; App.Sound.play('tap'); api.set(sl); render(); return true; }
        return false;
      }
    });
    render();
  };

  /* Q15 Team Director */
  M[14] = function (play, q, api) {
    single(play, q, api, {
      cls: 'director',
      target: function (sel) {
        return '<div class="board"><div class="clapper' + (sel != null ? ' is-snap' : '') + '"><i></i></div><div class="board__body"><span class="board__lbl">Team plan · Skit deadline approaching</span>' +
          (sel != null ? '<div class="plan is-new">📋 ' + esc(q.options[sel]) + '</div>' : '<div class="plan plan--empty">Clip a plan card here</div>') + '</div></div>';
      },
      option: function (oi, i) { return '<span class="scene-no">Plan ' + String.fromCharCode(65 + i) + '</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };

  /* Q16 Smart Notebook – drop the fact card in a Cornell section.
     Sections keep the real Cornell layout (Cues left, Notes right, Summary bottom). */
  M[15] = function (play, q, api) {
    var area = { 0: 'notes', 1: 'summary', 2: 'cues' };
    function render() {
      var a = api.get(), sel = Array.isArray(a) && a.length ? a[0] : null;
      var icons = { 0: '✏️', 1: '📝', 2: '❓' };
      var card = function (placed) {
        return '<button type="button" class="fact' + (placed ? ' fact--placed' : '') + '" data-drag="card">' +
          '<span class="fact__pin">📌</span><span class="fact__h">Lecture fact card</span>' +
          '<span class="fact__row"><b>Fact:</b> The Mughal Empire began in 1526.</span>' +
          '<span class="fact__row"><b>Example:</b> Babur won the First Battle of Panipat.</span></button>';
      };
      function sec(oi) {
        return '<div class="cn cn--' + area[oi] + (sel === oi ? ' is-filled' : '') + '" data-drop="' + oi + '">' +
          '<span class="cn__lbl"><i>' + icons[oi] + '</i>' + esc(q.options[oi]) + '</span>' +
          (sel === oi ? card(true) : '<span class="cn__drop">Drop here</span>') + '</div>';
      }
      play.innerHTML = '<div class="m m--nb">' +
        '<div class="board"><div class="board__head">📚 History lecture</div>' +
          '<div class="board__slate">' +
            (sel == null ? card(false) : '<div class="board__done">✔ Card pinned in the notebook<small>Drag it to another section to change.</small></div>') +
          '</div><p class="board__tip">Drag the card into Hannah’s notebook.</p></div>' +
        '<div class="nb-book"><div class="nb-book__rings">' + new Array(12).join('<i></i>') + '</div>' +
          '<div class="nb-book__title">Hannah’s Cornell notes · History</div>' +
          '<div class="cornell" data-zone="nb">' + sec(2) + sec(0) + sec(1) + '</div></div></div>';
    }
    App.DnD(play, {
      onDrop: function (id, zone) { App.Sound.play('place'); api.set([+zone]); render(); }
    });
    render();
  };

  /* Q17 Note-Making Factory */
  M[16] = function (play, q, api) {
    sequence(play, q, api, {
      cls: 'factory',
      board: function (slots) {
        return '<div class="factory"><div class="belt"></div><div class="machines">' +
          slots.map(function (s, i) { return '<div class="mach"><div class="mach__top"><i></i><i></i></div>' + s + '</div>'; }).join('<span class="mach__arrow">' + icon('next') + '</span>') +
          '</div><div class="factory__out">📒 Finished notes</div></div>';
      }
    });
  };

  /* Q18 Revision Repair */
  M[17] = function (play, q, api) {
    single(play, q, api, {
      cls: 'repair',
      target: function (sel) {
        return '<div class="nb-broken"><div class="cornell cornell--sm"><div class="cn cn--cues cn--missing"><span>?</span><small>Cues section missing</small></div><div class="cn cn--notes"><span class="cn__lbl">Notes</span><i></i><i></i><i></i><i></i></div><div class="cn cn--summary"><span class="cn__lbl">Summary</span><i></i></div></div>' +
          (sel != null ? '<div class="report is-new">🔧 <b>Repair report:</b> ' + esc(q.options[sel]) + '</div>' : '<div class="report report--empty">Clip a repair report to this notebook</div>') + '</div>';
      },
      option: function (oi) { return '<span class="wrench">🔧</span><span class="pick__label">' + esc(q.options[oi]) + '</span>'; }
    });
  };
})();

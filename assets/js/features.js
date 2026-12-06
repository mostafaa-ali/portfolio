/* ==========================================================
   Portfolio features — Mostafa Ali
   Bit · Dev mode · Payment playground · Break my system ·
   3AM incident · Terminal · Request journey · Live cursors
   No dependencies. Works in English (lang="en") and Arabic (lang="ar").
   ========================================================== */
(function () {
  'use strict';

  var AR = document.documentElement.lang === 'ar';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrowQ = window.matchMedia('(max-width: 1279px)');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(en, ar) { return AR ? ar : en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return n.toFixed(2); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var EMAIL = 'mostafa.alii.dev@gmail.com';
  var CV = '/assets/Mostafa_Ali_Software_Engineer_CV.pdf';
  var PROJECTS = [
    { slug: 'welyra-orders', title: 'Order platform with payment authorization flow', problem: 'Multi-vendor ordering needed safe payments — charge only for what is actually delivered.', stack: ['Laravel', 'MySQL', 'Paymob', 'Firebase', 'Pusher'], status: 'live · Google Play · 10K+ downloads' },
    { slug: 'rpi-education', title: 'Education management system — Riyadh Polytechnic Institute', problem: 'Students and trainers needed one integrated platform covering every academic scenario.', stack: ['Laravel', 'PHP', 'MySQL'], status: 'current' },
    { slug: 'erp-accounting', title: 'ERP & accounting system', problem: 'Financial tracking was manual across multiple business units.', stack: ['Laravel', 'SQL Server', 'Livewire'], status: 'shipped' },
    { slug: 'maintenance-assets', title: 'Maintenance & asset lifecycle system', problem: 'No central tracking for equipment and service trucks.', stack: ['Laravel', 'MySQL', 'REST API'], status: 'shipped' },
    { slug: 'logistics-platform', title: 'Transportation & logistics platform', problem: 'Fleet operations lacked real-time visibility.', stack: ['Laravel', 'Firebase', 'MySQL'], status: 'shipped' },
    { slug: 'sales-channels-dashboard', title: 'Sales channels dashboard', problem: 'Orders from several sales channels had to land in one place with accurate stock.', stack: ['Laravel', 'Filament', 'SQLite'], status: 'open source' }
  ];

  /* ------------------------------------------------------------------
     "I build ___" typing loop
     ------------------------------------------------------------------ */
  (function words() {
    var el = $('#word'); if (!el || reduce) return;
    var list = AR ? ['مسارات الدفع', 'دورة حياة الطلبات', 'المحافظ والقيود المحاسبية', 'التتبع اللحظي', 'واجهات API تتحمل الضغط', 'أنظمة ERP']
                  : ['payment flows', 'order lifecycles', 'wallets & ledgers', 'real-time tracking', 'APIs that scale', 'ERP backends'];
    var i = 0, c = list[0].length, dir = -1, pause = 40;
    setInterval(function () {
      if (pause > 0) { pause--; return; }
      c += dir;
      if (c <= 0) { dir = 1; i = (i + 1) % list.length; pause = 4; }
      else if (c >= list[i].length) { dir = -1; pause = 40; }
      el.textContent = list[i].slice(0, Math.max(c, 0));
    }, 60);
  })();

  /* ------------------------------------------------------------------
     BIT — the mascot
     ------------------------------------------------------------------ */
  var Bit = (function () {
    var root = $('#bit'); if (!root) return { say: function () {}, mood: function () {}, section: function () {} };
    var bot = $('#bot'), bubble = $('#bubble'), said = $('#said'), live = $('#saidLive'), mouth = $('#mouth');
    var closeBtn = $('#bubbleX'), form = $('#ask'), input = $('#askq');

    var LINES = AR ? {
      top: ['أهلاً، أنا Bit — مساعد مصطفى في الباك إند. انزل وأنا أوريك المكان.', 'ساكن على السيرفر بتاعه. الإيجار رخيص.'],
      about: ['3 سنين في أصعب حتة: الدفع، الطلبات، المحافظ، والتحديثات اللحظية.', 'بيفهم مشكلة البيزنس الأول، وبعدين يكتب الكود.'],
      experience: ['دلوقتي في Riyadh Polytechnic. وقبلها WeLyra وRaito Tech.', 'آلاف المعاملات يومياً في WeLyra. أنا اللي عدّيتهم.'],
      work: ['WeLyra: حجز المبلغ الأول، والخصم بس على اللي اتسلّم. مفيش فلوس بتعلق.', 'دوس على الصور — بتكبر!'],
      playground: ['جرّب بنفسك. اكسر السيستم لو تقدر.', 'دوس "ابعت 10,000 طلب" وتفرّج.'],
      approach: ['الكنترولر خفيف. الـ Services هي اللي بتفكر.', 'Indexes وEager loading وTransactions — عشان الأرقام تطلع مظبوطة.'],
      terminal: ['اكتب help. وجرّب php artisan hire:mostafa', 'فيه أوامر سرية. مش هقولك عليها.'],
      skills: ['Laravel صاحبي في السكن.', 'Redis بيخليني سريع. والـ Queues بتخليني هادي.'],
      contact: ['الزرار البرتقالي ده؟ دوس عليه.', 'وأنا شخصياً هتأكد إن الإيميل يوصل.']
    } : {
      top: ["Hey, I'm Bit — Mostafa's backend buddy. Scroll, I'll show you around.", 'I live on his server. The rent is cheap.'],
      about: ['3 years where the logic gets hard: payments, orders, wallets, real-time.', 'He reads the business problem first. Then the code.'],
      experience: ['Riyadh Polytechnic now. WeLyra and Raito Tech before that.', 'Thousands of daily transactions at WeLyra. I counted.'],
      work: ["WeLyra: authorize first, capture only what's delivered. No stuck money.", 'Click the screenshots — they zoom!'],
      playground: ["Go ahead. Try to break it.", "Hit 'Send 10,000 requests' and watch."],
      approach: ['Controllers stay skinny. Services do the thinking.', 'Indexes, eager loading, transactions — so the numbers add up.'],
      terminal: ['Type help. Or try php artisan hire:mostafa', "There are secret commands. I won't tell."],
      skills: ['Laravel is my favorite roommate.', 'Redis keeps me fast. Queues keep me calm.'],
      contact: ['That orange button? Click it.', "I'll personally make sure the email gets delivered."]
    };
    var MOODS = { top: 'happy', about: 'curious', experience: 'proud', work: 'excited', playground: 'excited', approach: 'thinking', terminal: 'curious', skills: 'proud', contact: 'wave' };

    var sec = 'top', alt = 0, text = '', ch = 0, wait = 0, held = false, userClosed = false, baseMood = 'happy', override = null, idle = 0;

    function setMood(m) { root.setAttribute('data-mood', m); }
    function open() { bubble.classList.remove('closed'); }
    function close() { bubble.classList.add('closed'); }
    function start(line, opts) {
      opts = opts || {};
      text = line; ch = reduce ? line.length : 0; wait = 0; held = !!opts.hold;
      if (reduce) said.textContent = line;
      live.textContent = line;
      if (opts.force) { open(); }
    }
    function say(line, mood, opts) {
      override = mood || null;
      setMood(mood || baseMood);
      start(line, opts || { force: true });
    }
    function section(id) {
      if (!LINES[id] || id === sec) return;
      sec = id; alt = 0; baseMood = MOODS[id] || 'happy';
      if (override) return;            // a feature is talking — don't interrupt
      setMood(baseMood); start(LINES[id][0]);
    }
    function mood(m) { override = m; setMood(m || baseMood); }
    function release() { override = null; setMood(baseMood); }

    // initial state: on smaller screens the bubble waits for a click
    if (narrowQ.matches) close();
    setMood(baseMood); start(LINES.top[0]);

    setInterval(function () {
      if (ch < text.length) { ch++; said.textContent = text.slice(0, ch); mouth.classList.add('talk'); return; }
      mouth.classList.remove('talk');
      if (held) return;
      if (++wait > 130) {
        wait = 0;
        if (narrowQ.matches) { close(); return; }
        if (override) release();
        alt = (alt + 1) % 2; start(LINES[sec][alt]);
      }
    }, 34);

    // idle → sleep
    function wake() {
      idle = 0;
      if (root.getAttribute('data-mood') === 'sleep') { override = null; setMood(baseMood); start(t('Huh? I was not sleeping. I was… caching.', 'هاه؟ مكنتش نايم. كنت بعمل… cache.'), { force: !narrowQ.matches }); }
    }
    ['mousemove', 'scroll', 'keydown', 'touchstart'].forEach(function (e) { window.addEventListener(e, wake, { passive: true }); });
    setInterval(function () {
      if (++idle === 25 && !override && !reduce) { override = 'sleep'; setMood('sleep'); start('Zzz… queue:work --sleep=3', { hold: true }); }
    }, 1000);

    bot.addEventListener('click', function () {
      userClosed = false; open();
      bot.classList.remove('hop'); void bot.offsetWidth; bot.classList.add('hop');
      if (override === 'sleep') { wake(); return; }
      release(); alt = (alt + 1) % 2; start(LINES[sec][alt]);
    });
    closeBtn.addEventListener('click', function () { userClosed = true; close(); });

    // Ask Bit — tries the AI endpoint, falls back to local answers
    function localAnswer(q) {
      q = q.toLowerCase();
      var A = [
        [/redis|cache|كاش/, t('Yes — Redis for caching and queues. That cache-hit number in the playground? That is the idea.', 'أيوه — Redis للكاش والـ Queues. رقم الـ Cache hit اللي في الـ Playground هو الفكرة دي بالظبط.')],
        [/paymob|payment|pay|دفع|بيمو/, t('Paymob with authorize, capture, void and refund flows. Try the payment playground above.', 'Paymob بالـ authorize والـ capture والـ void والـ refund. جرّب الـ Payment playground.')],
        [/laravel|php|livewire|filament|لارافيل/, t('Laravel & PHP every day — plus Livewire and Filament for admin panels.', 'Laravel وPHP كل يوم — ومعاهم Livewire وFilament للوحات التحكم.')],
        [/year|experience|خبر|سن/, t('3 years building backends: education, e-commerce, delivery, ERP, accounting and logistics.', '3 سنين بيبني أنظمة باك إند: تعليم، تجارة إلكترونية، توصيل، ERP، محاسبة ولوجستيات.')],
        [/where|riyadh|location|remote|فين|الرياض|مكان/, t('Riyadh — open to on-site and remote.', 'في الرياض — ومتاح حضوري أو عن بُعد.')],
        [/hire|available|job|freelance|contact|email|توظيف|متاح|شغل|تواصل|ايميل|إيميل/, t('Yes, he is available — backend roles and freelance. Email: ' + EMAIL, 'أيوه متاح — وظائف باك إند وفري لانس. الإيميل: ' + EMAIL)],
        [/salary|rate|price|سعر|راتب|مرتب/, t("That's a conversation for email — I only handle the JSON.", 'دي محتاجة إيميل — أنا بتعامل مع الـ JSON بس.')],
        [/cv|resume|سيرة|cv/, t('Grab the CV from the Download CV button at the top.', 'السي في موجود في زرار تحميل السيرة فوق.')],
        [/project|work|welyra|مشروع|مشاريع/, t('Six systems on this page — the featured one is WeLyra: 10K+ downloads on Google Play.', 'فيه 6 أنظمة في الصفحة — أهمهم WeLyra: أكتر من 10 آلاف تحميل على Google Play.')],
        [/who are you|bit|انت مين|مين انت/, t("I'm Bit, a tiny server with feelings. Mostafa built me.", 'أنا Bit، سيرفر صغير عنده مشاعر. مصطفى اللي عملني.')]
      ];
      for (var i = 0; i < A.length; i++) if (A[i][0].test(q)) return A[i][1];
      return t("Good question! I'm a small bot — ask Mostafa directly: " + EMAIL, 'سؤال حلو! أنا بوت صغير — اسأل مصطفى مباشرة: ' + EMAIL);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim(); if (!q) return;
      input.value = ''; form.classList.add('busy');
      say(t('Thinking…', 'بفكّر…'), 'thinking', { force: true, hold: true });
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
      fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q, lang: AR ? 'ar' : 'en' }), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { if (!j || !j.answer) throw 0; return j.answer; })
        .catch(function () { return localAnswer(q); })
        .then(function (a) { clearTimeout(timer); form.classList.remove('busy'); say(a, 'excited', { force: true }); });
    });

    return { say: say, mood: mood, release: release, section: section, open: open };
  })();
  window.Bit = Bit;

  /* ------------------------------------------------------------------
     Request journey + section tracking
     ------------------------------------------------------------------ */
  (function journey() {
    var nav = $('#journey'); var stops = nav ? $$('a', nav) : [];
    var fill = $('#jFill'), packet = $('#jPacket');
    var ids = ['top', 'about', 'experience', 'work', 'playground', 'approach', 'terminal', 'skills', 'contact'];
    var els = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var current = 'top', ticking = false;

    function update() {
      ticking = false;
      var mid = window.scrollY + window.innerHeight * 0.45, idx = 0;
      els.forEach(function (el, i) { if (el.getBoundingClientRect().top + window.scrollY <= mid) idx = i; });
      var id = els[idx].id;
      if (id !== current) { current = id; Bit.section(id); }
      if (!nav) return;
      stops.forEach(function (a, i) { a.classList.toggle('on', i === idx); a.classList.toggle('passed', i < idx); });
      // packet travels between stop idx and idx+1 according to scroll inside the section
      var a = els[idx], b = els[idx + 1];
      var start = a.getBoundingClientRect().top + window.scrollY, end = b ? b.getBoundingClientRect().top + window.scrollY : document.documentElement.scrollHeight - window.innerHeight * 0.55;
      var f = Math.max(0, Math.min(1, (mid - start) / Math.max(1, end - start)));
      var s1 = stops[idx], s2 = stops[idx + 1] || s1;
      var y = s1.offsetTop + 6 + (s2.offsetTop - s1.offsetTop) * f - 10;
      packet.style.top = y + 'px'; fill.style.height = Math.max(0, y) + 'px';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ------------------------------------------------------------------
     DEV MODE
     ------------------------------------------------------------------ */
  (function devMode() {
    var btn = $('#devToggle'); if (!btn) return;
    function k(s) { return '<span class="tk">' + s + '</span>'; }
    function s(x) { return '<span class="ts">' + esc(x) + '</span>'; }
    function n(x) { return '<span class="tn">' + x + '</span>'; }
    function c(x) { return '<span class="tc">' + esc(x) + '</span>'; }
    function f(x) { return '<span class="tf">' + x + '</span>'; }
    function v(x) { return '<span class="tv">' + x + '</span>'; }
    function pad(x, w) { x = String(x); while (x.length < w) x += ' '; return x; }

    var VIEWS = {
      top: ['dd($mostafa)', 'app/Models/Engineer.php',
        'App\\Models\\Engineer {<span class="tc">#1337</span> ▼\n' +
        '  ' + v('#attributes') + ': array:7 [▼\n' +
        '    ' + s('"name"') + ' => ' + s('"Mostafa Ali"') + '\n' +
        '    ' + s('"role"') + ' => ' + s('"Backend Engineer"') + '\n' +
        '    ' + s('"stack"') + ' => ' + s('"Laravel & PHP"') + '\n' +
        '    ' + s('"based_in"') + ' => ' + s('"Riyadh"') + '\n' +
        '    ' + s('"experience_years"') + ' => ' + n('3') + '\n' +
        '    ' + s('"production_systems"') + ' => ' + s('"7+"') + '\n' +
        '    ' + s('"available"') + ' => ' + k('true') + '  ' + c('// backend roles & freelance') + '\n' +
        '  ]\n' +
        '  ' + v('#relations') + ': array:3 [▶ ' + s('"experience"') + ', ' + s('"projects"') + ', ' + s('"skills"') + ']\n' +
        '}\n\n' + c('// scroll down — every section has a dev view. Toggle </> to go back.')],
      about: ['app/Engineers/Mostafa.php', 'php',
        k('final class') + ' ' + f('Mostafa') + ' ' + k('implements') + ' BackendEngineer\n{\n' +
        '    ' + c('/** 3 years: education, e-commerce, delivery, ERP, accounting, logistics */') + '\n' +
        '    ' + k('public function') + ' ' + f('focus') + '(): ' + k('array') + '\n    {\n' +
        '        ' + k('return') + ' [' + s("'payment flows'") + ', ' + s("'order lifecycles'") + ', ' + s("'wallets'") + ', ' + s("'real-time updates'") + '];\n    }\n\n' +
        '    ' + k('public function') + ' ' + f('approach') + '(Problem $problem): Solution\n    {\n' +
        '        $this->' + f('understand') + '($problem->business());   ' + c('// first') + '\n' +
        '        ' + k('return') + ' $this->' + f('design') + '(scalesWith: [' + s("'traffic'") + ', ' + s("'requirements'") + ']);\n    }\n\n' +
        '    ' + k('public') + ' ' + k('array') + ' $pillars = [\n' +
        '        ' + s("'performance'") + '  => ' + s("'query optimization, indexing, correct transaction boundaries'") + ',\n' +
        '        ' + s("'architecture'") + ' => ' + s("'Service, Repository & Factory layers'") + ',\n' +
        '        ' + s("'integrations'") + ' => ' + s("'payment gateways, Firebase, Pusher, REST APIs'") + ',\n    ];\n}'],
      experience: ['mysql> SELECT * FROM experience ORDER BY started_at DESC;', 'sql', (function () {
        var rows = [['Sep 2026 — now', 'Riyadh Polytechnic Institute', 'Software Engineer', 'education management system'], ['Jul 2025 — Aug 2026', 'Welyra', 'Backend Engineer · Laravel', 'orders, Paymob, wallet, real-time'], ['Jan 2024 — Jun 2025', 'Raito Tech', 'Backend Engineer · Laravel', 'ERP: inventory, HR, finance']];
        var w = [21, 30, 28, 36], line = '+' + w.map(function (x) { return new Array(x + 3).join('-'); }).join('+') + '+';
        var out = line + '\n| ' + ['period', 'company', 'role', 'built'].map(function (h, i) { return v(pad(h, w[i])); }).join(' | ') + ' |\n' + line + '\n';
        rows.forEach(function (r) { out += '| ' + r.map(function (x, i) { return (i === 1 ? s : function (y) { return esc(y); })(pad(x, w[i])); }).join(' | ') + ' |\n'; });
        return out + line + '\n' + c('3 rows in set (0.00 sec)');
      })()],
      work: ['GET /api/projects  →  200 OK', 'json', (function () {
        var o = '{\n  ' + s('"data"') + ': [\n';
        PROJECTS.forEach(function (p, i) {
          o += '    {\n      ' + s('"id"') + ': ' + n(i + 1) + ',\n      ' + s('"title"') + ': ' + s('"' + p.title + '"') + ',\n      ' + s('"problem"') + ': ' + s('"' + p.problem + '"') + ',\n      ' + s('"stack"') + ': [' + p.stack.map(function (x) { return s('"' + x + '"'); }).join(', ') + '],\n      ' + s('"status"') + ': ' + s('"' + p.status + '"') + '\n    }' + (i < PROJECTS.length - 1 ? ',' : '') + '\n';
        });
        return o + '  ],\n  ' + s('"meta"') + ': { ' + s('"total"') + ': ' + n(PROJECTS.length) + ', ' + s('"github"') + ': ' + s('"github.com/mostafaa-ali"') + ' }\n}';
      })()],
      approach: ['app/Contracts/Principles.php', 'php',
        k('namespace') + ' App\\Contracts;\n\n' +
        ['Service', 'Repository', 'Factory', 'Observer', 'Strategy'].map(function (x) { return k('use') + ' App\\Patterns\\' + x + 'Pattern;'; }).join('\n') + '\n\n' +
        k('interface') + ' ' + f('Principles') + '\n{\n' +
        '    ' + c('/** Business logic lives in services — framework code stays at the edges. */') + '\n    ' + k('public function') + ' ' + f('clearBoundaries') + '(): ' + k('void') + ';\n\n' +
        '    ' + c('/** One reason to change per class. Interfaces over implementations. DI everywhere. */') + '\n    ' + k('public function') + ' ' + f('solidByDefault') + '(): ' + k('void') + ';\n\n' +
        '    ' + c('/** Eager loading, deliberate indexes, transactions in the right place. */') + '\n    ' + k('public function') + ' ' + f('dataYouCanTrust') + '(): ' + k('void') + ';\n}'],
      skills: ['composer.json', 'json',
        '{\n  ' + s('"name"') + ': ' + s('"mostafa/ali"') + ',\n  ' + s('"type"') + ': ' + s('"backend-engineer"') + ',\n  ' + s('"require"') + ': {\n' +
        [['php', '^8.3'], ['laravel/framework', '*'], ['livewire/livewire', '*'], ['filament/filament', '*'], ['mysql/mysql', '*'], ['microsoft/sql-server', '*'], ['redis/redis', '*'], ['paymob/payments', 'auth|capture|void|refund'], ['firebase/fcm', '*'], ['pusher/websockets', '*']].map(function (r, i, a) { return '    ' + s('"' + r[0] + '"') + ': ' + s('"' + r[1] + '"') + (i < a.length - 1 ? ',' : ''); }).join('\n') +
        '\n  },\n  ' + s('"require-dev"') + ': {\n    ' + s('"git/github"') + ': ' + s('"*"') + ',\n    ' + s('"ci/cd"') + ': ' + s('"*"') + ',\n    ' + s('"docs/api-documentation"') + ': ' + s('"*"') + '\n  },\n  ' + s('"skills"') + ': [' + s('"REST API design"') + ', ' + s('"query optimization"') + ', ' + s('"third-party APIs"') + ']\n}'],
      contact: ['php artisan hire:mostafa', 'bash',
        '<span class="tp">$</span> php artisan hire:mostafa --role=backend --where=riyadh,remote\n\n' +
        '  ' + c('Checking availability') + ' .................................... ' + '<span class="ts">DONE</span>\n' +
        '  ' + c('Opening channels') + ' ......................................... ' + '<span class="ts">DONE</span>\n\n' +
        '  email     → <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>\n' +
        '  linkedin  → <a href="https://www.linkedin.com/in/mostafa-ali-13a930268/" target="_blank" rel="noopener">mostafa-ali-13a930268</a>\n' +
        '  github    → <a href="https://github.com/mostafaa-ali" target="_blank" rel="noopener">mostafaa-ali</a>\n' +
        '  cv        → <a href="' + CV + '" download>Mostafa_Ali_Software_Engineer_CV.pdf</a>\n\n' +
        '  <span class="ts">INFO</span>  Have a backend that needs to scale? Let\'s talk.']
    };

    Object.keys(VIEWS).forEach(function (id) {
      var sec = document.getElementById(id); if (!sec) return;
      $$(':scope > .wrap, :scope > .marquee', sec).forEach(function (el) { el.setAttribute('data-devhide', ''); });
      var d = document.createElement('div'); d.className = 'wrap devview';
      d.innerHTML = '<div class="dv-cap"><b>' + esc(VIEWS[id][0]) + '</b><span>' + esc(VIEWS[id][1]) + '</span></div><pre>' + VIEWS[id][2] + '</pre>';
      if (id === 'top') d.style.position = 'relative';
      sec.appendChild(d);
    });

    var baseTitle = document.title;
    function set(on, animate) {
      document.body.classList.toggle('dev', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      document.title = on ? 'dd($mostafa) — ' + baseTitle : baseTitle;
      try { localStorage.setItem('devmode', on ? '1' : '0'); } catch (e) {}
      if (animate && !reduce) { document.body.classList.add('devglitch'); setTimeout(function () { document.body.classList.remove('devglitch'); }, 400); }
      if (animate) Bit.say(on ? t('Dev mode on. Now you see what I see.', 'وضع المطوّر شغّال. دلوقتي بتشوف اللي أنا بشوفه.') : t('Back to human mode.', 'رجعنا لوضع البشر.'), on ? 'excited' : 'happy', { force: true });
    }
    btn.addEventListener('click', function () { set(!document.body.classList.contains('dev'), true); });
    var saved = null; try { saved = localStorage.getItem('devmode'); } catch (e) {}
    if (saved === '1' || /[?&]dev=1/.test(location.search)) set(true, false);
    window.toggleDevMode = function () { set(!document.body.classList.contains('dev'), true); };
  })();

  /* ------------------------------------------------------------------
     PAYMENT PLAYGROUND
     ------------------------------------------------------------------ */
  (function payments() {
    var box = $('#payments'); if (!box) return;
    var itemsEl = $('#payItems'), totalEl = $('#payTotal'), statusEl = $('#payStatus'), ledger = $('#ledger'), bal = $('#balanced');
    var mA = $('#mAuth'), mC = $('#mCap'), mR = $('#mRel'), steps = $$('#paySteps button');
    var CUR = t(' EGP', ' ج.م');
    var state;

    function reset() {
      state = { step: 0, auth: 0, cap: 0, rel: 0, n: 0, items: [
        { id: 'milk', name: t('Fresh milk', 'لبن طازة'), sub: '2L', price: 45 },
        { id: 'eggs', name: t('Eggs', 'بيض'), sub: t('30 pack', 'كرتونة 30'), price: 120 },
        { id: 'bread', name: t('Bread', 'عيش'), sub: t('family loaf', 'رغيف عائلي'), price: 35 }
      ] };
      ledger.innerHTML = '<tr class="empty"><td colspan="4">' + t('No transactions yet — place the order.', 'مفيش معاملات لسه — اعمل الطلب.') + '</td></tr>';
      bal.hidden = true; statusEl.className = 'pay-status'; statusEl.textContent = t('Draft', 'مسودة');
      steps.forEach(function (b, i) { b.disabled = i !== 0; b.classList.remove('done'); b.className = 'btn ' + (i === 0 ? 'btn-primary' : 'btn-ghost'); });
      render();
    }
    function total() { return state.items.reduce(function (a, i) { return a + (i.gone ? 0 : i.price); }, 0); }
    function render() {
      itemsEl.innerHTML = state.items.map(function (i) {
        return '<li class="' + (i.gone ? 'gone' : '') + (i.changed ? ' changed' : '') + '"><span>' + esc(i.name) + '<small>' + esc(i.sub) + (i.note ? ' · ' + esc(i.note) : '') + '</small></span><span class="amt">' + money(i.gone ? 0 : i.price) + '</span></li>';
      }).join('');
      totalEl.textContent = money(total()) + CUR;
      mA.textContent = money(state.auth); mC.textContent = money(state.cap); mR.textContent = money(state.rel);
    }
    function row(event, call, amount) {
      if (state.n === 0) ledger.innerHTML = '';
      state.n++;
      var tr = document.createElement('tr'); tr.className = 'new';
      tr.innerHTML = '<td class="mono">' + state.n + '</td><td>' + event + '</td><td>' + (call ? '<code>' + esc(call) + '</code>' : '<span style="color:var(--dim)">—</span>') + '</td><td class="r">' + amount + '</td>';
      ledger.appendChild(tr);
    }
    function next(i) {
      steps[i].classList.add('done'); steps[i].disabled = true; steps[i].className = 'btn btn-ghost done';
      if (steps[i + 1]) { steps[i + 1].disabled = false; steps[i + 1].className = 'btn btn-primary'; }
    }
    var ACTIONS = [
      function () {
        state.auth = 200; statusEl.className = 'pay-status auth'; statusEl.textContent = t('Authorized', 'تم الحجز');
        row(t('Order placed', 'تم الطلب'), 'authorize(200.00)', '<span style="color:#ffcb6b">' + t('hold', 'حجز') + ' 200.00</span>');
        Bit.say(t("200 EGP is held on the card — not charged. That's the whole trick.", '200 جنيه اتحجزوا على الكارت — مش اتخصموا. ده السر كله.'), 'excited');
      },
      function () {
        var e = state.items[1]; e.price = 95; e.sub = t('20 pack', 'كرتونة 20'); e.changed = true; e.note = t('substituted', 'بديل');
        row(t('Vendor substitution', 'البائع غيّر الصنف'), null, '−25.00 ' + t('to capture', 'من الخصم'));
        Bit.say(t('Cheaper item swapped in. With a simple charge you would be refunding 25 EGP right now.', 'الصنف اتبدل بأرخص. لو كان خصم عادي كنت هترجّع 25 جنيه دلوقتي.'), 'thinking');
      },
      function () {
        var b = state.items[2]; b.gone = true; b.note = t('out of stock', 'خلصان');
        row(t('Item unavailable', 'صنف مش متوفر'), null, '−35.00 ' + t('to capture', 'من الخصم'));
        Bit.say(t('Bread is gone. Still nothing charged — the hold just covers less now.', 'العيش خلص. ولسه مفيش خصم — الحجز بس بيغطي أقل.'), 'curious');
      },
      function () {
        var tot = total(); state.cap = tot; state.rel = state.auth - tot;
        statusEl.className = 'pay-status cap'; statusEl.textContent = t('Captured', 'تم الخصم');
        row(t('Delivered → capture', 'اتسلّم ← خصم'), 'capture(' + money(tot) + ')', '<span style="color:var(--green)">' + money(tot) + '</span>');
        row(t('Release remainder', 'فك باقي الحجز'), 'release(' + money(state.rel) + ')', '<span style="color:#82aaff">' + money(state.rel) + '</span>');
        bal.hidden = false;
        bal.innerHTML = t('authorized 200.00 = captured ' + money(tot) + ' + released ' + money(state.rel) + '  ✓ ledger balanced<br>No refunds. No stuck money. The customer paid exactly for what arrived.',
                          'المحجوز 200.00 = المخصوم ' + money(tot) + ' + المفكوك ' + money(state.rel) + '  ✓ القيود متوازنة<br>من غير استرجاع، ومن غير فلوس معلّقة. العميل دفع بالظبط تمن اللي وصله.');
        Bit.say(t('Captured exactly ' + money(tot) + '. Ledger balanced. This is what I mean by safe payments.', 'اتخصم ' + money(tot) + ' بالظبط. القيود متوازنة. ده معنى الدفع الآمن.'), 'proud');
      }
    ];
    steps.forEach(function (b, i) { b.addEventListener('click', function () { if (b.disabled) return; ACTIONS[i](); render(); next(i); }); });
    $('#payReset').addEventListener('click', reset);
    reset();
  })();

  /* ------------------------------------------------------------------
     BREAK MY SYSTEM — simulator
     ------------------------------------------------------------------ */
  var Sim = (function sim() {
    var cv = $('#simCanvas'); if (!cv) return null;
    var ctx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var mode = 'good', running = false, visible = false, raf = 0, last = 0, acc = 0;
    var m, parts = [], hist = [];
    var el = { sent: $('#sSent'), ok: $('#sOk'), hit: $('#sHit'), r429: $('#s429'), e5: $('#s5xx'), p95: $('#sP95'), q: $('#sQ') };
    var fire = $('#fire'), note = $('#simNote');
    var NODES = {
      C: { x: .07, y: .5, label: t('Clients', 'العملاء') },
      L: { x: .27, y: .5, label: t('Rate limiter', 'محدد المعدل'), short: t('Limiter', 'المحدد') },
      A: { x: .47, y: .5, label: 'Laravel' },
      R: { x: .69, y: .22, label: 'Redis cache', short: 'Redis' },
      Q: { x: .69, y: .78, label: 'Queue' },
      D: { x: .91, y: .5, label: 'MySQL' }
    };
    function resetMetrics() { m = { sent: 0, ok: 0, r429: 0, e5: 0, hits: 0, passed: 0, backlog: 0, queue: 0, p95: 0, remaining: 0, ticks: 0 }; hist = []; }
    resetMetrics();

    function resize() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); draw();
    }
    function P(id) { var n = NODES[id], bw = W < 560 ? 56 : 104; return { x: bw / 2 + 6 + (n.x - .07) / .84 * (W - bw - 12), y: n.y * H }; }
    function active(id) { return mode === 'good' || id === 'C' || id === 'A' || id === 'D'; }

    function spawn(path, color, fate) {
      if (parts.length > 320) return;
      parts.push({ path: path, seg: 0, t: 0, sp: .025 + Math.random() * .02, color: color, fate: fate, jx: (Math.random() - .5) * 14, jy: (Math.random() - .5) * 14 });
    }

    // one simulation tick = 50 ms
    function tick() {
      m.ticks++;
      var incoming = 0;
      if (m.remaining > 0) { incoming = Math.min(m.remaining, 62 + Math.round(Math.random() * 8)); m.remaining -= incoming; m.sent += incoming; }
      var calm = !running ? (Math.random() < .5 ? 1 : 0) : 0; // idle trickle, not counted
      var lat;
      if (mode === 'good') {
        var thr = Math.max(0, incoming - 58); m.r429 += thr;
        var pass = incoming - thr; m.passed += pass;
        var hit = Math.round(pass * (.8 + Math.random() * .05)); m.hits += hit; m.ok += hit;
        var miss = pass - hit, writes = Math.round(miss * .3), reads = miss - writes;
        m.queue += writes; m.ok += writes;                 // 202 Accepted, processed async
        m.backlog += reads;
        var dbCap = 14, fromQ = Math.min(m.queue, 4);
        var served = Math.min(m.backlog, dbCap - Math.min(fromQ, 2));
        m.backlog -= served; m.ok += served; m.queue -= fromQ;
        lat = 38 + m.backlog * 6 + Math.random() * 30;
        // particles
        var k = Math.ceil(incoming / 9);
        for (var i = 0; i < k; i++) {
          var r = Math.random();
          if (r < thr / Math.max(1, incoming)) spawn(['C', 'L'], '#6b7480', 'drop');
          else if (r < .82) spawn(['C', 'L', 'A', 'R'], '#f0603c', 'ok');
          else if (r < .9) spawn(['C', 'L', 'A', 'Q', 'D'], '#ffcb6b', 'ok');
          else spawn(['C', 'L', 'A', 'D'], '#3ecf8e', 'ok');
        }
        if (calm) spawn(['C', 'L', 'A', 'R'], '#f0603c', 'ok');
      } else {
        m.backlog += incoming;
        var cap = 14, srv = Math.min(m.backlog, cap); m.backlog -= srv; m.ok += srv;
        var timeoutAt = cap * 60;                               // ~3 s of waiting
        if (m.backlog > timeoutAt) { var drop = m.backlog - timeoutAt; m.e5 += drop; m.backlog = timeoutAt; }
        lat = Math.min(30000, 45 + (m.backlog / cap) * 50 + Math.random() * 40);
        var k2 = Math.ceil(incoming / 9);
        for (var j = 0; j < k2; j++) spawn(['C', 'A', 'D'], m.backlog > timeoutAt * .6 ? '#ff6b5b' : '#3ecf8e', m.backlog > timeoutAt * .6 && Math.random() < .5 ? 'err' : 'ok');
        if (calm) spawn(['C', 'A', 'D'], '#3ecf8e', 'ok');
      }
      if (running) { hist.push(lat); if (hist.length > 60) hist.shift(); m.p95 = p95(); }
      if (running && m.remaining === 0 && m.backlog === 0 && m.queue === 0) finish();
      stats();
    }
    function p95() { var a = hist.slice().sort(function (x, y) { return x - y; }); return a[Math.floor(a.length * .95)] || 0; }
    function fmtMs(x) { return x >= 1000 ? (x / 1000).toFixed(1) + 's' : Math.round(x) + 'ms'; }
    function stats() {
      el.sent.textContent = m.sent.toLocaleString('en');
      el.ok.textContent = m.ok.toLocaleString('en');
      el.hit.textContent = mode === 'good' && m.passed ? Math.round(m.hits / m.passed * 100) + '%' : (mode === 'good' ? '—' : t('off', 'مقفول'));
      el.r429.textContent = m.r429.toLocaleString('en');
      el.e5.textContent = m.e5.toLocaleString('en'); el.e5.className = m.e5 ? 'bad' : (m.sent ? 'ok' : '');
      el.p95.textContent = m.p95 ? fmtMs(m.p95) : '—'; el.p95.className = !m.p95 ? '' : m.p95 > 1000 ? 'bad' : m.p95 > 300 ? 'warn' : 'ok';
      el.q.textContent = mode === 'good' ? m.queue : t('off', 'مقفول');
    }
    function finish() {
      running = false; fire.disabled = false; fire.textContent = t('Send another 10,000', 'ابعت 10,000 كمان');
      if (mode === 'good') Bit.say(t('10,000 requests. Zero 5xx. p95 stayed low. I barely noticed.', '10,000 طلب. صفر أخطاء 5xx. والـ p95 فضل واطي. أنا تقريباً مخدتش بالي.'), 'proud');
      else Bit.say(t(m.e5.toLocaleString('en') + ' requests failed. No cache, no queue, no limiter — the database took every hit.', m.e5.toLocaleString('en') + ' طلب فشلوا. من غير كاش ولا Queue ولا Rate limiter — الداتابيز استحملت كل الضرب.'), 'panic');
      if (mode === 'naive') setTimeout(function () { Bit.release(); }, 5000);
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var small = W < 560, fs = small ? 10 : 12;
      var edges = mode === 'good' ? [['C', 'L'], ['L', 'A'], ['A', 'R'], ['A', 'Q'], ['Q', 'D'], ['A', 'D']] : [['C', 'A'], ['A', 'D'], ['C', 'L'], ['L', 'A'], ['A', 'R'], ['A', 'Q'], ['Q', 'D']];
      edges.forEach(function (e) {
        var on = mode === 'good' || (e[0] === 'C' && e[1] === 'A') || (e[0] === 'A' && e[1] === 'D');
        var a = P(e[0]), b = P(e[1]);
        ctx.strokeStyle = on ? 'rgba(154,163,174,.28)' : 'rgba(154,163,174,.08)'; ctx.lineWidth = 1.5;
        ctx.setLineDash(on ? [] : [4, 5]); ctx.beginPath();
        if (e[0] === 'C' && e[1] === 'A') { ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2, a.y + H * .3, b.x, b.y); } else { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      // particles
      parts.forEach(function (p) {
        var a = P(p.path[p.seg]), b = P(p.path[Math.min(p.seg + 1, p.path.length - 1)]);
        var x, y;
        if (p.path[p.seg] === 'C' && p.path[p.seg + 1] === 'A') { var tt = p.t, cx = (a.x + b.x) / 2, cy = a.y + H * .3; x = (1 - tt) * (1 - tt) * a.x + 2 * (1 - tt) * tt * cx + tt * tt * b.x; y = (1 - tt) * (1 - tt) * a.y + 2 * (1 - tt) * tt * cy + tt * tt * b.y; }
        else { x = a.x + (b.x - a.x) * p.t; y = a.y + (b.y - a.y) * p.t; }
        ctx.globalAlpha = p.fade != null ? p.fade : 1;
        ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(x + p.jx * .3, y + p.jy * .3, small ? 2.2 : 2.8, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
      // nodes
      Object.keys(NODES).forEach(function (id) {
        var n = P(id), on = active(id), bw = small ? 56 : 104, bh = small ? 40 : 50;
        var load = id === 'D' ? Math.min(1, m.backlog / (mode === 'good' ? 120 : 840)) : id === 'Q' ? Math.min(1, m.queue / 400) : 0;
        var hot = id === 'D' && mode === 'naive' && load > .6;
        ctx.fillStyle = on ? (hot ? '#2a1210' : '#13171c') : 'rgba(19,23,28,.5)';
        ctx.strokeStyle = !on ? 'rgba(44,51,61,.5)' : hot ? '#ff6b5b' : id === 'A' ? 'rgba(240,96,60,.7)' : '#2c333d';
        ctx.lineWidth = hot ? 2 : 1.2;
        roundRect(n.x - bw / 2, n.y - bh / 2, bw, bh, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = on ? '#e8eaed' : '#4b535e'; ctx.font = '600 ' + fs + 'px Inter, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText((small && NODES[id].short) || NODES[id].label, n.x, n.y - (load || !on ? 6 : 0));
        if (!on) { ctx.fillStyle = '#4b535e'; ctx.font = (fs - 1) + 'px "JetBrains Mono", monospace'; ctx.fillText(t('off', 'مقفول'), n.x, n.y + 9); }
        else if (load) { var lw = bw - 22; ctx.fillStyle = '#222830'; ctx.fillRect(n.x - lw / 2, n.y + 9, lw, 4); ctx.fillStyle = load > .8 ? '#ff6b5b' : load > .5 ? '#ffcb6b' : '#3ecf8e'; ctx.fillRect(n.x - lw / 2, n.y + 9, lw * load, 4); }
      });
      // latency sparkline
      if (hist.length > 1) {
        var gx = 16, gy = H - 16, gw = Math.min(220, W * .35), gh = 34, mx = Math.max(400, Math.max.apply(null, hist));
        ctx.fillStyle = '#6b7480'; ctx.font = '10px "JetBrains Mono", monospace'; ctx.textAlign = 'left'; ctx.fillText('p95 latency', gx, gy - gh - 8);
        ctx.strokeStyle = m.p95 > 1000 ? '#ff6b5b' : '#3ecf8e'; ctx.lineWidth = 1.6; ctx.beginPath();
        hist.forEach(function (v, i) { var x = gx + i / 59 * gw, y = gy - Math.min(1, v / mx) * gh; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      }
    }
    function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

    function step(p) {
      p.t += p.sp * (mode === 'naive' && p.path[p.seg + 1] === 'D' && m.backlog > 300 ? .35 : 1);
      if (p.t >= 1) {
        p.t = 0; p.seg++;
        if (p.fate === 'drop' && p.seg >= 1) { p.fade = 1; p.done = 'fade'; }
        if (p.seg >= p.path.length - 1) { p.done = p.done || 'end'; }
      }
      if (p.done === 'fade' || p.done === 'end') { p.fade = (p.fade == null ? 1 : p.fade) - .08; if (p.fade <= 0) p.dead = true; p.t = Math.min(p.t, 1); if (p.done === 'end') p.seg = p.path.length - 2, p.t = 1; }
    }
    function loop(ts) {
      raf = 0;
      if (!visible && !running) return;
      var dt = Math.min(100, ts - (last || ts)); last = ts; acc += dt;
      while (acc >= 50) { tick(); acc -= 50; }
      parts.forEach(step); parts = parts.filter(function (p) { return !p.dead; });
      draw();
      raf = requestAnimationFrame(loop);
    }
    function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }

    fire.addEventListener('click', function () {
      resetMetrics(); parts = []; m.remaining = 10000; running = true;
      fire.disabled = true; fire.textContent = t('Sending…', 'بيبعت…');
      Bit.say(mode === 'good' ? t('Incoming! Rate limiter up, Redis warm, queue workers ready.', 'جايين! الـ Rate limiter شغال، Redis جاهز، والـ Queue workers مستعدين.') : t('No cache. No queue. No limiter. Oh no.', 'من غير كاش. ولا Queue. ولا Rate limiter. يا نهار…'), mode === 'good' ? 'excited' : 'panic');
      kick();
    });
    $$('#stress .seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        if (running) return;
        mode = b.getAttribute('data-mode');
        $$('#stress .seg button').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        resetMetrics(); parts = []; stats(); draw();
        fire.textContent = t('Send 10,000 requests', 'ابعت 10,000 طلب');
      });
    });
    if (window.ResizeObserver) new ResizeObserver(resize).observe(cv); else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !reduce) kick(); }, { threshold: .05 }).observe(cv);
    resize(); stats();
    if (reduce) { visible = false; }
    return { stats: stats };
  })();

  /* ------------------------------------------------------------------
     3AM INCIDENT
     ------------------------------------------------------------------ */
  var Incident = (function () {
    var logEl = $('#incidentLog'), body = $('#ilBody'), timer = $('#ilTimer'), alerts = $('#alerts'), btn = $('#incidentBtn');
    var busy = false;
    function alert(level, text, ok) {
      var d = document.createElement('div'); d.className = 'alert' + (ok ? ' ok' : ''); d.innerHTML = '<b>' + esc(level) + '</b>' + esc(text);
      alerts.appendChild(d); setTimeout(function () { d.remove(); }, ok ? 5000 : 9000);
    }
    function line(cls, text, clock) { var d = document.createElement('div'); d.innerHTML = '<span class="t">' + clock + '</span>  <span class="' + cls + '">' + esc(text) + '</span>'; body.appendChild(d); body.scrollTop = body.scrollHeight; }
    async function run() {
      if (busy) return; busy = true;
      if (btn) btn.disabled = true;
      body.innerHTML = ''; logEl.hidden = false; logEl.classList.remove('resolved');
      document.body.classList.add('incident');
      Bit.say(t("It's 3AM and the orders API is on fire!", 'الساعة 3 الفجر والـ orders API بتولّع!'), 'panic', { force: true, hold: true });
      var secs = 0; var clock = function () { var s = 10800 + secs; return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(function (x) { return (x < 10 ? '0' : '') + x; }).join(':'); };
      var tk = setInterval(function () { secs += 23; timer.textContent = clock(); }, 1000);
      var S = [
        [0, 'r', t('ALERT  p95 latency > 3s on POST /api/orders', 'تنبيه  p95 أعلى من 3 ثواني على POST /api/orders'), function () { alert('CRITICAL', 'p95 latency 4.8s · POST /api/orders'); }],
        [900, 'r', t('ALERT  error rate 12% on checkout', 'تنبيه  نسبة الأخطاء 12% في الدفع'), function () { alert('HIGH', t('error rate 12% · checkout', 'نسبة أخطاء 12% · الدفع')); }],
        [900, 'y', t('Paging on-call: Mostafa', 'استدعاء المناوب: مصطفى')],
        [1300, 'b', t('Mostafa acknowledged. Looking at it.', 'مصطفى استلم. بيبص عليها.')],
        [1300, '', t('→ dashboards: DB CPU 98% · app CPU 31% · queue normal', '→ الداشبورد: DB CPU 98% · app CPU 31% · الـ queue طبيعية'), function () { alert('WARN', 'mysql-primary CPU 98%'); }],
        [1500, '', t('→ slow query log:', '→ سجل الاستعلامات البطيئة:')],
        [800, 'r', "  SELECT * FROM orders WHERE vendor_id = ? AND status = 'pending'   -- 2.1s · full scan · 2.4M rows"],
        [1600, 'y', t('→ fix: composite index', '→ الحل: index مركّب')],
        [900, 'g', '  CREATE INDEX orders_vendor_status_idx ON orders (vendor_id, status);'],
        [1300, '', '→ php artisan migrate --force   ✓'],
        [1200, '', t('→ deploy #482 ▓▓▓▓▓▓▓▓ 100%', '→ نشر #482 ▓▓▓▓▓▓▓▓ 100%')],
        [1300, 'g', t('p95 back to 84ms · errors 0% · RESOLVED', 'الـ p95 رجع 84ms · الأخطاء 0% · اتحلّت'), function () { alert('RESOLVED', t('p95 84ms · error rate 0%', 'p95 84ms · أخطاء 0%'), true); }],
        [1200, 'c', t('Post-mortem: add EXPLAIN check to the PR checklist.', 'ما بعد الحادثة: إضافة فحص EXPLAIN لقائمة مراجعة الـ PR.')]
      ];
      for (var i = 0; i < S.length; i++) {
        await sleep(reduce ? 120 : S[i][0]);
        line(S[i][1], S[i][2], clock());
        if (S[i][3]) S[i][3]();
        if (i === 6) Bit.say(t('He found it. A missing index. Classic.', 'لقاها. index ناقص. كلاسيك.'), 'thinking', { force: true, hold: true });
        if (i === 11) document.body.classList.remove('incident');
      }
      clearInterval(tk);
      logEl.classList.add('resolved');
      Bit.say(t('Phew. Resolved in minutes. Back to sleep… just kidding.', 'الحمد لله. اتحلّت في دقايق. نرجع ننام… بهزر.'), 'relieved', { force: true });
      setTimeout(function () { Bit.release(); }, 6000);
      setTimeout(function () { logEl.hidden = true; busy = false; if (btn) btn.disabled = false; }, 9000);
    }
    if (btn) btn.addEventListener('click', run);
    return { run: run };
  })();

  /* ------------------------------------------------------------------
     TERMINAL
     ------------------------------------------------------------------ */
  (function terminal() {
    var out = $('#xtermBody'), form = $('#xtermForm'), input = $('#xtermInput'), box = $('#xterm');
    if (!out) return;
    var hist = [], hi = 0;
    function print(html, cls) { var d = document.createElement('div'); d.className = 'xl' + (cls ? ' ' + cls : ''); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; }
    function dots(label, val, w) { w = w || 58; var n = Math.max(2, w - label.length - String(val).length); return '  ' + esc(label) + ' <span class="c">' + new Array(n).join('.') + '</span> ' + val; }
    var CMDS = {
      help: function () {
        print([
          '<span class="y">Available commands</span>',
          '  <span class="p">whoami</span>                       who you are',
          '  <span class="p">php artisan about:mostafa</span>    the short version',
          '  <span class="p">ls</span> · <span class="p">ls projects</span> · <span class="p">cat projects/&lt;name&gt;</span>',
          '  <span class="p">GET /api/projects</span> · <span class="p">GET /api/skills</span> · <span class="p">GET /api/health</span>',
          '  <span class="p">php artisan incident:simulate</span> 3AM, but fun',
          '  <span class="p">php artisan devmode</span>           see the site as JSON & SQL',
          '  <span class="p">php artisan queue:work</span>       put Bit to work',
          '  <span class="p">php artisan hire:mostafa</span>     the important one',
          '  <span class="p">cv</span> · <span class="p">contact</span> · <span class="p">lang ar</span> · <span class="p">history</span> · <span class="p">clear</span>',
          '<span class="c">  …and a few secret ones.</span>'
        ].join('\n'));
      },
      whoami: function () { print('guest <span class="c">— but you could be Mostafa\'s next teammate.</span>'); },
      'php artisan about:mostafa': function () {
        print(['', '  <span class="g">Environment</span> ' + '<span class="c">' + new Array(46).join('.') + '</span>',
          dots('Name', 'Mostafa Ali'), dots('Role', 'Backend Engineer · Laravel & PHP'), dots('Based in', 'Riyadh · on-site & remote'),
          dots('Experience', '3 years'), dots('Now', 'Riyadh Polytechnic Institute'), dots('Production systems', '7+'),
          dots('Status', '<span class="g">AVAILABLE</span>'), ''].join('\n'));
      },
      ls: function () { print('<span class="b">projects/</span>  experience.sql  skills.json  cv.pdf  <span class="c">.env</span>'); },
      'ls projects': function () { print(PROJECTS.map(function (p) { return '<span class="b">' + p.slug + '</span>'; }).join('  ')); },
      'cat experience.sql': function () { print("INSERT INTO experience VALUES\n  ('Riyadh Polytechnic Institute', 'Software Engineer', '2026-09', NULL),\n  ('Welyra', 'Backend Engineer · Laravel', '2025-07', '2026-08'),\n  ('Raito Tech', 'Backend Engineer · Laravel', '2024-01', '2025-06');"); },
      'cat skills.json': function () { CMDS['GET /api/skills'](); },
      'cat .env': function () { print('<span class="rr">Permission denied.</span> <span class="c">Nice try though.</span>'); Bit.say(t('Hey! Those are secrets.', 'إيه ده! دي أسرار.'), 'panic'); setTimeout(Bit.release, 2500); },
      'cat cv.pdf': function () { print('<span class="c">%PDF-1.7 … binary data. Try</span> <span class="p">cv</span> <span class="c">instead.</span>'); },
      'GET /api/projects': function () { print('<span class="g">HTTP/1.1 200 OK</span>\n' + esc(JSON.stringify({ data: PROJECTS.map(function (p) { return { title: p.title, stack: p.stack, status: p.status }; }) }, null, 2))); },
      'GET /api/skills': function () { print('<span class="g">HTTP/1.1 200 OK</span>\n' + esc(JSON.stringify({ backend: ['PHP', 'Laravel', 'REST API design', 'Livewire', 'Filament'], data: ['MySQL', 'SQL Server', 'Redis', 'Query optimization'], integrations: ['Paymob payments', 'Firebase (FCM)', 'Pusher / WebSockets', 'Third-party APIs'], tooling: ['Git & GitHub', 'CI/CD', 'API documentation'] }, null, 2))); },
      'GET /api/health': function () { print('<span class="g">HTTP/1.1 200 OK</span>\n' + esc(JSON.stringify({ status: 'ok', db: 'up', cache: 'warm', queue: 'idle', coffee: 'low' }, null, 2))); },
      'php artisan incident:simulate': function () { print('<span class="y">Simulating a 3AM incident…</span> <span class="c">watch the corners of the screen.</span>'); Incident.run(); },
      'php artisan devmode': function () { if (window.toggleDevMode) window.toggleDevMode(); print(document.body.classList.contains('dev') ? '<span class="g">Dev mode ON.</span> Scroll around.' : 'Dev mode <span class="c">off</span>.'); },
      'php artisan queue:work': function () { print('<span class="c">[' + new Date().toLocaleTimeString('en-GB') + ']</span> Processing: App\\Jobs\\MakeBitWork\n<span class="c">[' + new Date().toLocaleTimeString('en-GB') + ']</span> <span class="g">Processed:</span>  App\\Jobs\\MakeBitWork <span class="c">(he fell asleep)</span>'); Bit.say('Zzz… queue:work --sleep=3', 'sleep', { force: true, hold: true }); },
      'php artisan hire:mostafa': async function () {
        input.disabled = true;
        var steps = ['Checking availability', 'Validating culture fit', 'Negotiating coffee budget', 'Opening mail client'];
        for (var i = 0; i < steps.length; i++) { await sleep(450); print(dots(steps[i], '<span class="g">DONE</span>', 50)); }
        print('\n  <span class="g">INFO</span>  Great choice. Opening email to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>');
        Bit.say(t("YES! I'll pack my bags.", 'أيوه! هجهز الشنطة.'), 'wave', { force: true });
        input.disabled = false; input.focus();
        setTimeout(function () { location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Hiring — saw your portfolio'); }, 900);
      },
      cv: function () { print('Downloading… <a href="' + CV + '" download>Mostafa_Ali_Software_Engineer_CV.pdf</a>'); var a = document.createElement('a'); a.href = CV; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); },
      contact: function () { print('email     <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>\nlinkedin  <a href="https://www.linkedin.com/in/mostafa-ali-13a930268/" target="_blank" rel="noopener">mostafa-ali-13a930268</a>\ngithub    <a href="https://github.com/mostafaa-ali" target="_blank" rel="noopener">mostafaa-ali</a>'); },
      'lang ar': function () { print('جاري التحويل للعربي…'); setTimeout(function () { location.href = '/ar/#terminal'; }, 500); },
      'lang en': function () { print('Switching to English…'); setTimeout(function () { location.href = '/#terminal'; }, 500); },
      history: function () { print(hist.map(function (h, i) { return '  ' + (i + 1) + '  ' + esc(h); }).join('\n') || '<span class="c">empty</span>'); },
      date: function () { print(new Date().toString()); },
      clear: function () { out.innerHTML = ''; },
      exit: function () { print('<span class="c">There is no exit. Only scroll.</span>'); },
      'rm -rf /': function () { print('<span class="rr">rm: refusing to remove \'/\': Bit is lying on it.</span>'); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); Bit.say(t('WHAT ARE YOU DOING?!', 'بتعمل إيه؟!'), 'panic', { force: true }); setTimeout(Bit.release, 2500); },
      coffee: function () { print('<span class="y">HTTP/1.1 418 I\'m a teapot</span>\n<span class="c">Mostafa runs on tea anyway.</span>'); },
      'php artisan inspire': function () { print('<span class="c">"Make it work, make it right, make it fast." — Kent Beck</span>'); },
      'git blame': function () { print('<span class="c">^cb14924 (Bit 2026-12-06)</span> it was Bit. it is always Bit.'); }
    };
    CMDS['about'] = CMDS['php artisan about:mostafa'];
    CMDS['devmode'] = CMDS['php artisan devmode'];
    CMDS['hire'] = CMDS['php artisan hire:mostafa'];
    CMDS['php artisan'] = CMDS.help; CMDS['php artisan list'] = CMDS.help;
    var NAMES = Object.keys(CMDS).concat(PROJECTS.map(function (p) { return 'cat projects/' + p.slug; }));

    function run(raw) {
      var cmd = raw.trim().replace(/\s+/g, ' ');
      print('<span class="p">guest@mostafa:~$</span> ' + esc(cmd), 'cmdline');
      if (!cmd) return;
      hist.push(cmd); hi = hist.length;
      var low = cmd.toLowerCase();
      var key = Object.keys(CMDS).filter(function (k) { return k.toLowerCase() === low; })[0];
      if (key) return CMDS[key]();
      var m = cmd.match(/^cat projects\/([\w-]+)$/i);
      if (m) {
        var p = PROJECTS.filter(function (x) { return x.slug === m[1].toLowerCase(); })[0];
        if (p) return print('<span class="y"># ' + esc(p.title) + '</span>\n<span class="c">problem:</span> ' + esc(p.problem) + '\n<span class="c">stack:</span>   ' + esc(p.stack.join(' · ')) + '\n<span class="c">status:</span>  <span class="g">' + esc(p.status) + '</span>');
        return print('cat: projects/' + esc(m[1]) + ': No such file. Try <span class="p">ls projects</span>');
      }
      if (/^sudo\b/i.test(cmd)) return print('<span class="rr">guest is not in the sudoers file.</span> <span class="c">This incident will be reported to Bit.</span>');
      if (/^rm\s/i.test(cmd)) return CMDS['rm -rf /']();
      if (/^(get|post|put|patch|delete) \//i.test(cmd)) return print('<span class="y">HTTP/1.1 404 Not Found</span>\n' + esc(JSON.stringify({ message: 'Route [' + cmd.split(' ')[1] + '] not defined.' })));
      print('command not found: ' + esc(cmd.split(' ')[0]) + '. Try <span class="p">help</span>');
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; run(v); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; } e.preventDefault(); }
      else if (e.key === 'Tab') {
        e.preventDefault(); var v = input.value.toLowerCase(); if (!v) return;
        var hits = NAMES.filter(function (n) { return n.toLowerCase().indexOf(v) === 0; });
        if (hits.length === 1) input.value = hits[0]; else if (hits.length > 1) print(hits.map(esc).join('   '), 'c');
      }
    });
    box.addEventListener('click', function (e) { if (e.target.tagName !== 'A' && !window.getSelection().toString()) input.focus({ preventScroll: true }); });
    $$('#cmdChips button').forEach(function (b) { b.addEventListener('click', function () { run(b.textContent); input.focus({ preventScroll: true }); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== '`' || e.ctrlKey || e.metaKey || e.altKey) return;
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || (document.activeElement && document.activeElement.isContentEditable)) return;
      e.preventDefault(); document.getElementById('terminal').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); setTimeout(function () { input.focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  })();

  /* ------------------------------------------------------------------
     LIVE CURSORS (optional — needs a Pusher key in <meta name="pusher-key">)
     ------------------------------------------------------------------ */
  (function cursors() {
    var meta = $('meta[name="pusher-key"]'); var key = meta && meta.content.trim();
    if (!key || reduce) return;
    var layer = $('#cursors'), pill = $('#presence'), mine = null, others = {};
    var COLORS = ['#f0603c', '#3ecf8e', '#82aaff', '#ffcb6b', '#c792ea', '#ff8a7a'];
    var s = document.createElement('script'); s.src = 'https://js.pusher.com/8.2.0/pusher.min.js'; s.async = true;
    s.onload = function () {
      var pusher = new window.Pusher(key, { cluster: meta.getAttribute('data-cluster') || 'eu', channelAuthorization: { endpoint: '/api/pusher-auth', transport: 'ajax' } });
      var ch = pusher.subscribe('presence-portfolio');
      function count() { var n = ch.members ? ch.members.count : 1; pill.hidden = n < 2; pill.textContent = t(n + ' people reading this right now', n + ' أشخاص بيقروا الصفحة دلوقتي'); }
      function color(id) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return COLORS[h % COLORS.length]; }
      function cursorEl(id) {
        if (others[id]) return others[id];
        var d = document.createElement('div'); d.className = 'cur';
        d.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="' + color(id) + '" stroke="#0b0d10" stroke-width="1.5"/></svg><span style="background:' + color(id) + '">' + t('visitor', 'زائر') + '</span>';
        layer.appendChild(d); others[id] = d; return d;
      }
      ch.bind('pusher:subscription_succeeded', function (members) { mine = members.me && members.me.id; count(); });
      ch.bind('pusher:member_added', count);
      ch.bind('pusher:member_removed', function (mb) { if (others[mb.id]) { others[mb.id].remove(); delete others[mb.id]; } count(); });
      ch.bind('client-cursor', function (d, meta2) {
        var id = (meta2 && meta2.user_id) || d.id; if (!id || id === mine) return;
        var el = cursorEl(id), docH = document.documentElement.scrollHeight;
        el.dataset.x = d.x; el.dataset.y = d.y; place(el, docH);
      });
      function place(el, docH) { el.style.transform = 'translate(' + (+el.dataset.x * window.innerWidth) + 'px,' + (+el.dataset.y * docH - window.scrollY) + 'px)'; }
      window.addEventListener('scroll', function () { var h = document.documentElement.scrollHeight; Object.keys(others).forEach(function (k) { place(others[k], h); }); }, { passive: true });
      var lastSend = 0;
      window.addEventListener('mousemove', function (e) {
        var now = Date.now(); if (now - lastSend < 90 || !mine) return; lastSend = now;
        ch.trigger('client-cursor', { id: mine, x: +(e.clientX / window.innerWidth).toFixed(4), y: +((e.clientY + window.scrollY) / document.documentElement.scrollHeight).toFixed(4) });
      }, { passive: true });
    };
    document.head.appendChild(s);
  })();
})();

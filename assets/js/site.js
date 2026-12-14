/*  Cranleigh Lodge — site.js
    Vanilla, no build step. Everything degrades: without JS the pages still read
    and every link works. Animations respect prefers-reduced-motion.
*/
(function () {
  'use strict';
  var prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───── MOBILE MENU ───── */
  var burger = document.getElementById('burger');
  var menu   = document.getElementById('mobileMenu');
  var closeBtn = document.getElementById('mobileMenuClose');
  var lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.hidden = false;
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    var first = menu.querySelector('a, button');
    if (first) first.focus();
  }
  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function trapFocus(e) {
    if (menu.hidden) return;
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key !== 'Tab') return;
    var focusables = menu.querySelectorAll('a, button');
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  if (burger && menu) {
    burger.addEventListener('click', openMenu);
    closeBtn && closeBtn.addEventListener('click', closeMenu);
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeMenu();
    });
    document.addEventListener('keydown', trapFocus);
  }

  /* ───── SCROLL-SHRINK HEADER ───── */
  var nav = document.querySelector('.site-nav');
  if (nav) {
    var toggle = function () {
      if (window.scrollY > 60) nav.classList.add('is-condensed');
      else nav.classList.remove('is-condensed');
    };
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  /* ───── HERO ARCH REVEAL ───── */
  /* The lodge photo sits inside a tall round-top arch. As you scroll,
     the arch widens until the image fills the hero. CSS reads --open on .hero. */
  var hero = document.querySelector('.hero');
  var arch = hero && hero.querySelector('.hero-arch');
  if (hero && arch && !prefersReduce) {
    var raf = 0;
    var update = function () {
      raf = 0;
      var rect = hero.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      /* progress 0 at the top of the hero, 1 by the time the hero is
         scrolled ~70% of the way out. Stays 0 before, stays 1 after. */
      var scrolled = Math.max(0, -rect.top);
      var span = Math.max(1, rect.height * 0.7);
      var p = Math.min(1, scrolled / span);
      hero.style.setProperty('--open', p.toFixed(3));
    };
    var onScroll = function () { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ───── INTERSECTION HELPERS ───── */
  var inView = function (el, cb, opts) {
    if (!('IntersectionObserver' in window)) { cb(el); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { cb(e.target); io.unobserve(e.target); }
      });
    }, opts || { threshold: .25 });
    io.observe(el);
  };

  /* ───── FACTS ODOMETER ───── */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (!isFinite(target)) return;
    el.textContent = prefersReduce ? target.toLocaleString('en-GB') : '0';
    if (prefersReduce) return;
    inView(el, function () {
      var start = performance.now();
      var dur = 1400;
      var step = function (t) {
        var k = Math.min(1, (t - start) / dur);
        /* ease-out */
        var eased = 1 - Math.pow(1 - k, 3);
        var v = Math.round(eased * target);
        el.textContent = v.toLocaleString('en-GB');
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });

  /* ───── PRINCIPLES PILLARS DRAW ───── */
  document.querySelectorAll('.principle').forEach(function (el, i) {
    /* set stroke length per path so the draw animates uniformly */
    el.querySelectorAll('.pillar .draw').forEach(function (p) {
      try { var len = p.getTotalLength(); p.style.setProperty('--len', len.toFixed(1)); }
      catch (err) { /* older browsers – let CSS default handle it */ }
    });
    inView(el, function (target) {
      setTimeout(function () { target.classList.add('drawn'); }, i * 150);
    }, { threshold: .3 });
  });

  /* ───── QUOTE READER ───── */
  document.querySelectorAll('.quote blockquote > p').forEach(function (p) {
    /* split the paragraph into clause spans on " " every ~6 words so lines light up */
    if (prefersReduce) return;
    var text = p.textContent.replace(/\s+/g, ' ').trim();
    var words = text.split(' ');
    var chunks = [];
    for (var i = 0; i < words.length; i += 5) chunks.push(words.slice(i, i + 5).join(' '));
    p.innerHTML = chunks.map(function (c) { return '<span class="line">' + c + ' </span>'; }).join('');
    var lines = p.querySelectorAll('.line');
    var band = p.closest('.quote');
    band.classList.add('read-on');
    var light = function () {
      var vhMid = window.innerHeight / 2;
      lines.forEach(function (ln) {
        var r = ln.getBoundingClientRect();
        if (r.top < vhMid + 40) ln.classList.add('lit');
      });
    };
    window.addEventListener('scroll', light, { passive: true });
    light();
  });

  /* ───── CHEQUER WAVE ───── */
  document.querySelectorAll('.chequer-wave').forEach(function (strip) {
    var w = strip.clientWidth || 1440;
    var tiles = Math.ceil(w / 14) + 2;
    var frag = '';
    for (var i = 0; i < tiles; i++) {
      var d = (i * 18) + 'ms';
      frag += '<span style="--d:' + d + '"></span>';
    }
    strip.innerHTML = frag;
    inView(strip, function (target) { target.classList.add('animate'); }, { threshold: .2 });
  });

  /* ───── HORIZONTAL TIMELINE ───── */
  (function () {
    var outer = document.querySelector('.horizline');
    var rail  = document.querySelector('.horizline-rail');
    if (!outer || !rail || prefersReduce) return;
    var mql = window.matchMedia('(max-width: 960px)');
    /* fake-pin: outer container is tall, inner track is sticky,
       inner rail translates based on scroll inside outer. */
    var measure = function () {
      if (mql.matches) { outer.style.height = ''; outer.__distance = 0; return; }
      var railWidth = rail.scrollWidth;
      var viewportWidth = outer.clientWidth;
      var distance = Math.max(0, railWidth - viewportWidth);
      outer.style.height = (window.innerHeight * 0.95 + distance) + 'px';
      outer.__distance = distance;
    };
    var raf = 0;
    var tick = function () {
      raf = 0;
      if (mql.matches) { rail.style.setProperty('--x', '0px'); return; }
      var rect = outer.getBoundingClientRect();
      var distance = outer.__distance || 0;
      var vh = window.innerHeight;
      var span = outer.clientHeight - vh * 0.95;
      var scrolled = Math.max(0, -rect.top);
      var k = Math.min(1, scrolled / Math.max(1, span));
      rail.style.setProperty('--x', (-k * distance).toFixed(1) + 'px');
    };
    var onScroll = function () { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measure(); tick(); });
    measure(); tick();
  })();

  /* ───── JOINING JOURNEY ───── */
  (function () {
    var list = document.querySelector('.journey-steps');
    var rail = document.querySelector('.journey-rail');
    if (!list || !rail) return;
    var steps = list.querySelectorAll('li');
    if (!steps.length) return;
    if (prefersReduce) {
      steps.forEach(function (s) { s.classList.add('on'); });
      rail.style.setProperty('--progress', '100%');
      return;
    }
    var seen = 0;
    steps.forEach(function (s, i) {
      inView(s, function () {
        s.classList.add('on');
        seen = Math.max(seen, i + 1);
        var pct = Math.round((seen / steps.length) * 100);
        rail.style.setProperty('--progress', pct + '%');
      }, { threshold: .55 });
    });
  })();

  /* ───── FREEMASONRY TOC ───── */
  (function () {
    var toc = document.getElementById('toc');
    var doc = document.getElementById('doc');
    if (!toc || !doc) return;
    var secs = [].slice.call(doc.querySelectorAll(':scope > section'));
    var btns = secs.map(function (sec, i) {
      sec.id = 'fm-' + i;
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.textContent = sec.querySelector('h2').textContent;
      b.addEventListener('click', function () { sec.scrollIntoView({ behavior: prefersReduce ? 'auto' : 'smooth', block: 'start' }); });
      li.appendChild(b); toc.appendChild(li); return b;
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) btns.forEach(function (b, i) { b.classList.toggle('on', secs[i] === e.target); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      secs.forEach(function (s) { io.observe(s); });
    }
  })();

  /* ───── CONTACT FORM ───── */
  (function () {
    var form = document.getElementById('contactForm');
    if (!form) return;

    /* set this to the Formspree/Web3Forms endpoint when provisioned */
    var ENDPOINT = null; /* TODO(lodge): paste the form endpoint here, e.g.
                          'https://formspree.io/f/xxxxxxxx' or
                          'https://api.web3forms.com/submit'. Until it's set,
                          the form falls back to opening the visitor's mail app. */

    var status = document.getElementById('formStatus');
    var fields = {
      name:    form.querySelector('[name="name"]'),
      email:   form.querySelector('[name="email"]'),
      phone:   form.querySelector('[name="phone"]'),
      subject: form.querySelector('[name="subject"]'),
      message: form.querySelector('[name="message"]'),
      consent: form.querySelector('[name="consent"]'),
      honey:   form.querySelector('[name="_gotcha"]')
    };

    function setBad(el, bad) { if (!el) return; var f = el.closest('.field') || el.closest('.consent'); if (f) f.classList.toggle('bad', !!bad); }
    function emailOk(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); }

    /* validate on blur */
    [fields.name, fields.email, fields.phone, fields.message].forEach(function (el) {
      if (!el) return;
      el.addEventListener('blur', function () {
        var v = el.value.trim();
        if (el === fields.name)    setBad(el, !v);
        if (el === fields.email)   setBad(el, !emailOk(v));
        if (el === fields.message) setBad(el, false);
      });
      el.addEventListener('input', function () { setBad(el, false); });
    });

    function showStatus(msg, isErr) {
      if (!status) return;
      status.textContent = msg;
      status.classList.toggle('err', !!isErr);
      status.classList.add('show');
      status.focus();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name    = (fields.name    && fields.name.value.trim())    || '';
      var email   = (fields.email   && fields.email.value.trim())   || '';
      var phone   = (fields.phone   && fields.phone.value.trim())   || '';
      var subject = (fields.subject && fields.subject.value)         || 'General enquiry';
      var message = (fields.message && fields.message.value.trim()) || '';
      var consent = !!(fields.consent && fields.consent.checked);
      var honey   = (fields.honey   && fields.honey.value)           || '';

      var bad = null;
      if (!name)         { setBad(fields.name, true);    if (!bad) bad = fields.name; }
      if (!emailOk(email)) { setBad(fields.email, true); if (!bad) bad = fields.email; }
      if (!consent)      { setBad(fields.consent, true); if (!bad) bad = fields.consent; }
      if (bad) { bad.focus(); return; }

      /* honeypot — silently succeed */
      if (honey) { showStatus('Thank you — a member of the lodge will be in touch within a few days.'); return; }

      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…'; }

      var done = function (ok) {
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Send enquiry'; }
        if (ok) {
          form.reset();
          showStatus('Thank you — a member of the lodge will be in touch within a few days.');
        } else {
          showStatus(
            'Something went wrong sending the message. Please try again, or write to us at info@cranleighmasons.org.uk.',
            true
          );
        }
      };

      if (ENDPOINT) {
        var data = new FormData(form);
        data.set('_subject', 'Website enquiry — ' + subject);
        fetch(ENDPOINT, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
          .then(function (r) { done(r.ok); })
          .catch(function () { done(false); });
      } else {
        /* no endpoint configured — open mail app as fallback */
        var body = 'Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + phone +
                   '\nInterest: ' + subject + '\n\n' + message;
        window.location.href = 'mailto:info@cranleighmasons.org.uk?subject=' +
          encodeURIComponent('Enquiry from the Cranleigh Lodge website — ' + subject) +
          '&body=' + encodeURIComponent(body);
        showStatus('Your email app should open with the message ready to send. If nothing opened, please email info@cranleighmasons.org.uk directly.');
      }
    });
  })();

  /* ───── OLD HASH URL REDIRECT ───── */
  /* Visitors landing on /#/freemasonry etc. move to the real page. */
  (function () {
    if (!/^\/$|\/index\.html$/.test(location.pathname)) return;
    var m = location.hash.match(/^#\/?(\w[\w-]*)/);
    if (!m) return;
    var map = {
      home: '/',
      freemasonry: '/freemasonry/',
      lodge: '/lodge/',
      faqs: '/faqs/',
      contact: '/contact/'
    };
    var to = map[m[1]];
    if (to && to !== location.pathname) location.replace(to);
  })();

  /* ───── SMOOTH SKIP LINK ───── */
  var skip = document.querySelector('.skip');
  if (skip) skip.addEventListener('click', function (e) {
    e.preventDefault();
    var main = document.getElementById('main');
    if (main) { main.focus(); main.scrollIntoView(); }
  });
})();

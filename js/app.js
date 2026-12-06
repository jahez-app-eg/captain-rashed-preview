/* ============================================================
   CAPTAIN RASHED — app.js
   Intro (approved, preserved) · i18n · reveals · sliders · lightbox
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const eio = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = x => 1 - Math.pow(1 - x, 3);
  const eoi = x => x * x * (3 - 2 * x);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noIntro = new URLSearchParams(location.search).has('nointro') || reduce;

  /* ---------------- i18n ---------------- */
  let LANG = 'ar';
  try { LANG = localStorage.getItem('rs-lang') || 'ar'; } catch (e) { LANG = 'ar'; }
  if (!CONTENT[LANG]) LANG = 'ar';

  function t(key) {
    return key.split('.').reduce((o, k) => (o == null ? o : o[k]), CONTENT[LANG]);
  }

  function applyLang(lang) {
    LANG = CONTENT[lang] ? lang : 'ar';
    const c = CONTENT[LANG];
    const html = document.documentElement;
    html.lang = LANG;
    html.dir = c.dir;

    $$('[data-i18n]').forEach(el => {
      const v = t(el.getAttribute('data-i18n'));
      if (typeof v === 'string') el.textContent = v;
    });

    document.title = LANG === 'ar'
      ? 'الكابتن راشد سعيد | مدرب شخصي معتمد — Captain Rashed Said'
      : 'Captain Rashed Said | NASM Certified Personal Trainer';

    const lb = $('#langBtn');
    lb.querySelector('.lg-on').textContent = LANG === 'ar' ? 'EN' : 'AR';
    lb.querySelector('.lg-off').textContent = LANG === 'ar' ? 'AR' : 'EN';
    lb.setAttribute('aria-label', LANG === 'ar' ? 'Switch to English' : 'التبديل للعربية');

    renderLists();
    try { localStorage.setItem('rs-lang', LANG); } catch (e) { /* private mode */ }
  }

  /* ---------------- lists ---------------- */
  function renderLists() {
    const c = CONTENT[LANG];

    // method steps
    const steps = $('#steps');
    steps.innerHTML = c.steps.map(s => `
      <li class="step rv">
        <span class="step-n" dir="ltr">${s.n}</span>
        <div class="step-b"><h3>${s.t}</h3><p>${s.d}</p></div>
      </li>`).join('');

    // programs
    $('#programCards').innerHTML = c.programList.map((p, i) => `
      <article class="card rv" style="--i:${i}">
        <span class="card-n" dir="ltr">${p.n}</span>
        <h3>${p.t}</h3>
        <p>${p.d}</p>
        <a class="card-link" href="${WA}?text=${encodeURIComponent(c.programs.ask + ' — ' + p.t)}" target="_blank" rel="noopener">
          <span>${c.programs.ask}</span><i class="arr" aria-hidden="true"></i>
        </a>
      </article>`).join('');

    // packages
    $('#packCards').innerHTML = c.packList.map((p, i) => `
      <article class="pack rv ${p.featured ? 'feat' : ''}" style="--i:${i}">
        <div class="pack-top">
          <span class="pack-tag">${p.tag}</span>
          ${p.featured ? '<span class="pack-star" aria-hidden="true">★</span>' : ''}
        </div>
        <h3>${p.name}</h3>
        <p class="pack-d">${p.d}</p>
        <ul class="pack-list">${p.items.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="pack-foot">
          <span class="pack-price">${c.packages.onRequest}</span>
          <a class="btn btn-line" href="${WA_PACK(p.name)}" target="_blank" rel="noopener">${c.packages.ask}</a>
        </div>
      </article>`).join('');

    // result shots
    $('#shots').innerHTML = c.results.shots.map((s, i) => `
      <button class="shot rv" type="button" data-src="${s.src}" data-cap="${s.cap}" style="--i:${i}">
        <img src="${s.src}" alt="${s.cap}" loading="lazy" width="800" height="1000">
        <span class="shot-cap">${s.cap}</span>
      </button>`).join('');

    // reviews
    $('#revTrack').innerHTML = c.reviews.items.map((r, i) => `
      <figure class="rev" data-src="${r.src}" data-cap="${r.cap}" style="--i:${i}">
        <div class="rev-img"><img src="${r.src}" alt="${r.cap}" loading="lazy" width="800" height="1000"></div>
        <figcaption>${r.cap}</figcaption>
      </figure>`).join('');

    // faq
    $('#acc').innerHTML = c.faq.items.map((f, i) => `
      <div class="acc-item">
        <button class="acc-q" type="button" aria-expanded="false" aria-controls="a${i}" id="q${i}">
          <span>${f.q}</span><i aria-hidden="true"></i>
        </button>
        <div class="acc-a" id="a${i}" role="region" aria-labelledby="q${i}"><div><p>${f.a}</p></div></div>
      </div>`).join('');

    // socials
    $('#socials').innerHTML = SOCIALS.map(s => `
      <a class="soc" href="${s.href}" target="_blank" rel="noopener">
        <span class="soc-l">${s.label}</span><span class="soc-h" dir="ltr">${s.handle}</span><i class="arr" aria-hidden="true"></i>
      </a>`).join('');

    bindDynamic();
    observeAll();
  }

  /* ---------------- reveals ---------------- */
  let io = null;
  function observeAll() {
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    }
    $$('.rv, .rv-img, .step').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
  }

  /* ---------------- before / after ---------------- */
  function initCmp() {
    const cmp = $('#cmp'), before = $('#cmpBefore'), handle = $('#cmpHandle');
    if (!cmp) return;
    let p = 50, dragging = false;
    const set = v => {
      p = clamp(v, 0, 100);
      cmp.style.setProperty('--p', p + '%');
      before.style.clipPath = `inset(0 0 0 ${100 - p}%)`;
      handle.style.left = p + '%';
      cmp.setAttribute('aria-valuenow', Math.round(p));
    };
    set(50);
    const fromEvent = e => {
      const r = cmp.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      const raw = (x / r.width) * 100;
      return document.documentElement.dir === 'rtl' ? 100 - raw : raw;
    };
    const down = e => { dragging = true; cmp.classList.add('drag'); set(fromEvent(e)); e.preventDefault(); };
    const move = e => { if (dragging) set(fromEvent(e)); };
    const up = () => { dragging = false; cmp.classList.remove('drag'); };

    cmp.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    cmp.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        set(p + (e.key === 'ArrowRight' ? 5 : -5));
      }
    });
  }

  /* ---------------- lightbox ---------------- */
  function initLb() {
    const lb = $('#lb'), img = $('#lbImg'), x = $('#lbX');
    let lastFocus = null;
    const open = (src, alt) => {
      lastFocus = document.activeElement;
      img.src = src; img.alt = alt || '';
      lb.hidden = false;
      document.documentElement.classList.add('lb-open');
      x.focus();
    };
    const close = () => {
      lb.hidden = true;
      document.documentElement.classList.remove('lb-open');
      if (lastFocus) lastFocus.focus();
    };
    x.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
    window.__openLb = open;
  }

  /* ---------------- reviews carousel ---------------- */
  function initCarousel() {
    const track = $('#revTrack');
    if (!track) return;
    const step = () => {
      const card = track.querySelector('.rev');
      return card ? card.getBoundingClientRect().width + 20 : 320;
    };
    const dir = () => (document.documentElement.dir === 'rtl' ? -1 : 1);
    $('#revPrev').addEventListener('click', () => track.scrollBy({ left: -step() * dir(), behavior: 'smooth' }));
    $('#revNext').addEventListener('click', () => track.scrollBy({ left: step() * dir(), behavior: 'smooth' }));

    // pointer drag (desktop); touch uses native scrolling
    let down = false, sx = 0, sl = 0, moved = false;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return;
      down = true; moved = false; sx = e.clientX; sl = track.scrollLeft;
      track.classList.add('grab');
    });
    track.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = sl - dx;
    });
    const end = () => { down = false; track.classList.remove('grab'); };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointerleave', end);
    track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ---------------- dynamic bindings ---------------- */
  function bindDynamic() {
    $$('#shots .shot').forEach(b => b.addEventListener('click', () => window.__openLb(b.dataset.src, b.dataset.cap)));
    $$('#revTrack .rev').forEach(f => f.addEventListener('click', () => window.__openLb(f.dataset.src, f.dataset.cap)));
    $$('.acc-q').forEach(q => {
      q.addEventListener('click', () => {
        const item = q.parentElement;
        const open = item.classList.contains('open');
        $$('.acc-item').forEach(i => { i.classList.remove('open'); i.querySelector('.acc-q').setAttribute('aria-expanded', 'false'); });
        if (!open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
      });
    });
  }

  /* ---------------- header / nav ---------------- */
  function initNav() {
    const hdr = $('#hdr');
    const onScroll = () => hdr.classList.toggle('solid', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const menu = $('#mnav'), btn = $('#menuBtn');
    const close = () => { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 320); };
    btn.addEventListener('click', () => {
      const open = menu.classList.contains('open');
      if (open) { close(); return; }
      menu.hidden = false;
      requestAnimationFrame(() => { menu.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); });
    });
    $$('#mnav a').forEach(a => a.addEventListener('click', close));
    window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    // active section
    const links = $$('.dnav a');
    const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && secs.length) {
      const so = new IntersectionObserver(es => {
        es.forEach(en => {
          if (!en.isIntersecting) return;
          links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + en.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach(s => so.observe(s));
    }
  }

  /* ---------------- INTRO (approved timeline) ---------------- */
  function initIntro() {
    const intro = $('#intro');
    if (noIntro) { finishIntro(true); return; }

    const mark = $('#inMark'), wrap = $('#inWrap');
    const sq = $('#sq'), tR = $('#tR'), tS = $('#tS'), bar = $('#bar');
    const nameEl = $('#inName'), tagEl = $('#inTag'), grid = $('#inGrid'), glow = $('#inGlow');

    // COACH RASHED letters
    'COACH RASHED'.split('').forEach(ch => {
      const s = document.createElement('span');
      if (ch === ' ') { s.className = 'sp'; s.innerHTML = '&nbsp;'; }
      else { s.className = 'c'; s.innerHTML = '<b>' + ch + '</b>'; }
      nameEl.appendChild(s);
    });
    const letters = $$('.c b', nameEl);

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const D = 2.9;

      function frame(now) {
        const t = Math.min(D, (now - t0) / 1000);
        grid.style.opacity = (eoi(seg(t, 0, .5)) * .9).toFixed(3);
        glow.style.opacity = (eoi(seg(t, 0, .7)) * (.6 + .4 * eoi(seg(t, .35, 1.15)))).toFixed(3);

        sq.style.strokeDashoffset = String(1 - eio(seg(t, .35, .95)));
        [tR, tS].forEach((el, i) => {
          const bb = el.getBBox();
          const L = 2 * (bb.width + bb.height);
          el.style.strokeDasharray = L;
          el.style.strokeDashoffset = L * (1 - eio(seg(t, .75 + i * .15, 1.1 + i * .15)));
        });
        const fl = eoi(seg(t, 1.1, 1.35));
        tR.style.fillOpacity = fl; tS.style.fillOpacity = fl;
        const bw = 60 * eio(seg(t, 1.15, 1.4));
        bar.setAttribute('x', 120 - bw); bar.setAttribute('width', bw);

        letters.forEach((b, i) => {
          const k = eio(seg(t, 1.0 + i * .045, 1.45 + i * .045));
          b.style.transform = `translateY(${(1 - k) * 100}%)`;
        });
        tagEl.style.opacity = eoi(seg(t, 1.6, 1.95)).toFixed(3);

        if (t < D) requestAnimationFrame(frame);
        else land();
      }
      requestAnimationFrame(frame);
    };

    function land() {
      const from = mark.getBoundingClientRect();
      const brandSvg = $('#brand svg').getBoundingClientRect();
      const dx = (brandSvg.left + brandSvg.width / 2) - (from.left + from.width / 2);
      const dy = (brandSvg.top + brandSvg.height / 2) - (from.top + from.height / 2);
      const sc = brandSvg.width / from.width;

      nameEl.style.transition = 'opacity .35s ease';
      tagEl.style.transition = 'opacity .3s ease';
      nameEl.style.opacity = '0';
      tagEl.style.opacity = '0';

      mark.style.transformOrigin = '50% 50%';
      mark.style.transition = 'transform .95s cubic-bezier(.22,.7,.28,1)';
      mark.style.transform = `translate(${dx}px,${dy}px) scale(${sc})`;

      intro.classList.add('lift');
      setTimeout(() => finishIntro(false), 980);
    }

    function finishIntro(instant) {
      document.body.classList.add('ready');
      document.documentElement.classList.remove('intro-lock');
      if (instant) { intro.remove(); return; }
      intro.style.transition = 'opacity .25s ease';
      intro.style.opacity = '0';
      setTimeout(() => intro.remove(), 260);
    }

    $('#skip').addEventListener('click', () => {
      const el = $('#intro');
      if (!el) return;
      el.remove();
      document.body.classList.add('ready');
      document.documentElement.classList.remove('intro-lock');
    });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    else window.addEventListener('load', start);
    setTimeout(start, 1200); // never let a slow font hold the page
  }

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    $('#year').textContent = new Date().getFullYear();
    applyLang(LANG);
    initNav();
    initCmp();
    initLb();
    initCarousel();
    $('#langBtn').addEventListener('click', () => applyLang(LANG === 'ar' ? 'en' : 'ar'));
    $('#certBtn').addEventListener('click', () => window.__openLb('img/cert.webp', 'NASM certificate'));
    initIntro();
    observeAll();
    window.addEventListener('load', observeAll);
  });
})();

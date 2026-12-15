/* Motion layer for the portfolio. Adds video, parallax and scroll reveals
   without touching app.js. Waits for React to render, then enhances. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var started = false;

  function ready() {
    return document.querySelector('.hero .hero-image') && document.getElementById('contact');
  }

  function start() {
    if (started) return;
    started = true;
    init();
  }

  if (ready()) {
    start();
  } else {
    var mo = new MutationObserver(function () {
      if (ready()) { mo.disconnect(); start(); }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  function init() {
    if (reduce) return; // CSS also disables loops/entrances for this setting
    document.body.classList.add('motion-on');
    addVideo(document.querySelector('.hero'), 'hero-video');
    addVideo(document.getElementById('contact'), 'contact-video');
    progressBar();
    reveals();
    if (finePointer) parallax();
  }

  /* ---- Ambient video: plays only while visible ---- */
  var videoObserver = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.05 }) : null;

  function addVideo(parent, cls) {
    if (!parent) return;
    var v = document.createElement('video');
    v.className = cls;
    v.muted = true; v.defaultMuted = true;
    v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.preload = 'metadata';
    v.poster = 'assets/ambient-poster.jpg';
    v.src = 'assets/ambient-loop.mp4';
    v.addEventListener('error', function () { v.remove(); });
    parent.insertBefore(v, parent.firstChild);
    if (videoObserver) videoObserver.observe(v);
  }

  /* ---- Scroll progress bar ---- */
  function progressBar() {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', h > 0 ? Math.min(1, window.scrollY / h).toFixed(4) : 0);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---- Scroll reveals ---- */
  function reveals() {
    if (!('IntersectionObserver' in window)) return;

    var sections = document.querySelectorAll('.section-shell');
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('m-sec-in'); secIO.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    sections.forEach(function (s) { s.classList.add('m-sec'); secIO.observe(s); });

    var singles = ['.section-heading', '.about-primary', '.about-details .career-interest', '.about-details .inline-link',
      '.experience-card', '.skills-content .section-description', '.projects-content .section-description',
      '.contact-top', '.social-section', '.footer'];
    var staggered = ['.about-strengths li', '.experience-responsibilities li', '.experience-skills li',
      '.skill-groups .skill-group', '.certificates-content .certificate-card', '.projects-grid .project-card',
      '.contact-details .contact-card', '.social-links .social-card'];

    var rvIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add('m-rv-in');
        rvIO.unobserve(el);
        // hand control back to the original hover transitions afterwards
        setTimeout(function () {
          el.classList.remove('m-rv', 'm-rv-in');
          el.style.removeProperty('--d');
        }, 1800 + (parseInt(el.style.getPropertyValue('--d'), 10) || 0));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    function prep(el, delay) {
      el.classList.add('m-rv');
      el.style.setProperty('--d', delay + 'ms');
      rvIO.observe(el);
    }
    singles.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) { prep(el, 0); });
    });
    staggered.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el, i) { prep(el, Math.min(i, 7) * 90); });
    });
  }

  /* ---- Hero pointer parallax + spotlight ---- */
  function parallax() {
    var hero = document.querySelector('.hero');
    var img = document.querySelector('.hero .hero-image');
    var head = document.querySelector('.hero .hero-heading');
    if (!hero || !img) return;
    var raf = 0, ex = 0, ey = 0;

    function apply() {
      raf = 0;
      var r = hero.getBoundingClientRect();
      var x = (ex - r.left) / r.width, y = (ey - r.top) / r.height;
      hero.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      hero.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      img.style.setProperty('--px', ((x - 0.5) * -20).toFixed(1) + 'px');
      img.style.setProperty('--py', ((y - 0.5) * -12).toFixed(1) + 'px');
      if (head) {
        head.style.setProperty('--hx', ((x - 0.5) * 14).toFixed(1) + 'px');
        head.style.setProperty('--hy', ((y - 0.5) * 8).toFixed(1) + 'px');
      }
    }
    hero.addEventListener('pointermove', function (e) {
      ex = e.clientX; ey = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    hero.addEventListener('pointerleave', function () {
      ['--mx', '--my'].forEach(function (k) { hero.style.removeProperty(k); });
      ['--px', '--py'].forEach(function (k) { img.style.removeProperty(k); });
      if (head) ['--hx', '--hy'].forEach(function (k) { head.style.removeProperty(k); });
    });
  }
})();

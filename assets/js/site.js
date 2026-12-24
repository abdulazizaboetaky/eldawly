/* الدولى — motion layer. Vanilla, no dependencies. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;

  /* entrance */
  window.addEventListener('load', function () { document.body.classList.add('is-loaded'); });
  setTimeout(function () { document.body.classList.add('is-loaded'); }, 900);

  /* header + progress */
  var head = document.querySelector('.head');
  var bar = document.querySelector('.progress');
  var fab = document.querySelector('.fab');
  function onScrollChrome() {
    var y = window.scrollY || doc.scrollTop;
    if (head) head.classList.toggle('is-solid', y > 30);
    if (fab) fab.classList.toggle('is-on', y > 520);
    if (bar) {
      var h = doc.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }

  /* nav */
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.drawer a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* hero parallax */
  var heroImg = document.querySelector('.hero__bg img');
  var hero = document.querySelector('.hero');

  /* stage: travelling plate */
  var stage = document.querySelector('.stage');
  var plateImgs = stage ? Array.prototype.slice.call(stage.querySelectorAll('.plate__media img')) : [];
  var chapters = stage ? Array.prototype.slice.call(stage.querySelectorAll('.chapter')) : [];
  var plateMeta = stage ? stage.querySelector('.plate__meta b') : null;

  /* rail */
  var rail = document.querySelector('.rail');
  var track = rail ? rail.querySelector('.rail__track') : null;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function frame() {
    var y = window.scrollY || doc.scrollTop;
    var vh = window.innerHeight;

    if (heroImg && hero && !reduce) {
      var hp = clamp(y / vh, 0, 1);
      heroImg.style.transform = 'scale(' + (1.12 + hp * 0.06) + ') translateY(' + (hp * 40) + 'px)';
    }

    if (stage && chapters.length) {
      var rect = stage.getBoundingClientRect();
      var total = stage.offsetHeight - vh;
      var p = clamp(-rect.top / (total > 0 ? total : 1), 0, 0.9999);
      var idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      plateImgs.forEach(function (img, i) { img.classList.toggle('is-on', i === idx); });
      if (plateMeta) plateMeta.textContent = '0' + (idx + 1);
      chapters.forEach(function (c, i) {
        var cr = c.getBoundingClientRect();
        var vis = clamp(1 - Math.abs((cr.top + cr.height / 2) - vh / 2) / (vh * 0.9), 0, 1);
        c.style.opacity = 0.4 + vis * 0.6;
      });
    }

    if (rail && track && window.innerWidth > 760 && !reduce) {
      var r = rail.getBoundingClientRect();
      var max = track.scrollWidth - window.innerWidth + 40;
      var rp = clamp(-r.top / (rail.offsetHeight - vh || 1), 0, 1);
      track.style.transform = 'translateX(' + (rp * Math.max(max, 0)) + 'px)';
    }
    onScrollChrome();
  }

  var ticking = false;
  function requestFrame() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { frame(); ticking = false; });
  }
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);
  frame();

  /* reveal */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
  setTimeout(function () {
    items.forEach(function (el) {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
  }, 1500);

  /* WhatsApp enquiry form */
  var PHONE = '201010719529';
  document.querySelectorAll('form[data-wa]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      var name = (d.get('name') || '').toString().trim();
      var type = (d.get('type') || '').toString().trim();
      var place = (d.get('place') || '').toString().trim();
      var msg = (d.get('msg') || '').toString().trim();
      var lines = ['السلام عليكم، أنا ' + (name || '') + '.'];
      if (type) lines.push('النشاط: ' + type + (place ? ' — ' + place : '') + '.');
      if (msg) lines.push(msg);
      lines.push('(واصل من موقع الدولى لتجهيزات المطاعم والفنادق)');
      var url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  });
})();

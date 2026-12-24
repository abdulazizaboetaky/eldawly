/* الدولى — معاينة: حركة بطيئة مربوطة بالسكرول */
(function () {
  var doc = document.documentElement;
  var bar = document.querySelector('.bar');
  var figs = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var steps = [].slice.call(document.querySelectorAll('.step'));
  var stepImgs = [].slice.call(document.querySelectorAll('[data-step-img]'));
  var stepsBody = document.querySelector('.steps__body');

  /* header */
  function chrome() {
    var y = window.scrollY || doc.scrollTop;
    if (bar) bar.classList.toggle('is-solid', y > 24);
  }

  /* parallax — صغير وبطيء، مش استعراض */
  function parallax() {
    var vh = window.innerHeight;
    figs.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var k = parseFloat(el.getAttribute('data-parallax')) || 0.05;
      var mid = r.top + r.height / 2 - vh / 2;
      var img = el.querySelector('img');
      if (img) img.style.transform = 'translate3d(0,' + (-mid * k).toFixed(1) + 'px,0) scale(1.04)';
    });
  }

  /* stages: أي مرحلة واقفة في نص الشاشة هي اللي ظاهرة */
  function stage() {
    if (!steps.length) return;
    var vh = window.innerHeight;
    var best = 0, bestD = 1e9;
    steps.forEach(function (li, i) {
      var r = li.getBoundingClientRect();
      var d = Math.abs((r.top + r.height / 2) - vh * 0.52);
      if (d < bestD) { bestD = d; best = i; }
    });
    steps.forEach(function (li, i) { li.classList.toggle('is-on', i === best); });
    stepImgs.forEach(function (img, i) { img.classList.toggle('is-on', i === best); });
  }

  var ticking = false;
  function frame() {
    chrome(); parallax(); stage(); ticking = false;
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* reveal بتتابع */
  var items = [].slice.call(document.querySelectorAll('.hero__text > *, .hero__fig, .facts > div, .steps__head > *, .steps__list > li, .closing > *'));
  items.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var sibs = [].slice.call(el.parentNode.children).filter(function (n) { return n.classList.contains('reveal'); });
        var i = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = Math.min(i * 90, 450) + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  frame();
})();

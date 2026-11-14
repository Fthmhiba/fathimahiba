/* Portfolio interactions — progressive enhancement.
   Everything degrades gracefully: no JS or reduced motion = full content,
   no effects. All effects use transform/opacity only. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var els = Array.from(document.querySelectorAll('.project, .timeline-item, .stack-card, .marquee'));
    if (!els.length) return;
    els.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
    /* Safety: reveal everything after 2.5s no matter what. */
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add('in'); });
    }, 2500);
  }

  /* ---------- Typewriter kicker ---------- */
  function initTypewriter() {
    var el = document.querySelector('.type');
    if (!el) return;
    if (reduced) return;
    var text = el.getAttribute('data-text');
    el.textContent = '';
    var i = 0;
    (function type() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(type, 26);
      } else {
        el.classList.add('done');
      }
    })();
  }

  /* ---------- Scroll progress bar ---------- */
  function initProgress() {
    var bar = document.querySelector('.progress');
    if (!bar || reduced) return;
    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? doc.scrollTop / max : 0) + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Header: hide on scroll down, show on scroll up ---------- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header || reduced) return;
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 320 && y > lastY) header.classList.add('header--hidden');
      else header.classList.remove('header--hidden');
      lastY = y;
    }, { passive: true });
  }

  /* ---------- Count-up stat ---------- */
  function initCount() {
    var els = document.querySelectorAll('.count');
    if (!els.length) return;
    function animate(el) {
      if (reduced) return;
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start = null;
      var dur = 900;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      el.textContent = '0' + suffix;
      requestAnimationFrame(step);
    }
    if (reduced || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animate(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3D tilt on project shots ---------- */
  function initTilt() {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var cards = document.querySelectorAll('.project-shot');
    cards.forEach(function (card) {
      var raf = null;
      card.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = 'rotateX(' + (-py * 6) + 'deg) rotateY(' + (px * 8) + 'deg)';
        });
      });
      card.addEventListener('pointerleave', function () {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        card.style.transform = '';
      });
    });
  }

  /* ---------- Custom cursor: dot + trailing ring ---------- */
  function initCursor() {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var html = document.documentElement;
    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    var ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    html.classList.add('cursor-on');

    var x = -100, y = -100;   /* pointer target */
    var rx = -100, ry = -100; /* ring position (lerped) */
    var scale = 1, cs = 1;    /* ring scale target / current */
    var dScale = 1, cds = 1;   /* dot scale target / current */

    document.addEventListener('pointermove', function (e) {
      x = e.clientX;
      y = e.clientY;
      if (rx < -50) { rx = x; ry = y; }
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      dot.classList.add('cursor-hidden');
      ring.classList.add('cursor-hidden');
    });
    document.addEventListener('mouseenter', function () {
      dot.classList.remove('cursor-hidden');
      ring.classList.remove('cursor-hidden');
    });

    /* interactive elements grow the ring, shrink the dot */
    document.addEventListener('pointerover', function (e) {
      var hit = e.target.closest && e.target.closest('a, button, .project-shot, .status-pill');
      var active = !!hit;
      ring.classList.toggle('is-active', active);
      scale = active ? 1.7 : 1;
      dScale = active ? 0.4 : 1;
    }, { passive: true });

    (function loop() {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      cs += (scale - cs) * 0.18;
      cds += (dScale - cds) * 0.25;
      dot.style.transform = 'translate3d(' + (x - 4) + 'px,' + (y - 4) + 'px,0) scale(' + cds + ')';
      ring.style.transform = 'translate3d(' + (rx - 19) + 'px,' + (ry - 19) + 'px,0) scale(' + cs + ')';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Magnetic primary buttons ---------- */
  function initMagnetic() {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        var y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        btn.style.transform = 'translate(' + (x * 5) + 'px, ' + (y * 4 - 2) + 'px)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transform = '';
      });
    });
  }

  initReveal();
  initTypewriter();
  initProgress();
  initHeader();
  initCount();
  initTilt();
  initMagnetic();
  initCursor();
})();

/**
 * portfolio-custom.js
 * Mohanraj S – Full Stack Developer Portfolio
 * Chennai, Tamil Nadu, India
 */

(function () {
  'use strict';

  /* ===== PRELOADER ===== */
  var preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('preloaded');
        setTimeout(function () {
          preloader.style.display = 'none';
        }, 800);
      }, 500);
    });
  }

  /* ===== TYPED ANIMATION ===== */
  var titles = [
    'Senior Angular Developer',
    'Full Stack Product Engineer',
    'Micro Frontend Architect',
    'Laravel & PHP Developer',
    'Android TV & Ionic Developer',
    'CI/CD & SaaS Builder'
  ];
  var typedEl = document.getElementById('typedTitle');
  if (typedEl) {
    var tIdx = 0, cIdx = 0, deleting = false;
    function type() {
      var cur = titles[tIdx];
      typedEl.textContent = deleting
        ? cur.substring(0, cIdx - 1)
        : cur.substring(0, cIdx + 1);
      deleting ? cIdx-- : cIdx++;

      var delay = deleting ? 55 : 95;
      if (!deleting && cIdx === cur.length) { delay = 2200; deleting = true; }
      else if (deleting && cIdx === 0)      { deleting = false; tIdx = (tIdx + 1) % titles.length; delay = 400; }
      setTimeout(type, delay);
    }
    setTimeout(type, 1400);
  }

  /* ===== PARTICLE CANVAS ===== */
  var canvas = document.getElementById('particle-canvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var pts  = [];
    var N    = 55;

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function Pt() {
      this.x  = rnd(0, canvas.width);
      this.y  = rnd(0, canvas.height);
      this.r  = rnd(1, 2.5);
      this.dx = rnd(-0.35, 0.35);
      this.dy = rnd(-0.35, 0.35);
      this.a  = rnd(0.25, 0.75);
    }
    Pt.prototype.tick = function () {
      this.x += this.dx; this.y += this.dy;
      if (this.x < 0 || this.x > canvas.width)  this.dx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.dy *= -1;
    };
    Pt.prototype.draw = function () {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,180,0,' + this.a + ')';
      ctx.fill();
    };

    for (var i = 0; i < N; i++) pts.push(new Pt());

    function lines() {
      for (var a = 0; a < pts.length; a++) {
        for (var b = a + 1; b < pts.length; b++) {
          var d = Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(pts[a].x, pts[a].y);
            ctx.lineTo(pts[b].x, pts[b].y);
            ctx.strokeStyle = 'rgba(255,180,0,' + (0.13 * (1 - d / 115)) + ')';
            ctx.lineWidth   = 0.7;
            ctx.stroke();
          }
        }
      }
    }

    (function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(function (p) { p.tick(); p.draw(); });
      lines();
      requestAnimationFrame(loop);
    })();
  }

  /* ===== DARK / LIGHT MODE ===== */
  var themeBtn = document.getElementById('themeToggle');
  var dark = !document.body.classList.contains('light');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      dark = !dark;
      document.body.classList.toggle('dark',  dark);
      document.body.classList.toggle('light', !dark);
      themeBtn.innerHTML = dark
        ? '<i class="fa fa-moon-o"></i>'
        : '<i class="fa fa-sun-o"></i>';
    });
  }

  /* ===== SKILL TAB SWITCHING (4 tabs) ===== */
  var tabBtns = document.querySelectorAll('.skill-tab-btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var id = 'tab-' + btn.getAttribute('data-tab');
      document.querySelectorAll('.skill-tab-content').forEach(function (c) {
        c.classList.remove('active');
      });
      var target = document.getElementById(id);
      if (target) {
        target.classList.add('active');
        animateBars(target);
      }
    });
  });

  function animateBars(container) {
    var fills = container.querySelectorAll('.skill-fill');
    fills.forEach(function (f) {
      f.style.width = '0%';
      setTimeout(function () {
        f.style.width = (f.getAttribute('data-width') || 0) + '%';
      }, 60);
    });
  }

  /* ===== PROJECT FILTER ===== */
  var filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      document.querySelectorAll('.project-item').forEach(function (item) {
        var cats = item.getAttribute('data-category') || '';
        var show = f === 'all' || cats.indexOf(f) !== -1;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  /* ===== CONTACT FORM — Netlify Forms AJAX submit ===== */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn    = form.querySelector('.send-btn');
      var span   = btn ? btn.querySelector('.button-text') : null;
      var msgEl  = form.querySelector('.output_message');
      var orig   = span ? span.textContent : '';

      if (span) { span.textContent = 'Sending…'; btn.disabled = true; }
      if (msgEl) { msgEl.textContent = ''; }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      })
        .then(function (res) {
          if (!res.ok) { throw new Error('HTTP ' + res.status); }
          if (msgEl) { msgEl.style.color = '#2ecc71'; msgEl.textContent = 'Message sent successfully!'; }
          form.reset();
        })
        .catch(function () {
          if (msgEl) { msgEl.style.color = '#e74c3c'; msgEl.textContent = 'Something went wrong. Please try again.'; }
        })
        .finally(function () {
          if (span) { span.textContent = orig; }
          if (btn) { btn.disabled = false; }
        });
    });
  }

  /* ===== INIT skill bars on page load (first tab visible) ===== */
  function initActiveBars() {
    var active = document.querySelector('.skill-tab-content.active');
    if (active) animateBars(active);
  }
  setTimeout(initActiveBars, 900);

})();

/**
 * menu-mohan.js
 * Extended navigation controller for 7-page portfolio
 * Mohanraj S – Full Stack Developer
 */

var desktop_nav = document.getElementById('desktop-nav');
var mobile_nav  = document.getElementById('mobile-nav');
var link_about  = document.getElementById('link-about');
var link_contact = document.getElementById('link-contact');

(function () {

  var pages = [].slice.call(document.querySelectorAll('.pages > .page'));
  var currentPage = 0;
  var indexPage   = 0;

  var revealerOpts = {
    nmbLayers: 3,
    bgcolor:   ['#eee', '#ffb400', '#eee'],
    effect:    'anim--effect-3',
    onStart: function (dir) {
      classie.add(pages[currentPage], 'page--animate-' + dir);
    },
    onEnd: function () {
      /* reset previously active page classes */
    }
  };

  var revealer = new Revealer(revealerOpts);

  /* ---- helpers ---- */
  function getDirection() {
    if (document.body.classList.contains('animation-top'))              return 'top';
    if (document.body.classList.contains('animation-bottom'))           return 'bottom';
    if (document.body.classList.contains('animation-right'))            return 'right';
    if (document.body.classList.contains('animation-left'))             return 'left';
    if (document.body.classList.contains('animation-cornertopleft'))    return 'cornertopleft';
    if (document.body.classList.contains('animation-cornertopright'))   return 'cornertopright';
    if (document.body.classList.contains('animation-cornerbottomleft')) return 'cornerbottomleft';
    if (document.body.classList.contains('animation-cornerbottomright'))return 'cornerbottomright';
    return 'top';
  }

  function reveal(dir) {
    revealer.reveal(dir, 750, function () {
      classie.remove(pages[currentPage], 'page--current');
      currentPage = indexPage;
      classie.add(pages[indexPage], 'page--current');
      /* scroll new page to top */
      pages[indexPage].scrollTop = 0;
      /* trigger page-specific animations */
      setTimeout(function () { onPageEnter(pages[indexPage]); }, 120);
    });
  }

  function go(idx) {
    if (idx === currentPage) return;
    indexPage = idx;
    updateNav(idx);
    reveal(getDirection());
  }

  function updateNav(idx) {
    var dEls = document.querySelectorAll('.desktop-nav-element');
    var mEls = document.querySelectorAll('.mobile-nav-element');
    dEls.forEach(function (el) { el.classList.remove('active'); });
    mEls.forEach(function (el) { el.classList.remove('active'); });
    if (dEls[idx]) dEls[idx].classList.add('active');
    if (mEls[idx]) mEls[idx].classList.add('active');
  }

  /* ---- desktop nav ---- */
  desktop_nav.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (!li) return;
    var idx = Array.from(li.closest('ul').children).indexOf(li);
    go(idx);
  });

  /* ---- mobile menu toggle (hamburger) ---- */
  var trigger = document.getElementById('trigger-mobile');
  if (trigger) {
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('aria-label', 'Toggle navigation menu');
    var toggleMenu = function (force) {
      var open = typeof force === 'boolean' ? force : !trigger.classList.contains('show-menu');
      trigger.classList.toggle('show-menu', open);
      mobile_nav.classList.toggle('hide-list', open);
      document.body.classList.toggle('menu-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    trigger.addEventListener('click', function () { toggleMenu(); });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); }
    });
  }

  /* close mobile menu with Escape or when resized to desktop */
  document.addEventListener('keyup', function (e) {
    if (e.key === 'Escape' && trigger) { document.body.classList.remove('menu-open'); trigger.classList.remove('show-menu'); mobile_nav.classList.remove('hide-list'); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 992 && trigger) { document.body.classList.remove('menu-open'); trigger.classList.remove('show-menu'); mobile_nav.classList.remove('hide-list'); }
  });

  /* ---- mobile nav ---- */
  mobile_nav.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (!li) return;
    var idx = Array.from(li.closest('ul').children).indexOf(li);
    go(idx);

    setTimeout(function () {
      var trigger = document.getElementById('trigger-mobile');
      if (trigger) trigger.classList.remove('show-menu');
      mobile_nav.classList.remove('hide-list');
      document.body.classList.remove('menu-open');
    }, 500);

    if (li.classList.contains('home-link')) {
      setTimeout(function () { document.body.classList.add('home-page'); }, 500);
    } else {
      setTimeout(function () { document.body.classList.remove('home-page'); }, 500);
    }
  });

  /* ---- "About Me" button on home ---- */
  if (link_about) {
    link_about.addEventListener('click', function () {
      go(1); /* About = index 1 */
      setTimeout(function () { document.body.classList.remove('home-page'); }, 500);
    });
  }

  /* ---- "Contact Me" button on about ---- */
  if (link_contact) {
    link_contact.addEventListener('click', function () {
      go(6); /* Contact = index 6 */
    });
  }

  /* ---- page-enter animations ---- */
  function onPageEnter(pageEl) {
    /* animate skill bars */
    pageEl.querySelectorAll('.skill-fill').forEach(function (f) {
      f.style.width = '0%';
      setTimeout(function () {
        f.style.width = (f.getAttribute('data-width') || 0) + '%';
      }, 60);
    });

    /* animate counters */
    pageEl.querySelectorAll('.counter-num').forEach(function (el) {
      countUp(el);
    });
  }

  function countUp(el) {
    var target   = parseInt(el.getAttribute('data-target')) || 0;
    var duration = 1400;
    var step     = target / (duration / 16);
    var val      = 0;
    var t = setInterval(function () {
      val += step;
      if (val >= target) { val = target; clearInterval(t); }
      el.textContent = Math.floor(val);
    }, 16);
  }

  /* ---- boot: home stat counters ---- */
  setTimeout(function () {
    document.querySelectorAll('.stat-num').forEach(function (el) {
      countUp(el);
    });
  }, 1100);

})();

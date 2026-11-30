// Small helpers: mobile menu, image lightbox, footer year.
(function () {
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Photo popup: opens any project photo, with previous/next within the same project
  var box = document.getElementById('lightbox');
  var boxImg = document.getElementById('lightbox-img');
  var closeBtn = document.getElementById('lightbox-close');
  var group = [], index = 0, lastFocus = null;

  if (box) {
    var prev = document.createElement('button');
    prev.className = 'lb-nav lb-prev'; prev.type = 'button'; prev.setAttribute('aria-label', 'Previous photo'); prev.innerHTML = '&#8249;';
    var next = document.createElement('button');
    next.className = 'lb-nav lb-next'; next.type = 'button'; next.setAttribute('aria-label', 'Next photo'); next.innerHTML = '&#8250;';
    var cap = document.createElement('p');
    cap.className = 'lb-caption';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Project photo');
    box.appendChild(prev); box.appendChild(next); box.appendChild(cap);

    var show = function (i) {
      index = (i + group.length) % group.length;
      var shot = group[index];
      var img = shot.querySelector('img');
      var project = shot.closest('.project');
      var title = project ? project.querySelector('h3') : null;
      boxImg.src = shot.getAttribute('data-full') || (img && img.src);
      boxImg.alt = img ? img.alt : '';
      cap.innerHTML = '';
      cap.appendChild(document.createTextNode(title ? title.textContent : (img ? img.alt : '')));
      if (group.length > 1) {
        var n = document.createElement('span');
        n.textContent = (index + 1) + ' / ' + group.length;
        cap.appendChild(n);
      }
      prev.hidden = next.hidden = group.length < 2;
    };

    var open = function (shot) {
      var wrap = shot.closest('.shots');
      group = wrap ? Array.prototype.slice.call(wrap.querySelectorAll('.shot')) : [shot];
      lastFocus = shot;
      show(group.indexOf(shot));
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    var close = function () {
      box.hidden = true;
      boxImg.src = '';
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };

    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.setAttribute('type', 'button');
      shot.setAttribute('aria-label', 'Open photo: ' + ((shot.querySelector('img') || {}).alt || 'project photo'));
      shot.addEventListener('click', function () { open(shot); });
    });

    prev.addEventListener('click', function (e) { e.stopPropagation(); show(index - 1); });
    next.addEventListener('click', function (e) { e.stopPropagation(); show(index + 1); });
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box || e.target === cap) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && group.length > 1) show(index - 1);
      else if (e.key === 'ArrowRight' && group.length > 1) show(index + 1);
    });

    // swipe on phones
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null || group.length < 2) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Scroll effects: progress bar, back-to-top, active nav link, section accent
  document.documentElement.classList.add('js');
  var bar = document.getElementById('progress');
  var toTop = document.getElementById('to-top');
  var ticking = false;
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.setProperty('--p', max > 0 ? (h.scrollTop / max).toFixed(4) : 0);
    if (toTop) toTop.classList.toggle('show', h.scrollTop > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -15% 0px' });
    document.querySelectorAll('.block').forEach(function (s) { reveal.observe(s); });

    var links = {};
    document.querySelectorAll('.nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var a = links[e.target.id];
        if (!a) return;
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          a.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  } else {
    document.querySelectorAll('.block').forEach(function (s) { s.classList.add('in'); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

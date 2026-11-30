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

  var box = document.getElementById('lightbox');
  var boxImg = document.getElementById('lightbox-img');
  var closeBtn = document.getElementById('lightbox-close');

  function close() {
    box.hidden = true;
    boxImg.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.shot').forEach(function (shot) {
    shot.addEventListener('click', function () {
      var img = shot.querySelector('img');
      boxImg.src = shot.getAttribute('data-full');
      boxImg.alt = img ? img.alt : '';
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  if (box) {
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

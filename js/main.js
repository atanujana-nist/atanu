/* ==========================================================================
   ATANU JANA — Portfolio interactions
   ========================================================================== */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Theme toggle ---------------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("aj-theme");
  // Light "drafting paper" theme is the default aesthetic; only switch to
  // dark if the visitor previously chose it themselves.
  if (savedTheme === "dark") root.setAttribute("data-theme", "dark");

  themeBtn?.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    root.setAttribute("data-theme", isDark ? "light" : "dark");
    localStorage.setItem("aj-theme", isDark ? "light" : "dark");
  });

  /* ---------------- Nav: scroll state + mobile menu ---------------- */
  const nav = document.getElementById("site-nav");
  const navLinksWrap = document.getElementById("nav-links");
  const navToggle = document.getElementById("nav-toggle");

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 12);
    const progress = document.getElementById("scroll-progress");
    const h = document.documentElement;
    const scrolled = (h.scrollTop || document.body.scrollTop);
    const height = h.scrollHeight - h.clientHeight;
    if (progress) progress.style.width = (height > 0 ? (scrolled / height) * 100 : 0) + "%";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navToggle?.addEventListener("click", () => {
    const open = navLinksWrap.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });

  document.querySelectorAll('#nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      navLinksWrap.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
      if (navToggle) navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });

  /* Active link tracking via IntersectionObserver */
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll("#nav-links a");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  sections.forEach(s => sectionObserver.observe(s));

  /* ---------------- Scroll reveals ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced) {
    revealEls.forEach(el => el.classList.add("in"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---------------- Animated counters ---------------- */
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals")) : 0;
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    };
    if (prefersReduced) el.textContent = target.toFixed(decimals);
    else requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------------- Instrument gauges ---------------- */
  const gauges = document.querySelectorAll(".gauge-arc");
  const circumference = 2 * Math.PI * 27;
  const gaugeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = parseFloat(entry.target.getAttribute("data-pct")) || 0;
        entry.target.style.strokeDasharray = circumference;
        entry.target.style.strokeDashoffset = circumference * (1 - pct);
        gaugeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  gauges.forEach(g => gaugeObserver.observe(g));

  /* ---------------- Signal-trace divider draw ---------------- */
  document.querySelectorAll(".signal-path").forEach((path) => {
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (hasGSAP && !prefersReduced) {
            gsap.to(path, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out" });
          } else {
            path.style.transition = "stroke-dashoffset 1.2s ease-out";
            path.style.strokeDashoffset = 0;
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    io.observe(path);
  });

  /* ---------------- Hero schematic draw-in ---------------- */
  document.querySelectorAll(".hero-schematic .sch-trace").forEach((path, i) => {
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    if (hasGSAP && !prefersReduced) {
      gsap.to(path, { strokeDashoffset: 0, duration: 2.2, ease: "power2.out", delay: 0.3 + i * 0.2 });
    } else {
      path.style.transition = "stroke-dashoffset 1.8s ease-out";
      requestAnimationFrame(() => { path.style.strokeDashoffset = 0; });
    }
  });

  /* ---------------- Hero portrait ring rotation (GSAP) ---------------- */
  if (hasGSAP && !prefersReduced) {
    gsap.to(".trace-ring .ring-a", { rotation: 360, transformOrigin: "50% 50%", duration: 40, repeat: -1, ease: "none" });
    gsap.to(".trace-ring .ring-b", { rotation: -360, transformOrigin: "50% 50%", duration: 55, repeat: -1, ease: "none" });

    gsap.from(".hero-kicker, .hero h1, .hero-role, .hero p.lede, .hero-actions, .hero-contact", {
      opacity: 0, y: 24, duration: 0.9, stagger: 0.09, ease: "power2.out", delay: 0.15
    });
    gsap.from(".hero-portrait", { opacity: 0, scale: 0.9, duration: 1, ease: "power2.out", delay: 0.3 });
  }

  /* ---------------- Typewriter roles ---------------- */
  const roles = ["Semiconductor Devices", "Embedded Systems", "IoT & Edge AI", "Machine Learning", "Nanotechnology"];
  const roleEl = document.getElementById("typewriter");
  if (roleEl) {
    let ri = 0, ci = 0, deleting = false;
    const tick = () => {
      const phrase = roles[ri];
      ci = deleting ? ci - 1 : ci + 1;
      roleEl.textContent = phrase.substring(0, ci);
      let speed = deleting ? 45 : 85;
      if (!deleting && ci === phrase.length) { speed = 1400; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; speed = 400; }
      setTimeout(tick, speed);
    };
    tick();
  }

  /* ---------------- Lightbox ---------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  document.querySelectorAll("[data-lightbox]").forEach(btn => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      lightboxImg.src = img.getAttribute("data-full") || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  const closeLightbox = () => { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); };
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  /* ---------------- Toast ---------------- */
  function showToast(msg, type = "success") {
    const toast = document.getElementById("toast");
    const icon = toast.querySelector("i");
    const msgEl = document.getElementById("toast-msg");
    icon.className = type === "success" ? "fa-solid fa-circle-check" : "fa-solid fa-circle-exclamation";
    toast.className = "toast " + type;
    msgEl.textContent = msg;
    requestAnimationFrame(() => toast.classList.add("show"));
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  /* ---------------- AI-style inquiry -> mailto ---------------- */
  const inquiryBtn = document.getElementById("ai-inquiry-btn");
  inquiryBtn?.addEventListener("click", () => {
    const textarea = document.getElementById("problem-textarea");
    const text = textarea.value.trim();
    if (!text) { showToast("Please describe your problem first.", "error"); textarea.focus(); return; }
    const original = inquiryBtn.innerHTML;
    inquiryBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Preparing…';
    setTimeout(() => {
      const subject = encodeURIComponent("Engineering Solution Inquiry");
      const body = encodeURIComponent(text);
      window.location.href = `mailto:atanu.jana.ece.2023@nist.edu?subject=${subject}&body=${body}`;
      inquiryBtn.innerHTML = original;
      textarea.value = "";
      showToast("Redirecting to your email client…");
    }, 900);
  });

  /* ---------------- Text-to-speech ---------------- */
  document.querySelectorAll(".tts-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const text = document.getElementById(targetId)?.textContent || "";
      if (!("speechSynthesis" in window)) { showToast("Speech synthesis not supported in this browser.", "error"); return; }
      if (btn.classList.contains("active")) {
        window.speechSynthesis.cancel();
        btn.classList.remove("active");
        btn.querySelector("i").className = "fa-solid fa-volume-high";
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95; utter.pitch = 1;
      document.querySelectorAll(".tts-btn.active").forEach(b => { b.classList.remove("active"); b.querySelector("i").className = "fa-solid fa-volume-high"; });
      btn.classList.add("active");
      btn.querySelector("i").className = "fa-solid fa-stop";
      utter.onend = () => { btn.classList.remove("active"); btn.querySelector("i").className = "fa-solid fa-volume-high"; };
      window.speechSynthesis.speak(utter);
    });
  });

  /* ---------------- Cursor spotlight on cards ---------------- */
  if (!prefersReduced && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".proj-card, .resume-block, .testi-card, .role-card, .ai-panel").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });

    /* Magnetic primary buttons */
    document.querySelectorAll(".btn-primary").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.28;
        const y = (e.clientY - r.top - r.height / 2) * 0.5;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- GSAP project card + timeline stagger ---------------- */
  if (hasGSAP && window.ScrollTrigger && !prefersReduced) {
    gsap.utils.toArray(".gsap-stagger").forEach((group) => {
      gsap.from(group.children, {
        opacity: 0, y: 30, duration: 0.7, ease: "power2.out", stagger: 0.08,
        scrollTrigger: { trigger: group, start: "top 85%" }
      });
    });
  }
})();

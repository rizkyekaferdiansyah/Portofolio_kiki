/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO SCRIPT — Rizky Eka Ferdiansyah
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── CURSOR GLOW ──────────────────────────────────────────────── */
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();

/* ── NAV: SCROLL CLASS & ACTIVE LINK ─────────────────────────── */
(function initNav() {
  const nav      = document.getElementById('nav');
  const burger   = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  const links    = navLinks.querySelectorAll('.nav__link');

  // Sticky style on scroll
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Burger toggle
  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Active link on scroll using IntersectionObserver
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const active = navLinks.querySelector(`a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(s => sectionObserver.observe(s));
})();

/* ── REVEAL ON SCROLL ─────────────────────────────────────────── */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger children within the same parent
          const siblings = entry.target.closest('.container')
            ? Array.from(entry.target.closest('.container').querySelectorAll('.reveal:not(.visible)'))
            : [];
          const delay = siblings.indexOf(entry.target) * 80;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, Math.min(delay, 400));

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
})();

/* ── SKILL BAR ANIMATION ─────────────────────────────────────── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-card__fill');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = el.getAttribute('data-w') || '0';
          el.style.width = target + '%';
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  fills.forEach(el => observer.observe(el));
})();

/* ── CONTACT FORM ─────────────────────────────────────────────── */
(function initForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;

 
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/meaoorbv';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    note.className = 'form__note';
    note.textContent = '';

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    // Validasi
    if (!name || !email || !message) {
      note.textContent = 'Harap isi semua kolom.';
      note.classList.add('error');
      return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      note.textContent = 'Format email tidak valid.';
      note.classList.add('error');
      return;
    }

    // Loading state
    const btn     = form.querySelector('.btn');
    const btnText = btn.querySelector('.btn-text');
    btn.disabled      = true;
    btnText.textContent = 'Mengirim…';

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (res.ok) {
        note.textContent = '✅ Pesan terkirim! Saya akan segera membalas.';
        form.reset();
      } else {
        // Formspree error detail
        const errMsg = data?.errors?.map(e => e.message).join(', ') || 'Gagal mengirim pesan.';
        note.textContent = `❌ ${errMsg}`;
        note.classList.add('error');
      }
    } catch (err) {
      note.textContent = '❌ Koneksi gagal. Coba lagi beberapa saat.';
      note.classList.add('error');
    } finally {
      btn.disabled      = false;
      btnText.textContent = 'Kirim Pesan';
    }
  });
})();

/* ── SMOOTH SECTION TRANSITION (extra flair) ──────────────────── */
(function initSectionGlow() {
  // Assign subtle ambient colors to alternating sections
  const sections = document.querySelectorAll('.section');
  const colors = [
    'rgba(124, 58, 237, 0.03)',
    'rgba(6, 182, 212, 0.03)',
  ];
  sections.forEach((s, i) => {
    s.style.background = s.style.background || (i % 2 === 0 ? '' : colors[i % colors.length]);
  });
})();

'use strict';

/* ── NAV: scroll class + active link ────────────────────────── */
(function initNav() {
  const nav      = document.getElementById('nav');
  const burger   = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  const links    = navLinks.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  const sections = document.querySelectorAll('section[id]');
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const a = navLinks.querySelector(`a[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' }).observe
    ? sections.forEach(s => {
        new IntersectionObserver((entries) => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              links.forEach(l => l.classList.remove('active'));
              const a = navLinks.querySelector(`a[href="#${e.target.id}"]`);
              if (a) a.classList.add('active');
            }
          });
        }, { rootMargin: '-40% 0px -55% 0px' }).observe(s);
      })
    : null;
})();

/* ── REVEAL ON SCROLL ────────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const parent = entry.target.closest('.container') || document.body;
        const siblings = Array.from(parent.querySelectorAll('.reveal:not(.visible)'));
        const delay = Math.min(siblings.indexOf(entry.target) * 70, 350);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
})();

/* ── EXPERIENCE TABS ─────────────────────────────────────────── */
(function initExpTabs() {
  const tabs   = document.querySelectorAll('.exp__tab');
  const panels = document.querySelectorAll('.exp__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('exp__tab--active'));
      tab.classList.add('exp__tab--active');

      panels.forEach(panel => {
        const isTarget = panel.id === `tab-${target}`;
        panel.classList.toggle('exp__panel--hidden', !isTarget);

        // Re-trigger reveal animations for newly visible panel
        if (isTarget) {
          panel.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 70);
          });
        }
      });
    });
  });

  // Trigger reveals for default visible panel
  document.querySelectorAll('#tab-tech .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 70 + 100);
  });
})();

/* ── CONTACT FORM ─────────────────────────────────────────────── */
(function initForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;

  // ⚠️  Ganti URL di bawah dengan endpoint Formspree kamu
  // 1. Daftar gratis di https://formspree.io
  // 2. Buat form baru → salin endpoint
  // 3. Tempel di sini
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/GANTI_DENGAN_ID_KAMU';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    note.className = 'form__note';
    note.textContent = '';

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      note.textContent = 'Harap isi semua kolom.';
      note.classList.add('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = 'Format email tidak valid.';
      note.classList.add('error');
      return;
    }

    const btn     = form.querySelector('.btn');
    const btnText = btn.querySelector('.btn-text');
    btn.disabled        = true;
    btnText.textContent = 'Mengirim…';

    try {
      const res  = await fetch(FORMSPREE_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();

      if (res.ok) {
        note.textContent = '✅ Pesan terkirim! Saya akan segera membalas.';
        form.reset();
      } else {
        const msg = data?.errors?.map(e => e.message).join(', ') || 'Gagal mengirim.';
        note.textContent = `❌ ${msg}`;
        note.classList.add('error');
      }
    } catch {
      note.textContent = '❌ Koneksi gagal. Coba lagi beberapa saat.';
      note.classList.add('error');
    } finally {
      btn.disabled        = false;
      btnText.textContent = 'Kirim Pesan';
    }
  });
})();

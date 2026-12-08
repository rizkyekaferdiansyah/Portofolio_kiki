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

/* ── CERTIFICATES ─────────────────────────────────────────────── */
(function initCertificates() {
  if (typeof CERTIFICATES === 'undefined') return;

  const grid      = document.getElementById('certGrid');
  const filtersEl = document.getElementById('certFilters');
  const emptyEl   = document.getElementById('certEmpty');
  const modal     = document.getElementById('certModal');
  const backdrop  = document.getElementById('certModalBackdrop');
  const closeBtn  = document.getElementById('certModalClose');
  if (!grid || !filtersEl) return;

  // ── Helper: detect PDF ─────────────────────────────────────── //
  function isPdf(path) {
    return typeof path === 'string' && path.toLowerCase().endsWith('.pdf');
  }

  // ── Type badge inline style ────────────────────────────────── //
  const TYPE_STYLE = {
    'Kompetensi':   { bg: '#0C1A30', color: '#60A5FA', border: '#1A3050' },
    'Kepengurusan': { bg: '#001A15', color: '#34D399', border: '#003028' },
    'Kepanitiaan':  { bg: '#2A1200', color: '#FB923C', border: '#4A2000' },
    'Keanggotaan':  { bg: '#1A0F2E', color: '#A78BFA', border: '#2D1550' },
    'Penghargaan':  { bg: '#2A1A00', color: '#FCD34D', border: '#4A3000' },
  };

  function typeBadgeStyle(type) {
    const s = TYPE_STYLE[type] || { bg: 'var(--bg-chip)', color: 'var(--txt-chip)', border: 'var(--border)' };
    return `background:${s.bg};color:${s.color};border:1px solid ${s.border};`;
  }

  // ── pdf.js loader (lazy, singleton) ───────────────────────── //
  let pdfjsLib = null;
  async function getPdfjsLib() {
    if (pdfjsLib) return pdfjsLib;
    const mod = await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs');
    mod.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';
    pdfjsLib = mod;
    return pdfjsLib;
  }

  // ── PDF page-1 → cached data URL ──────────────────────────── //
  const pdfPreviewCache = new Map();
  async function getCachedPreview(pdfPath) {
    if (pdfPreviewCache.has(pdfPath)) return pdfPreviewCache.get(pdfPath);
    const lib      = await getPdfjsLib();
    const doc      = await lib.getDocument(pdfPath).promise;
    const page     = await doc.getPage(1);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas   = document.createElement('canvas');
    canvas.width   = viewport.width;
    canvas.height  = viewport.height;
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    const url = canvas.toDataURL('image/png');
    pdfPreviewCache.set(pdfPath, url);
    return url;
  }

  // ── Build filters ──────────────────────────────────────────── //
  const categories = ['Semua', ...new Set(CERTIFICATES.map(c => c.category))];
  let activeFilter = 'Semua';

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className   = 'cert-filter' + (cat === 'Semua' ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeFilter = cat;
      document.querySelectorAll('.cert-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGrid();
    });
    filtersEl.appendChild(btn);
  });

  // ── Render grid ────────────────────────────────────────────── //
  function renderGrid() {
    const filtered = activeFilter === 'Semua'
      ? CERTIFICATES
      : CERTIFICATES.filter(c => c.category === activeFilter);

    grid.innerHTML = '';
    if (filtered.length === 0) { emptyEl.hidden = false; return; }
    emptyEl.hidden = true;

    filtered.forEach((cert, i) => {
      const card      = document.createElement('article');
      const fileIsPdf = isPdf(cert.file);

      card.className = 'cert-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Lihat sertifikat: ${cert.title}`);
      card.style.animationDelay = `${i * 60}ms`;

      const thumbHtml = cert.file
        ? fileIsPdf
          ? `<div class="cert-card__thumb-placeholder cert-card__pdf-preview" data-pdf="${cert.file}">
               <span class="cert-pdf-spinner"></span>
             </div>`
          : `<img src="${cert.file}" alt="${cert.title}" loading="lazy" />`
        : `<div class="cert-card__thumb-placeholder">📜</div>`;

      // Extra info (role / org / period)
      const extraRows = [
        cert.role         && `<span class="cert-extra cert-extra--role">${cert.role}</span>`,
        cert.organization && `<span class="cert-extra cert-extra--org">📌 ${cert.organization}</span>`,
        cert.period       && `<span class="cert-extra cert-extra--period">🗓 ${cert.period}</span>`,
      ].filter(Boolean).join('');

      card.innerHTML = `
        <div class="cert-card__thumb">
          ${thumbHtml}
          <div class="cert-card__thumb-overlay">
            <span>${fileIsPdf ? 'Lihat PDF' : 'Klik untuk lihat'}</span>
          </div>
          ${fileIsPdf ? '<span class="cert-card__pdf-badge">PDF</span>' : ''}
          ${cert.type ? `<span class="cert-card__type-badge" style="${typeBadgeStyle(cert.type)}">${cert.type}</span>` : ''}
        </div>
        <div class="cert-card__body">
          <div class="cert-card__meta">
            <span class="cert-card__category">${cert.category}</span>
            <span class="cert-card__date">${cert.date}</span>
          </div>
          <h3 class="cert-card__title">${cert.title}</h3>
          <p  class="cert-card__issuer">${cert.issuer}</p>
          ${extraRows ? `<div class="cert-card__extras">${extraRows}</div>` : ''}
          <p  class="cert-card__desc">${cert.description}</p>
          ${cert.credentialUrl ? `<span class="cert-card__cred-badge">🔗 Tersedia kredensial</span>` : ''}
        </div>
      `;

      if (fileIsPdf) {
        const ph = card.querySelector('.cert-card__pdf-preview');
        getCachedPreview(cert.file).then(dataUrl => {
          const img   = document.createElement('img');
          img.src     = dataUrl;
          img.alt     = cert.title;
          img.loading = 'lazy';
          ph.replaceWith(img);
        }).catch(() => {
          ph.innerHTML       = '📄';
          ph.style.fontSize  = '2.5rem';
        });
      }

      card.addEventListener('click',   () => openModal(cert));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') openModal(cert);
      });
      grid.appendChild(card);
    });
  }

  // ── Modal ──────────────────────────────────────────────────── //
  const imgWrap    = document.getElementById('certModalImgWrap');
  const modalImg   = document.getElementById('certModalImg');
  const pdfWrap    = document.getElementById('certModalPdfWrap');
  const pdfCanvas  = document.getElementById('certModalPdfCanvas');
  const pdfLoading = document.getElementById('certModalPdfLoading');
  const credBtn    = document.getElementById('certModalCred');
  const pdfBtn     = document.getElementById('certModalPdfBtn');

  async function openModal(cert) {
    document.getElementById('certModalCategory').textContent = cert.category;
    document.getElementById('certModalDate').textContent     = cert.date;
    document.getElementById('certModalTitle').textContent    = cert.title;
    document.getElementById('certModalIssuer').textContent   = cert.issuer;
    document.getElementById('certModalDesc').textContent     = cert.description;

    // Type badge
    const typeBadgeEl = document.getElementById('certModalType');
    if (typeBadgeEl) {
      if (cert.type) {
        typeBadgeEl.textContent = cert.type;
        typeBadgeEl.setAttribute('style', typeBadgeStyle(cert.type));
        typeBadgeEl.hidden = false;
      } else {
        typeBadgeEl.hidden = true;
      }
    }

    // Detail rows: role / organization / period
    const detailEl = document.getElementById('certModalDetail');
    if (detailEl) {
      const rows = [
        cert.role         && `<div class="modal-detail-row"><span class="modal-detail-key">Peran</span><span class="modal-detail-val">${cert.role}</span></div>`,
        cert.organization && `<div class="modal-detail-row"><span class="modal-detail-key">Organisasi / Event</span><span class="modal-detail-val">${cert.organization}</span></div>`,
        cert.period       && `<div class="modal-detail-row"><span class="modal-detail-key">Periode</span><span class="modal-detail-val">${cert.period}</span></div>`,
      ].filter(Boolean).join('');
      detailEl.innerHTML = rows;
      detailEl.hidden    = !rows;
    }

    // Credential button
    credBtn.hidden = !cert.credentialUrl;
    if (cert.credentialUrl) credBtn.href = cert.credentialUrl;

    if (isPdf(cert.file)) {
      imgWrap.hidden = true;
      pdfWrap.hidden = false;
      pdfBtn.href    = cert.file;
      pdfBtn.hidden  = false;

      pdfCanvas.getContext('2d').clearRect(0, 0, pdfCanvas.width, pdfCanvas.height);
      pdfLoading.hidden       = false;
      pdfCanvas.style.display = 'none';

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();

      try {
        const lib      = await getPdfjsLib();
        const doc      = await lib.getDocument(cert.file).promise;
        const page     = await doc.getPage(1);
        const desired  = Math.min(pdfWrap.clientWidth || 400, 600);
        const scale    = desired / page.getViewport({ scale: 1 }).width;
        const viewport = page.getViewport({ scale });

        pdfCanvas.width  = viewport.width;
        pdfCanvas.height = viewport.height;
        await page.render({ canvasContext: pdfCanvas.getContext('2d'), viewport }).promise;

        pdfLoading.hidden       = true;
        pdfCanvas.style.display = 'block';
      } catch {
        pdfLoading.innerHTML = '<span style="color:var(--txt-muted);font-size:.85rem">Gagal memuat PDF. Gunakan tombol di bawah.</span>';
        pdfLoading.hidden    = false;
      }
    } else {
      pdfWrap.hidden = true;
      pdfBtn.hidden  = true;
      imgWrap.hidden = false;
      modalImg.src   = cert.file || '';
      modalImg.alt   = cert.title;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    modalImg.src = '';
    pdfCanvas.getContext('2d').clearRect(0, 0, pdfCanvas.width, pdfCanvas.height);
  }

  backdrop.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  renderGrid();
})();

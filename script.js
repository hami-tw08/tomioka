/* ===== Utilities ===== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ===== Mobile nav ===== */
(() => {
  const btn = $('.nav-toggle');
  const nav = $('#siteNav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });

  // close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('is-open')) return;
    const inside = nav.contains(e.target) || btn.contains(e.target);
    if (!inside) {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ===== Hero slider ===== */
(() => {
  const hero = $('[data-hero]');
  if (!hero) return;

  const slides = $$('.hero-slide', hero);
  if (slides.length <= 1) return;

  let i = 0;
  const intervalMs = 4500;

  const show = (idx) => {
    slides.forEach((s, n) => s.classList.toggle('is-active', n === idx));
  };

  // apply image var -> actual background image (optional)
  slides.forEach((s) => {
    const style = s.getAttribute('style') || '';
    const match = style.match(/--bg:\s*url\(['"]?(.+?)['"]?\)/);
    if (match && match[1]) {
      s.style.backgroundImage =
        `linear-gradient(135deg, rgba(11,15,20,.14), rgba(11,15,20,.82)), url('${match[1]}')`;
      s.style.backgroundSize = 'cover';
      s.style.backgroundPosition = 'center';
    }
  });

  show(i);
  setInterval(() => {
    i = (i + 1) % slides.length;
    show(i);
  }, intervalMs);
})();

/* ===== Reveal on scroll ===== */
(() => {
  const targets = $$('[data-reveal]');
  if (!targets.length) return;

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-shown');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 });

  targets.forEach(t => io.observe(t));
})();

/* ===== Spots filter ===== */
(() => {
  const chips = $$('[data-filter]');
  const cards = $$('.spot[data-category]');
  if (!chips.length || !cards.length) return;

  const setActive = (btn) => {
    chips.forEach(c => c.classList.toggle('is-active', c === btn));
  };

  const apply = (key) => {
    cards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const show = (key === 'all') || (cat === key);
      card.classList.toggle('is-hidden', !show);
    });
  };

  chips.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-filter');
      setActive(btn);
      apply(key);
    });
  });
})();

/* ===== Copy to clipboard ===== */
(() => {
  const buttons = $$('[data-copy]');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const sel = btn.getAttribute('data-copy');
      const el = sel ? $(sel) : null;
      const text = el ? el.textContent.trim() : '';
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'コピーしました';
        setTimeout(() => (btn.textContent = orig), 1100);
      } catch {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
    });
  });
})();

/* ===== Open status sample (demo) ===== */
(() => {
  const el = $('[data-open-status]');
  if (!el) return;

  // Demo: weekdays open / weekends open. Replace with real logic or CMS.
  const now = new Date();
  const day = now.getDay(); // 0 Sun ... 6 Sat
  const isOpen = true; // サンプルなので常に営業にしている
  el.textContent = isOpen ? '営業中' : '休業';
})();

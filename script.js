/* ════════════════════════════════════════
   InEng — script.js (надёжная версия)
════════════════════════════════════════ */

// ── Custom Cursor ──────────────────────
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function animFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animFollower);
  })();
}

// ── Header scroll ─────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Burger menu ───────────────────────
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  const spans  = burger.querySelectorAll('span');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

document.querySelectorAll('.nav__link').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => s.style.transform = '');
  });
});

// ── Smooth scroll ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 76, behavior: 'smooth' });
  });
});

// ── Scroll Reveal (надёжная версия) ───
// Все элементы видимы по умолчанию.
// JS добавляет анимацию только если браузер поддерживает IntersectionObserver.
function initReveal() {
  const targets = document.querySelectorAll(
    '.feature, .pcard, .pricecard, .rcard, .stp, .cinfo, ' +
    '.about__visual, .about__content, .programs__head, ' +
    '.prices__head, .reviews__head, .steps__head, ' +
    '.trustbar__inner, .contacts__form-wrap, .contacts__info, ' +
    '.hero__stats, .prices__gift'
  );

  if (!('IntersectionObserver' in window)) return; // показываем без анимации

  targets.forEach(el => {
    el.classList.add('will-reveal');
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      // Найти индекс среди siblings с той же анимацией
      const siblings = [...(entry.target.parentElement?.children || [])].filter(
        c => c.classList.contains('will-reveal') && !c.classList.contains('revealed')
      );
      const idx = siblings.indexOf(entry.target);
      const delay = Math.max(0, idx) * 70;

      setTimeout(() => {
        entry.target.classList.add('revealed');
        entry.target.classList.remove('will-reveal');
      }, delay);

      io.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => io.observe(el));
}
initReveal();

// ── Contact form ──────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = form.querySelector('.cform__btn');
    const orig = btn.textContent;
    btn.textContent = '✓ Заявка принята!';
    btn.style.background = '#059669';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3500);
  });
}

// ── Stats counter ─────────────────────
const statEls = document.querySelectorAll('.hero__stat-n');

function countUp(el) {
  const original = el.textContent.trim();
  const numMatch = original.match(/[\d\s]+/);
  if (!numMatch) return;
  const num = parseInt(numMatch[0].replace(/\s/g, ''), 10);
  if (isNaN(num) || num === 0) return;

  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(num * eased);

    // Reconstruct display string
    el.textContent = original.replace(/[\d\s]+/, () => {
      if (num >= 1000) {
        return (current / 1000).toFixed(0) + ' ';
      }
      return current + '';
    });

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = original; // restore exact
    }
  }
  requestAnimationFrame(tick);
}

if ('IntersectionObserver' in window) {
  const statIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target); statIO.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  statEls.forEach(s => statIO.observe(s));
}

// ── Hero photo parallax ───────────────
const heroPhoto = document.querySelector('.hero__photo');
if (heroPhoto) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroPhoto.style.transform = `translateY(${scrolled * 0.12}px)`;
    }
  }, { passive: true });
}

// ── Active nav on scroll ──────────────
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  document.querySelectorAll('.nav__link').forEach(a => {
    const active = a.getAttribute('href') === `#${current}`;
    a.style.color      = active ? '#fff' : '';
    a.style.background = active ? 'rgba(255,255,255,.09)' : '';
  });
}, { passive: true });

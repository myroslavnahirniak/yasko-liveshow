/* ============================================
   Yasko Live-Show Landing — main.js
   - Countdown timer to 18.06.2026 18:00 Kyiv (EEST = UTC+3)
   - Scroll-reveal (IntersectionObserver)
   - Token-tick-flow bar generation
   - Mobile sticky bottom CTA show/hide
   ============================================ */

/* ============================================
   1. CONFIG
   ============================================ */

const CONFIG = {
  // Дата та час live-show (Kyiv time, EEST = UTC+3 в червні)
  // 18 червня 2026, 18:00 Kyiv = 15:00 UTC
  EVENT_DATE_UTC: new Date('2026-06-18T15:00:00Z'),

  // Telegram URL — also duplicated in index.html, update both
  // ⚠️ ЗАМІНИТИ ПІСЛЯ — посилання на Telegram бота/чат, куди веде CTA
  TELEGRAM_URL: 'https://t.me/yasko_aimarketolog_bot?start=6a0e987c62247016f50c54aa',
};


/* ============================================
   2. COUNTDOWN
   ============================================ */

function updateCountdown() {
  const now = new Date();
  const diff = CONFIG.EVENT_DATE_UTC - now;

  const el = document.getElementById('countdown');
  if (!el) return;

  if (diff <= 0) {
    // Event started
    el.querySelectorAll('.countdown-value').forEach(v => v.textContent = '00');
    const label = document.querySelector('.countdown-label');
    if (label) label.textContent = 'Эфир идёт прямо сейчас:';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const pad = (n) => String(n).padStart(2, '0');

  el.querySelector('[data-unit="days"]').textContent = pad(days);
  el.querySelector('[data-unit="hours"]').textContent = pad(hours);
  el.querySelector('[data-unit="minutes"]').textContent = pad(minutes);
  el.querySelector('[data-unit="seconds"]').textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ============================================
   3. TOKEN-TICK-FLOW BARS (auto-generate 32 bars)
   ============================================ */

(function generateTokenBars() {
  const wrap = document.getElementById('token-bars');
  if (!wrap) return;
  const count = 32;
  for (let i = 0; i < count; i++) {
    const bar = document.createElement('div');
    bar.className = 'token-bar';
    bar.style.animationDelay = (i * 0.13) + 's';
    bar.style.height = (40 + Math.random() * 60) + '%';
    wrap.appendChild(bar);
  }
})();


/* ============================================
   4. SCROLL REVEAL (IntersectionObserver)
   ============================================ */

(function setupReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || targets.length === 0) {
    targets.forEach(t => t.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });

  targets.forEach(t => io.observe(t));
})();


/* ============================================
   5. MOBILE STICKY CTA — show after hero, hide near registration
   ============================================ */

(function setupMobileCta() {
  const cta = document.getElementById('mobile-cta');
  const hero = document.getElementById('hero');
  const registration = document.getElementById('registration');
  if (!cta || !hero || !registration) return;

  let ticking = false;

  function update() {
    ticking = false;
    const heroHeight = hero.offsetHeight;
    const viewportHeight = window.innerHeight;
    const regRect = registration.getBoundingClientRect();
    const scrolledPastHero = window.scrollY > heroHeight * 0.6;
    const regNotInView = regRect.top > viewportHeight - 80;

    if (scrolledPastHero && regNotInView) {
      cta.classList.add('visible');
      cta.setAttribute('aria-hidden', 'false');
    } else {
      cta.classList.remove('visible');
      cta.setAttribute('aria-hidden', 'true');
    }
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();


/* ============================================
   6. SMOOTH IN-PAGE ANCHORS
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ============================================
   7. LOG VERSION
   ============================================ */

console.log('%c YASKO · LIVE-SHOW · 18.06.26 ', 'background:#fdd506;color:#0a0504;padding:6px 10px;font-family:monospace;font-weight:bold;letter-spacing:.18em');

'use strict';

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initMobileMenu();
  initPopup();
  initReveal();
  initParallax();
  initHeroParallax();
});

// ===== NAV =====
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const btn = document.getElementById('nav-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    // Animate hamburger
    const spans = btn.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(6px) rotate(45deg)';
      spans[1].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    }
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
  });
}

// ===== POPUP =====
function initPopup() {
  const popup = document.getElementById('popup');
  const closeBtn = document.getElementById('popup-x');
  const form = document.getElementById('popup-form');
  if (!popup) return;

  const seen = sessionStorage.getItem('solara_popup');
  if (!seen) {
    setTimeout(() => popup.classList.add('show'), 9000);
  }

  const hide = () => {
    popup.classList.remove('show');
    sessionStorage.setItem('solara_popup', '1');
  };

  if (closeBtn) closeBtn.addEventListener('click', hide);
  popup.addEventListener('click', e => { if (e.target === popup) hide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });

  // Exit intent
  let exitTriggered = false;
  document.addEventListener('mouseleave', e => {
    if (e.clientY < 0 && !seen && !exitTriggered) {
      exitTriggered = true;
      popup.classList.add('show');
    }
  });

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('pp-name').value.trim();
      const email = document.getElementById('pp-email').value.trim();
      const phone = document.getElementById('pp-phone').value.trim();
      if (!name || !email) { alert('Por favor completa tu nombre y correo.'); return; }
      const msg = `Hola SOLARA 🌞, soy ${name} (${email}${phone ? ', WhatsApp: ' + phone : ''}). Quiero acceso anticipado a la colección Endless Summer 2026.`;
      window.open(`https://wa.me/525551234567?text=${encodeURIComponent(msg)}`, '_blank');
      hide();
    });
  }
}

// ===== SCROLL REVEAL =====
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
}

// ===== HERO TITLE PARALLAX =====
function initHeroParallax() {
  const heroText = document.getElementById('hero-text');
  const heroBg = document.querySelector('.hero-bg-video');
  if (!heroText) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      if (heroText) heroText.style.transform = `translateY(${y * 0.28}px)`;
      if (heroBg) {
        heroBg.style.transform = `translateY(${y * 0.12}px) scale(1.08)`;
      }
    }
  }, { passive: true });
}

// ===== SECTION PARALLAX =====
function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.setAttribute('data-visible', 'true');
      } else {
        entry.target.removeAttribute('data-visible');
      }
    });
  }, { threshold: 0 });

  parallaxEls.forEach(el => io.observe(el));

  window.addEventListener('scroll', () => {
    parallaxEls.forEach(el => {
      if (!el.getAttribute('data-visible')) return;
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.2;
      const rect = el.getBoundingClientRect();
      const center = window.innerHeight / 2;
      const offset = (rect.top + rect.height / 2 - center) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
}

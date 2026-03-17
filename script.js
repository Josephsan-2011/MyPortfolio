// Helpers
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// Theme persistence (day = light, night = dark)
const THEME_KEY = 'jo.theme';
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

function setTheme(theme) {
  const html = document.documentElement;
  html.setAttribute('data-theme', theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  updateThemeToggle();
}

var themeToggleSunSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
var themeToggleMoonSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

function updateThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const icon = btn.querySelector('.theme-toggle-icon');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  if (icon) icon.innerHTML = isDark ? themeToggleMoonSvg : themeToggleSunSvg;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
  if (saved === 'light' || saved === 'dark') {
    setTheme(saved);
  } else {
    setTheme(prefersDark ? 'dark' : 'light');
  }
}

// Fade-in reveal using IntersectionObserver
function initFadeReveal() {
  const elements = $$('.fade-reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  elements.forEach(el => observer.observe(el));
}

// Parallax effect for hero layers
function initParallax() {
  const layers = $$('.parallax .layer');
  if (layers.length === 0) return;

  let ticking = false;
  function updateParallax(scrollY) {
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.parallaxSpeed || '0.2');
      const translateY = Math.round(scrollY * speed);
      layer.style.transform = `translate3d(0, ${translateY}px, 0)`;
    });
  }
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateParallax(window.scrollY || window.pageYOffset);
        ticking = false;
      });
      ticking = true;
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Mobile nav toggle
function initNavToggle() {
  const nav = $('.site-nav');
  const toggle = $('.nav-toggle');
  if (!nav || !toggle) return;
  toggle.addEventListener('click', () => {
    const expanded = nav.getAttribute('aria-expanded') === 'true';
    nav.setAttribute('aria-expanded', String(!expanded));
    toggle.setAttribute('aria-expanded', String(!expanded));
  });
}

// Theme toggle (day/night)
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.addEventListener('click', toggleTheme);
}

// Footer year
function initYear() {
  const yearSpan = $('#year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
}

// Prevent default form submission for demo
function initForm() {
  const form = $('.contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    console.log('Contact form submission:', payload);
    form.reset();
    form.querySelector('button[type="submit"]').textContent = 'Sent ✔';
    setTimeout(() => (form.querySelector('button[type="submit"]').textContent = 'Send'), 1600);
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initThemeToggle();
  initFadeReveal();
  initParallax();
  initNavToggle();
  initYear();
});



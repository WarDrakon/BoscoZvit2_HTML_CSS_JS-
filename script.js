'use strict';

const header = document.querySelector('[data-header]');
let lastScrollY = 0;

window.addEventListener('scroll', function () {
  const currentScrollY = window.scrollY;

  if (currentScrollY > 10) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }
  if (currentScrollY > lastScrollY && currentScrollY > 80) {
    header.classList.add('is-hidden');
  } else {
    header.classList.remove('is-hidden');
  }

  lastScrollY = currentScrollY;
});

const themeBtn = document.querySelector('[data-theme-toggle]');

const savedTheme = localStorage.getItem('enmt-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('theme-dark');
}

themeBtn.addEventListener('click', function () {
  const isDark = document.body.classList.toggle('theme-dark');
  localStorage.setItem('enmt-theme', isDark ? 'dark' : 'light');
});

const burger      = document.querySelector('[data-burger]');
const mobileMenu  = document.querySelector('[data-mobile-menu]');
const menuOverlay = document.querySelector('[data-menu-overlay]');
const menuClose   = document.querySelector('[data-menu-close]');
const menuLinks   = document.querySelectorAll('[data-menu-link]');

function openMenu() {
  mobileMenu.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu.classList.remove('is-open');
  document.body.style.overflow = '';
}

burger.addEventListener('click', openMenu);
menuOverlay.addEventListener('click', closeMenu);
menuClose.addEventListener('click', closeMenu);

menuLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeMenu();
  }
});

const cookieBar     = document.querySelector('[data-cookie-bar]');
const cookieAccept  = document.querySelector('[data-cookie-accept]');
const cookieDecline = document.querySelector('[data-cookie-decline]');

if (localStorage.getItem('enmt-cookie')) {
  cookieBar.classList.add('is-hidden');
} else {
  setTimeout(function () {
    cookieBar.classList.add('is-visible');
  }, 800);
}

function hideCookieBar(answer) {
  localStorage.setItem('enmt-cookie', answer);
  cookieBar.classList.remove('is-visible');
  setTimeout(function () {
    cookieBar.classList.add('is-hidden');
  }, 400);
}

cookieAccept.addEventListener('click', function () {
  hideCookieBar('yes');
});

cookieDecline.addEventListener('click', function () {
  hideCookieBar('no');
});

const goTopBtn = document.querySelector('[data-go-top]');

function updateGoTop() {
  const screenHeight = window.innerHeight;
  if (window.scrollY > screenHeight) {
    goTopBtn.classList.add('is-visible');
  } else {
    goTopBtn.classList.remove('is-visible');
  }
}

goTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', updateGoTop);
updateGoTop();

const revealItems = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

function checkReveal() {
  revealItems.forEach(function (el) {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      el.classList.add('is-visible');
    }
  });
}

window.addEventListener('scroll', checkReveal);
checkReveal();

const modal         = document.querySelector('[data-modal]');
const modalTriggers = document.querySelectorAll('[data-modal-trigger]');
const modalClose    = document.querySelector('[data-modal-close]');
const modalOverlay  = document.querySelector('[data-modal-overlay]');
const modalForm     = document.querySelector('[data-modal-form]');
const modalEmail    = modal.querySelector('[name="email"]');
const modalError    = modal.querySelector('[data-modal-email-error]');
const modalSuccess  = modal.querySelector('[data-modal-success]');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function openModal() {
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  modalForm.reset();
  modalEmail.classList.remove('is-error');
  modalError.textContent = '';
  modalSuccess.hidden = true;
}

function closeModal() {
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}

modalTriggers.forEach(function (btn) {
  btn.addEventListener('click', openModal);
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

modalForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const email   = modalEmail.value.trim();
  const isValid = EMAIL_REGEX.test(email);

  if (!isValid) {
    modalEmail.classList.add('is-error');
    modalError.textContent = 'Введіть коректний email (example@mail.com)';
    return;
  }

  modalEmail.classList.remove('is-error');
  modalError.textContent = '';
  modalSuccess.hidden = false;
  modalForm.reset();

  setTimeout(closeModal, 2000);
});

const contactForm    = document.querySelector('[data-contact-form]');
const contactEmail   = contactForm.querySelector('[name="email"]');
const contactError   = contactForm.querySelector('[data-error="email"]');
const contactSuccess = contactForm.querySelector('[data-form-success]');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const email   = contactEmail.value.trim();
  const isValid = EMAIL_REGEX.test(email);

  if (!isValid) {
    contactEmail.classList.add('is-error');
    contactError.textContent = 'Введіть коректний email';
    return;
  }

  contactEmail.classList.remove('is-error');
  contactError.textContent = '';
  contactSuccess.hidden = false;
  contactForm.reset();

  setTimeout(function () {
    contactSuccess.hidden = true;
  }, 5000);
});

new Splide('#reviews-slider', {
  type: 'loop',
  perPage: 2,
  perMove: 1,
  gap: '24px',
  pagination: true,
  arrows: true,
  autoplay: true,
  interval: 4500,
  pauseOnHover: true,
  breakpoints: {
    768: { perPage: 1 },
  },
}).mount();

const daysEl  = document.querySelector('[data-days]');
const hoursEl = document.querySelector('[data-hours]');
const minsEl  = document.querySelector('[data-minutes]');
const secsEl  = document.querySelector('[data-seconds]');

const NMT_DATE = new Date('2026-06-20T09:00:00').getTime();

function padZero(n) {
  return n < 10 ? '0' + n : String(n);
}

function updateCountdown() {
  const diff = NMT_DATE - Date.now();

  if (diff <= 0) {
    daysEl.textContent = hoursEl.textContent = minsEl.textContent = secsEl.textContent = '00';
    return;
  }

  daysEl.textContent  = padZero(Math.floor(diff / 86400000));
  hoursEl.textContent = padZero(Math.floor((diff % 86400000) / 3600000));
  minsEl.textContent  = padZero(Math.floor((diff % 3600000) / 60000));
  secsEl.textContent  = padZero(Math.floor((diff % 60000) / 1000));
}

updateCountdown();
setInterval(updateCountdown, 1000);

const anchors = document.querySelectorAll('a[href^="#"]');

anchors.forEach(function (link) {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    e.preventDefault();

    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });
});

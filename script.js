const intro = document.querySelector('#intro');
const enterButton = document.querySelector('#enter-button');
const menuButton = document.querySelector('#menu-button');
const navLinks = document.querySelector('#nav-links');
const doorLeft = document.querySelector('.dhokra-door-left');
const doorRight = document.querySelector('.dhokra-door-right');

function revealHome() {
  intro.style.display = 'none';

  // Hero animation is an optional enhancement. The door transition itself
  // does not depend on GSAP, so it still works when offline.
  if (typeof gsap !== 'undefined') {
    gsap.from('.navbar, .hero-eyebrow, .hero-title, .hero-text, .hero-actions, .hero-art', {
      opacity: 0,
      y: 28,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }
}

function enterUtsav() {
  if (intro.dataset.leaving === 'true') return;
  intro.dataset.leaving = 'true';
  enterButton.disabled = true;

  // Fade the Intro content using plain CSS/JS.
  document.querySelector('.intro-content').style.opacity = '0';
  document.querySelector('.intro-content').style.transform = 'translateY(-24px)';
  document.querySelectorAll('.mist').forEach((mist) => {
    mist.style.opacity = '0';
  });

  // Both halves slide in and join at the exact centre.
  doorLeft.classList.add('door-closed');
  doorRight.classList.add('door-closed');

  // After they close, hide Intro, then send both panels outward again.
  window.setTimeout(() => {
    revealHome();
    doorLeft.classList.add('door-opening');
    doorRight.classList.add('door-opening');
  }, 1180);
}

enterButton.addEventListener('click', enterUtsav);

// Intro entrance animation: decorative only, not required for the door transition.
if (typeof gsap !== 'undefined') {
  gsap.timeline({ defaults: { ease: 'power2.out' } })
    .fromTo('#chhattisgarh-map', { opacity: 0, scale: 0.72, rotate: -5 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.05, ease: 'back.out(1.4)' })
    .fromTo('.intro-title', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.75 }, '-=0.28')
    .fromTo('.intro-tagline', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55 }, '-=0.22')
    .fromTo('.rice-enter', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.14');
}

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

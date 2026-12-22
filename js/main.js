// Theme toggle (dark by default, persisted in localStorage)
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  if (next === 'dark') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', 'light');
  }
  localStorage.setItem('theme', next);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal animation
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Project screenshots: let the hover scroll stop exactly at the bottom of each image
const mockScreens = document.querySelectorAll('.mock-screen');
const setScreenHeights = () => {
  mockScreens.forEach((screen) => {
    screen.style.setProperty('--screen-h', `${screen.clientHeight}px`);
  });
};
setScreenHeights();
window.addEventListener('resize', setScreenHeights);



// Total Kids: misma velocidad de recorrido que las otras capturas
const allShots = [...document.querySelectorAll('.mock-screen img')];
const kidsShot = document.querySelector('.mock-screen img[src*="totalkids"]');

const scrollDistance = (img) =>
  Math.max(img.offsetHeight - img.parentElement.clientHeight, 0);

const syncSpeed = () => {
  const others = allShots
    .filter((img) => img !== kidsShot)
    .map(scrollDistance)
    .filter((d) => d > 0);
  if (!kidsShot || !others.length) return;

  // píxeles por segundo de las otras (recorren su imagen en 6 s)
  const speed = others.reduce((a, b) => a + b, 0) / others.length / 6;
  kidsShot.style.transitionDuration = `${scrollDistance(kidsShot) / speed}s`;
};

allShots.forEach((img) => img.addEventListener('load', syncSpeed));
window.addEventListener('resize', syncSpeed);
syncSpeed();
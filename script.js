const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const yearTarget = document.querySelector('#year');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
    });
  });
}

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

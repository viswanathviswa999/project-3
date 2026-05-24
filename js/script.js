const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-navigation');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

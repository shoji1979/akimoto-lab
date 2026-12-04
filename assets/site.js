document.documentElement.classList.add('js');

const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav');
const mobile = window.matchMedia('(max-width: 55rem)');

function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

function setMenuVisibility() {
  menu.hidden = !mobile.matches;
  closeMenu();
}

menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
mobile.addEventListener('change', setMenuVisibility);
setMenuVisibility();

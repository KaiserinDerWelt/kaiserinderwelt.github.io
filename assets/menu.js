// Mobile menu. Without JavaScript the links stay visible.
{
  const button = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const set = open => {
    button.setAttribute('aria-expanded', open);
    menu.classList.toggle('open', open);
  };
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  button.addEventListener('click', () => set(!isOpen()));
  menu.addEventListener('click', event => { if (event.target.closest('a')) set(false); });
  document.addEventListener('click', event => { if (isOpen() && !event.target.closest('.bar')) set(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) { set(false); button.focus(); }
  });
}

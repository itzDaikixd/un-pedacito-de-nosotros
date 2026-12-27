window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.navigation = ({ $, $$, reducedMotion }) => {
  const links = $('.nav-links');
  const menuToggle = $('#menuToggle');
  const closeMenu = () => { links.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); };

  menuToggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-links a, .brand').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { closeMenu(); menuToggle.focus(); } });
  document.addEventListener('click', e => {
    if (links.classList.contains('open') && !e.target.closest('.nav')) closeMenu();
  });

  $('#openIntro').addEventListener('click', () => {
    const button = $('#openIntro');
    button.disabled = true;
    window.PedacitoModules?.startMusic?.();
    $('#envelope').classList.add('open');
    const finish = () => {
      $('#intro').classList.add('is-gone');
      $('#experience').classList.add('ready');
      $('#experience').setAttribute('aria-hidden', 'false');
    };
    if (reducedMotion()) finish(); else setTimeout(finish, 1000);
  });
};

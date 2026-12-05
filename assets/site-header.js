(() => {
  const header = document.querySelector('.tp-header');
  if (!header) return;
  const menus = [...header.querySelectorAll('.tp-mobile-menu, .tp-settings')];
  menus.forEach(menu => {
    menu.addEventListener('toggle', () => {
      if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
    });
    menu.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
  });
  document.addEventListener('click', event => {
    menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openMenu = menus.find(menu => menu.open);
    if (openMenu) { openMenu.open = false; openMenu.querySelector('summary').focus(); }
  });
  // The homepage links directly to reader settings, so reveal them on arrival.
  if (location.hash === '#settings') {
    const settings = document.getElementById('settings');
    if (settings) settings.open = true;
  }
})();

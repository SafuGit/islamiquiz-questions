import { renderNav } from './components.js';

const sidebar = document.getElementById('sidebar');
if (sidebar) {
  renderNav(sidebar);
  function updateActive(){
    const links = sidebar.querySelectorAll('a[data-route]');
    const hash = (location.hash || '#/').replace(/^#/, '');
    links.forEach(a => {
      const hrefPath = (a.getAttribute('href') || '').replace(/^#/, '');
      if (hrefPath === hash) a.classList.add('active'); else a.classList.remove('active');
    });
  }

  updateActive();
  window.addEventListener('hashchange', updateActive);
}

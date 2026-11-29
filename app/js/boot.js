// Helvetia in Figures — tiny router. Only this file, the stylesheet and the
// shell load first; every view, chart module and dataset loads on demand via
// dynamic import(), so the first load stays a few kilobytes.
const ROUTES = {
  '/': { view: './views/overview.js', title: 'Switzerland in numbers' },
  '/overview': { view: './views/overview.js', title: 'Overview' },
  '/demographics': { view: './views/demographics.js', title: 'Demographics' },
  '/economy': { view: './views/economy.js', title: 'Economy & labour' },
  '/prices': { view: './views/prices.js', title: 'Prices & wages' },
  '/energy': { view: './views/energy.js', title: 'Energy & climate' },
  '/explorer': { view: './views/explorer.js', title: 'Data explorer' },
};

function currentPath() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return ROUTES[path] ? path : '/';
}

async function render() {
  const path = currentPath();
  const route = ROUTES[path];
  const app = document.getElementById('view-root');
  try {
    const mod = await import(route.view);
    app.innerHTML = mod.render();
    if (mod.wire) mod.wire();
  } catch (e) {
    app.innerHTML = '<h1>Something went wrong</h1><p>This page could not load. ' + e.message + '</p>';
  }
  document.querySelectorAll('nav a').forEach((a) => {
    const on = a.getAttribute('href') === '#' + path || (path === '/' && a.getAttribute('href') === '#/overview');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = route.title + ' — Helvetia in Figures';
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

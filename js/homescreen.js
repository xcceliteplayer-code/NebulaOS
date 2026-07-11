/* =========================================================
   NebulaUI — homescreen.js
   Render grid aplikasi Home, Dock, dan kontrol App Drawer
   ========================================================= */

const NebulaHomeScreen = {
  drawerEngine: null,

  init(){
    this.renderHomeGrid();
    this.renderDock();
    this.renderDrawer();
    this.bindDrawerDrag();
  },

  makeIconEl(app){
    const wrap = document.createElement('div');
    wrap.className = 'app-icon';
    wrap.dataset.appId = app.id;

    const glyph = document.createElement('div');
    glyph.className = 'icon-glyph ' + (app.bg || 'bg-gray');
    glyph.innerHTML = `<svg viewBox="0 0 24 24" fill="#fff">${NEBULA_ICONS[app.icon] || ''}</svg>`;

    const label = document.createElement('div');
    label.className = 'icon-label';
    label.textContent = app.name;

    wrap.appendChild(glyph);
    if (app.name) wrap.appendChild(label);

    NebulaRipple.attach(glyph);

    wrap.addEventListener('click', () => {
      if (app.id === 'drawer') {
        NebulaHomeScreen.openDrawer();
      } else {
        NebulaApps.open(app.id);
      }
    });

    return wrap;
  },

  renderHomeGrid(){
    const grid = document.getElementById('home-grid');
    grid.innerHTML = '';
    HOME_APPS.forEach(app => grid.appendChild(this.makeIconEl(app)));
  },

  renderDock(){
    const dock = document.getElementById('dock');
    dock.innerHTML = '';
    DOCK_APPS.forEach(app => dock.appendChild(this.makeIconEl(app)));
  },

  renderDrawer(){
    const grid = document.getElementById('drawer-grid');
    grid.innerHTML = '';
    ALL_APPS.forEach(app => grid.appendChild(this.makeIconEl(app)));
    this.bindDrawerSearch();
  },

  bindDrawerSearch(){
    const input = document.getElementById('drawer-search-input');
    const grid = document.getElementById('drawer-grid');
    const empty = document.getElementById('drawer-empty');
    if (!input || input.dataset.bound) return;
    input.dataset.bound = 'true';

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      let visibleCount = 0;
      grid.querySelectorAll('.app-icon').forEach(iconEl => {
        const app = ALL_APPS.find(a => a.id === iconEl.dataset.appId);
        const match = !q || (app && app.name.toLowerCase().includes(q));
        iconEl.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });
      empty.style.display = visibleCount === 0 ? 'block' : 'none';
    });
  },

  openDrawer(){
    this.drawerEngine ? this.drawerEngine.open() : document.getElementById('app-drawer').classList.add('open');
  },

  closeDrawer(){
    this.drawerEngine ? this.drawerEngine.close() : document.getElementById('app-drawer').classList.remove('open');
    const input = document.getElementById('drawer-search-input');
    if (input) input.value = '';
    document.querySelectorAll('#drawer-grid .app-icon').forEach(el => el.style.display = '');
    const empty = document.getElementById('drawer-empty');
    if (empty) empty.style.display = 'none';
  },

  isDrawerOpen(){
    return this.drawerEngine ? this.drawerEngine.isOpen() : document.getElementById('app-drawer').classList.contains('open');
  },

  bindDrawerDrag(){
    const home = document.getElementById('homescreen');
    const drawer = document.getElementById('app-drawer');
    this.drawerEngine = NebulaDrag.create(drawer, 'up');
    this.drawerEngine.bindZone(home);
    this.drawerEngine.bindZone(drawer.querySelector('.drawer-handle'));
  }
};

/* =========================================================
   NebulaUI — navigation.js
   Tombol navigasi bawah: Back, Home, Recent Apps
   ========================================================= */

const NebulaNav = {
  init(){
    const back = document.getElementById('nav-back');
    const home = document.getElementById('nav-home');
    const recent = document.getElementById('nav-recent');
    [back, home, recent].forEach(btn => NebulaRipple.attach(btn));

    back.addEventListener('click', () => this.back());
    home.addEventListener('click', () => this.home());
    recent.addEventListener('click', () => this.recents());

    document.getElementById('recents-clear-all').addEventListener('click', () => this.clearAllRecents());
  },

  // Urutan pengecekan mengikuti panel yang benar-benar tampil paling atas:
  // Control Center / Notification Center > Recents > App Window (dengan
  // back-stack internal Setelan) > App Drawer.
  back(){
    const drawer = document.getElementById('app-drawer');
    const win = document.getElementById('app-window');
    const recents = document.getElementById('recents');

    if (NebulaControlCenter.isOpen()) { NebulaControlCenter.close(); return; }
    if (NebulaNotifications.isOpen()) { NebulaNotifications.close(); return; }
    if (recents.classList.contains('open')) { recents.classList.remove('open'); return; }

    if (win.classList.contains('open')) {
      if (win.dataset.currentApp === 'settings' && NebulaSettings.goBack()) return;
      NebulaApps.close();
      return;
    }

    if (NebulaHomeScreen.isDrawerOpen()) { NebulaHomeScreen.closeDrawer(); return; }
    // Jika sudah di Home, tombol back tidak melakukan apa-apa (seperti Android asli)
  },

  home(){
    document.getElementById('app-window').classList.remove('open');
    NebulaHomeScreen.closeDrawer();
    document.getElementById('recents').classList.remove('open');
    NebulaControlCenter.close();
    NebulaNotifications.close();
  },

  recents(){
    this.home();
    const recents = document.getElementById('recents');
    const cardsWrap = document.getElementById('recents-cards');
    const empty = document.getElementById('recents-empty');
    const clearBtn = document.getElementById('recents-clear-all');

    cardsWrap.innerHTML = '';

    if (NebulaApps.openApps.length === 0) {
      empty.style.display = 'block';
      clearBtn.style.display = 'none';
    } else {
      empty.style.display = 'none';
      clearBtn.style.display = 'block';

      NebulaApps.openApps.forEach(app => {
        const card = document.createElement('div');
        card.className = 'recent-card';
        card.innerHTML = `
          <div class="icon-glyph ${app.bg}"><svg viewBox="0 0 24 24" fill="#fff">${NEBULA_ICONS[app.icon]||''}</svg></div>
          <span>${app.name}</span>
          <span class="recent-close">✕</span>
        `;
        card.addEventListener('click', (e) => {
          if (e.target.classList.contains('recent-close')) {
            NebulaApps.openApps = NebulaApps.openApps.filter(a => a.id !== app.id);
            card.remove();
            if (NebulaApps.openApps.length === 0) {
              empty.style.display = 'block';
              clearBtn.style.display = 'none';
            }
            return;
          }
          recents.classList.remove('open');
          NebulaApps.open(app.id);
        });
        cardsWrap.appendChild(card);
      });
    }
    recents.classList.add('open');
  },

  clearAllRecents(){
    NebulaApps.openApps = [];
    document.getElementById('recents-cards').innerHTML = '';
    document.getElementById('recents-empty').style.display = 'block';
    document.getElementById('recents-clear-all').style.display = 'none';
  }
};

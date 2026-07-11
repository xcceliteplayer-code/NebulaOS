/* =========================================================
   NebulaUI — notifications.js
   Notification Center (gaya HyperOS): dibuka dengan menggeser
   dari pojok KIRI atas layar. Hanya berisi daftar notifikasi,
   tanpa tombol pintasan — itu sudah dipindah ke Control Center.
   ========================================================= */

const NebulaNotifications = {
  engine: null,

  init(){
    this.renderNotifList();

    const panel = document.getElementById('notif-center');
    this.engine = NebulaDrag.create(panel, 'down');
    this.engine.bindZone(document.getElementById('corner-left'));
    this.engine.bindZone(panel); // seret ke atas di dalam panel untuk menutup
  },

  renderNotifList(){
    const list = document.getElementById('notif-list');
    list.innerHTML = '';
    SAMPLE_NOTIFS.forEach((n) => {
      const card = document.createElement('div');
      card.className = 'notif-card';
      card.innerHTML = `
        <div class="notif-icon ${n.bg}"><svg viewBox="0 0 24 24">${NEBULA_ICONS[n.icon] || ''}</svg></div>
        <div style="flex:1">
          <div class="notif-title">${n.title}</div>
          <div class="notif-text">${n.text}</div>
        </div>
        <div class="notif-time">${n.time}</div>
      `;
      card.addEventListener('click', () => card.remove());
      list.appendChild(card);
    });
  },

  open(){ this.engine && this.engine.open(); },
  close(){ this.engine && this.engine.close(); },
  isOpen(){ return this.engine ? this.engine.isOpen() : false; }
};

/* =========================================================
   NebulaUI — settings.js
   Aplikasi Setelan 100% fungsional:
   - Header besar ala OneUI yang menyusut saat digulir
   - Menu berbasis kartu (grup Konektivitas/Personalisasi/Sistem)
   - Semua toggle benar-benar mengubah NebulaState (state global)
   - Opsi Pengembang di-unlock lewat tap 7x di Nomor Build
   ========================================================= */

const NebulaSettings = {
  bodyEl: null,
  titleEl: null,
  stack: ['main'],
  buildTapCount: 0,
  toastTimer: null,

  TITLES: {
    main: 'Setelan', wifi: 'Wi‑Fi', bluetooth: 'Bluetooth', apps: 'Aplikasi',
    display: 'Tampilan', datetime: 'Tanggal & waktu', storage: 'Penyimpanan',
    battery: 'Baterai', about: 'Tentang telepon', developer: 'Opsi pengembang'
  },

  open(body, titleEl){
    this.bodyEl = body;
    this.titleEl = titleEl;
    this.stack = ['main'];
    this.render();
  },

  push(screen){
    this.stack.push(screen);
    this.render();
  },

  // Dipanggil oleh tombol Back fisik. Return true kalau back "diserap"
  // oleh navigasi internal Setelan (belum sampai keluar aplikasi).
  goBack(){
    if (this.stack.length > 1) {
      if (this.stack[this.stack.length - 1] === 'about') this.buildTapCount = 0;
      this.stack.pop();
      this.render();
      return true;
    }
    return false;
  },

  render(){
    const screen = this.stack[this.stack.length - 1];
    const fns = {
      main: this.renderMain, wifi: this.renderWifi, bluetooth: this.renderBluetooth,
      apps: this.renderApps, display: this.renderDisplay, datetime: this.renderDateTime,
      storage: this.renderStorage, battery: this.renderBattery, about: this.renderAbout,
      developer: this.renderDeveloper
    };
    this.bodyEl.innerHTML = (fns[screen] || this.renderMain).call(this);
    this.bodyEl.scrollTop = 0;
    this.titleEl.textContent = this.TITLES[screen] || 'Setelan';
    this.titleEl.classList.remove('title-visible');
    this.bindScrollCollapse();
    this.bindCommon();

    const binders = {
      main: this.bindMain, wifi: this.bindWifi, bluetooth: this.bindBluetooth,
      apps: this.bindApps, display: this.bindDisplay, datetime: this.bindDateTime,
      storage: this.bindStorage, battery: this.bindBattery, about: this.bindAbout,
      developer: this.bindDeveloper
    };
    if (binders[screen]) binders[screen].call(this);
  },

  // ---------- util UI ----------

  bindScrollCollapse(){
    const hero = this.bodyEl.querySelector('.oneui-hero');
    if (!hero) { this.titleEl.classList.add('title-visible'); return; }
    this.bodyEl.addEventListener('scroll', () => {
      const collapsed = this.bodyEl.scrollTop > hero.offsetHeight * 0.6;
      this.titleEl.classList.toggle('title-visible', collapsed);
    }, {passive:true});
  },

  bindCommon(){
    this.bodyEl.querySelectorAll('.settings-row, .cc-tile, .segmented-btn, .settings-card').forEach(el => {
      NebulaRipple.attach(el);
    });
  },

  toast(msg){
    clearTimeout(this.toastTimer);
    let t = this.bodyEl.querySelector('.settings-toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'settings-toast';
      this.bodyEl.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    this.toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  },

  hero(title){
    return `<div class="oneui-hero"><div class="oneui-hero-title">${title}</div></div>`;
  },

  rowNav(icon, bg, title, sub, screen){
    return `
      <div class="settings-row" data-nav="${screen}">
        <div class="s-icon ${bg}"><svg viewBox="0 0 24 24">${NEBULA_ICONS[icon]||''}</svg></div>
        <div class="s-text"><div class="s-title">${title}</div><div class="s-sub">${sub}</div></div>
        <svg class="s-chevron" viewBox="0 0 24 24">${NEBULA_ICONS.chevron}</svg>
      </div>`;
  },

  rowToggle(icon, bg, title, sub, key, checked){
    return `
      <div class="settings-row" data-toggle-row="${key}">
        <div class="s-icon ${bg}"><svg viewBox="0 0 24 24">${NEBULA_ICONS[icon]||''}</svg></div>
        <div class="s-text"><div class="s-title">${title}</div><div class="s-sub">${sub}</div></div>
        <label class="switch"><input type="checkbox" data-toggle="${key}" ${checked?'checked':''}><span class="switch-slider"></span></label>
      </div>`;
  },

  card(rowsHTML){
    return `<div class="settings-card">${rowsHTML}</div>`;
  },

  bindNavRows(){
    this.bodyEl.querySelectorAll('[data-nav]').forEach(row => {
      row.addEventListener('click', () => this.push(row.dataset.nav));
    });
  },

  bindToggleSwitches(onChange){
    this.bodyEl.querySelectorAll('[data-toggle]').forEach(input => {
      input.addEventListener('click', e => e.stopPropagation());
      input.addEventListener('change', () => onChange(input.dataset.toggle, input.checked, input));
    });
  },

  // ---------- MAIN ----------

  renderMain(){
    const wifiOn = NebulaState.get('wifiEnabled');
    const dataOn = NebulaState.get('dataEnabled');
    const dark = NebulaState.get('darkMode');

    const connectivity = this.card(
      this.rowNav('wifi', 'grad-blue', 'Wi‑Fi', wifiOn ? 'Aktif · NebulaNet_5G' : 'Nonaktif', 'wifi') +
      this.rowNav('bluetooth', 'grad-indigo', 'Bluetooth', BT_DEVICES.some(d=>d.connected) ? 'Terhubung' : 'Nonaktif', 'bluetooth') +
      this.rowToggle('cellular', 'grad-teal', 'Data Seluler', dataOn ? 'Aktif' : 'Nonaktif', 'dataEnabled', dataOn)
    );

    const personalization = this.card(
      this.rowNav('auto', 'grad-purple', 'Tampilan', dark ? 'Gelap · Kecerahan ' + NebulaState.get('brightness') + '%' : 'Terang · Kecerahan ' + NebulaState.get('brightness') + '%', 'display') +
      this.rowNav('clock', 'grad-orange', 'Tanggal & waktu', NebulaState.get('use24h') === false ? '12 jam' : 'Otomatis', 'datetime')
    );

    let systemRows =
      this.rowNav('apps', 'grad-gray', 'Aplikasi', ALL_APPS.length + ' aplikasi terpasang', 'apps') +
      this.rowNav('storage', 'grad-yellow', 'Penyimpanan', '38 GB terpakai dari 128 GB', 'storage') +
      this.rowNav('battery', 'grad-green', 'Baterai', (document.getElementById('sb-battery-pct')?.textContent || '100%'), 'battery');

    if (NebulaState.get('developerEnabled')) {
      systemRows += this.rowNav('developer', 'grad-pink', 'Opsi pengembang', 'Aktif', 'developer');
    }
    const system = this.card(systemRows);

    const about = this.card(this.rowNav('developer', 'grad-indigo', 'Tentang telepon', 'Android 7.1.2 · NebulaUI 1.0', 'about'));

    return this.hero('Setelan') +
      `<div class="settings-group-label">Konektivitas</div>` + connectivity +
      `<div class="settings-group-label">Personalisasi</div>` + personalization +
      `<div class="settings-group-label">Sistem</div>` + system +
      about;
  },

  bindMain(){
    this.bindNavRows();
    this.bindToggleSwitches((key, checked) => {
      NebulaState.set(key, checked);
    });
  },

  // ---------- WI-FI ----------

  renderWifi(){
    const on = NebulaState.get('wifiEnabled');
    const connected = NebulaState.get('wifiConnected') || null;

    let list = '';
    if (on) {
      list = this.card(WIFI_NETWORKS.map(n => `
        <div class="settings-row" data-wifi="${n.name}">
          <div class="s-icon grad-blue"><svg viewBox="0 0 24 24">${NEBULA_ICONS.wifi}</svg></div>
          <div class="s-text">
            <div class="s-title">${n.name}</div>
            <div class="s-sub">${n.secure ? 'Aman' : 'Terbuka'}${connected === n.name ? ' · Terhubung' : ''}</div>
          </div>
          ${connected === n.name ? `<svg class="s-check" viewBox="0 0 24 24">${NEBULA_ICONS.check}</svg>` : ''}
        </div>`).join(''));
    } else {
      list = `<div class="settings-empty">Nyalakan Wi‑Fi untuk melihat jaringan tersedia</div>`;
    }

    return this.card(this.rowToggle('wifi', 'grad-blue', 'Wi‑Fi', on ? 'Aktif' : 'Nonaktif', 'wifiEnabled', on)) +
      `<div class="settings-group-label">${on ? 'Jaringan tersedia' : ''}</div>` + list;
  },

  bindWifi(){
    this.bindToggleSwitches((key, checked) => {
      NebulaState.set(key, checked);
      this.render();
    });
    this.bodyEl.querySelectorAll('[data-wifi]').forEach(row => {
      row.addEventListener('click', () => {
        const name = row.dataset.wifi;
        const cur = NebulaState.get('wifiConnected');
        NebulaState.set('wifiConnected', cur === name ? null : name);
        this.toast(cur === name ? `Terputus dari ${name}` : `Terhubung ke ${name}`);
        this.render();
      });
    });
  },

  // ---------- BLUETOOTH ----------

  renderBluetooth(){
    const on = NebulaState.get('bluetoothEnabled');
    let list = '';
    if (on) {
      list = this.card(BT_DEVICES.map(d => `
        <div class="settings-row" data-bt="${d.name}">
          <div class="s-icon grad-indigo"><svg viewBox="0 0 24 24">${NEBULA_ICONS.bluetooth}</svg></div>
          <div class="s-text"><div class="s-title">${d.name}</div><div class="s-sub">${d.connected ? 'Terhubung' : 'Dipasangkan'}</div></div>
          ${d.connected ? `<svg class="s-check" viewBox="0 0 24 24">${NEBULA_ICONS.check}</svg>` : ''}
        </div>`).join(''));
    } else {
      list = `<div class="settings-empty">Nyalakan Bluetooth untuk melihat perangkat</div>`;
    }
    return this.card(this.rowToggle('bluetooth', 'grad-indigo', 'Bluetooth', on ? 'Aktif' : 'Nonaktif', 'bluetoothEnabled', on)) +
      `<div class="settings-group-label">${on ? 'Perangkat dipasangkan' : ''}</div>` + list;
  },

  bindBluetooth(){
    this.bindToggleSwitches((key, checked) => { NebulaState.set(key, checked); this.render(); });
    this.bodyEl.querySelectorAll('[data-bt]').forEach(row => {
      row.addEventListener('click', () => {
        const d = BT_DEVICES.find(x => x.name === row.dataset.bt);
        d.connected = !d.connected;
        this.toast(d.connected ? `Terhubung ke ${d.name}` : `Memutus ${d.name}`);
        this.render();
      });
    });
  },

  // ---------- APLIKASI ----------

  renderApps(){
    return this.card(ALL_APPS.map(a => `
      <div class="settings-row" data-app-info="${a.id}">
        <div class="s-icon ${a.bg}"><svg viewBox="0 0 24 24" fill="#fff">${NEBULA_ICONS[a.icon]||''}</svg></div>
        <div class="s-text"><div class="s-title">${a.name}</div><div class="s-sub">${APP_STORAGE[a.id] || '—'}</div></div>
      </div>`).join(''));
  },

  bindApps(){
    this.bodyEl.querySelectorAll('[data-app-info]').forEach(row => {
      row.addEventListener('click', () => {
        const app = ALL_APPS.find(a => a.id === row.dataset.appInfo);
        this.toast(`${app.name} · ${APP_STORAGE[app.id] || '—'}`);
      });
    });
  },

  // ---------- TAMPILAN ----------

  renderDisplay(){
    const dark = NebulaState.get('darkMode');
    const brightness = NebulaState.get('brightness');
    const scale = NebulaState.get('fontScale');

    const themeCard = this.card(`
      <div class="settings-row">
        <div class="s-icon grad-purple"><svg viewBox="0 0 24 24">${NEBULA_ICONS.auto}</svg></div>
        <div class="s-text"><div class="s-title">Tema gelap</div><div class="s-sub">${dark ? 'Aktif' : 'Nonaktif'}</div></div>
        <label class="switch"><input type="checkbox" data-toggle="darkMode" ${dark?'checked':''}><span class="switch-slider"></span></label>
      </div>
      <div class="settings-slider-row">
        <div class="s-title" style="margin-bottom:8px">Kecerahan · ${brightness}%</div>
        <input type="range" min="10" max="100" value="${brightness}" id="settings-brightness" class="cc-slider cc-slider-inline">
      </div>
    `);

    const fontCard = this.card(`
      <div class="settings-row" style="display:block">
        <div class="s-title" style="margin-bottom:10px">Ukuran font</div>
        <div class="segmented" id="font-segmented">
          <button class="segmented-btn ${scale===0.85?'active':''}" data-scale="0.85">Kecil</button>
          <button class="segmented-btn ${scale===1?'active':''}" data-scale="1">Normal</button>
          <button class="segmented-btn ${scale===1.15?'active':''}" data-scale="1.15">Besar</button>
          <button class="segmented-btn ${scale===1.3?'active':''}" data-scale="1.3">Sangat besar</button>
        </div>
      </div>
    `);

    return this.hero('Tampilan') + themeCard + fontCard;
  },

  bindDisplay(){
    this.bindToggleSwitches((key, checked) => NebulaState.set(key, checked));
    const slider = this.bodyEl.querySelector('#settings-brightness');
    slider.addEventListener('input', () => NebulaState.set('brightness', Number(slider.value)));

    this.bodyEl.querySelectorAll('[data-scale]').forEach(btn => {
      btn.addEventListener('click', () => {
        NebulaState.set('fontScale', Number(btn.dataset.scale));
        this.bodyEl.querySelectorAll('[data-scale]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
  },

  // ---------- TANGGAL & WAKTU ----------

  renderDateTime(){
    const auto = NebulaState.get('dateTimeAuto') !== false;
    const use24h = NebulaState.get('use24h') !== false;
    return this.card(
      this.rowToggle('clock', 'grad-orange', 'Tanggal & waktu otomatis', auto ? 'Memakai zona waktu jaringan' : 'Diatur manual', 'dateTimeAuto', auto) +
      this.rowToggle('clock', 'grad-orange', 'Format 24 jam', use24h ? '14:30' : '2:30 PM', 'use24h', use24h)
    ) + (auto ? '' : `
      <div class="settings-card">
        <div class="settings-row" style="display:block">
          <div class="s-title" style="margin-bottom:8px">Atur tanggal</div>
          <input type="date" id="manual-date" class="settings-input">
        </div>
        <div class="settings-row" style="display:block">
          <div class="s-title" style="margin-bottom:8px">Atur waktu</div>
          <input type="time" id="manual-time" class="settings-input">
        </div>
      </div>`);
  },

  bindDateTime(){
    this.bindToggleSwitches((key, checked) => {
      NebulaState.set(key, checked);
      NebulaStatusBar.update();
      this.render();
    });
    const d = this.bodyEl.querySelector('#manual-date');
    const t = this.bodyEl.querySelector('#manual-time');
    const applyManual = () => {
      if (d && t && d.value && t.value) {
        NebulaStatusBar.setManualOverride(d.value, t.value);
      }
    };
    d && d.addEventListener('change', applyManual);
    t && t.addEventListener('change', applyManual);
  },

  // ---------- PENYIMPANAN ----------

  renderStorage(){
    const used = NebulaState.get('cacheCleared') ? 30 : 38;
    const pct = Math.round((used/128)*100);
    return this.hero('Penyimpanan') + this.card(`
      <div class="settings-row" style="display:block">
        <div class="s-title" style="margin-bottom:10px">${used} GB terpakai dari 128 GB</div>
        <div class="storage-bar"><div class="storage-bar-fill" style="width:${pct}%"></div></div>
      </div>
    `) + this.card(`
      <div class="settings-row" data-clear-cache>
        <div class="s-icon grad-yellow"><svg viewBox="0 0 24 24">${NEBULA_ICONS.storage}</svg></div>
        <div class="s-text"><div class="s-title">Hapus cache</div><div class="s-sub">Bersihkan berkas sementara</div></div>
      </div>
    `);
  },

  bindStorage(){
    const btn = this.bodyEl.querySelector('[data-clear-cache]');
    btn && btn.addEventListener('click', () => {
      NebulaState.set('cacheCleared', true);
      this.toast('Cache dibersihkan (8 GB)');
      this.render();
    });
  },

  // ---------- BATERAI ----------

  renderBattery(){
    const saver = NebulaState.get('batterySaver');
    const pct = document.getElementById('sb-battery-pct')?.textContent || '100%';
    return this.hero('Baterai') + this.card(`
      <div class="settings-row" style="display:block">
        <div class="s-title" style="font-size:32px;font-weight:300">${pct}</div>
        <div class="s-sub">Perkiraan bertahan hingga besok pagi</div>
      </div>
    `) + this.card(this.rowToggle('battery', 'grad-green', 'Hemat baterai', saver ? 'Aktif' : 'Nonaktif', 'batterySaver', saver));
  },

  bindBattery(){
    this.bindToggleSwitches((key, checked) => {
      NebulaState.set(key, checked);
      this.toast(checked ? 'Hemat baterai diaktifkan' : 'Hemat baterai dinonaktifkan');
    });
  },

  // ---------- TENTANG TELEPON ----------

  renderAbout(){
    const dev = NebulaState.get('developerEnabled');
    return this.hero('Tentang telepon') + this.card(`
      <div class="settings-row"><div class="s-text"><div class="s-title">Versi Android</div><div class="s-sub">7.1.2 (Nougat)</div></div></div>
      <div class="settings-row"><div class="s-text"><div class="s-title">Versi NebulaUI</div><div class="s-sub">1.0</div></div></div>
      <div class="settings-row"><div class="s-text"><div class="s-title">Model</div><div class="s-sub">Nebula Device</div></div></div>
      <div class="settings-row" data-build-number>
        <div class="s-text"><div class="s-title">Nomor build</div><div class="s-sub">NEBULA_N2G48H.NEBULA1${dev ? ' · Pengembang aktif' : ''}</div></div>
      </div>
    `);
  },

  bindAbout(){
    const row = this.bodyEl.querySelector('[data-build-number]');
    row.addEventListener('click', () => {
      if (NebulaState.get('developerEnabled')) {
        this.toast('Anda sudah menjadi pengembang.');
        return;
      }
      this.buildTapCount++;
      const left = 7 - this.buildTapCount;
      if (this.buildTapCount >= 7) {
        NebulaState.set('developerEnabled', true);
        this.buildTapCount = 0;
        this.toast('Selamat! Sekarang Anda seorang pengembang.');
      } else if (this.buildTapCount >= 3) {
        this.toast(`Anda sekarang ${left} langkah lagi menjadi pengembang!`);
      }
    });
  },

  // ---------- OPSI PENGEMBANG ----------

  renderDeveloper(){
    const usb = NebulaState.get('usbDebugging');
    const touches = NebulaState.get('showTouches');
    const stayAwake = NebulaState.get('stayAwake');
    const animOff = NebulaState.get('animationsOff');
    const oem = NebulaState.get('oemUnlock');

    return this.hero('Opsi pengembang') +
      this.card(`
        <div class="settings-row">
          <div class="s-text"><div class="s-title">Opsi pengembang</div><div class="s-sub">Nonaktifkan untuk menyembunyikan menu ini</div></div>
          <label class="switch"><input type="checkbox" data-toggle="developerEnabled" checked><span class="switch-slider"></span></label>
        </div>
      `) +
      `<div class="settings-group-label">Debugging</div>` +
      this.card(
        this.rowToggle('developer', 'grad-teal', 'Debugging USB', usb ? 'Aktif' : 'Nonaktif', 'usbDebugging', usb) +
        this.rowToggle('developer', 'grad-teal', 'Tampilkan sentuhan', touches ? 'Aktif' : 'Nonaktif', 'showTouches', touches) +
        this.rowToggle('developer', 'grad-teal', 'Tetap bangun', stayAwake ? 'Aktif' : 'Nonaktif', 'stayAwake', stayAwake)
      ) +
      `<div class="settings-group-label">Tampilan & animasi</div>` +
      this.card(this.rowToggle('developer', 'grad-purple', 'Nonaktifkan semua animasi', animOff ? 'Aktif' : 'Nonaktif', 'animationsOff', animOff)) +
      `<div class="settings-group-label">Bootloader</div>` +
      this.card(this.rowToggle('developer', 'grad-pink', 'Buka kunci OEM', oem ? 'Diizinkan — berisiko!' : 'Terkunci', 'oemUnlock', oem));
  },

  bindDeveloper(){
    this.bindToggleSwitches((key, checked) => {
      if (key === 'developerEnabled' && !checked) {
        NebulaState.set('developerEnabled', false);
        this.toast('Opsi pengembang disembunyikan');
        this.goBack();
        return;
      }
      NebulaState.set(key, checked);
      this.render();
    });
  }
};

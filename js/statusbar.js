/* =========================================================
   NebulaUI — statusbar.js
   Update jam, tanggal, dan baterai. Mendukung format 12/24 jam
   dan override tanggal/waktu manual dari Setelan > Tanggal & waktu.
   ========================================================= */

const NebulaStatusBar = {
  manualDate: null, // Date object kalau diatur manual, null = pakai waktu asli

  init(){
    this.update();
    setInterval(() => this.update(), 1000 * 15);
    this.updateBattery();
    if (navigator.getBattery) {
      navigator.getBattery().then(battery => {
        this._battery = battery;
        this.updateBattery();
        battery.addEventListener('levelchange', () => this.updateBattery());
      });
    }

    NebulaState.subscribe('use24h', () => this.update());
    NebulaState.subscribe('usbDebugging', v => {
      const icon = document.getElementById('sb-usb-icon');
      if (icon) icon.style.display = v ? 'inline-block' : 'none';
    });
  },

  setManualOverride(dateStr, timeStr){
    // dateStr: "YYYY-MM-DD", timeStr: "HH:MM"
    this.manualDate = new Date(`${dateStr}T${timeStr}:00`);
    this.update();
  },

  clearManualOverride(){
    this.manualDate = null;
    this.update();
  },

  now(){
    return this.manualDate || new Date();
  },

  formatTime(date){
    const use24h = NebulaState.get('use24h') !== false;
    let h = date.getHours();
    const m = date.getMinutes().toString().padStart(2,'0');
    if (use24h) {
      return `${h.toString().padStart(2,'0')}:${m}`;
    }
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    return `${h}:${m} ${ampm}`;
  },

  formatDate(date){
    const hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    const bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    return `${hari[date.getDay()]}, ${date.getDate()} ${bulan[date.getMonth()]}`;
  },

  update(){
    const now = this.now();
    const time = this.formatTime(now);
    const date = this.formatDate(now);

    const sbClock = document.getElementById('sb-clock');
    const lockClock = document.getElementById('lock-clock');
    const lockDate = document.getElementById('lock-date');
    const shadeClock = document.getElementById('shade-clock');
    const shadeDate = document.getElementById('shade-date');

    if (sbClock) sbClock.textContent = time;
    if (lockClock) lockClock.textContent = time;
    if (lockDate) lockDate.textContent = date;
    if (shadeClock) shadeClock.textContent = time;
    if (shadeDate) shadeDate.textContent = date;
  },

  updateBattery(){
    let pct = 100;
    if (this._battery) {
      pct = Math.round(this._battery.level * 100);
    } else {
      pct = 84;
    }
    const fill = document.getElementById('sb-battery-fill');
    const label = document.getElementById('sb-battery-pct');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = pct + '%';
  }
};

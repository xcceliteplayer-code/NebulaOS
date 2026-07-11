/* =========================================================
   NebulaUI — state.js
   Arsitektur Status Global Terpusat: satu "otak" yang menyimpan
   state sistem dan menyiarkan perubahan ke semua komponen yang
   berlangganan (pub/sub), tanpa perlu reload halaman.
   ========================================================= */

const NebulaState = {
  data: {
    darkMode: false,
    wifiEnabled: true,
    dataEnabled: true,
    volume: 70,
    brightness: 80,
    fontScale: 1,        // 0.85 kecil, 1 normal, 1.15 besar, 1.3 sangat besar
    batterySaver: false,
    musicPlaying: false,
    trackTitle: 'Nebula Drift',
    trackArtist: 'Zen Waves',
    trackProgress: 30,   // 0-100
    developerEnabled: false,
    usbDebugging: false,
    showTouches: false,
    animationsOff: false,
  },

  listeners: {}, // key -> [callback]

  get(key){
    return this.data[key];
  },

  getAll(){
    return this.data;
  },

  set(key, value){
    if (this.data[key] === value) return;
    this.data[key] = value;
    (this.listeners[key] || []).forEach(fn => fn(value, key));
    (this.listeners['*'] || []).forEach(fn => fn(value, key));
  },

  toggle(key){
    this.set(key, !this.data[key]);
    return this.data[key];
  },

  // subscribe('darkMode', fn) -> dipanggil setiap kali darkMode berubah
  // subscribe('*', fn) -> dipanggil untuk perubahan key apa pun
  subscribe(key, fn){
    if (!this.listeners[key]) this.listeners[key] = [];
    this.listeners[key].push(fn);
  }
};

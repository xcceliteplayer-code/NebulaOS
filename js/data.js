/* =========================================================
   NebulaUI — data.js
   Berisi data statis: daftar aplikasi, dock, notifikasi, quick settings
   ========================================================= */

// Kumpulan ikon SVG sederhana (path saja, dibungkus di apps.js/homescreen.js)
const NEBULA_ICONS = {
  phone:  '<path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1.1L6.6 10.8z"/>',
  message:'<path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>',
  chrome: '<circle cx="12" cy="12" r="10"/>',
  camera: '<path d="M9 2l-1.8 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.2L15 2H9zm3 15.5c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"/>',
  gallery:'<path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>',
  playstore:'<path d="M3 3.6v16.8c0 .4.4.7.8.5l14-8.4c.3-.2.3-.7 0-.9l-14-8.4c-.4-.2-.8.1-.8.4z"/>',
  settings:'<path d="M19.4 13c.04-.3.06-.66.06-1s-.02-.7-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.66 11c-.05.3-.07.66-.07 1s.02.7.07 1l-2.11 1.63c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64L19.4 13zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>',
  clock:  '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.7V7z"/>',
  files:  '<path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>',
  calc:   '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM7 7h10v3H7V7zm0 5h3v3H7v-3zm5 0h3v3h-3v-3zm5 0h0v3h0v-3zM7 16h3v3H7v-3zm5 0h3v3h-3v-3zm5 0h0v3h0v-3z"/>',
  mail:   '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
  calendar:'<path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z"/>',
  music:  '<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>',
  maps:   '<path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z"/>',
  wifi:   '<path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C14.14 8.14 9.85 8.14 5 13z"/>',
  bluetooth:'<path d="M17.71 7.71L12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29 4.3-4.29zM13 5.83l1.88 1.88L13 9.59V5.83zm1.88 10.46L13 18.17v-3.76l1.88 1.88z"/>',
  flash:  '<path d="M7 2v11h3v9l7-12h-4l4-8z"/>',
  rotate: '<path d="M7.34 6.41L.86 12.9l6.49 6.48 6.49-6.48-6.5-6.49zM3.69 12.9l3.66-3.66L11 12.9l-3.66 3.66-3.65-3.66zm15.62-8.9h-6v2h6c1.1 0 2 .9 2 2v6h2V8c0-2.21-1.79-4-4-4zm0 16h-6v2h6c2.21 0 4-1.79 4-4v-6h-2v6c0 1.1-.9 2-2 2z"/>',
  dnd:    '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm5 11H7v-2h10v2z"/>',
  auto:   '<path d="M9.19 6.35c-2.04 2.29-3.44 5.58-3.19 9.65h-2C3.7 10.85 6.15 6.65 9.19 6.35zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.29 15.71C15.31 19.68 12.83 21 10 21c-4.42 0-8-3.58-8-8h2c0 3.31 2.69 6 6 6 2.29 0 4.29-1.29 5.29-3.18l1.42 1.89z"/>',
  apps:   '<circle cx="6" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="18" cy="6" r="1.8"/><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/><circle cx="6" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/>',
  storage:'<path d="M4 4h16v4H4V4zm0 6h16v10H4V10zm3 3v4h2v-4H7zm4 0v4h2v-4h-2z"/>',
  battery:'<path d="M17 5h-1V3h-8v2H7c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2z"/>',
  developer:'<path d="M8 17l-5-5 5-5 1.4 1.4L5.8 12l3.6 3.6L8 17zm8 0l-1.4-1.4L18.2 12l-3.6-3.6L16 7l5 5-5 5z"/>',
  check:  '<path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/>',
  lockClosed:'<path d="M12 17a2 2 0 002-2 2 2 0 00-2-2 2 2 0 00-2 2 2 2 0 002 2zm6-9h-1V6a5 5 0 00-10 0v2H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V10a2 2 0 00-2-2zM9 6a3 3 0 016 0v2H9V6z"/>',
  chevron:'<path d="M9 6l6 6-6 6" stroke="#b7bdc6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  cellular:'<path d="M2 22h2v-4H2v4zm4 0h2v-8H6v8zm4 0h2v-12h-2v12zm4 0h2v-16h-2v16zm4 0h2V2h-2v20z"/>',
};

// Daftar aplikasi utama di layar Home
const HOME_APPS = [
  {id:'phone',   name:'Telepon',   icon:'phone',    bg:'bg-green'},
  {id:'chrome',  name:'Chrome',    icon:'chrome',   bg:'bg-blue'},
  {id:'message', name:'Pesan',     icon:'message',  bg:'bg-teal'},
  {id:'camera',  name:'Kamera',    icon:'camera',   bg:'bg-gray'},
  {id:'gallery', name:'Galeri',    icon:'gallery',  bg:'bg-purple'},
  {id:'mail',    name:'Gmail',     icon:'mail',     bg:'bg-red'},
  {id:'maps',    name:'Peta',      icon:'maps',     bg:'bg-green'},
  {id:'calendar',name:'Kalender',  icon:'calendar', bg:'bg-blue'},
];

// Ikon dock (bawah layar Home)
const DOCK_APPS = [
  {id:'phone',    name:'',  icon:'phone',    bg:'bg-green'},
  {id:'message',  name:'',  icon:'message',  bg:'bg-teal'},
  {id:'chrome',   name:'',  icon:'chrome',   bg:'bg-blue'},
  {id:'drawer',   name:'',  icon:'apps',     bg:'bg-gray'},
];

// Semua aplikasi (App Drawer) — Android 7.1.2 + NebulaUI
const ALL_APPS = [
  ...HOME_APPS,
  {id:'playstore', name:'Play Store', icon:'playstore', bg:'bg-blue'},
  {id:'settings',  name:'Setelan',    icon:'settings',   bg:'bg-gray'},
  {id:'clock',     name:'Jam',        icon:'clock',      bg:'bg-orange'},
  {id:'files',     name:'File Nebula',icon:'files',      bg:'bg-yellow'},
  {id:'calc',      name:'Kalkulator', icon:'calc',       bg:'bg-indigo'},
  {id:'music',     name:'Musik',      icon:'music',      bg:'bg-pink'},
];

// Notifikasi contoh
const SAMPLE_NOTIFS = [
  {
    app:'NebulaUI', title:'Pembaruan sistem tersedia', text:'NebulaUI 1.0 — build siap dipasang',
    time:'09:41', bg:'bg-indigo', icon:'settings'
  },
  {
    app:'Pesan', title:'Rian', text:'Bro, jadi ngumpul jam berapa?',
    time:'08:12', bg:'bg-teal', icon:'message'
  },
  {
    app:'Gmail', title:'Tim NebulaOS', text:'Rilis catatan v2.0 sudah tersedia',
    time:'Kemarin', bg:'bg-red', icon:'mail'
  },
];

// Jaringan Wi-Fi tersedia (dipakai layar Setelan > Wi-Fi)
const WIFI_NETWORKS = [
  {name:'NebulaNet_5G', secure:true},
  {name:'NebulaNet_2.4G', secure:true},
  {name:'Warnet Sudut', secure:false},
  {name:'Kos_Ibu_Kantin', secure:true},
];

// Perangkat Bluetooth yang pernah dipasangkan
const BT_DEVICES = [
  {name:'Nebula Buds Pro', connected:true},
  {name:'Zen Speaker Mini', connected:false},
  {name:'Rian\'s Redmi', connected:false},
];

// Perkiraan ukuran penyimpanan tiap aplikasi (layar Setelan > Aplikasi)
const APP_STORAGE = {
  phone:'2.1 MB', chrome:'184 MB', message:'12 MB', camera:'45 MB', gallery:'8.4 MB',
  mail:'96 MB', maps:'210 MB', calendar:'6.2 MB', playstore:'34 MB', clock:'3.1 MB',
  files:'5.4 MB', calc:'1.8 MB', music:'22 MB',
};

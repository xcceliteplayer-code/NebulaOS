/* =========================================================
   NebulaUI — main.js
   Entry point: inisialisasi semua modul + langganan efek global
   yang tersambung langsung ke NebulaState (otak pusat sistem).
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  NebulaStatusBar.init();
  NebulaLockScreen.init();
  NebulaHomeScreen.init();
  NebulaNotifications.init();
  NebulaControlCenter.init();
  NebulaApps.init();
  NebulaNav.init();

  const device = document.getElementById('device');
  const screenEl = document.getElementById('screen');

  // Dark mode: satu sumber kebenaran (NebulaState) menyiarkan ke SELURUH
  // sistem sekaligus — wallpaper, jendela aplikasi, panel kontrol, dst —
  // cukup lewat satu class di root #device, tanpa reload apa pun.
  NebulaState.subscribe('darkMode', v => device.classList.toggle('dark', v));

  // Ukuran font global (dipakai beberapa elemen teks lewat var(--scale))
  NebulaState.subscribe('fontScale', v => screenEl.style.setProperty('--scale', v));

  // Opsi pengembang: nonaktifkan semua transisi/animasi CSS di seluruh device
  NebulaState.subscribe('animationsOff', v => device.classList.toggle('no-animations', v));

  // Opsi pengembang: hemat baterai memberi tint oranye pada status bar
  NebulaState.subscribe('batterySaver', v => screenEl.classList.toggle('battery-saver', v));

  // Opsi pengembang: tampilkan titik sentuhan di mana pun layar disentuh
  screenEl.addEventListener('pointerdown', e => {
    if (!NebulaState.get('showTouches')) return;
    const rect = screenEl.getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'touch-indicator';
    dot.style.left = (e.clientX - rect.left) + 'px';
    dot.style.top = (e.clientY - rect.top) + 'px';
    screenEl.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove());
  });

  // Terapkan kecerahan & font-scale awal
  NebulaControlCenter && document.getElementById('cc-brightness') &&
    (screenEl.style.filter = `brightness(${NebulaState.get('brightness')/100})`);
  screenEl.style.setProperty('--scale', NebulaState.get('fontScale'));

  console.log('%cNebulaUI', 'color:#5b7bf5;font-size:16px;font-weight:bold;', '— Android 7.1.2 (Modern Shell) ready.');
});

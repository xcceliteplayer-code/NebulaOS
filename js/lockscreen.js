/* =========================================================
   NebulaUI — lockscreen.js
   Logika swipe-up untuk membuka lock screen
   ========================================================= */

const NebulaLockScreen = {
  el: null,
  zone: null,
  startY: 0,
  currentY: 0,
  dragging: false,

  init(){
    this.el = document.getElementById('lockscreen');
    this.zone = document.getElementById('lock-swipe-zone');

    this.zone.addEventListener('touchstart', e => this.onStart(e.touches[0].clientY), {passive:true});
    this.zone.addEventListener('touchmove', e => this.onMove(e.touches[0].clientY), {passive:true});
    this.zone.addEventListener('touchend', () => this.onEnd());

    // Dukungan mouse untuk testing di desktop
    this.zone.addEventListener('mousedown', e => { this.dragging = true; this.onStart(e.clientY); });
    window.addEventListener('mousemove', e => { if (this.dragging) this.onMove(e.clientY); });
    window.addEventListener('mouseup', () => { if (this.dragging) { this.dragging = false; this.onEnd(); } });

    // Tap juga bisa membuka (kemudahan untuk desktop)
    this.zone.addEventListener('click', () => this.unlock());
  },

  onStart(y){
    this.startY = y;
    this.currentY = y;
    this.el.style.transition = 'none';
  },

  onMove(y){
    this.currentY = y;
    const delta = Math.min(0, y - this.startY);
    this.el.style.transform = `translateY(${delta}px)`;
  },

  onEnd(){
    const delta = this.currentY - this.startY;

    // Set transition dulu, lalu paksa reflow (baca offsetHeight) sebelum
    // mengubah transform — kalau tidak, browser bisa menggabungkan kedua
    // perubahan jadi satu frame dan animasinya terasa "melompat" kaku.
    this.el.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1)';
    void this.el.offsetHeight;

    if (delta < -80) {
      this.unlock();
    } else {
      this.el.style.transform = 'translateY(0)';
    }
  },

  unlock(){
    this.el.classList.add('unlocking');
    this.el.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1)';
    this.el.style.transform = 'translateY(-100%)';
    setTimeout(() => {
      this.el.style.display = 'none';
    }, 350);
  },

  lock(){
    this.el.style.display = 'flex';
    this.el.classList.remove('unlocking');
    this.el.style.transition = '';
    this.el.style.transform = '';
  }
};

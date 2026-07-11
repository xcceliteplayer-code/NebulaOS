/* =========================================================
   NebulaUI — gestures.js
   Fluid Motion Engine: panel menempel & mengikuti koordinat jari
   secara instan saat diseret (real-time dragging), lalu snap
   terbuka/tertutup dengan efek pantulan (elastic rebound) khas
   iOS/HyperOS saat jari dilepas.
   ========================================================= */

const NebulaDrag = {
  /**
   * Membuat "sheet" yang bisa diseret vertikal.
   * direction 'down' -> panel tersembunyi di ATAS layar (translateY(-100%)),
   *                      diseret ke BAWAH untuk membuka.
   * direction 'up'   -> panel tersembunyi di BAWAH layar (translateY(100%)),
   *                      diseret ke ATAS untuk membuka.
   */
  create(panel, direction = 'down'){
    let startY = 0, curY = 0, dragging = false;
    let isOpen = panel.classList.contains('open');

    const dist = () => panel.getBoundingClientRect().height || panel.offsetHeight || 600;

    const start = (y) => {
      dragging = true;
      startY = y;
      curY = y;
      panel.style.transition = 'none';
    };

    const move = (y) => {
      if (!dragging) return;
      curY = y;
      const delta = curY - startY;
      const d = dist();
      const base = isOpen ? 0 : (direction === 'down' ? -d : d);
      let pos = base + delta;

      // Rubber-band: begitu ditarik melewati batas terbuka/tertutup,
      // gerakannya diperlambat (dibagi 4) supaya terasa elastis, bukan kaku.
      if (direction === 'down') {
        if (pos > 0) pos = pos / 4;
        if (pos < -d) pos = -d + (pos + d) / 4;
      } else {
        if (pos < 0) pos = pos / 4;
        if (pos > d) pos = d + (pos - d) / 4;
      }
      panel.style.transform = `translateY(${pos}px)`;
    };

    const end = () => {
      if (!dragging) return;
      dragging = false;
      const delta = curY - startY;
      const d = dist();
      const threshold = d * 0.28;
      let shouldOpen;

      if (direction === 'down') {
        shouldOpen = isOpen ? !(delta < -threshold) : (delta > threshold);
      } else {
        shouldOpen = isOpen ? !(delta > threshold) : (delta < -threshold);
      }

      // cubic-bezier dengan overshoot (>1 di titik tengah) = efek rebound
      panel.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1)';
      panel.style.transform = '';
      panel.classList.toggle('open', shouldOpen);
      isOpen = shouldOpen;
    };

    const bindZone = (zone) => {
      zone.addEventListener('touchstart', e => start(e.touches[0].clientY), {passive:true});
      zone.addEventListener('touchmove', e => move(e.touches[0].clientY), {passive:true});
      zone.addEventListener('touchend', end);

      // Dukungan mouse untuk uji coba di desktop
      zone.addEventListener('mousedown', e => {
        start(e.clientY);
        const mm = ev => move(ev.clientY);
        const mu = () => {
          end();
          window.removeEventListener('mousemove', mm);
          window.removeEventListener('mouseup', mu);
        };
        window.addEventListener('mousemove', mm);
        window.addEventListener('mouseup', mu);
      });
    };

    return {
      bindZone,
      isOpen: () => isOpen,
      open(){
        panel.style.transition = 'transform .4s cubic-bezier(.34,1.56,.64,1)';
        panel.style.transform = '';
        panel.classList.add('open');
        isOpen = true;
      },
      close(){
        panel.style.transition = 'transform .35s ease';
        panel.style.transform = '';
        panel.classList.remove('open');
        isOpen = false;
      }
    };
  }
};

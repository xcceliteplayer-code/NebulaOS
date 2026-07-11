/* =========================================================
   NebulaUI — ripple.js
   Efek ripple ala Material Design saat elemen ditekan
   ========================================================= */

const NebulaRipple = {
  // Tempelkan efek ripple ke sebuah elemen (nav-btn, icon-glyph, calc-btn, dll)
  attach(el){
    if (!el || el.dataset.rippleBound) return;
    el.dataset.rippleBound = 'true';
    el.classList.add('ripple-container');
    el.addEventListener('pointerdown', e => this.spawn(el, e));
  },

  spawn(el, e){
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const span = document.createElement('span');
    span.className = 'ripple-effect';

    const x = (e.clientX ?? rect.left + rect.width / 2) - rect.left - size / 2;
    const y = (e.clientY ?? rect.top + rect.height / 2) - rect.top - size / 2;

    span.style.width = span.style.height = size + 'px';
    span.style.left = x + 'px';
    span.style.top = y + 'px';

    el.appendChild(span);
    span.addEventListener('animationend', () => span.remove());
  }
};

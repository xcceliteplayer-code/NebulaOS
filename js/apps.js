/* =========================================================
   NebulaUI — apps.js
   Logika membuka aplikasi ke dalam #app-window.
   Setelan didelegasikan sepenuhnya ke NebulaSettings.
   ========================================================= */

const NebulaApps = {
  openApps: [], // riwayat aplikasi yang pernah dibuka (untuk Recents)

  init(){},

  open(appId){
    const app = ALL_APPS.find(a => a.id === appId);
    if (!app) return;

    if (!this.openApps.includes(app)) {
      this.openApps.push(app);
    }

    const win = document.getElementById('app-window');
    const title = document.getElementById('app-window-title');
    const body = document.getElementById('app-window-body');

    if (appId === 'settings') {
      NebulaSettings.open(body, title);
    } else {
      title.textContent = app.name;
      title.classList.add('title-visible');
      body.innerHTML = this.renderAppBody(appId, app);
      if (appId === 'calc') this.bindCalculator(body);
    }

    win.classList.add('open');
    win.dataset.currentApp = appId;
  },

  close(){
    document.getElementById('app-window').classList.remove('open');
  },

  renderAppBody(appId, app){
    switch(appId){
      case 'calc': return this.calculatorHTML();
      default: return this.genericHTML(app);
    }
  },

  genericHTML(app){
    return `
      <div class="about-block">
        <div class="about-logo">${(app.name||'?').charAt(0)}</div>
        <div class="about-name">${app.name}</div>
        <div class="about-line">Simulasi aplikasi ini belum diimplementasikan sepenuhnya.<br>Ini adalah placeholder di dalam NebulaUI.</div>
      </div>
    `;
  },

  calculatorHTML(){
    return `
      <div class="calc-display" id="calc-display">0</div>
      <div class="calc-grid" id="calc-grid">
        ${['7','8','9','÷','4','5','6','×','1','2','3','−','C','0','=','+']
          .map(k => `<button class="calc-btn ${['÷','×','−','+'].includes(k)?'op':''} ${k==='='?'eq':''}" data-key="${k}">${k}</button>`).join('')}
      </div>
    `;
  },

  // Regex whitelist mencegah string apa pun selain angka/operator matematika
  // masuk ke Function() — menutup celah injeksi kode.
  SAFE_EXPR_REGEX: /^[0-9+\-*/.\s]+$/,

  evaluateExpr(rawExpr){
    const safeExpr = rawExpr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    if (!safeExpr || !this.SAFE_EXPR_REGEX.test(safeExpr)) return 'Error';
    try {
      // eslint-disable-next-line no-new-func
      const result = Function(`"use strict"; return (${safeExpr})`)();
      if (typeof result !== 'number' || !isFinite(result)) return 'Error';
      return String(result);
    } catch (e) {
      return 'Error';
    }
  },

  bindCalculator(body){
    const display = body.querySelector('#calc-display');
    let expr = '';
    body.querySelectorAll('.calc-btn').forEach(btn => {
      NebulaRipple.attach(btn);
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        if (key === 'C') expr = '';
        else if (key === '=') expr = this.evaluateExpr(expr);
        else expr += key;
        display.textContent = expr || '0';
      });
    });
  }
};

/* =========================================================
   NebulaUI — controlcenter.js
   Control Center (gaya HyperOS): dibuka dengan menggeser dari
   pojok KANAN atas layar. Berisi tile besar Wi-Fi & Data Seluler,
   slider volume & kecerahan, serta mini music player — semuanya
   terhubung ke NebulaState (otak status pusat).
   ========================================================= */

const NebulaControlCenter = {
  engine: null,
  progressTimer: null,

  init(){
    const panel = document.getElementById('control-center');
    this.engine = NebulaDrag.create(panel, 'down');
    this.engine.bindZone(document.getElementById('corner-right'));
    this.engine.bindZone(panel);

    this.bindTiles();
    this.bindSliders();
    this.bindMusic();
    this.syncFromState();

    // Ikut berubah kalau state diubah dari tempat lain (mis. dari Setelan)
    NebulaState.subscribe('wifiEnabled', () => this.syncFromState());
    NebulaState.subscribe('dataEnabled', () => this.syncFromState());
    NebulaState.subscribe('brightness', v => this.applyBrightness(v));
    NebulaState.subscribe('musicPlaying', v => this.syncMusicButton(v));
  },

  bindTiles(){
    const wifiTile = document.getElementById('cc-wifi');
    const dataTile = document.getElementById('cc-data');
    NebulaRipple.attach(wifiTile);
    NebulaRipple.attach(dataTile);

    wifiTile.addEventListener('click', () => NebulaState.toggle('wifiEnabled'));
    dataTile.addEventListener('click', () => NebulaState.toggle('dataEnabled'));
  },

  syncFromState(){
    const wifiOn = NebulaState.get('wifiEnabled');
    const dataOn = NebulaState.get('dataEnabled');
    const wifiTile = document.getElementById('cc-wifi');
    const dataTile = document.getElementById('cc-data');

    wifiTile.classList.toggle('active', wifiOn);
    dataTile.classList.toggle('active', dataOn);
    document.getElementById('cc-wifi-sub').textContent = wifiOn ? 'Aktif' : 'Nonaktif';
    document.getElementById('cc-data-sub').textContent = dataOn ? 'Aktif' : 'Nonaktif';
  },

  bindSliders(){
    const volume = document.getElementById('cc-volume');
    const brightness = document.getElementById('cc-brightness');

    volume.value = NebulaState.get('volume');
    brightness.value = NebulaState.get('brightness');

    volume.addEventListener('input', () => NebulaState.set('volume', Number(volume.value)));
    brightness.addEventListener('input', () => NebulaState.set('brightness', Number(brightness.value)));
  },

  applyBrightness(v){
    // Efek nyata: seluruh layar ponsel meredup/terang sesuai slider,
    // tersambung langsung ke #screen lewat CSS filter.
    document.getElementById('screen').style.filter = `brightness(${Math.max(0.35, v / 100)})`;
    // Sinkronkan posisi slider kalau brightness diubah dari tempat lain (mis. Setelan)
    const brightness = document.getElementById('cc-brightness');
    if (Number(brightness.value) !== v) brightness.value = v;
  },

  bindMusic(){
    const playBtn = document.getElementById('cc-music-play');
    NebulaRipple.attach(playBtn);
    playBtn.addEventListener('click', () => NebulaState.toggle('musicPlaying'));

    document.getElementById('cc-music-title').textContent = NebulaState.get('trackTitle');
    document.getElementById('cc-music-artist').textContent = NebulaState.get('trackArtist');
    this.setProgress(NebulaState.get('trackProgress'));
    this.syncMusicButton(NebulaState.get('musicPlaying'));
  },

  syncMusicButton(playing){
    const icon = document.getElementById('cc-music-play-icon');
    const art = document.querySelector('.cc-music-art');
    icon.innerHTML = playing
      ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'   // ikon pause
      : '<path d="M8 5v14l11-7z"/>';               // ikon play
    art.classList.toggle('spinning', playing);

    clearInterval(this.progressTimer);
    if (playing) {
      this.progressTimer = setInterval(() => {
        let p = NebulaState.get('trackProgress') + 1;
        if (p >= 100) p = 0;
        NebulaState.set('trackProgress', p);
        this.setProgress(p);
      }, 600);
    }
  },

  setProgress(p){
    const fill = document.getElementById('cc-music-progress-fill');
    if (fill) fill.style.width = p + '%';
  },

  open(){ this.engine && this.engine.open(); },
  close(){ this.engine && this.engine.close(); },
  isOpen(){ return this.engine ? this.engine.isOpen() : false; }
};

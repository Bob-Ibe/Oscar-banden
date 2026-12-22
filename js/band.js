/* De band in de opening: in code getekend, met licht van achteren. */
(function () {
  const FILM = /[?&]film=1/.test(location.search), Q = []; window.OBraf = FILM ? (f) => Q.push(f) : (f) => requestAnimationFrame(f); window.OBstap = (ms) => { Q.splice(0).forEach((f) => f(ms)); };
  const raf = window.OBraf, c = document.getElementById('band'), T = window.THREE; if (!c || !T) return;
  let r; try { r = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); } catch (e) { c.style.display = 'none'; return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 0, 5.0);
  const g = new T.Group(), wiel = new T.Group(); g.add(wiel); sc.add(g);

  // profiel van de band: straal, breedte
  const P = [], v = (a, b) => P.push(new T.Vector2(a, b));
  v(0.64, -0.25); v(0.70, -0.30); v(0.80, -0.325); v(0.90, -0.31); v(0.96, -0.28); v(0.99, -0.24); v(1.0, -0.2);
  [-0.11, 0, 0.11].forEach((y) => { v(1.0, y - 0.03); v(0.962, y - 0.022); v(0.962, y + 0.022); v(1.0, y + 0.03); });
  v(1.0, 0.2); v(0.99, 0.24); v(0.96, 0.28); v(0.90, 0.31); v(0.80, 0.325); v(0.70, 0.30); v(0.64, 0.25);

  // profielblokken als reliëf
  const k = document.createElement('canvas'); k.width = 64; k.height = 256; const x = k.getContext('2d');
  x.fillStyle = '#888'; x.fillRect(0, 0, 64, 256); x.strokeStyle = '#000'; x.lineWidth = 5;
  [[70, 128], [128, 186]].forEach(([a, b], i) => { for (let n = -1; n < 3; n++) { x.beginPath(); x.moveTo(n * 32 + (i ? 30 : 0), a); x.lineTo(n * 32 + (i ? 0 : 30), b); x.stroke(); } });
  x.lineWidth = 2; x.strokeStyle = '#444'; [22, 30, 226, 234].forEach((y) => { x.beginPath(); x.moveTo(0, y); x.lineTo(64, y); x.stroke(); });
  const bump = new T.CanvasTexture(k); bump.wrapS = bump.wrapT = T.RepeatWrapping; bump.repeat.set(44, 1);

  const rubber = new T.MeshStandardMaterial({ color: 0x101011, roughness: 0.72, metalness: 0.05, bumpMap: bump, bumpScale: 2.2, side: T.DoubleSide });
  const band = new T.Mesh(new T.LatheGeometry(P, 120), rubber); band.rotation.x = Math.PI / 2; wiel.add(band);
  const staal = new T.MeshStandardMaterial({ color: 0xc4c7cd, roughness: 0.32, metalness: 0.55 }), donker = new T.MeshStandardMaterial({ color: 0x17181b, roughness: 0.5, metalness: 0.5, side: T.DoubleSide });
  const ton = new T.Mesh(new T.CylinderGeometry(0.64, 0.64, 0.5, 72, 1, true), donker); ton.rotation.x = Math.PI / 2; wiel.add(ton);
  const lip = new T.Mesh(new T.TorusGeometry(0.632, 0.024, 12, 96), staal); lip.position.z = 0.25; wiel.add(lip);
  for (let i = 0; i < 10; i++) { const a = (Math.floor(i / 2) / 5) * Math.PI * 2 + (i % 2 ? 0.09 : -0.09), s = new T.Mesh(new T.BoxGeometry(0.52, 0.045, 0.04), staal); s.position.set(Math.cos(a) * 0.37, Math.sin(a) * 0.37, 0.2); s.rotation.z = a; wiel.add(s); }
  const naaf = new T.Mesh(new T.CylinderGeometry(0.12, 0.15, 0.09, 32), staal); naaf.rotation.x = Math.PI / 2; naaf.position.z = 0.22; wiel.add(naaf);
  const schijf = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.03, 56), new T.MeshStandardMaterial({ color: 0x5a5c62, roughness: 0.4, metalness: 0.7 })); schijf.rotation.x = Math.PI / 2; schijf.position.z = 0.04; g.add(schijf);
  const klauw = new T.Mesh(new T.BoxGeometry(0.17, 0.34, 0.1), new T.MeshStandardMaterial({ color: 0xff3b1f, roughness: 0.45 })); klauw.position.set(0.36, 0.1, 0.09); klauw.rotation.z = -0.3; g.add(klauw);

  sc.add(new T.AmbientLight(0xffffff, 0.12));
  const a1 = new T.DirectionalLight(0xffffff, 5); a1.position.set(-3, 2.5, -4); sc.add(a1);
  const a2 = new T.DirectionalLight(0xff3b1f, 6); a2.position.set(3.5, -1.5, -3); sc.add(a2);
  const voor = new T.DirectionalLight(0xffffff, 0); voor.position.set(2.5, 3, 5); sc.add(voor);

  const stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches, io = (t) => t * t * (3 - 2 * t), cl = (t) => Math.max(0, Math.min(1, t));
  let t0 = 0, vorige = 0, zicht = true, maat = 0;
  function pas() { const w = c.clientWidth; if (w && w !== maat) { maat = w; r.setSize(w, w, false); } }
  function beeld(nu) {
    raf(beeld); if (!zicht && !FILM) return; if (!t0) t0 = vorige = nu; pas();
    const t = (nu - t0) / 1000, dt = Math.min(0.05, (nu - vorige) / 1000); vorige = nu;
    const draai = stil ? 1 : io(cl((t - 1.3) / 2.6)), rol = cl(window.scrollY / window.innerHeight);
    g.rotation.y = -0.02 - 0.78 * draai - rol * 0.55; g.rotation.x = 0.1 * draai; voor.intensity = 2.6 * draai;
    if (!stil) wiel.rotation.z -= dt * (0.22 + rol * 2);
    r.render(sc, cam);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { zicht = e[0].isIntersecting; }).observe(c);
  window.OB = { band: { zet: (d) => { g.rotation.y = -0.8 * d; voor.intensity = 2.6 * d; pas(); r.render(sc, cam); } } };
  raf(beeld);
})();

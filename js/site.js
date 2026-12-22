/* Oscar Banden: opening, dot-letters, straat, kaarten en maatkiezer. */
(function () {
  const $ = (s, o) => (o || document).querySelector(s), $$ = (s, o) => Array.from((o || document).querySelectorAll(s));
  const cl = (t) => Math.max(0, Math.min(1, t)), ss = (a, b, t) => { t = cl((t - a) / (b - a)); return t * t * (3 - 2 * t); };
  const stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches, WA = 'https://wa.me/31627299548';
  function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- dot-letters (5 x 7) ---------- */
  const F = { A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110', C: '01110100011000010000100001000101110', D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111', F: '11111100001000011110100001000010000', G: '01110100011000010111100011000101111', H: '10001100011000111111100011000110001', I: '01110001000010000100001000010001110', J: '00111000100001000010000101001001100', K: '10001100101010011000101001001010001', L: '10000100001000010000100001000011111', M: '10001110111010110101100011000110001', N: '10001110011010110011100011000110001', O: '01110100011000110001100011000101110', P: '11110100011000111110100001000010000', Q: '01110100011000110001101011001001101', R: '11110100011000111110101001001010001', S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', U: '10001100011000110001100011000101110', V: '10001100011000110001100010101000100', W: '10001100011000110101101011101110001', X: '10001100010101000100010101000110001', Y: '10001100010101000100001000010000100', Z: '11111000010001000100010001000011111', ' ': '0'.repeat(35), '.': '00000000000000000000000000110001100' };
  const r1 = rng(7);
  $$('[data-dots]').forEach((el) => {
    const t = el.dataset.dots.toUpperCase(); let s = '';
    [...t].forEach((ch, n) => { const g = F[ch] || F[' ']; for (let i = 0; i < 35; i++) { const x = n * 6 + (i % 5) + 0.5, y = Math.floor(i / 5) + 0.5, aan = g[i] === '1'; s += '<circle cx="' + x + '" cy="' + y + '" r=".49"' + (aan ? ' class="aan" style="animation-delay:' + (r1() * 0.9).toFixed(2) + 's"' : '') + '/>'; } });
    el.innerHTML = '<svg viewBox="0 0 ' + (t.length * 6 - 1) + ' 7" aria-hidden="true">' + s + '</svg>';
  });

  /* ---------- opening: gepixelde cirkel ---------- */
  (function () {
    const c = $('#open'); if (stil || /[?&]stil=1/.test(location.search)) { c.remove(); document.body.classList.add('klaar'); return; }
    const x = c.getContext('2d'), W = c.width = Math.ceil(innerWidth / 2), H = c.height = Math.ceil(innerHeight / 2), cel = Math.max(9, Math.round(W / 46)), rr = rng(3);
    const ruis = []; for (let i = 0; i < Math.ceil(W / cel) * Math.ceil(H / cel); i++) ruis.push(rr());
    const max = Math.hypot(W, H) / 2 + cel * 6; let t0 = 0;
    x.fillStyle = '#050506'; x.fillRect(0, 0, W, H);
    function stap(nu) {
      if (!t0) t0 = nu; const t = cl((nu - t0 - 250) / 1500), R = max * t * t * (3 - 2 * t); x.clearRect(0, 0, W, H); x.fillStyle = '#050506';
      let n = 0; for (let j = 0; j * cel < H; j++) for (let i = 0; i * cel < W; i++) { const d = Math.hypot(i * cel + cel / 2 - W / 2, j * cel + cel / 2 - H / 2); if (d > R - ruis[n++] * cel * 5) x.fillRect(i * cel, j * cel, cel, cel); }
      if (t > 0.15) document.body.classList.add('klaar');
      if (t < 1) window.OBraf(stap); else c.remove();
    }
    window.OBraf(stap);
  })();

  /* ---------- straat ---------- */
  function straat(nacht) {
    const r = rng(21), rl = rng(5), H = 620, huizen = []; let x = -30;
    while (x < 1640) { const w = 150 + r() * 80, h = 330 + r() * 200; huizen.push({ x, w, h, type: Math.floor(r() * 4), kl: Math.floor(r() * 5) }); x += w + 3; }
    const dagK = ['#8f4d3b', '#6d382d', '#a5664d', '#51403a', '#b7a189'], nachtK = ['#16141a', '#121116', '#1a161b', '#0f0f13', '#1c1a1f'];
    const borden = ['OSCAR', 'BANDEN', 'MONTAGE', 'SERVICE', 'NIEUW', 'GEBRUIKT', 'VOORRAAD'];
    huizen.slice().sort((a, b) => Math.abs(a.x + a.w / 2 - 800) - Math.abs(b.x + b.w / 2 - 800)).forEach((h, i) => { if (i < borden.length) { h.bord = borden[i]; h.staand = i % 2 === 0; h.rood = i % 3 !== 2; h.d = i * 0.16; } });
    let s = '', b2 = '';
    huizen.forEach((h) => {
      const top = H - h.h, kl = nacht ? nachtK[h.kl] : dagK[h.kl], lijst = nacht ? '#2a2830' : '#efe9dc', m = h.x + h.w / 2;
      s += '<rect x="' + h.x + '" y="' + top + '" width="' + h.w + '" height="' + h.h + '" fill="' + kl + '"/>';
      if (h.type === 0) s += '<polygon points="' + h.x + ',' + top + ' ' + m + ',' + (top - h.w * 0.46) + ' ' + (h.x + h.w) + ',' + top + '" fill="' + kl + '"/>';
      else if (h.type === 1) { for (let i = 0; i < 4; i++) { const b = h.w * (1 - i * 0.24); s += '<rect x="' + (m - b / 2) + '" y="' + (top - (i + 1) * 17) + '" width="' + b + '" height="18" fill="' + kl + '"/>'; } }
      else if (h.type === 2) s += '<path d="M' + h.x + ' ' + top + 'q' + h.w * 0.26 + ' -6 ' + h.w * 0.3 + ' -46h' + h.w * 0.4 + 'q4 40 ' + h.w * 0.3 + ' 46z" fill="' + kl + '"/><rect x="' + (m - h.w * 0.24) + '" y="' + (top - 56) + '" width="' + h.w * 0.48 + '" height="10" fill="' + lijst + '"/>';
      else s += '<rect x="' + (h.x - 3) + '" y="' + (top - 12) + '" width="' + (h.w + 6) + '" height="13" fill="' + lijst + '"/>';
      const kol = h.w > 190 ? 3 : 2, rij = Math.floor((h.h - 150) / 84), vw = 34, tus = (h.w - kol * vw) / (kol + 1);
      for (let j = 0; j < rij; j++) for (let i = 0; i < kol; i++) { const aan = rl() < 0.42, wx = h.x + tus + i * (vw + tus), wy = top + 30 + j * 84; s += '<rect x="' + wx + '" y="' + wy + '" width="' + vw + '" height="58" fill="' + (nacht ? (aan ? '#ffcf87' : '#1d1b20') : '#333c45') + '" stroke="' + lijst + '" stroke-width="' + (nacht ? 1 : 3) + '"/>'; }
      // begane grond
      const gy = H - 120;
      if (h.bord && !h.staand) { s += '<rect x="' + (h.x + 10) + '" y="' + (gy + 22) + '" width="' + (h.w - 20) + '" height="98" fill="' + (nacht ? '#3a2c22' : '#17181b') + '"/>'; for (let i = 0; i < 4; i++) s += '<circle cx="' + (h.x + 34 + i * 32) + '" cy="' + (H - 19) + '" r="15" fill="none" stroke="#050505" stroke-width="9"/>'; }
      else s += '<rect x="' + (h.x + 12) + '" y="' + (gy + 30) + '" width="34" height="90" fill="' + (nacht ? '#0b0b0d' : '#2c2623') + '"/><rect x="' + (h.x + 58) + '" y="' + (gy + 30) + '" width="' + (h.w - 72) + '" height="58" fill="' + (nacht ? (rl() < 0.5 ? '#ffd9a0' : '#19181c') : '#39434c') + '" stroke="' + lijst + '" stroke-width="2"/>';
      if (h.bord) {
        const k = h.rood ? '#ff3b1f' : '#fff4e6', uit = '#b9b6ae', stijl = 'font:italic 800 ' + (h.staand ? 40 : 34) + 'px \'Avenir Next Condensed\',\'Arial Narrow\',Arial,sans-serif';
        const gl = nacht ? ' class="neon" style="--d:' + h.d.toFixed(2) + 's;filter:drop-shadow(0 0 5px ' + k + ') drop-shadow(0 0 16px ' + k + ')"' : '';
        if (h.staand) { const bx = h.x + h.w - 30, by = top + 40, bh = h.bord.length * 42 + 18; b2 += '<rect x="' + bx + '" y="' + by + '" width="54" height="' + bh + '" fill="#0c0c0e" stroke="' + (nacht ? '#2a2a2e' : '#3a3a3e') + '"/><g' + gl + '>'; [...h.bord].forEach((ch, i) => { b2 += '<text x="' + (bx + 27) + '" y="' + (by + 44 + i * 42) + '" text-anchor="middle" fill="' + (nacht ? k : uit) + '" style="' + stijl + '">' + ch + '</text>'; }); b2 += '</g>'; }
        else b2 += '<rect x="' + (h.x + 6) + '" y="' + (gy - 30) + '" width="' + (h.w - 12) + '" height="48" fill="#0c0c0e"/><g' + gl + '><text x="' + m + '" y="' + (gy + 6) + '" text-anchor="middle" textLength="' + Math.min(h.w - 34, h.bord.length * 24) + '" fill="' + (nacht ? k : uit) + '" style="' + stijl + '">' + h.bord + '</text></g>';
      }
    });
    for (let lx = 130; lx < 1600; lx += 335) s += '<rect x="' + lx + '" y="' + (H - 190) + '" width="5" height="190" fill="#0d0d0f"/><rect x="' + (lx - 14) + '" y="' + (H - 196) + '" width="33" height="8" fill="#0d0d0f"/>' + (nacht ? '<ellipse cx="' + (lx + 2) + '" cy="' + (H - 180) + '" rx="60" ry="46" fill="url(#lamp)"/>' : '');
    return '<svg class="' + (nacht ? 'n' : 'd') + '" viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="lamp"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient></defs>' + s + b2 + '</svg>';
  }
  $('#huizen').innerHTML = straat(false) + straat(true);

  /* ---------- scrollen ---------- */
  const sectie = $('#straat'), podium = $('.podium'), lichte = $$('.licht'); let bezig = false;
  function zet() {
    bezig = false; const b = sectie.getBoundingClientRect(), p = cl(-b.top / (b.height - innerHeight));
    podium.style.setProperty('--deur', ss(0.02, 0.2, p)); podium.style.setProperty('--nacht', ss(0.34, 0.6, p)); podium.style.setProperty('--weg', ss(0.62, 0.96, p)); podium.style.setProperty('--auto', cl((p - 0.22) / 0.5));
    podium.classList.toggle('aan', p > 0.44);
    document.body.classList.toggle('oplicht', lichte.some((l) => { const q = l.getBoundingClientRect(); return q.top < 40 && q.bottom > 40; }) || (b.top < 40 && b.bottom > 40 && p > 0.12 && p < 0.42));
  }
  addEventListener('scroll', () => { if (!bezig) { bezig = true; requestAnimationFrame(zet); } }, { passive: true }); addEventListener('resize', zet); zet();
  window.OB = Object.assign(window.OB || {}, { tops: () => $$('main > section').map((s) => s.offsetTop), hoogtes: () => $$('main > section').map((s) => s.offsetHeight), zet });

  /* ---------- dither-kaarten ---------- */
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const vorm = {
    ring: (u, v) => { const d = Math.hypot(u - 0.7, (v - 0.56) * 0.63) / 0.34; return Math.exp(-Math.pow(d - 0.8, 2) / 0.03) + 0.35 * Math.exp(-Math.pow(d - 0.42, 2) / 0.004) + 0.12 * (1 - u); },
    profiel: (u, v) => (0.5 + 0.5 * Math.sin((u * 1.1 + Math.abs(v - 0.5) * 1.5) * 46)) * (0.25 + 0.75 * u) * (Math.abs(v - 0.5) < 0.035 ? 0 : 1),
    velg: (u, v) => { const dx = u - 0.68, dy = (v - 0.55) * 0.63, d = Math.hypot(dx, dy) / 0.36, a = Math.atan2(dy, dx); return d < 0.16 ? 0.9 : d < 0.86 ? Math.pow(0.5 + 0.5 * Math.cos(a * 5), 3) * 0.95 : d < 1 ? 0.75 : 0.1 * (1 - u); },
  };
  $$('[data-dither]').forEach((c) => {
    const x = c.getContext('2d'), f = vorm[c.dataset.dither], k = c.closest('.kaart'), cel = 6, rood = k.classList.contains('rood'), don = k.classList.contains('donker');
    x.fillStyle = rood ? '#ff3b1f' : don ? '#111113' : '#f3f3f4'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = rood ? '#150402' : don ? '#f4f3ef' : '#111113';
    for (let j = 0; j * cel < c.height; j++) for (let i = 0; i * cel < c.width; i++) if (f(i * cel / c.width, j * cel / c.height) > (B[(j % 4) * 4 + (i % 4)] + 0.5) / 16) x.fillRect(i * cel, j * cel, cel - 1, cel - 1);
  });

  /* ---------- maatkiezer ---------- */
  const mB = $('#mB'), mH = $('#mH'), mV = $('#mV'), tek = $('#tek'); let soort = 'nieuw of gebruikt', aantal = '4';
  const vul = (el, a, b, st, kies) => { for (let n = a; n <= b; n += st) el.add(new Option(n, n, n === kies, n === kies)); };
  vul(mB, 135, 325, 10, 205); vul(mH, 25, 80, 5, 55); vul(mV, 13, 22, 1, 16);
  function teken() {
    const b = +mB.value, h = +mH.value, v = +mV.value, wang = b * h / 100, velg = v * 25.4, D = velg + 2 * wang, s = Math.min(0.62, 450 / D), cx = 250, cy = 262, R = D / 2 * s, r = velg / 2 * s, rm = (R + r) / 2, maat = b + '/' + h + ' R' + v;
    const fs = Math.max(9, Math.min(22, (R - r) * 0.5)), bw = b * s, fx = 640; let t = '';
    t += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 2) + '" fill="none" stroke="#111113" stroke-width="7" stroke-dasharray="4 5"/>';
    t += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rm + '" fill="none" stroke="#111113" stroke-width="' + (R - r) + '"/>';
    t += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#dcdcde" stroke="#111113" stroke-width="2"/>';
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; [-0.1, 0.1].forEach((o) => { t += '<line x1="' + (cx + Math.cos(a) * r * 0.2) + '" y1="' + (cy + Math.sin(a) * r * 0.2) + '" x2="' + (cx + Math.cos(a + o) * r * 0.94) + '" y2="' + (cy + Math.sin(a + o) * r * 0.94) + '" stroke="#111113" stroke-width="5"/>'; }); }
    t += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.22 + '" fill="#111113"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.07 + '" fill="#ff3b1f"/>';
    t += '<path id="wangpad" d="M' + (cx - rm) + ' ' + cy + 'a' + rm + ' ' + rm + ' 0 1 1 ' + rm * 2 + ' 0a' + rm + ' ' + rm + ' 0 1 1 ' + (-rm * 2) + ' 0" fill="none"/><text fill="#f4f3ef" dy="' + fs * 0.35 + '" style="font:italic 800 ' + fs + 'px \'Avenir Next Condensed\',\'Arial Narrow\',Arial,sans-serif;letter-spacing:.08em"><textPath href="#wangpad" startOffset="12%">' + maat + '</textPath><textPath href="#wangpad" startOffset="62%">OSCAR BANDEN</textPath></text>';
    // maatlijnen
    const lx = cx + R + 26; t += '<g stroke="#ff3b1f" stroke-width="2" fill="none"><path d="M' + (lx - 8) + ' ' + (cy - R) + 'h16M' + (lx - 8) + ' ' + (cy + R) + 'h16M' + lx + ' ' + (cy - R) + 'v' + R * 2 + '"/><path d="M' + (cx - 8) + ' ' + (cy - R - 14) + 'h-' + 0 + 'M' + (cx - r * 0.0) + ' ' + (cy - R) + 'v' + (R - r) + '" stroke-dasharray="3 3"/></g>';
    t += '<text x="' + (lx + 12) + '" y="' + (cy + 4) + '" fill="#ff3b1f" style="font:600 13px ui-monospace,Menlo,monospace">' + Math.round(D) + ' mm</text>';
    // vooraanzicht
    t += '<rect x="' + (fx - bw / 2) + '" y="' + (cy - R) + '" width="' + bw + '" height="' + R * 2 + '" rx="' + Math.min(bw * 0.28, 26) + '" fill="#111113"/>';
    [-0.22, 0, 0.22].forEach((o) => { t += '<line x1="' + (fx + bw * o) + '" y1="' + (cy - R + 8) + '" x2="' + (fx + bw * o) + '" y2="' + (cy + R - 8) + '" stroke="#e6e6e8" stroke-width="3"/>'; });
    t += '<path d="M' + (fx - bw / 2) + ' ' + (cy + R + 18) + 'h' + bw + 'M' + (fx - bw / 2) + ' ' + (cy + R + 10) + 'v16M' + (fx + bw / 2) + ' ' + (cy + R + 10) + 'v16" stroke="#ff3b1f" stroke-width="2" fill="none"/><text x="' + fx + '" y="' + (cy + R + 40) + '" text-anchor="middle" fill="#ff3b1f" style="font:600 13px ui-monospace,Menlo,monospace">' + b + ' mm</text>';
    tek.innerHTML = t;
    $('#uitleg').innerHTML = '<li><span>Breedte</span><b>' + b + ' mm</b></li><li><span>Wang (' + h + '% van de breedte)</span><b>' + Math.round(wang) + ' mm</b></li><li><span>Velg (' + v + ' inch)</span><b>' + Math.round(velg) + ' mm</b></li><li><span>Totale hoogte</span><b>' + Math.round(D) + ' mm</b></li>';
    $('#maatTekst').textContent = maat;
    const tekst = 'Hoi Oscar, ik zoek ' + aantal + (aantal === '1' ? ' band' : ' banden') + ' in maat ' + maat + ' (' + soort + '). Heb je die liggen en wat kost het met montage?';
    $('#stuur').href = WA + '?text=' + encodeURIComponent(tekst);
  }
  [mB, mH, mV].forEach((e) => e.addEventListener('change', teken));
  [['#soort', (v) => { soort = v; }], ['#aantal', (v) => { aantal = v; }]].forEach(([id, f]) => $$(id + ' button').forEach((k) => k.addEventListener('click', () => { $$(id + ' button').forEach((o) => o.setAttribute('aria-pressed', o === k)); f(k.dataset.v); teken(); })));
  teken();
  $$('[data-wa]').forEach((a) => { a.href = WA + '?text=' + encodeURIComponent('Hoi Oscar, ik heb een vraag over banden.'); a.target = '_blank'; a.rel = 'noopener'; });
  $('#stuur').target = '_blank'; $('#stuur').rel = 'noopener';
})();

/* Oyunun çizim kodunun (Godot) tarayıcı karşılığı. Her şey koddan çizilir, resim yok. */
window.CIZ = (() => {
  "use strict";
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max } = Math;
  let g = null;
  const on = c => (g = c);
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hx = a => "#" + a.map(v => Math.round(max(0, min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, k) => { const p = rgb(a), q = rgb(b); return hx(p.map((v, i) => v + (q[i] - v) * k)); };
  const acik = (c, k) => mix(c, "#ffffff", k), koyu = (c, k) => mix(c, "#000000", k);
  const lerp = (a, b, k) => a + (b - a) * k;

  const isikler = new Map();
  function isik(x, y, rx, ry, c, a) {
    if (a <= 0) return;
    let s = isikler.get(c);
    if (!s) {
      s = document.createElement("canvas"); s.width = s.height = 96;
      const q = s.getContext("2d"), r = q.createRadialGradient(48, 48, 0, 48, 48, 48);
      for (let i = 0; i <= 6; i++) r.addColorStop(i / 6, c + Math.round(255 * (1 - i / 6) ** 1.8).toString(16).padStart(2, "0"));
      q.fillStyle = r; q.fillRect(0, 0, 96, 96); isikler.set(c, s);
    }
    const o = g.globalAlpha; g.globalAlpha = o * min(1, a); g.drawImage(s, x - rx, y - ry, rx * 2, ry * 2); g.globalAlpha = o;
  }
  const el = (x, y, a, b, c, d = 0) => { if (a < .3 || b < .3) return; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, d, 0, TAU); g.fill(); };
  const dai = (x, y, r, c) => el(x, y, r, r, c);
  const pol = (c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const kut = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const hat = (a, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
  const yay = (x, y, r, a, b, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
  const yazi = (s, x, y, b, c = "#ffffff", k = "#1a2350") => { g.font = `800 ${b}px "Baloo 2",sans-serif`; g.textAlign = "center"; g.lineJoin = "round"; if (k) { g.strokeStyle = k; g.lineWidth = b * .3; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); };
  const cam = (x, y, s, d, a, b) => { g.save(); g.translate(x, y); g.rotate(d); g.scale(s, s); pol(a, [-17, 0, 0, -44, 17, 0]); pol(b, [-13, -20, 0, -60, 13, -20]); pol(acik(b, .12), [0, -20, 0, -60, 13, -20]); g.restore(); };
  const yildiz = (x, y, r, c) => { const v = []; for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * .5 : r; v.push(x + cos(a) * q, y + sin(a) * q); } pol(c, v); };

  /* Bina: kök (0,0) zeminde, çağıran g'yi yerleştirir */
  const AH = "#7a4527";
  const BINA = {
    ev(s, t) {
      kut(13, -52, 8, 18, "#8a4d3a"); kut(-24, -32, 48, 32, "#ffeccb"); kut(8, -32, 16, 32, "#ecd0a4");
      pol("#d64b44", [-31, -30, -14, -56, 14, -56, 31, -30]); pol("#ef6a5c", [-31, -30, -14, -56, 0, -56, -5, -30]);
      kut(-6, -20, 13, 20, AH); dai(4, -10, 1.6, "#ffd35c");
      for (const x of [-20, 11]) { kut(x, -23, 10, 11, "#ffd76a"); kut(x + 4, -23, 2, 11, "#9a6236"); }
      if (s > 1) { kut(-9, -50, 18, 14, "#ffeccb"); kut(-4, -47, 8, 8, "#ffd76a"); }
      if (s > 2) { hat([-22, -54, -22, -78], 3, AH); pol("#ff6d5a", [-21, -78, -2, -72 + sin(t * 5) * 2, -21, -65]); }
    },
    kuyu(s, t, v, k, tk) {
      kut(-20, -48, 5, 32, AH); kut(15, -48, 5, 32, AH); hat([-18, -36, 18, -36], 4, "#9a6236");
      const ip = -20 + sin(t * 1.8) * 6; hat([0, -36, 0, ip], 2, "#f4e2bd"); kut(-6, ip, 12, 9, "#b06a3a");
      pol("#2f7fb5", [-29, -46, 0, -66, 29, -46]); pol("#4ba0d4", [-29, -46, 0, -66, 0, -46]);
      el(0, -19, 23, 6, "#5b6680"); kut(-23, -19, 46, 19, "#a4adc4");
      for (let i = 0; i < 6; i++) { const r = i / 3 | 0; kut(-22 + i * 15 - r * 38, -17 + r * 9, 12, 7, "#bcc4d8"); }
      if (s > 1) dai(0, -67, 4, "#ffd35c"); if (s > 2) isik(0, -22, 26, 26, "#80e6ff", .5 + tk * .2);
    },
    firin(s, t, v, k, tk) {
      kut(9, -66, 14, 34, "#9c5530"); kut(7, -69, 18, 6, "#7a3f22"); el(0, -16, 30, 32, "#d98b4a"); el(-8, -24, 16, 17, "#e8a465"); kut(-32, -7, 64, 8, "#a65f2c");
      el(-2, -12, 14, 13, "#3b1a10"); isik(-2, -9, 34 + tk * 6, 34 + tk * 6, "#ff8026", .55); el(-2, -7, 9, 7 + tk * 2, "#ff8a3c"); el(-2, -5, 5, 4 + tk * 2, "#ffe07a");
      if (s > 1) for (let i = 0; i < 3; i++) el(-24 + i * 9, -39 - (i % 2) * 2, 6, 4, "#f1bf74"); if (s > 2) isik(0, -30, 50, 50, "#ffcc66", .25);
    },
    degirmen(s, t) {
      pol("#f3e6cf", [-20, 0, -12, -52, 12, -52, 20, 0]); pol("#d9c4a0", [4, 0, 4, -52, 12, -52, 20, 0]); pol("#8c5cc0", [-16, -50, 0, -70, 16, -50]); kut(-6, -16, 12, 16, AH); kut(-4, -36, 8, 9, "#ffd76a");
      for (let i = 0; i < 4; i++) { g.save(); g.translate(0, -52); g.rotate(t * (1.6 + s * .5) + i * PI / 2); pol("#fffaf0", [7, 0, 38, 0, 38, -11, 9, -11]); hat([0, 0, 39, 0], 3, AH); g.restore(); }
      dai(0, -52, 5, AH);
    },
    hamam(s, t) {
      kut(-28, -26, 56, 26, "#e9ddd0"); kut(10, -26, 18, 26, "#cdbcab"); el(0, -27, 24, 21, "#35b3a4"); el(-7, -33, 11, 10, "#62d6c5"); kut(-30, -29, 60, 6, "#fff6ea"); dai(0, -50, 4, "#ffd35c"); el(0, -12, 8, 11, AH); kut(-8, -12, 16, 12, AH);
      for (let i = 0; i < 3; i++) dai(-10 + i * 10, -35 + abs(i - 1) * 4, 2.6, "#fff3b0");
      for (let i = 0; i < 3; i++) { const q = (t * .4 + i / 3) % 1; isik(-14 + i * 14 + sin(t * 2 + i) * 4, -50 - q * 34, 12 + q * 10, 12 + q * 10, "#ffffff", .5 * (1 - q)); }
    },
    dugun(s, t, v, sus) {
      kut(-31, -62, 4, 62, AH); kut(27, -62, 4, 62, AH); const R = ["#ff6d5a", "#ffd35c", "#6fe0c0", "#ff9ecb", "#8ecbff"], ip = []; for (let i = 0; i < 9; i++) ip.push(-29 + 58 * i / 8, -60 + sin(i / 8 * PI) * 14); hat(ip, 2, "#fff6ea");
      for (let i = 0; i < 5; i++) { const j = i < 4 ? i * 2 : 7, x = ip[j * 2] + 3, y = ip[j * 2 + 1] + 4; if (!sus) isik(x, y, 15, 15, R[i], .5 + .4 * sin(t * 6 + i * 2)); dai(x, y, 4, sus ? koyu(R[i], .5) : R[i]); }
      const z = v * 7; el(-12, -14 - z, 8, 15, "#ffffff"); pol("#ffffff", [-24, 0, -12, -24 - z, 0, 0]); dai(-12, -34 - z, 7, "#f0b088"); pol("#ffffffcc", [-20, -30 - z, -12, -44 - z, -5, -34 - z, -21, -18 - z]);
      kut(1, -26 - z, 13, 26 + z, "#33406e"); dai(8, -34 - z, 7, "#e0a071"); el(8, -39 - z, 7, 4, "#40200f"); el(24, -13, 9, 11, "#b8352c"); el(20, -13, 4, 10, "#fff0d0");
    },
    bostan(s, t, v, k, tk) {
      el(0, -3, 34, 10, "#6b4326"); el(0, -5, 30, 7, "#8a5a34"); for (let i = 0; i < 5; i++) el(-24 + i * 12, -8 - (i % 2) * 4, 8, 5, i % 2 ? "#56a660" : "#3f9a4a", -.5 + i * .25);
      for (let i = 0; i < 1 + s; i++) { const x = -20 + i * 14, y = -12 - (i % 2) * 5, r = v > .5 ? 13 + sin(t * 5 + i) * .8 : 6; el(x, y - r * .4, r * 1.15, r, "#2c7a3a"); for (let j = 0; j < 3; j++) el(x + (j - 1) * r * .6, y - r * .4, r * .13, r * .85, "#9fdc6a"); }
      hat([27, 0, 27, -44], 4, AH); hat([15, -33, 39, -33], 4, AH); dai(27, -48, 8, "#ffe0a8"); pol("#e0a83c", [13, -51, 27, -67, 41, -51]); pol("#d64b44", [17, -36, 37, -36, 33, -14, 21, -14]);
      if (v > .5) isik(0, -18, 46, 46, "#ffff80", .3 + tk * .25);
    },
    nazar(s, t, v, sus, tk) {
      kut(-16, -8, 32, 8, "#a4adc4"); kut(-11, -15, 22, 8, "#bcc4d8"); if (!sus) isik(0, -38, 48 + tk * 4, 48 + tk * 4, "#66bfff", .55);
      dai(0, -38, 25 + s, "#1f3fb0"); dai(0, -38, 17 + s, "#fffdf6"); dai(0, -38, 11 + s, "#5cc3f5"); dai(0, -38, 5.5, "#101430"); dai(-9, -50, 4, "#ffffffcc");
    }
  };
  function bina(tur, sev, t, vur = 0, sus = false, faz = 0) {
    isik(0, 2, 44, 12, "#000000", .35); BINA[tur](sev, t, vur, sus, .5 + .5 * sin(t * 9 + faz));
    for (let i = 0; i < sev - 1; i++) yildiz(-7 + i * 14 + (sev > 2 ? 0 : 7), 9, 7, "#ffd35c");
  }

  const TEN = ["#f0b088", "#f3ab9a", "#d99a6c", "#a9d3ea", "#c79be0", "#a9cf95", "#e58a63", "#f0cd84"],
    TENK = ["#cf8661", "#d27a72", "#b07048", "#78aace", "#9a6bbd", "#74a06a", "#b34f3c", "#c39748"],
    OT = ["#4fa65a", "#86b84a", "#b58d3d", "#eef6ff", "#4e8f9c", "#5fae8a", "#8a4a3a", "#9fb84a"],
    OTK = ["#256b4a", "#4a8440", "#7d5a2a", "#a9c7e6", "#2f5f78", "#2b6f63", "#4a2230", "#5f7a2c"],
    SAC = ["#1f5d49", "#c2434f", "#4a3020", "#dcecff", "#4b2a78", "#3b2a4a", "#e2502c", "#3a2a22"],
    KUSAK = ["#3f63c9", "#8a3f7c", "#4c5a3a", "#3d4f86", "#5b2d8c", "#b8427a", "#3a2030", "#2f6f8f"];

  /* Dev kafası; 112 yarıçaplı ölçüde, orta (0,0). d: {nefes, koku, hapsu, cek, acik, mutlu, agiz} */
  function kafa(dev, t, uyan, d = {}) {
    const ten = TEN[dev], ko = TENK[dev], sac = SAC[dev], sac2 = acik(sac, .13), n = d.nefes || 0, cc = koyu(ko, .45);
    const pt = (a, r) => [cos(a) * r, sin(a) * r];
    if ([0, 2, 3, 6].includes(dev)) for (let i = 0; i < 11; i++) { const a = 2.45 + i * .32, [x, y] = pt(a, 108); cam(x, y, 1.15, a + PI / 2, sac, sac2); }
    if (dev === 1) for (let i = 0; i < 14; i++) dai(...pt(2 + i * .36, 108), 38, i % 2 ? sac : sac2);
    if (dev === 5) { el(-6, 2, 126, 122, "#8e2f5c"); for (let i = 0; i < 16; i++) dai(...pt(1.9 + i * .29, 122), 9, ["#ffd35c", "#ff9ecb", "#8ff0d0"][i % 3]); }
    if (dev === 7) for (const x of [-1, 1]) for (let i = 0; i < 3; i++) dai(x * 98, -24 + i * 24, 24, i % 2 ? sac : sac2);
    if (dev === 4) for (let i = 0; i < 9; i++) { const a = 2.3 + i * .4; el(...pt(a, 104), 46, 30, i % 2 ? sac : sac2, a); }
    el(-106, 12, 22, 30, ko); el(-104, 12, 13, 19, koyu(ko, .2)); el(0, 0, 112, 108, ko); el(3, -4, 106, 101, ten); isik(24, -46, 84, 60, "#ffffff", .28);
    for (const x of [-58, 70]) isik(x, 30, 34, 25, "#ff5959", .55);
    if ([0, 3, 6].includes(dev)) for (let i = 0; i < 9; i++) cam(-88 + i * 23, 72 + sin(i / 8 * PI) * 30, 1.05, PI + (4 - i) * .12, sac, sac2);
    if (dev === 1) for (let i = 0; i < 5; i++) { const [x, y] = pt(-2.5 + i * .42, 104); for (let j = 0; j < 5; j++) dai(x + cos(j * TAU / 5) * 10, y + sin(j * TAU / 5) * 10, 8, ["#ffd6e8", "#fff3b0", "#bfe8ff"][i % 3]); dai(x, y, 6, "#ffb82e"); }
    if (dev === 5) {
      pol("#8e2f5c", [-70, 86, 60, 90, 24, 142, -40, 138]); const v = []; for (let i = 0; i < 9; i++) { const a = PI + .12 + i * (PI - .24) / 8; v.push(cos(a) * 106, sin(a) * 98); }
      hat(v, 40, "#8e2f5c"); hat(v, 24, "#b8427a"); for (let i = 0; i < 9; i++) dai(v[i * 2], v[i * 2 + 1], 6, ["#ffd35c", "#fff6ea", "#8ff0d0"][i % 3]);
    }
    if (dev === 7) { pol("#fffaf0", [-76, 82, 92, 82, 60, 150, -40, 150]); for (let i = 0; i < 3; i++) dai(-20 + i * 28, 118 + (i % 2) * 10, 6, "#d98b2ab3"); }
    if (dev === 6) {
      for (const x of [-1, 1]) { hat([x * 58, -84, x * 82, -122, x * 74, -152], 24, "#5a2a2a"); dai(x * 74, -152, 11, "#ffcf5c"); }
      for (let i = 0; i < 5; i++) { const al = .75 + .25 * sin(t * 7 + i * 1.7), x = -44 + i * 22, y = -92 - (2 - abs(i - 2)) * 6, s = sin(t * 5 + i); pol("#ff8a2c", [x - 17, y, x + s * 5, y - 58 * al, x + 17, y]); pol("#ffe07a", [x - 9, y, x + s * 3, y - 32 * al, x + 9, y]); }
    }
    if (dev === 7) {
      pol("#c2323f", [-62, -82, -46, -160, 50, -160, 66, -82]); pol("#a02532", [24, -82, 20, -160, 50, -160, 66, -82]); el(2, -160, 48, 11, "#dc4a55");
      const x = -56 + sin(t * 1.5) * 7; hat([2, -162, -46, -156, x, -108], 5, "#2a2030"); for (let i = 0; i < 3; i++) hat([x, -108, x - 6 + i * 6, -84], 5, "#2a2030");
    }
    if (dev === 0 || dev === 3) { const sal = sin(t * 1.5) * 8; pol(dev ? "#d5483f" : "#3f63c9", [-92, -60, -40, -128, -90 + sal, -176, -20, -158, 60, -112, 78, -78]); hat([-94, -58, -50, -86, 6, -98, 80, -76], 24, "#fff6ea"); dai(-92 + sal, -176, 17, "#fff6ea"); }
    if (dev === 2) { el(0, -96, 88, 40, "#e8b23a"); el(-10, -106, 50, 20, "#ffd35c"); kut(-98, -92, 196, 15, "#c28a1f"); }
    if (dev === 4) { pol("#ffc93c", [-62, -84, -74, -150, -36, -118, 2, -162, 38, -116, 76, -144, 62, -78]); for (let i = 0; i < 3; i++) dai(-36 + i * 37, -98 + abs(i - 1) * 4, 8, ["#ff5a7a", "#5ad1ff", "#7be07b"][i]); }
    for (const x of [-40, 58]) {
      const y = -14; let ac = 0; if (d.acik) ac = 1; else if (uyan > 62) ac = max(0, min(.6, (uyan - 58) / 60)) * (sin(t * 3) > -.3 ? 1 : 0);
      if (d.mutlu) yay(x, y + 8, 17, PI + .4, TAU - .4, 6, cc);
      else if (ac > .05) { el(x, y, 25, 27 * ac, "#ffffff"); el(x + 6, y + 4 * ac, 10, min(11, 25 * ac), "#241a2e"); dai(x + 9, y - 2, 3.2 * ac, "#ffffff"); }
      else { yay(x, y - 8, 21, .35, PI - .35, 6, cc); if ([1, 4, 5].includes(dev)) for (let i = 0; i < 3; i++) hat([x - 13 + i * 13, y + 10 + (i === 1 ? 2 : 0), x - 18 + i * 18, y + 20], 4, cc); }
      const k = uyan / 100 * 15 * (x < 0 ? 1 : -1); hat([x - 23, y - 36 - k * .6, x + 23, y - 36 + k * .6 + (uyan > 50 ? 8 : 0)], 13, dev === 3 ? "#bcd6f2" : sac2);
    }
    const ag = d.agiz || 0, mx = 12, my = 58; let aH = 8 + n * 6 + ag * 22, aW = 26 - ag * 3; if (d.hapsu > 0) { aH = 32; aW = 34; } else if (d.cek) { aH = 7; aW = 11; } else if (d.acik) aH = max(aH, 26);
    el(mx, my, aW + 4, aH + 4, ko); el(mx, my, aW, aH, "#5e1c2c"); if (aH > 10) { el(mx, my + aH * .55, aW * .62, aH * .4, "#e2606e"); kut(mx - 12, my - aH * .93, 11, 8, "#ffffff"); }
    if (dev === 2 || dev === 7) for (const q of [-1, 1]) { const v = []; for (let i = 0; i < 8; i++) v.push(mx + q * (4 + i * 8), my - 18 + sin(i * .55) * 14 - i * i * .35); hat(v, 17, sac2); }
    const kc = (d.koku || 0) * .13 + (d.cek ? .35 : 0), bx = 12, by = 14; el(bx, by + 3, 31 + 14 * kc, 27 + 14 * kc, ko); el(bx, by, 28 + 14 * kc, 24 + 14 * kc, mix(ten, "#ff8f7a", .35 + kc * .5)); isik(bx - 6, by - 9, 15, 10, "#ffffff", .6);
    for (const x of [-11, 12]) el(bx + x, by + 13, 6 + 6 * kc, 4.5 + 5 * kc, koyu(ko, .5));
    if (!d.acik && uyan < 62 && !d.cek && !(d.hapsu > 0) && !d.mutlu) { const r = 15 + n * 12; if (r > 5) { const x = bx + 24 + r * .6, y = by + 18 + r * .6; dai(x, y, r, "#bfebff73"); yay(x, y, r, 0, TAU, 2, "#e6ffffcc"); dai(x - r * .35, y - r * .35, r * .2, "#ffffffe6"); } }
  }

  /* Kalıcı köyün yapıları, seviye 1..5 */
  const HSV = i => ["#ff8080", "#ffe680", "#a8ff80", "#80ffd5", "#80aaff", "#d580ff"][i % 6], TAS = "#cfc6d8";
  const YAPI = {
    nobet(s, t) {
      const h = 66 + s * 13, c = s > 2 ? TAS : "#a56b3e"; pol(c, [-22, 0, -15, -h, 15, -h, 22, 0]); pol(koyu(c, .16), [6, 0, 5, -h, 15, -h, 22, 0]); kut(-8, -20, 15, 20, AH); kut(-26, -h - 8, 52, 12, "#8a5a34"); kut(-20, -h - 32, 5, 26, AH); kut(15, -h - 32, 5, 26, AH);
      dai(sin(t) * 6, -h - 18, 8, "#ffdcb8"); el(sin(t) * 6, -h - 24, 9, 5, "#c2434f"); pol("#d64b44", [-32, -h - 30, 0, -h - 60, 32, -h - 30]); if (s > 3) isik(0, -h - 16, 50, 50, "#ffcc4d", .6);
      if (s > 1) pol("#ffd35c", [0, -h - 88, 30, -h - 80 + sin(t * 5) * 3, 0, -h - 70]); hat([0, -h - 58, 0, -h - 88], 3, AH);
    },
    leylek(s, t) {
      const h = 74 + s * 10; kut(-7, -h, 14, h, AH); for (let i = 0; i < 3 + s; i++) hat([-34, -h + i * 2 - 6, 34, -h - 2 + (i % 3) * 5], 5, koyu("#a9793f", (i % 3) * .1));
      for (let i = 0; i < (s < 3 ? 1 : 2); i++) { const x = -10 + i * 26, y = -h - 26 + sin(t * 2 + i) * 2; for (const q of [-4, 5]) hat([x + q, y + 8, x + q, -h - 4], 3, "#ff7a4a"); el(x, y, 20, 13, "#ffffff"); el(x + 10, y + 1, 12, 8, "#30344f"); hat([x - 13, y - 4, x - 19, y - 28], 7, "#ffffff"); dai(x - 19, y - 32, 8, "#ffffff"); pol("#ff7a4a", [x - 25, y - 36, x - 52, y - 26, x - 24, y - 28]); dai(x - 21, y - 34, 2, "#000000"); }
    },
    halat(s, t) {
      const u = 1 + s * .07; kut(-42 * u, -44 * u, 84 * u, 44 * u, "#c98a52"); for (let i = 0; i < 4; i++) kut((-42 + i * 21) * u, -44 * u, 2, 44 * u, "#9a6236"); pol("#8c5cc0", [-52 * u, -42 * u, -30 * u, -72 * u, 30 * u, -72 * u, 52 * u, -42 * u]); kut(-12, -28, 24, 28, AH);
      for (let i = 0; i < min(4, s); i++) { const x = -52 + i * 36; dai(x, -12, 16, "#e8c98a"); for (const r of [12, 7]) yay(x, -12, r, 0, TAU, 3, "#a87f45"); } if (s > 4) yildiz(0, -88, 12, "#ffd35c");
    },
    nine(s, t) {
      const u = 1 + s * .07; kut(-38 * u, -40 * u, 76 * u, 40 * u, "#ffd9d0"); pol("#e2758f", [-50 * u, -38 * u, 0, -80 * u, 50 * u, -38 * u]); kut(10, -30, 18, 18, "#ffd76a"); if (s > 2) for (let i = 0; i < 5; i++) dai(-32 + i * 16, -40 * u, 5, HSV(i));
      const x = -20 + sin(t * 1.6) * 3; pol("#6b4fa0", [x - 17, 0, x, -34, x + 17, 0]); dai(x, -38, 11, "#f0c3a0"); dai(x, -47, 9, "#eef0f8"); for (const q of [-4, 4]) yay(x + q, -38, 3.5, 0, TAU, 1.5, AH);
      for (let i = 0; i < 1 + (s >> 1); i++) { const q = (t * .35 + i * .37) % 1; g.globalAlpha = 1 - q; yazi("♪", -20 + sin(q * 6 + i) * 14, -58 - q * 60, 28, "#ffffcc"); g.globalAlpha = 1; }
    },
    muhtar(s, t) {
      const w = 40 + s * 5, h = 40 + s * 6, n = 2 + (s >> 1); kut(-w, -h, w * 2, h, "#fff0d0"); kut(w * .4, -h, w * .6, h, "#e8d2a8"); for (let i = 0; i < n; i++) kut(-w + 9 + i * (w * 2 - 12) / n, -h + 12, 13, 17, "#6fa8dc"); pol("#c0392b", [-w - 8, -h, 0, -h - 34, w + 8, -h]); kut(-11, -26, 22, 26, AH); hat([0, -h - 32, 0, -h - 74], 4, AH); pol("#ffd35c", [2, -h - 74, 38, -h - 66 + sin(t * 5) * 4, 2, -h - 54]);
      if (s > 2) { dai(0, -h - 12, 11, "#ffffff"); hat([0, -h - 20, 0, -h - 12, 6, -h - 12], 2, AH); }
    },
    cesme(s, t) {
      const u = 1 + s * .07; el(0, -8, 46 * u, 15 * u, "#9aa3bd"); el(0, -12, 40 * u, 11 * u, "#4bb7e8"); kut(-7, -40 * u, 14, 34 * u, TAS); el(0, -40 * u, 23 * u, 7 * u, TAS); if (s > 2) { el(0, -60 * u, 13, 5, TAS); kut(-4, -60 * u, 8, 20 * u, TAS); }
      for (let i = 0; i < 4 + s * 2; i++) { const q = (t * .9 + i * .29) % 1, y = (i % 2 ? 1 : -1) * (8 + (i % 4) * 7); dai(y * q * 1.1, -44 * u - sin(q * PI) * 26 + q * 32, 3.4, "#ccf2ffe6"); } yildiz(0, -74 * u + sin(t * 2) * 4, 9 + s * 1.6, "#ffe07a");
    },
    meydan(s, t) {
      const u = 1 + s * .07; el(0, -6, 60 * u, 19 * u, "#d9c7ae"); el(0, -7, 44 * u, 13 * u, "#eadcc6"); for (const x of [-1, 1]) hat([x * 50, -6, x * 50, -70 - s * 4], 5, AH);
      for (let i = 0; i < 9; i++) { const q = i / 8, x = lerp(-50, 50, q), y = -70 - s * 4 + sin(q * PI) * 18; isik(x, y, 15, 15, HSV(i), .4 + .4 * sin(t * 4 + i)); dai(x, y, 4.5, HSV(i)); }
      for (let i = 0; i < 1 + s; i++) { const q = t * 1.2 + i * TAU / (1 + s), x = cos(q) * 34, y = -8 + sin(q) * 8 - abs(sin(t * 7 + i)) * 7; el(x, y - 9, 6, 10, HSV(i)); dai(x, y - 23, 6.5, "#ffdcb8"); }
    },
    carsi(s, t) {
      const n = min(3, 1 + (s >> 1)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 50, r = ["#ff6d5a", "#35a870", "#3f8fd0"][i]; kut(x - 21, -24, 42, 24, "#b98048"); for (const q of [-20, 16]) kut(x + q, -58, 4, 36, AH); for (let j = 0; j < 5; j++) dai(x - 15 + j * 7.5, -27, 5, ["#ff9a3c", "#e5383b", "#8fd14f"][(i + j) % 3]); for (let j = 0; j < 4; j++) pol(j % 2 ? "#fff6ea" : r, [x - 26 + j * 13, -54, x - 20 + j * 10, -72, x - 10 + j * 10, -72, x - 13 + j * 13, -54]); }
      if (s > 2) isik(0, -44, 90, 90, "#ffd966", .3);
    }
  };
  const yapi = (ad, sev, t) => { isik(0, 2, 74, 18, "#000000", .35); YAPI[ad](sev, t); };

  function alev(x, y, t, s) {
    isik(x, y - 26 * s, 78 * s, 78 * s, "#ff731a", .6);
    for (const [u, c] of [[1, "#f2542d"], [.68, "#ff9a3c"], [.38, "#ffe07a"]]) for (let i = 0; i < 3; i++) { const o = x + (i - 1) * 21 * u * s, h = (56 + sin(t * 13 + i * 2.1) * 13 - abs(i - 1) * 16) * u * s, k = u * s; pol(c, [o - 14 * k, y, o - 9 * k, y - h * .5, o + sin(t * 9 + i) * 6 * s, y - h, o + 10 * k, y - h * .45, o + 14 * k, y]); }
  }
  function baklava(x, y, s) {
    g.save(); g.translate(x, y); g.scale(s, s); el(0, 12, 56, 20, "#8d95ae"); el(0, 7, 52, 17, "#d5dbea");
    for (const [a, b] of [[0, -20], [-12, -7], [12, -7], [-24, 4], [24, 4], [0, 9]]) { pol("#b06a1f", [a - 15, b, a, b + 11, a + 15, b, a + 15, b - 7, a - 15, b - 7]); pol("#f0b548", [a - 15, b - 7, a, b - 17, a + 15, b - 7, a, b + 3]); dai(a, b - 7, 4, "#6fae3f"); }
    g.restore();
  }
  return { on, mix, acik, koyu, lerp, isik, el, dai, pol, kut, hat, yay, yazi, cam, yildiz, bina, kafa, yapi, alev, baklava, TEN, TENK, OT, OTK, SAC, KUSAK, PI, TAU };
})();

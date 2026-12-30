/* Devin gövdesi, köy ve gökyüzü. k: Koy benzeri durum. Ölçü: 720 birim dünya. */
window.SAHNE = (() => {
  "use strict";
  const C = window.CIZ, K = window.KOY, { sin, cos, PI, exp, abs, max, min } = Math, TAU = PI * 2;
  const GUST = ["#16205a", "#2a1b56", "#241c46", "#0f2c58", "#2b1450", "#0e3a4a", "#33101e", "#1a2a4a"], GALT = ["#6b62b8", "#a8559a", "#8a5a86", "#5c9ac8", "#a04e9a", "#4a9a94", "#b04a3a", "#b0804a"];
  function gok(g, k, saat, gun, x0, x1, y0) {
    const w = x1 - x0, r = g.createLinearGradient(0, y0, 0, 40); r.addColorStop(0, C.mix(GUST[k.dev], "#5aa6e8", gun)); r.addColorStop(1, C.mix(GALT[k.dev], "#ffc08a", gun)); g.fillStyle = r; g.fillRect(x0, y0, w, 60 - y0);
    for (let i = 0; i < 90; i++) C.dai(x0 + (i * i * 37.7 + i * 191.3) % w, y0 + 20 + (i * 257.9 + i * i * 13.1) % (-y0 * .75), 1.2 + (i % 4) * .7, `rgba(255,255,235,${(1 - gun) * (.45 + .4 * sin(saat * 2 + i))})`);
    const ax = 640, ay = max(y0 + 190, -760) + gun * 420; C.isik(ax, ay, 190, 190, "#fff2bf", .5 * (1 - gun));
    if (gun < .98) { C.dai(ax, ay, 56, "#fff3c9"); for (const [x, y, q] of [[-18, -12, 11], [14, 16, 8], [16, -20, 6], [-10, 24, 5]]) C.dai(ax + x, ay + y, q, "#eadb9f"); }
    if (gun > .35) { const y = -120 - (gun - .35) * 760; C.isik(330, y, 330, 330, "#ffd973", .8 * gun); C.dai(330, y, 62, "#ffe680"); }
    for (let i = 0; i < 6; i++) { const bx = x0 - 200 + (i * 330 + saat * (5 + i * 2)) % (w + 500), by = y0 + 260 + i * 95; for (let j = 0; j < 4; j++) C.isik(bx + j * 55, by - abs(sin(j * 1.4)) * 18, 90, 38, "#ffffff", .14 + gun * .35); }
    const tepe = (c, y, b, s) => { const v = [x0, 60]; for (let x = x0; x < x1 + 20; x += 18) v.push(x, y - b * abs(sin(x * s + .6)) - b * .3 * sin(x * s * 2.7)); v.push(x1 + 20, 60); C.pol(c, v); };
    tepe(C.mix("#3c3f86", "#b98aa8", gun), -330, 110, .0065); tepe(C.mix("#2c2f6c", "#8d6f96", gun), -210, 70, .011);
  }
  const suslu = Array.from({ length: 26 }, (_, i) => [215 + i * 41 + (i * 7.3 % 1) * 24, (i * .618) % 1, (i * 7 + 3) % 4]);
  function dunya(g, k, o) {
    const { saat, gun, x0, x1, dip } = o, dv = k.dev, ten = C.TEN[dv], ko = C.TENK[dv], uy = k.bitti === "uyandi", st = o.sonT || 0, kalk = uy ? min(1, st * 3) * 60 : 0, ust = x => k.ust(x) - kalk * exp(-(((x - 480) / 260) ** 2));
    const z = C.mix(C.koyu(C.OTK[dv], .45), C.OTK[dv], gun); g.fillStyle = z; g.fillRect(x0, -34, x1 - x0, dip + 34);
    for (let x = -330 - 52 * 24, i = 0; x < 100; x += 52, i++) if (x > x0 - 60) C.cam(x, -26 + (i % 2) * 14, 1.5 + (i % 3) * .4, 0, C.koyu(z, .12), C.acik(z, .05));
    const X = max(1240, x1), serit = (kay, alt, c1, c2, y1, y2, ot) => { const r = g.createLinearGradient(0, y1, 0, y2); r.addColorStop(0, c1); r.addColorStop(1, c2); g.fillStyle = r; g.beginPath(); for (let x = 190; x <= X + 20; x += 8) g.lineTo(x, ust(x) + kay); for (let x = X + 16; x >= 190; x -= 8) g.lineTo(x, ot ? ust(x) + 62 + abs(sin(x * .055)) * 26 : alt); g.closePath(); g.fill(); };
    serit(30, dip, ten, C.koyu(ko, .15), -360, 420); C.isik(470, -190, 210, 90, "#ffffff", .13);
    C.yay(488, -128 - k.nefes * 5, 17, .25, PI - .25, 8, C.koyu(ko, .2)); for (let i = 0; i < 7; i++) C.hat([440 + i * 16, -70 + (i % 2) * 9, 446 + i * 16, -56 + (i % 2) * 9], 3, ko);
    const pn = [700, -90]; for (let x = 760; x <= X + 40; x += 40) pn.push(x, k.ust(x) + 28); pn.push(X + 40, dip, 640, dip); C.pol(C.KUSAK[dv], pn);
    const ke = [180, 30, 270, -6, 380, 6, 520, -14]; C.hat(ke, 84, ko); C.hat(ke, 70, C.mix(ten, ko, .25)); C.el(552, -20, 50, 38, ko); C.el(552, -23, 45, 33, C.mix(ten, ko, .12));
    for (let i = 0; i < 4; i++) { const x = 578 + i * 5, y = -46 + i * 17; C.hat([x, y, x + 34, y + 2 + i * 3], 21, ko); C.hat([x, y, x + 34, y + 1 + i * 3], 16, C.mix(ten, ko, .1)); }
    if (dv === 6) for (let i = 0; i < 7; i++) { const x = 330 + i * 62, y = -70 - (i * 37) % 90, a = .45 + .35 * sin(saat * 2 + i); C.hat([x, y, x + 16, y + 14, x + 26, y + 6, x + 44, y + 22], 6, `rgba(255,140,38,${a})`); C.isik(x + 22, y + 10, 44, 44, "#ff661a", a * .6); }
    serit(0, 0, C.OT[dv], C.OTK[dv], -350, -100, true); g.beginPath(); for (let x = 190; x <= X + 20; x += 8) g.lineTo(x, ust(x)); g.strokeStyle = C.acik(C.OT[dv], .22); g.lineWidth = 7; g.stroke();
    for (const [x, r, t] of suslu) { const y = ust(x) + 4; if (t < 2) for (let j = 0; j < 3; j++) C.hat([x + j * 5 - 5, y, x + j * 8 - 8 + sin(saat * 2 + x) * 2, y - 13 - (j % 2) * 5], 3, C.acik(C.OT[dv], .1)); else if (t === 2) { if (x > 705) C.cam(x, y, .9 + r * .5, 0, C.SAC[dv], C.acik(C.SAC[dv], .13)); else { const q = y + 14 + r * 14; for (let j = 0; j < 5; j++) C.dai(x + cos(j * TAU / 5) * 4.5, q + sin(j * TAU / 5) * 4.5, 3.6, ["#ffc2c2", "#c2e8ff", "#fff0c2"][x % 3 | 0]); C.dai(x, q, 3, "#ffc93c"); } } else C.el(x, y + 22 + r * 10, 9, 5, C.acik(C.OTK[dv], .15)); }
    g.save(); g.translate(K.KAFA[0], K.KAFA[1] - k.nefes * 3 - kalk * .9); C.kafa(dv, saat, k.uyan, { nefes: k.nefes, koku: k.hap, hapsu: max(o.hapsu || 0, k.yemek ? 1 : 0), acik: uy, mutlu: k.bitti && !uy, agiz: o.agiz || 0 }); g.restore();
    if (k.secili) K.YUVA.forEach((x, i) => { const b = k.bina.find(q => q.yuva === i); if (b && (b.tur !== k.secili || b.sev > 2)) return; const y = k.ust(x) - 24, r = 29 + sin(saat * 6 + i) * 2, c = i < 2 || b ? "#ffd35c" : "#ffffff"; C.dai(x, y, r, "#ffffff38"); C.yay(x, y, r, 0, TAU, 4, c); if (!b) C.yazi(i < 2 ? "x1.5" : "+", x, y + (i < 2 ? 9 : 12), i < 2 ? 24 : 36, c); });
    for (const b of k.bina) {
      const bo = 1 + b.sev * .13, q = min(1, b.yas * 4), es = 1 + sin(q * PI) * .25, x = b.x + b.kay, y = k.ust(x) + 3; g.save();
      if (uy) { g.translate(b.x + (b.x - 420) * st * 1.2, k.ust(b.x) - 700 * st + 620 * st * st); g.rotate(st * 4 * (b.yuva % 2 ? -1 : 1)); g.scale(bo, bo); } else { g.translate(x, y); g.rotate(min(b.kay * .004, 1.4)); g.scale(bo * (2 - es), bo * es * max(q, .2)); }
      C.bina(b.tur, b.sev, saat, b.tur === "bostan" ? (b.say < 0 ? 1 : 0) : b.sus > 0 ? 0 : max(0, sin(saat * 9)), b.sus > 0, b.x); g.restore();
      if (uy) continue; if (b.yan >= 0) C.alev(x, y - 6, saat, .75 + b.yan * .08); if (gun < .8) C.isik(x, y - 22, 62, 62, "#ffbf59", .26 * (1 - gun)); if (b.sus > 0) C.yazi(Math.ceil(b.sus), b.x, y - 95, 28);
      if (b.bagli) for (const s of [-1, 1]) { C.hat([b.x + s * 34, y + 7, b.x, y - 60 * bo], 4, "#fff0c8"); C.hat([b.x + s * 34, y, b.x + s * 38, y + 13], 6, "#8a5a34"); } else if (k.don && k.don < K.UYARI) C.yay(b.x, y - 31, 40 + sin(saat * 12) * 4, 0, TAU, 5, "#ffd35c");
    }
    if (!uy) for (const w of o.koylu || []) { const y = k.ust(w.x) + 13 - abs(sin(w.f)) * (w.k > 0 || k.bitti ? 10 : 3); C.el(w.x, y - 9, 6, 10, w.c); if (w.d) C.pol(w.c, [w.x - 9, y, w.x, y - 16, w.x + 9, y]); C.dai(w.x, y - 23, 6.5, "#ffdcb8"); C.el(w.x, y - 27, 7, 4, w.d ? C.koyu(w.c, .4) : "#4a3020"); if (w.k > 0 || k.bitti) for (const s of [-1, 1]) C.hat([w.x + s * 5, y - 14, w.x + s * 11, y - 27], 3, "#ffdcb8"); else if (gun < .7) { C.dai(w.x + 10, y - 9, 3, "#ffe07a"); C.isik(w.x + 10, y - 9, 20, 20, "#ffcc4d", .6 * (1 - gun)); } }
    for (const q of k.kasinti) { const u = q.t / K.OMUR, y = k.ust(q.x) + 36, r = 70 + sin(saat * 14) * 6; C.isik(q.x, y, r, r, "#ff3333", .6); C.el(q.x, y, 34, 22, "#e5484d"); C.el(q.x + sin(saat * 30) * 2, y, 22, 13, "#ff8f7a"); C.yay(q.x, y, 45, -PI / 2, -PI / 2 + TAU * max(.01, 1 - u), 7, u < .6 ? "#ffffff" : "#ffd35c"); if (q.p < 20 && o.kasi) C.yazi(o.kasi, q.x, y + 78, 28); }
  }
  function ustkat(g, k, o) {
    const { saat, y0 } = o;
    if (k.uyan < 62 && !k.bitti) for (let i = 0; i < 3; i++) { const q = (saat * .3 + i / 3) % 1; g.globalAlpha = .9 * (1 - q); C.yazi("z", 205 + q * 75 + sin(q * 7) * 10, -245 - q * 150, 28 + q * 34); g.globalAlpha = 1; }
    if (k.oksa > 0) for (let i = 0; i < 3; i++) C.yazi("♥", 70 + i * 50, -270 - (saat * 60 + i * 25) % 70, 40, "#ff9ecb");
    for (const d of k.duman) { const [x, y] = d.p, r = d.r; C.isik(x, y, r * 2, r * 2, "#d9d1f2", .35); for (const [a, b, s, c] of [[0, 0, 1, "#d3cfe2"], [-15, 9, .62, "#b6b0cc"], [16, 6, .58, "#c5c0d8"], [8, -13, .62, "#efedf6"], [-10, -9, .5, "#e4e1ee"]]) C.dai(x + a * r / 30, y + b * r / 30, r * s, c); C.dai(x - 7, y, 3, "#5b5672"); C.dai(x + 7, y, 3, "#5b5672"); }
    for (const b of k.bina) if (b.yan > -1) { const x = b.x, y = k.ust(x) - 30; if (b.yan < 0) { const u = (b.yan + .6) / .6; for (let i = 0; i < 5; i++) { const q = max(0, u - i * .05), a = C.lerp(144, x, q), c = C.lerp(-248, y, q) - sin(q * PI) * 220; C.isik(a, c, 40 - i * 6, 40 - i * 6, "#ff801a", .8 - i * .14); if (!i) C.dai(a, c, 13, "#ffe07a"); } } else { C.yay(x, y, 50, -PI / 2, -PI / 2 + TAU * max(.01, 1 - b.yan / 6), 6, "#ffe07a"); for (let i = 0; i < b.yanSay; i++) C.dai(x + (i - (b.yanSay - 1) / 2) * 20, y - 68, 7, "#8fe0ff"); } }
    if (k.yemek) { const [x, y] = k.yemek, [ax, ay] = K.AGIZ; if (!k.tut) for (let i = 0; i < 5; i++) { const u = (saat * .7 + i / 5) % 1; C.dai(C.lerp(x, ax, u), C.lerp(y, ay, u) - sin(u * PI) * 70, 6, `rgba(255,255,255,${sin(u * PI) * .8})`); } C.yay(ax, ay, 50 + sin(saat * 10) * 5, 0, TAU, 6, "#ffd35c"); C.yay(x, y, 68, -PI / 2, -PI / 2 + TAU * max(.01, 1 - k.yemekS / 7), 6, "#ffe07a"); C.isik(x, y, 100, 100, "#ffd966", .5); C.baklava(x, y, k.tut ? 1.25 : 1 + sin(saat * 6) * .05); }
    if (k.yildiz) { const [x, y] = k.yildiz; for (let i = 0; i < 8; i++) C.isik(x + 22 * i, y - 7 * i, 34 - i * 3.5, 34 - i * 3.5, "#ffe680", .6 - i * .07); C.yildiz(x, y, 27, "#ffe07a"); }
    if (k.sinek) { const [x, y] = k.sinek, n = 7 + sin(saat * 90) * 6; for (const s of [-1, 1]) C.el(x + s * 12, y - 14, 14, n, "#ccedffbf", s * .5); C.el(x, y, 18, 14, "#23253a"); C.el(x + 6, y + 2, 9, 11, "#3a3f63"); for (const s of [-1, 1]) { C.dai(x - 13, y + s * 6 - 2, 6, "#ff5a4a"); C.dai(x - 15, y + s * 6 - 4, 2, "#ffffff"); } }
    if (k.parmak >= 0) { const t = k.parmak, a = t < .8 ? t / .8 : t < 1.4 ? 1 : 1 - (t - 1.4) / .6, x = k.parmakX + (k.vurdu && t < 1.4 ? sin(t * 40) * 26 : 0), h = k.ust(k.parmakX), y = C.lerp(y0 - 260, h - 2, a * a), ten = C.TEN[k.dev], ko = C.TENK[k.dev]; C.isik(k.parmakX, h, 110 * a, 28 * a, "#000000", .5 * a); C.hat([x + 60, y - 1500, x + 60, y - 330], 190, ko); for (let i = 0; i < 3; i++) C.hat([x + 62 + i * 52, y - 330, x + 60 + i * 50, y - 205 + i * 10], 60, ko); for (let i = 0; i < 3; i++) C.hat([x + 62 + i * 52, y - 335, x + 60 + i * 50, y - 210 + i * 10], 50, ten); C.hat([x + 60, y - 1500, x + 60, y - 345], 176, ten); C.hat([x, y - 330, x, y - 36], 72, ko); C.hat([x, y - 340, x, y - 38], 60, ten); C.el(x, y - 30, 21, 24, "#ffe9dc"); }
  }
  return { gok, dunya, ustkat };
})();

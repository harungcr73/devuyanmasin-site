/* Oyunun kuralları (çizim yok). x 0..720, y yukarı eksi, y=0 devin yattığı zemin. */
window.KOY = (() => {
  "use strict";
  const YUVA = [272, 340, 408, 476, 544, 612, 680], KAFA = [124, -128], BURUN = [140, -120], AGIZ = [136, -72], UYARI = 6, DONUS = 2.4, OMUR = 5.5;
  const BINA = { ev: [15, .6], kuyu: [25, 1.3], firin: [40, 2.2], hamam: [60, .5], dugun: [70, 4], bostan: [35, .7] };
  const GECE = [
    { dev: 0, sure: 60, kart: ["ev", "kuyu", "firin"], hedef: 260, sinek: 1, don: [36] },
    { dev: 6, sure: 60, kart: ["ev", "kuyu", "firin", "bostan"], hedef: 250 },
    { dev: 7, sure: 60, kart: ["ev", "kuyu", "firin", "hamam", "dugun"], hedef: 300, sinek: 1 }
  ];
  const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), R = Math.random;
  const ust = (x, n) => -(182 + (176 + n * 11) * Math.exp(-(((x - 488) / 150) ** 2)) + 30 * Math.exp(-(((x - 282) / 68) ** 2)) + 40 * Math.exp(-(((x - 980) / 110) ** 2)));
  class Koy {
    constructor(i, olay = () => {}) {
      this.g = GECE[i]; this.dev = this.g.dev; this.olay = olay;
      Object.assign(this, { t: 0, altin: 45, kazanc: 0, uyan: 0, neden: {}, bina: [], kasinti: [], duman: [], sinek: null, sinekT: 20, yildiz: null, yildizT: 22, kasT: 7, parmak: -1, parmakX: 0, vurdu: false, hap: 0, hapT: 0, don: 0, donI: 0, korT: 9, yemek: null, yemekT: 11, yemekS: 0, tut: false, seri: 0, seriT: 0, bas: false, son: [0, 0], kredi: 0, oksa: 0, secili: "", bitti: "" });
    }
    get nefes() { return Math.sin(this.t * 1.5); }
    ust(x) { return ust(x, this.nefes); }
    wake(n, w) { if (this.uyan >= 100) return; this.uyan = Math.max(0, Math.min(100, this.uyan + n)); if (w) this.neden[w] = (this.neden[w] || 0) + n; }
    kurtar(p) { this.seri++; this.seriT = 4; const a = this.seri > 1 ? Math.min(this.seri, 8) : 0; this.altin += a; this.kazanc += a; this.olay("seri", { p, n: this.seri, a }); }
    kasindir(x) { x = Math.max(258, Math.min(690, x)); if (this.kasinti.some(k => Math.abs(k.x - x) < 66)) return; this.kasinti.push({ x, t: 0, p: 0 }); this.olay("kasinti", { x }); }
    zarar(b) { b.sev--; this.olay("yikim", { x: b.x }); if (b.sev < 1) this.bina.splice(this.bina.indexOf(b), 1); }
    fiyat(tur, sev = 0) { return BINA[tur][0] * (sev + 1); }
    yildizSay() { const h = this.g.hedef, k = this.kazanc; return k >= h * 2 ? 3 : k >= h * 1.5 ? 2 : k >= h ? 1 : 0; }
    soldaki() { return this.bina.reduce((a, b) => (!a || b.x < a.x ? b : a), null); }
    adim(dt) {
      if (this.bitti) return; this.t += dt; const { g } = this; if ((this.seriT -= dt) < 0) this.seri = 0;
      for (const b of this.bina) {
        b.yas += dt; b.sus = Math.max(0, b.sus - dt); b.say -= dt; let bonus = b.yuva < 2 ? 1.5 : 1; for (const o of this.bina) if (o.tur === "ev" && Math.abs(o.yuva - b.yuva) === 1) bonus += .25;
        const q = b.sus > 0 ? 0 : BINA[b.tur][1] * b.sev * bonus * dt; this.altin += q; this.kazanc += q;
        if (b.tur === "kuyu" && b.say < 0) { b.say = 11 / b.sev + R() * 2; this.kasindir(b.x + (R() < .5 ? 36 : -36)); }
        if (b.tur === "firin" && b.say < 0) { b.say = 5.5 / b.sev + R(); const y = this.ust(b.x) - 66; this.duman.push({ p: [b.x + 14, y], y0: y, t: 0, r: 24 }); }
        if (b.tur === "hamam") this.wake(-.9 * b.sev * dt);
        if (b.tur === "dugun" && b.sus <= 0) this.wake(1.7 * b.sev * dt, "dugun");
      }
      if ((this.kasT -= dt) < 0) { this.kasT = Math.max(4, 12 - this.t / 20) + R() * 3; this.kasindir(258 + R() * 430); }
      for (const k of [...this.kasinti]) { k.t += dt; if (k.t > OMUR && this.parmak < 0) { this.kasinti.splice(this.kasinti.indexOf(k), 1); this.parmak = 0; this.parmakX = k.x; this.vurdu = false; this.olay("parmak", {}); } }
      if (this.parmak >= 0) { this.parmak += dt; if (this.parmak > .8 && !this.vurdu) { this.vurdu = true; this.wake(15, "kasinti"); this.olay("hart", { x: this.parmakX }); for (const b of [...this.bina]) if (Math.abs(b.x - this.parmakX) < 46) this.zarar(b); } if (this.parmak > 2) this.parmak = -1; }
      if (this.dev === 6 && !this.don && (this.korT -= dt) < 0 && this.bina.length) { const b = this.bina[R() * this.bina.length | 0]; if (b.yan < -1) { b.yan = -.6; b.yanSay = this.bina.some(o => o.tur === "kuyu" && Math.abs(o.yuva - b.yuva) < 2) ? 1 : 3; this.olay("kor", {}); } this.korT = 7 + R() * 3; }
      for (const b of [...this.bina]) if (b.yan > -1) { b.yan += dt; if (b.yan > 6) { b.yan = -9; this.wake(8, "yangin"); this.zarar(b); } }
      if (this.dev === 7) {
        if (!this.yemek) { if ((this.yemekT -= dt) < 0) { this.yemek = [430 + R() * 200, -70]; this.yemekS = 0; this.tut = false; this.olay("aci", {}); } }
        else if ((this.yemekS += dt) > 7) { this.yemek = null; this.yemekT = 11 + R() * 4; this.wake(9, "aclik"); const b = this.soldaki(); this.olay("yuttu", { x: b ? b.x : 300 }); if (b) this.zarar(b); }
      }
      for (const d of [...this.duman]) {
        d.t += dt; const yk = d.t < 1.1, h = [BURUN[0], yk ? d.y0 - 100 : BURUN[1] - 24], l = uz(h, d.p) || 1; d.p[0] += (h[0] - d.p[0]) / l * 72 * dt * (yk ? .3 : 1); d.p[1] += (h[1] - d.p[1]) / l * 72 * dt; d.r = Math.min(37, d.r + dt * 3.5);
        if (uz(d.p, BURUN) < 42) { this.duman.splice(this.duman.indexOf(d), 1); this.hap++; this.hapT = 9; if (this.hap < 3) this.olay("koku", { n: this.hap }); else { this.hap = 0; this.duman = []; this.wake(20, "duman"); this.olay("hapsu", {}); const b = this.soldaki(); if (b) this.zarar(b); break; } }
      }
      if ((this.hapT -= dt) < 0) this.hap = 0;
      if (g.sinek) { if (!this.sinek) { if ((this.sinekT -= dt) < 0) { this.sinek = [760, -520]; this.sinekY = 0; } } else { const s = this.sinek; this.sinekY += dt; const h = [BURUN[0] - s[0], BURUN[1] - 40 - s[1]], l = Math.hypot(...h); if (l > 14) { s[0] += h[0] / l * 145 * dt + Math.sin(this.sinekY * 9) * 162 * dt; s[1] += h[1] / l * 145 * dt + Math.cos(this.sinekY * 7) * 162 * dt; } if (l < 40) this.wake(4 * dt, "sinek"); } }
      if ((this.yildizT -= dt) < 0) { this.yildiz = [780, -700]; this.yildizT = 24 + R() * 8; this.olay("yildiz", {}); }
      if (this.yildiz) { this.yildiz[0] -= 190 * dt; this.yildiz[1] += 62 * dt; if (this.yildiz[0] < -60) this.yildiz = null; }
      if (g.don && this.donI < g.don.length && this.t > g.don[this.donI] && !this.don) { this.don = .001; this.bina.forEach(b => (b.bagli = false)); this.olay("don", {}); }
      if (this.don) { const o = this.don; this.don += dt; const k = this.don - UYARI; if (k > 0) { if (o <= UYARI) this.olay("donBasla", {}); for (const b of this.bina) if (!b.bagli) b.kay += 520 * k * dt; } if (k > DONUS) { const n = this.bina.filter(b => b.kay > 0).length; this.bina = this.bina.filter(b => !b.kay); this.bina.forEach(b => (b.bagli = false)); this.don = 0; this.donI++; this.olay("donBitti", { n }); } }
      if (this.bas && this.kredi > 0 && uz(this.son, KAFA) < 118) { this.kredi -= dt; this.oksa = .3; this.wake(-8 * dt); } this.oksa = Math.max(0, this.oksa - dt);
      this.wake(-.8 * dt);
      if (this.uyan >= 100) this.bitti = "uyandi"; else if (this.t >= g.sure && !this.don) this.bitti = this.kazanc >= g.hedef ? "sabah" : "fakir";
      if (this.bitti) this.olay("bitti", {});
    }
    altta(p) { return this.bina.find(b => Math.abs(b.x - p[0]) < 35 && p[1] < this.ust(b.x) + 28 && p[1] > this.ust(b.x) - 105); }
    yakin(p) { let i = -1, d = 46; YUVA.forEach((x, j) => { if (Math.abs(x - p[0]) < d) { d = Math.abs(x - p[0]); i = j; } }); return i >= 0 && p[1] < this.ust(p[0]) + 90 && p[1] > this.ust(p[0]) - 130 ? i : -1; }
    dokun(p) {
      this.bas = true; this.son = p; this.kredi = 0; if (this.bitti) return;
      if (this.yildiz && uz(this.yildiz, p) < 75) { this.altin += 25; this.kazanc += 25; this.olay("yildizAl", { p: this.yildiz }); this.yildiz = null; return; }
      if (this.yemek && uz(this.yemek, p) < 80) { this.tut = true; return; }
      const d = this.duman.filter(q => uz(q.p, p) < 62).sort((a, b) => uz(a.p, p) - uz(b.p, p))[0]; if (d) { this.duman.splice(this.duman.indexOf(d), 1); this.olay("dagil", { p: d.p }); this.kurtar(d.p); return; }
      if (this.sinek && uz(this.sinek, p) < 64) { this.olay("sinekAl", { p: this.sinek }); this.kurtar(this.sinek); this.sinek = null; this.sinekT = 13 + R() * 5; return; }
      const b = this.altta(p);
      if (b && this.don) { if (!b.bagli && this.don < UYARI) { b.bagli = true; this.olay("bagla", { x: b.x }); } return; }
      if (b && b.yan > -1) { this.olay("su", { x: b.x }); if (--b.yanSay < 1) { b.yan = -9; this.kurtar([b.x, this.ust(b.x) - 40]); } return; }
      if (b && b.tur === "bostan" && b.say < 0) { b.say = 9; const a = 8 * b.sev; this.altin += a; this.kazanc += a; this.olay("hasat", { x: b.x, a }); return; }
      if (this.kasinti.some(q => uz([q.x, this.ust(q.x) + 36], p) < 60)) return;
      if (this.secili) { const i = this.yakin(p); if (i >= 0) { this.kur(this.secili, i); return; } }
      if (b && b.tur === "dugun") { b.sus = b.sus > 0 ? 0 : 8; this.olay("sus", { x: b.x, s: b.sus > 0 }); }
    }
    surukle(p) {
      if (!this.bas) return; const d = uz(p, this.son); this.son = p; if (this.bitti || d < .5) return;
      if (this.tut && this.yemek) { this.yemek = p; if (uz(p, AGIZ) < 78) { this.yemek = null; this.tut = false; this.yemekT = 11 + R() * 4; this.wake(-8); this.olay("doydu", {}); this.kurtar(AGIZ); } return; }
      if (uz(p, KAFA) < 118) this.kredi = .15;
      for (const k of [...this.kasinti]) if (uz([k.x, this.ust(k.x) + 36], p) < 78) { k.p += d; this.olay("ovala", { p }); if (k.p > 220) { this.kasinti.splice(this.kasinti.indexOf(k), 1); this.wake(-4); this.olay("oh", { x: k.x }); this.kurtar(p); } }
    }
    birak() { this.bas = false; this.tut = false; }
    kur(tur, i) {
      const x = YUVA[i], o = this.bina.find(b => b.yuva === i), f = this.fiyat(tur, o ? o.sev : 0);
      const h = this.don ? "don" : o && o.tur !== tur ? "dolu" : o && o.sev > 2 ? "buyuk" : this.altin < f ? "altin" : ""; if (h) { this.olay("olmaz", { x, h, f }); return false; }
      this.altin -= f; if (o) { o.sev++; o.yas = 0; } else this.bina.push({ tur, yuva: i, x, sev: 1, yas: 0, sus: 0, say: 3, bagli: false, kay: 0, yan: -9, yanSay: 0 });
      if (this.altin < this.fiyat(tur)) this.secili = ""; this.olay("kur", { x, s: o ? o.sev : 1 }); return true;
    }
  }
  return { Koy, YUVA, KAFA, BURUN, AGIZ, UYARI, DONUS, OMUR, BINA, GECE, ust };
})();

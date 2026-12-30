/* Sayfanın geri kalanı: devler, kalıcı köy, günün devi, köşedeki dev. */
(() => {
  "use strict";
  const EN = document.documentElement.lang === "en", t = a => a[EN ? 1 : 0], $ = s => document.getElementById(s), C = window.CIZ, S = window.SES, K = window.KOY, SH = window.SAHNE, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DEV = [
    [["Koca Dede", "Big Grandpa"], ["Ağır uykucudur. Göbeği bol yer.", "A heavy sleeper with plenty of belly to build on."], ["say2", "say1", "kasi"]],
    [["Gıdık Bacı", "Tickly Tilda"], ["Gıdıklanır. Kaşırken yavaş ovala.", "She's ticklish. Rub the itch slowly."], ["gidik", "say4", "kasi"]],
    [["Horhor Usta", "Snorey Sam"], ["Derin nefes çeker, dumanı da yutar. Burnuna dokun, kes.", "Takes deep breaths and pulls the smoke in. Tap his nose to stop him."], ["hap", "say1", "say3"]],
    [["Buz Baba", "Frosty Bob"], ["Yorganı kayar. Yukarı çekip ört.", "His blanket slips off. Pull it back up."], ["usu", "say5", "say2"]],
    [["Dönek Sultan", "Queen Tumble"], ["Yerinde duramaz, sık sık döner. Binaları sıkı bağla.", "Can't lie still and keeps rolling over. Tie everything down."], ["don", "say4", "say1"]],
    [["Hıçkırık Hala", "Hiccup Hilda"], ["Hıçkırık tutar. Geçene kadar göbek deliğine basılı tut.", "Gets the hiccups. Hold her belly button until they pass."], ["hic", "say5", "say3"]],
    [["Ateş Ağa", "Blaze Boss"], ["Kıvılcım saçar. Yanan binaya dokun, söndür.", "Spits sparks. Tap burning buildings to put them out."], ["yan", "say2", "kasi"]],
    [["Pisboğaz Paşa", "Greedy Gus"], ["Uykuda acıkır. Baklavayı ağzına götürmezsen bir binanı yer.", "Gets hungry in his sleep. Bring him baklava or he eats a building."], ["aci", "doy", "say3"]]
  ];
  const nefes = q => Math.sin(q * 1.5);
  const fit = c => { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); C.on(g); return [g, w, h]; };
  const kafa = (c, dev, q, uyan, o, olcek = 2.95) => { const [g, w, h] = fit(c), s = Math.min(w / 300, h / (olcek * 112)); g.translate(w / 2 + 4 * s, h / 2 + 20 * s - nefes(q) * 3 * s); g.scale(s, s); C.kafa(dev, q, uyan, { nefes: nefes(q), ...o }); return g; };

  /* sekiz dev */
  let sec = 0, sira = 0, bitis = 0, tur = 0;
  const bt = DEV.map(([ad], i) => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = "<canvas aria-hidden=\"true\"></canvas>"; b.append(t(ad)); b.onclick = () => { sira = i === sec ? sira + 1 : 0; dev(i, true); }; $("kafalar").appendChild(b); return b; });
  function dev(i, ses) {
    sec = i; const [ad, huy, soz] = DEV[i], s = soz[sira % soz.length]; $("dev-ad").textContent = t(ad); $("dev-huy").textContent = t(huy); $("laf").textContent = window.REP[s][EN ? 1 : 0]; bt.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    if (!ses) return; S.uyandir(); const n = ++tur, [c, p] = window.PERDE[i]; bitis = performance.now() + 2200; S.konus(c + "_" + s, p).then(d => { if (n === tur && d) bitis = performance.now() + d * 1000; });
  }
  $("buyuk").onclick = () => { sira++; dev(sec, true); }; $("buyuk").style.cursor = "pointer"; dev(0);
  function cizDev(q) { const k = performance.now() < bitis; kafa($("buyuk"), sec, q, 0, { agiz: k ? S.agiz() || Math.abs(Math.sin(q * 15)) * .6 : 0 }, 3.5); }
  const kucuk = q => bt.forEach((b, i) => kafa(b.firstChild, i, q + i, 0, {}, 3.3));

  /* kalıcı köy: oyundaki sırayla gelişir */
  const YS = ["nobet", "leylek", "halat", "nine", "muhtar", "cesme", "meydan", "carsi"], UN = [[0, "Mezra", "Hamlet"], [4, "Oba", "Camp"], [10, "Köy", "Village"], [18, "Kasaba", "Town"], [28, "Şehir", "City"], [40, "Dev Başkent", "Giant Capital"]];
  let sev = 14, zip = {};
  const seviye = (n, i) => Math.floor(n / 8) + (i < n % 8 ? 1 : 0);
  $("koysev").oninput = e => { const n = +e.target.value; YS.forEach((_, i) => { if (seviye(n, i) > seviye(sev, i)) zip[i] = 1; }); if (n > sev) S.cal("kur", .9 + n * .015, .35); sev = n; koyYaz(); };
  function koyYaz() { const u = UN.filter(a => sev >= a[0]).pop(); $("unvan").textContent = u[EN ? 2 : 1]; $("koysay").textContent = EN ? `${sev} of 40 upgrades` : `40 geliştirmeden ${sev} tanesi`; $("koysev").setAttribute("aria-valuetext", $("unvan").textContent + ", " + $("koysay").textContent); }
  koyYaz();
  function cizKoy(q, dt) {
    const [g, w, h] = fit($("koycanvas")), dar = w < 700, s = dar ? w / 560 : Math.min(w / 1250, h / 330), W = w / s, H = h / s; g.scale(s, s);
    const tepe = x => H - (dar ? 140 : 70) - Math.sin(x / W * Math.PI) * (dar ? 70 : 90) - nefes(q) * 3; const cim = (o, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, tepe(x) + o); g.lineTo(W, H); g.fill(); };
    for (let i = 0; i < 40; i++) C.dai((i * 191.3 + i * i * 37) % W, 16 + (i * 57.9 + i * i * 13) % (H * .5), 1.4 + i % 3 * .6, `rgba(255,255,235,${.3 + .3 * Math.sin(q * 2 + i)})`);
    cim(0, "#4fa65a"); cim(dar ? 128 : 52, "#f0b088"); for (let x = 0; x < W + 20; x += 34) C.el(x, tepe(x) + (dar ? 128 : 52), 20, 13, "#3d8a4d"); g.beginPath(); for (let x = 0; x <= W; x += 10) g.lineTo(x, tepe(x)); g.strokeStyle = "#76bb7f"; g.lineWidth = 6; g.stroke();
    YS.forEach((a, i) => { const n = seviye(sev, i), z = (zip[i] = Math.max(0, (zip[i] || 0) - dt * 3)), kol = dar ? 4 : 8, x = W * ((i % kol) + .5) / kol, y = tepe(x) + (dar ? (i < 4 ? 2 : 112) : 8), k = (dar ? .78 : .92); g.save(); g.translate(x, y); if (!n) { C.isik(0, 2, 60, 14, "#000000", .3); for (const p of [-34, 30]) C.kut(p, -30, 5, 30, "#7a4527"); C.kut(-38, -27, 78, 6, "#b98048"); C.kut(-38, -13, 78, 6, "#b98048"); } else { const e = Math.sin(z * Math.PI) * .22; g.scale(k * (1 - e), k * (1 + e)); C.yapi(a, n, q + i); } g.restore(); });
  }

  /* günün devi: oyundaki hesabın aynısı (Godot String.hash = djb2) */
  const TUHAF = [["Rüzgârlı gece. Duman çok hızlı.", "Windy night. The smoke moves fast."], ["Sinek baskını. Biri gider biri gelir.", "Fly raid. Shoo one and the next arrives."], ["Bereketli gece. Gelir bol, gürültü de bol.", "Night of plenty. More gold, more noise."], ["Kıpır kıpır. Dev durmadan dönüyor.", "Restless night. The giant keeps rolling over."], ["Pireli gece. Her yer kaşınıyor.", "Flea night. Everything itches."], ["Yıldız yağmuru. Gözün gökyüzünde olsun.", "Star shower. Keep an eye on the sky."], ["Kara kargalar. Kargalar köye göz dikti.", "Black crows. They have their eyes on your village."]];
  let gunDev = 0, gunNo = -1;
  function gun() {
    const d = new Date(), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); if (n !== gunNo) { gunNo = n; let h = 5381; for (const c of "dev" + n) h = (Math.imul(h, 33) + c.charCodeAt(0)) >>> 0; gunDev = h % 8; $("gun-ad").textContent = t(DEV[gunDev][0]); $("gun-ac").textContent = t(TUHAF[Math.floor(h / 7) % 7]); }
    const k = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - d) / 60000), a = Math.floor(k / 60), b = k % 60; $("gun-say").textContent = EN ? `Next giant in ${a ? a + " h " : ""}${b} min` : `Yeni deve ${a ? a + " saat " : ""}${b} dakika var`;
  }
  gun(); setInterval(gun, 20000);

  /* sabah */
  const sk = { dev: 0, uyan: 0, bitti: "sabah", bina: [["ev", 0, 2], ["kuyu", 1, 2], ["firin", 2, 3], ["dugun", 3, 2], ["degirmen", 4, 3], ["hamam", 5, 2], ["ev", 6, 3]].map(([tur, i, s]) => ({ tur, yuva: i, x: K.YUVA[i], sev: s, yas: 9, sus: 0, say: 3, kay: 0, yan: -9 })), kasinti: [], duman: [], hap: 0, don: 0, secili: "", nefes: 0, ust(x) { return K.ust(x, this.nefes); } };
  const halk = Array.from({ length: 12 }, (_, i) => ({ x: 262 + i * 36, c: ["#ff8a7a", "#7ac8ff", "#ffd35c", "#8fe08a"][i % 4], k: 0, f: i, d: i % 2 }));
  function cizSabah(q, dt) { const [g, w, h] = fit($("sabahcanvas")), s = Math.min(w / 740, h / 500), kx = (w - 720 * s) / 2, ky = h - 16 * s; sk.nefes = nefes(q); halk.forEach(a => (a.f += dt * 7)); C.isik(w / 2, h * .7, w * .5, h * .7, "#fff3b0", .8); g.translate(kx, ky); g.scale(s, s); SH.dunya(g, sk, { saat: q, gun: 1, x0: -kx / s - 20, x1: (w - kx) / s + 20, dip: 60, koylu: halk }); }

  /* köşedeki dev: hızlı kaydırınca uyanır, okşayınca uyur */
  const bk = $("bekci"), bl = $("bekci-laf"); let bu = 0, sy = scrollY, lafS = 0, oksa = 0, uyandi = false, mutlu = 0;
  const lafla = (m, s = 3) => { bl.textContent = t(m); bl.hidden = false; lafS = s; };
  addEventListener("scroll", () => { const d = Math.abs(scrollY - sy); sy = scrollY; bk.hidden = scrollY < innerHeight * .8; if (!bk.hidden && !uyandi) bu = Math.min(100, bu + Math.min(d, 260) / 30); }, { passive: true });
  bk.onclick = () => { S.uyandir(); oksa = 1; if (uyandi || bu > 40) { uyandi = false; bu = 0; mutlu = 2.4; lafla(["Ohh, tam orası.", "Ahh, right there."], 2.4); S.konus("e_kasi", .8); } else { bu = Math.min(100, bu + 12); mutlu = 1; S.cal("oh", 1, .5); } };
  function cizBekci(q, dt) {
    if (bk.hidden) return; if (!uyandi) bu = Math.max(0, bu - dt * 11); if (bu >= 100 && !uyandi) { uyandi = true; bu = 100; lafla(["Yavaş kaydır, uyuyorum burada! Okşa da uyuyayım.", "Scroll softly, I'm sleeping here! Pet me back to sleep."], 6); S.konus("e_uyan3", .8); }
    lafS -= dt; if (lafS < 0 && !bl.hidden) bl.hidden = true; oksa = Math.max(0, oksa - dt); mutlu = Math.max(0, mutlu - dt); const c = bk.firstChild; kafa(c, 0, q, bu, { acik: uyandi, mutlu: mutlu > 0, agiz: lafS > 0 ? S.agiz() : 0 }, 3.4);
  }

  const gor = new Map(), io = new IntersectionObserver(e => e.forEach(a => gor.set(a.target, a.isIntersecting)), { rootMargin: "80px" }), L = [[$("buyuk"), cizDev], [$("kafalar"), kucuk], [$("koycanvas"), cizKoy], [$("guncanvas"), q => kafa($("guncanvas"), gunDev, q, 0, {}, 3.5)], [$("sabahcanvas"), cizSabah]]; L.forEach(a => io.observe(a[0]));
  let son = 0, saat = 3; const dongu = a => { const dt = Math.min(.05, (a - son) / 1000 || 0); son = a; if (!document.hidden) { if (!calm) saat += dt; for (const [e, f] of L) if (gor.get(e)) f(saat, dt); cizBekci(saat, dt); } requestAnimationFrame(dongu); }; requestAnimationFrame(dongu);
  if (!EN && !/^tr/i.test(navigator.language || "tr")) { const a = $("dil"); a.style.cssText = "background:#ffd35c;color:#40200f"; a.textContent = "Read in English"; }
})();

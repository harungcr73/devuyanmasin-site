/* Açılıştaki oynanabilir gece. */
(() => {
  "use strict";
  const EN = document.documentElement.lang === "en", t = (a, b) => (EN ? b : a), $ = s => document.getElementById(s), K = window.KOY, S = window.SES, C = window.CIZ, SH = window.SAHNE, R = Math.random;
  const hero = $("top"), cv = $("sahne"), g = cv.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const AD = { ev: [t("Ev", "House"), t("komşuya +%25", "neighbours +25%")], kuyu: [t("Kuyu", "Well"), t("kaşındırır", "makes it itch")], firin: [t("Fırın", "Bakery"), t("duman yapar", "makes smoke")], hamam: [t("Hamam", "Bathhouse"), t("devi gevşetir", "calms him")], dugun: [t("Düğün", "Wedding"), t("gürültülü", "noisy")], bostan: [t("Bostan", "Melons"), t("dokun, topla", "tap to harvest")] };
  const NEDEN = { dugun: t("düğün gürültüsü", "wedding noise"), kasinti: t("kaşıntı", "itching"), yangin: t("yangın", "fire"), aclik: t("açlık", "hunger"), duman: t("duman", "smoke"), sinek: t("sinek", "the fly") };
  const REP = window.REP = { uyan1: ["Kim var orada?!", "Who's there?!"], uyan2: ["Göbeğimde ne işiniz var sizin?!", "What are you doing on my belly?!"], uyan3: ["Uykumu böldünüz!", "You woke me up!"], sabah1: ["Beş dakika daha...", "Five more minutes..."], sabah2: ["Ohh, ne güzel uyumuşum.", "Ahh, I slept so well."], sabah3: ["Göbeğim niye kaşınıyor benim?", "Why is my belly itchy?"], say1: ["Anne, beş dakika daha...", "Mum, five more minutes..."], say2: ["Hayır, o son köfte benim.", "No, that last meatball is mine."], say3: ["Bir tepsi baklava daha...", "One more tray of baklava..."], say4: ["Koyunlar niye konuşuyor?", "Why are the sheep talking?"], say5: ["Kapıyı kapatın, üşüyorum.", "Shut the door, I'm cold."], don: ["Öf, öbür tarafa döneyim.", "Ugh, let me roll over."], kasi: ["Ohh, tam orası.", "Ahh, right there."], gidik: ["Hi hi hi! Gıdıklanıyorum!", "Hee hee hee! That tickles!"], hap: ["Hap... hap... Hapşuuu!", "Ah... ah... Achooo!"], usu: ["Brr, yorganım nerede?", "Brr, where's my blanket?"], hic: ["Hıçkırık tuttu beni!", "I've got the hiccups!"], aci: ["Karnım çok acıktı!", "I'm so hungry!"], yan: ["Of, içim yanıyor!", "Ugh, I'm burning inside!"], doy: ["Mmm, ne güzel baklava.", "Mmm, lovely baklava."] };
  const PERDE = window.PERDE = [["e", .8], ["k", .78], ["e", .7], ["e", .74], ["k", .7], ["k", .82], ["e", .66], ["e", .86]];
  let k, gece = 0, faz = "bekle", saat = 0, w = 0, h = 0, s = 1, kx = 0, ky = 0, kartH = 132, sars = 0, hapsu = 0, sonT = 0, ovala = 0, parca = [], yazi = [], koylu = [], balon = null, gorunur = true, ogren = {}, sayT = 14, bittiMi = false;

  function vitrin(i) { const q = new K.Koy(i); q.altin = 9999; q.sekil = 1;[["ev", 1], ["kuyu", 0], ["firin", 2], ["dugun", 3], ["ev", 5], ["hamam", 4], ["bostan", 6]].forEach(([a, b]) => q.kur(a, b)); q.kur("ev", 1); q.bina.forEach(b => (b.yas = 9)); koylu = []; q.bina.forEach(b => ekle(b.x)); return q; }
  function ekle(x) { if (koylu.length < 18) koylu.push({ x, h: x, v: 22 + R() * 22, c: ["#ff8a7a", "#7ac8ff", "#ffd35c", "#8fe08a", "#d9a0ff", "#6fe0c0"][R() * 6 | 0], k: 0, f: R() * 9, d: R() < .5 }); }
  const korkut = () => koylu.forEach(a => (a.k = 1.8)), toz = (x, y, c, n, a = 1) => { for (let i = 0; i < n; i++) parca.push({ x, y, vx: (R() - .5) * 300, vy: (-240 + R() * 220) * a, c, t: 0, o: .5 + R() * .45, r: 4 + R() * 7, a: 420 * a }); };
  const de = (x, y, m, b, c = "#ffffff") => yazi.push({ x: Math.max(120, Math.min(600, x)), y, m, b, c, t: 0 });
  async function soyle(a, zorla) { if (balon && !zorla) return; const [ses, p] = PERDE[k.dev], b = balon = { m: REP[a][EN ? 1 : 0], t: 0, s: 2.2 }; const d = await S.konus(ses + "_" + a, p); if (d) b.s = Math.max(1.8, d + .3); }
  function olay(ad, v) {
    const y = v.x !== undefined ? k.ust(v.x) : 0;
    ({
      kur() { toz(v.x, y, "#ffe3a6", 12); S.cal("kur", .9 + v.s * .12); if (v.s > 1) de(v.x, y - 110, t("Büyüdü!", "Bigger!"), 34, "#ffd35c"); ekle(v.x); ekle(v.x); if (navigator.vibrate) navigator.vibrate(15); },
      olmaz() { S.cal("hata"); de(v.x, y - 110, { don: t("Dev dönüyor!", "He's rolling over!"), dolu: t("Burası dolu", "Already taken"), buyuk: t("En büyüğü bu", "Already the biggest"), altin: t(v.f + " altın lazım", "Needs " + v.f + " gold") }[v.h], 30); },
      kasinti() { S.cal("kasinti1", 1, .5); }, ovala() { if (ovala <= 0) { S.cal(R() < .5 ? "ovala1" : "ovala2", 1, .5); ovala = .16; toz(v.p[0], v.p[1], "#b6e87a", 2); } },
      oh() { de(v.x, y - 40, "Ohhh...", 34, "#c9ff9b"); S.cal("oh"); ogren.kasi = (ogren.kasi || 0) + 1; if (R() < .3) soyle("kasi"); },
      seri() { if (v.a) de(v.p[0], v.p[1] - 56, "+" + v.a, 28 + Math.min(v.n, 8) * 2, "#ffd35c"); if (v.n > 1) S.cal("seri", 1 + Math.min(v.n, 12) * .06, .4); },
      parmak() { S.cal("el_gel"); }, hart() { de(v.x, y - 130, t("HART HURT!", "SCRATCH!"), 46, "#ffd35c"); S.cal("hart"); sars = 16; korkut(); },
      yikim() { toz(v.x, y - 30, "#c98a52", 22); S.cal("yikim"); }, dagil() { toz(v.p[0], v.p[1], "#e6e3f0", 9, .2); S.cal("puf"); ogren.duman = 1; },
      koku() { de(160, -230, ["Hı...", "Hıı... HA..."][v.n - 1], 38); S.cal("koku", .9 + v.n * .12); },
      hapsu() { hapsu = 1; sars = 30; de(360, -480, t("HAPŞUUU!", "ACHOOO!"), 84, "#ffd35c"); for (let i = 0; i < 40; i++) parca.push({ x: 150, y: -70, vx: 200 + R() * 700, vy: -420 + R() * 480, c: "#ccf2ff", t: 0, o: 1.1, r: 3 + R() * 6, a: 300 }); soyle("hap", 1); S.cal("ruzgar"); korkut(); },
      sinekAl() { S.cal("sinek_al"); toz(v.p[0], v.p[1], "#30323f", 8); }, yildiz() {}, yildizAl() { S.cal("yildiz_al"); toz(v.p[0], v.p[1], "#ffe07a", 20); de(v.p[0], v.p[1], "+25", 48, "#ffd35c"); },
      don() { soyle("don", 1); S.cal("gumbur"); korkut(); }, donBasla() { S.cal("ciglik"); }, donBitti() { de(420, -470, v.n ? t(v.n + " bina kaydı!", v.n + (v.n > 1 ? " buildings" : " building") + " slid off!") : t("Herkes yerinde!", "Everyone's safe!"), 44, "#ffd35c"); S.cal(v.n ? "yikim" : "oh"); },
      bagla() { toz(v.x, y, "#ffffff", 5); S.cal("bagla"); }, sus() { de(v.x, y - 120, v.s ? t("Şşşt!", "Shhh!") : t("Devam!", "Play on!"), 32); },
      kor() { S.cal("ruzgar", 1.6, .4); if (R() < .4) soyle("yan"); }, su() { S.cal("su"); toz(v.x, y - 34, "#8fe0ff", 10); }, aci() { S.cal("guruldama"); soyle("aci", 1); },
      doydu() { S.cal("lokma"); de(200, -240, t("Ham!", "Yum!"), 50, "#ffd35c"); toz(136, -72, "#f0b548", 16, .6); if (R() < .6) soyle("doy", 1); }, yuttu() { S.cal("lokma", .75); de(v.x, y - 120, t("Binayı yedi!", "He ate it!"), 42, "#ff9d8a"); sars = 14; korkut(); },
      hasat() { S.cal("para"); de(v.x, y - 80, "+" + v.a, 38, "#ffd35c"); },
      bitti() { sonT = 0; k.secili = ""; k.kasinti = []; k.duman = []; k.yemek = k.sinek = k.yildiz = null; k.parmak = -1; S.muzik(false); if (k.bitti === "uyandi") { soyle("uyan" + (1 + (R() * 3 | 0)), 1); S.cal("uyan"); S.cal("ciglik"); sars = 40; } else { soyle("sabah" + (1 + (R() * 3 | 0)), 1); S.cal("horoz"); if (k.bitti === "sabah") S.cal("alkis"); } }
    })[ad]?.();
  }

  function yeni(i) { gece = i; k = new K.Koy(i, olay); koylu = []; parca = []; yazi = []; balon = null; sayT = 14; bittiMi = false; faz = "oyun"; hero.dataset.faz = faz; $("sonuc").hidden = true; kartlar(); sec(k.g.kart[0]); olc(); isaretle(); S.uyandir(); S.muzik(true); hero.scrollIntoView({ behavior: calm ? "auto" : "smooth" }); }
  function isaretle() { [...$("geceler").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === gece))); }
  function kartlar() {
    $("kartlar").innerHTML = ""; for (const a of k.g.kart) { const b = document.createElement("button"); b.type = "button"; b.dataset.a = a; b.innerHTML = `<canvas width="128" height="104"></canvas>${AD[a][0]}<small>${AD[a][1]}</small><small>${K.BINA[a][0]} ${t("altın", "gold")}</small>`; const q = b.firstChild.getContext("2d"); q.scale(2, 2); q.translate(32, 48); q.scale(.68, .68); C.on(q); C.bina(a, 1, 1, a === "bostan" ? 1 : 0);
      b.onclick = e => { if (faz !== "oyun") return; if (e.detail === 0) { const i = K.YUVA.findIndex((_, j) => !k.bina.some(o => o.yuva === j)); if (i >= 0) k.kur(a, i); return; } sec(k.secili === a ? "" : a); }; $("kartlar").appendChild(b); }
  }
  function sec(a) { k.secili = a; }
  function bitir() {
    bittiMi = true; faz = "bitti"; hero.dataset.faz = faz; const y = k.yildizSay(), ok = k.bitti === "sabah", son = gece > 1, e = Math.round(k.kazanc), nd = Object.entries(k.neden).sort((a, b) => b[1] - a[1])[0];
    $("yildizlar").innerHTML = [0, 1, 2].map(i => `<i class="${i < y ? "on" : ""}"></i>`).join(""); $("sonuc-t").textContent = ok ? t("Sabah oldu!", "It's morning!") : k.bitti === "fakir" ? t("Dev uyudu ama köy aç", "He slept, but you're broke") : t("Dev uyandı!", "The giant woke up!");
    $("sonuc-p").textContent = ok ? t(`Dev hiçbir şey anlamadı. Köy ${e} altın kazandı.`, `He never noticed. Your village earned ${e} gold.`) : k.bitti === "fakir" ? t(`${e} altın kazandın, ${k.g.hedef} lazımdı. Daha çok bina kur, binaları büyüt.`, `You earned ${e} gold and needed ${k.g.hedef}. Build more and upgrade.`) : t(`Sabaha ${Math.ceil(k.g.sure - k.t)} saniye kalmıştı.`, `Only ${Math.ceil(k.g.sure - k.t)} seconds to go.`) + (nd ? t(` Onu en çok ${NEDEN[nd[0]]} rahatsız etti.`, ` What bothered him most: ${NEDEN[nd[0]]}.`) : "");
    const b = $("ileri"); b.textContent = ok ? (son ? t("29 gece daha: oyunu indir", "29 more nights: get the game") : t("Sıradaki dev", "Next giant")) : t("Yeniden dene", "Try again"); b.onclick = () => (ok ? (son ? (location.href = "https://apps.apple.com/app/id6853290729") : yeni(gece + 1)) : yeni(gece)); $("tekrar").hidden = !ok; $("sonuc").hidden = false;
  }
  $("tekrar").onclick = () => yeni(gece); $("basla").onclick = () => yeni(gece);
  [...$("geceler").children].forEach((b, i) => (b.onclick = () => yeni(i)));
  $("sessiz").onclick = () => { S.uyandir(); S.acik = !S.acik; $("sessiz").setAttribute("aria-pressed", String(!S.acik)); $("sessiz").textContent = S.acik ? t("Sesi kapat", "Mute") : t("Sesi aç", "Unmute"); };

  function olc() {
    const d = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = Math.round(w * d); cv.height = Math.round(h * d); kartH = w > 800 ? 138 : 122; hero.style.setProperty("--kart", kartH + "px");
    const dip = faz === "bekle" ? Math.min(60, h * .06) : kartH; if (w > 800) { s = Math.min((h - kartH) / 740, w * .56 / 720); kx = w - 720 * s - w * .05; if (faz !== "bekle") kx = Math.min(kx, (w - 720 * s) / 2 + w * .06); } else { s = Math.min(w / 720, (h - kartH) / 700); kx = (w - 720 * s) / 2; } ky = h - dip - 14 * s;
  }
  const nokta = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left - kx) / s, (e.clientY - r.top - ky) / s]; };
  cv.addEventListener("pointerdown", e => { if (faz !== "oyun") return; e.preventDefault(); S.uyandir(); try { cv.setPointerCapture(e.pointerId); } catch {} k.dokun(nokta(e)); });
  cv.addEventListener("pointermove", e => { if (faz === "oyun") k.surukle(nokta(e)); }); for (const a of ["pointerup", "pointercancel"]) cv.addEventListener(a, () => k.birak());

  function ipucu() {
    if (k.don) return [k.don < K.UYARI ? t("Dönüyor! Binalara dokun, bağla: ", "He's rolling! Tap buildings to tie them: ") + Math.ceil(K.UYARI - k.don) : t("TUTUNUN!", "HOLD ON!"), 1];
    if (k.yemek) return [t("Acıktı! Baklavayı ağzına sürükle", "He's hungry! Drag the baklava to his mouth"), 1]; if (k.bina.some(b => b.yan >= 0)) return [t("Yangın! Yanan binaya dokun", "Fire! Tap the burning building"), 1];
    if (k.uyan > 65) return [t("Uyanıyor! Kafasını okşa", "He's waking up! Stroke his head"), 1]; if (!k.bina.length) return [k.secili ? t("Şimdi göbekte bir halkaya dokun", "Now tap a circle on the belly") : t("Aşağıdan bir bina seç", "Pick a building below"), 0];
    if (k.kasinti.length && (ogren.kasi || 0) < 3) return [t("Kızaran yeri parmağınla ovala", "Rub the red spot"), 0]; if (k.duman.length && !ogren.duman) return [t("Duman burnuna varmadan dokun", "Pop the smoke before it reaches his nose"), 0]; if (k.sinek) return [t("Sineği kov!", "Shoo the fly!"), 0];
    if (k.t < 30 && k.bina.length < 4) return [t("Altın biriktikçe yeni bina kur", "Keep building as the gold comes in"), 0]; return ["", 0];
  }
  function hud() {
    $("altin").textContent = Math.floor(k.altin); const q = Math.max(0, Math.ceil(k.g.sure - k.t)); $("saat").textContent = (q / 60 | 0) + ":" + String(q % 60).padStart(2, "0"); const o = Math.min(1, k.kazanc / (k.g.hedef * 2)); $("kazanc").style.width = o * 100 + "%"; hero.querySelectorAll(".cubuk em").forEach((e, i) => e.classList.toggle("on", k.yildizSay() > i));
    const u = k.uyan; $("uyku").style.width = u + "%"; $("uyku").style.background = u < 40 ? "#2f9b62" : u < 70 ? "#c9822b" : "#d8433b"; $("uyku-t").textContent = u < 40 ? t("Mışıl mışıl", "Fast asleep") : u < 70 ? t("Kıpırdanıyor", "Stirring") : t("Uyanıyor!", "Waking up!");
    const [m, a] = ipucu(); if ($("ipucu").textContent !== m) $("ipucu").textContent = m; $("ipucu").className = a ? "acil" : "";
    for (const b of $("kartlar").children) { b.classList.toggle("yok", k.altin < k.fiyat(b.dataset.a)); b.setAttribute("aria-pressed", String(k.secili === b.dataset.a)); }
  }
  function guncelle(dt) {
    saat += dt; if (faz === "bekle") k.t += dt; else if (faz === "oyun") { k.adim(dt); if ((sayT -= dt) < 0) { soyle("say" + (1 + (R() * 5 | 0))); sayT = 16; } } if (k.bitti) { sonT += dt; if (sonT > (k.bitti === "uyandi" ? 1.9 : 1.6) && !bittiMi) bitir(); }
    sars = Math.max(0, sars - dt * 40); hapsu = Math.max(0, hapsu - dt); ovala -= dt; if (balon && (balon.t += dt) > balon.s) balon = null;
    for (const p of parca) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.a * dt; } parca = parca.filter(p => p.t < p.o); for (const y of yazi) { y.t += dt; y.y -= 40 * dt; } yazi = yazi.filter(y => y.t < 1.5);
    for (const a of koylu) { a.k -= dt; const v = a.v * (a.k > 0 ? 3 : 1), d = a.h - a.x; a.f += dt * (a.k > 0 ? 16 : 7); if (Math.abs(d) < 4) a.h = 250 + R() * 440; else a.x += Math.sign(d) * v * dt; }
  }
  function kutu(m, x, y) { g.font = '800 30px "Baloo 2",sans-serif'; const b = g.measureText(m).width + 36; g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x, y - 38, b, 56, 20); g.fill(); C.pol("#ffffff", [x + 24, y + 14, x + 50, y + 14, x + 22, y + 40]); g.fillStyle = "#1a2350"; g.textAlign = "left"; g.fillText(m, x + 18, y); }
  function ciz() {
    const d = cv.width / w, x0 = -kx / s, x1 = (w - kx) / s, y0 = -ky / s, dip = (h - ky) / s + 10, gun = faz === "bekle" ? 0 : k.bitti && k.bitti !== "uyandi" ? 1 : Math.max(0, (k.t / k.g.sure - .55) / .45) ** 1.5 * .8; C.on(g);
    g.setTransform(d * s, 0, 0, d * s, d * kx, d * ky); SH.gok(g, k, saat, gun, x0 - 10, x1 + 10, y0 - 10); if (sars && !calm) g.translate((R() - .5) * sars, (R() - .5) * sars);
    const q = k.don - K.UYARI; if (q > 0) { g.translate(440, 0); g.rotate(Math.sin(q / K.DONUS * Math.PI) * .13); g.translate(-440, 0); }
    SH.dunya(g, k, { saat, gun, x0: x0 - 300, x1: x1 + 300, dip: dip + 200, sonT, hapsu, agiz: balon ? (S.agiz() || Math.abs(Math.sin(saat * 15)) * .6) : 0, koylu, kasi: t("KAŞI!", "RUB!") }); SH.ustkat(g, k, { saat, y0 });
    for (const p of parca) { g.globalAlpha = 1 - p.t / p.o; C.dai(p.x, p.y, p.r * (1 - p.t / p.o * .6), p.c); } for (const y of yazi) { g.globalAlpha = Math.max(0, Math.min(1, 3 - y.t * 2)); C.yazi(y.m, y.x, y.y, y.b * (1 + Math.max(0, .2 - y.t) * 2.5), y.c); } g.globalAlpha = 1; if (balon) kutu(balon.m, 190, -330);
  }
  let son = 0; const dongu = a => { const dt = Math.min(.05, (a - son) / 1000 || 0); son = a; if (gorunur && !document.hidden) { if (!OYUN.elle) guncelle(faz === "bekle" && calm ? 0 : dt); ciz(); if (faz === "oyun") hud(); } requestAnimationFrame(dongu); };
  new IntersectionObserver(e => (gorunur = e[0].isIntersecting)).observe(hero); addEventListener("resize", olc);
  const OYUN = window.OYUN = { get k() { return k; }, get faz() { return faz; }, get yer() { return { s, kx, ky, w, h }; }, yeni, guncelle, elle: false };
  k = vitrin(0); olc(); new ResizeObserver(olc).observe(cv); requestAnimationFrame(dongu);
})();

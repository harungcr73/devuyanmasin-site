/* Sesler: ilk dokunuşta açılır, dosyalar istendikçe iner. */
window.SES = (() => {
  "use strict";
  let ac = null, ana = null, olcer = null, acik = true, muz = null; const tampon = new Map(), veri = new Uint8Array(128);
  let konusan = null;
  function uyandir() {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); ana = ac.createGain(); ana.connect(ac.destination); ana.gain.value = acik ? 1 : 0; olcer = ac.createAnalyser(); olcer.fftSize = 256; olcer.connect(ana); }
    if (ac.state === "suspended") ac.resume();
  }
  const al = yol => { if (!tampon.has(yol)) tampon.set(yol, fetch("/assets/" + yol + ".mp3").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).catch(() => { tampon.delete(yol); return null; })); return tampon.get(yol); };
  async function cal(ad, hiz = 1, ses = .7) { if (!ac || !acik) return; const b = await al("ses/" + ad); if (!b || !acik) return; const s = ac.createBufferSource(), k = ac.createGain(); s.buffer = b; s.playbackRate.value = hiz; k.gain.value = ses; s.connect(k).connect(ana); s.start(); }
  /* devin sözü; saniye döndürür */
  async function konus(ad, perde = .75) { if (!ac || !acik) return 0; const b = await al("vo/" + ad); if (!b || !acik) return 0; if (konusan) try { konusan.stop(); } catch {} const s = ac.createBufferSource(), k = ac.createGain(); s.buffer = b; s.playbackRate.value = perde; k.gain.value = 1.15; s.connect(k).connect(olcer); s.start(); konusan = s; return b.duration / perde; }
  const agiz = () => { if (!olcer || !acik) return 0; olcer.getByteTimeDomainData(veri); let m = 0; for (const v of veri) m = Math.max(m, Math.abs(v - 128)); return Math.min(1, m / 60); };
  async function muzik(ac_) { if (muz) { try { muz.stop(); } catch {} muz = null; } if (!ac_ || !ac) return; const b = await al("ses/muzik"); if (!b || muz) return; const s = ac.createBufferSource(), k = ac.createGain(); s.buffer = b; s.loop = true; k.gain.value = .28; s.connect(k).connect(ana); s.start(); muz = s; }
  document.addEventListener("visibilitychange", () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
  return { uyandir, cal, konus, agiz, muzik, get acik() { return acik; }, set acik(v) { acik = v; if (ana) ana.gain.value = v ? 1 : 0; } };
})();

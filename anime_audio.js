// Neo-Tokyo Rainy Midnight Lo-Fi Web Audio Synthesizer (ambient chords + vinyl rain crackle + crisp UI clicks)
(() => {
  let ctx = null;
  let master = null;
  let rainNode = null;
  let timer = null;
  let playing = false;
  let step = 0;

  const CHORDS = [
    [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
    [110.00, 164.81, 196.00, 246.94, 261.63], // Am9
    [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
    [123.47, 174.61, 196.00, 246.94, 293.66], // G13/B
  ];

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.24;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
  }

  function playChord() {
    if (!playing || !ctx) return;
    const now = ctx.currentTime;
    const ch = CHORDS[step % CHORDS.length];
    step++;
    ch.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const filt = ctx.createBiquadFilter();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.045);
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(860, now);
      g.gain.setValueAtTime(0.0001, now + i * 0.045);
      g.gain.linearRampToValueAtTime(i === 0 ? 0.16 : 0.075, now + i * 0.045 + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 3.8);
      osc.connect(filt).connect(g).connect(master);
      osc.start(now + i * 0.045);
      osc.stop(now + 3.95);
    });
  }

  function startRain() {
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      data[i] = (b0 + b1 + b2) * 0.16;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "bandpass";
    lp.frequency.value = 1100;
    lp.Q.value = 0.7;
    const rg = ctx.createGain();
    rg.gain.value = 0.18;
    src.connect(lp).connect(rg).connect(master);
    src.start();
    rainNode = src;
  }

  function syncButtons() {
    const isJa = document.documentElement.lang === "ja";
    document.querySelectorAll("[data-audio-toggle]").forEach((btn) => {
      btn.classList.toggle("playing", playing);
      btn.setAttribute("aria-pressed", String(playing));
      const lbl = btn.querySelector("[data-audio-lbl]");
      if (lbl) lbl.textContent = isJa ? (playing ? "東京ローファイ · ON" : "東京ローファイ") : (playing ? "Tokyo Lo-Fi · ON" : "Tokyo Lo-Fi");
    });
  }

  function toggle() {
    ensure();
    playing = !playing;
    if (playing) {
      startRain();
      playChord();
      timer = setInterval(playChord, 3400);
    } else {
      if (timer) clearInterval(timer);
      try { if (rainNode) rainNode.stop(); } catch {}
      rainNode = null;
    }
    syncButtons();
  }

  function uiClick(freq = 640) {
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, now);
    o.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.045);
    g.gain.setValueAtTime(0.05, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
    o.connect(g).connect(master);
    o.start(now);
    o.stop(now + 0.07);
  }

  function unlockChime() {
    ensure();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const now = ctx.currentTime + idx * 0.075;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);
      o.connect(g).connect(master);
      o.start(now);
      o.stop(now + 0.48);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-audio-toggle]").forEach((b) => b.addEventListener("click", toggle));
  });

  window.ANV_AUDIO = { toggle, uiClick, unlockChime, syncButtons };
})();

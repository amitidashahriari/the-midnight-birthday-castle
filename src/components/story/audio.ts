// All sounds are synthesized with Web Audio — created only after a click.
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;
let music: { stop: () => void } | null = null;

function ac() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.6;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return { c: ctx, out: master! };
}

export function setMuted(m: boolean) {
  muted = m;
  if (master && ctx) master.gain.setTargetAtTime(m ? 0 : 0.6, ctx.currentTime, 0.1);
}

function noise(c: AudioContext, secs: number) {
  const b = c.createBuffer(1, c.sampleRate * secs, c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource();
  s.buffer = b;
  return s;
}

export function doorSound() {
  const { c, out } = ac();
  const t = c.currentTime;
  // creak
  const o = c.createOscillator();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(70, t);
  o.frequency.linearRampToValueAtTime(110, t + 1.2);
  o.frequency.linearRampToValueAtTime(60, t + 2.6);
  const f = c.createBiquadFilter();
  f.type = "bandpass"; f.frequency.value = 400; f.Q.value = 6;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.12, t + 0.4);
  g.gain.linearRampToValueAtTime(0, t + 2.8);
  o.connect(f).connect(g).connect(out);
  o.start(t); o.stop(t + 3);
  // deep boom
  const n = noise(c, 2);
  const lf = c.createBiquadFilter(); lf.type = "lowpass"; lf.frequency.value = 120;
  const ng = c.createGain();
  ng.gain.setValueAtTime(0, t + 2.4);
  ng.gain.linearRampToValueAtTime(0.5, t + 2.45);
  ng.gain.exponentialRampToValueAtTime(0.001, t + 4);
  n.connect(lf).connect(ng).connect(out);
  n.start(t + 2.4);
}

export function chime() {
  const { c, out } = ac();
  const t = c.currentTime;
  [1318, 1568, 1976, 2637, 3136].forEach((fr, i) => {
    const o = c.createOscillator(); o.type = "sine"; o.frequency.value = fr;
    const g = c.createGain();
    const s = t + i * 0.12;
    g.gain.setValueAtTime(0, s);
    g.gain.linearRampToValueAtTime(0.08, s + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, s + 2.5);
    o.connect(g).connect(out); o.start(s); o.stop(s + 2.6);
  });
}

export function whoosh() {
  const { c, out } = ac();
  const t = c.currentTime;
  const n = noise(c, 1.2);
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 1;
  f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(1800, t + 1);
  const g = c.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.15, t + 0.3);
  g.gain.linearRampToValueAtTime(0, t + 1.1);
  n.connect(f).connect(g).connect(out); n.start(t);
}

export function paper() {
  const { c, out } = ac();
  const t = c.currentTime;
  const n = noise(c, 0.8);
  const f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 2500;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0, t);
  for (let i = 0; i < 8; i++) g.gain.setValueAtTime(Math.random() * 0.12, t + i * 0.08);
  g.gain.linearRampToValueAtTime(0, t + 0.75);
  n.connect(f).connect(g).connect(out); n.start(t);
}

export function toggleMusic(on: boolean) {
  if (!on) { music?.stop(); music = null; return; }
  if (music) return;
  const { c, out } = ac();
  const g = c.createGain(); g.gain.value = 0;
  g.gain.linearRampToValueAtTime(0.05, c.currentTime + 3);
  const lf = c.createBiquadFilter(); lf.type = "lowpass"; lf.frequency.value = 900;
  g.connect(lf).connect(out);
  const notes = [110, 164.81, 220, 261.63, 329.63];
  const oscs = notes.map((fr, i) => {
    const o = c.createOscillator(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = fr;
    o.detune.value = (i - 2) * 4;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.05 + i * 0.03;
    const lg = c.createGain(); lg.gain.value = 0.4;
    const vg = c.createGain(); vg.gain.value = 0.5;
    lfo.connect(lg).connect(vg.gain);
    o.connect(vg).connect(g); o.start(); lfo.start();
    return [o, lfo];
  }).flat();
  music = {
    stop: () => {
      g.gain.setTargetAtTime(0, c.currentTime, 0.6);
      setTimeout(() => oscs.forEach((o) => o.stop()), 3000);
    },
  };
}

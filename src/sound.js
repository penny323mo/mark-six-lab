import { TIME_STEP } from './physics.js';

// Render short contact sounds once. All balls share a material, so stronger
// impacts change the transient and the number of contacts, never their pitch.
const rate = 24000;
const random = (low, high) => low + Math.random() * (high - low);
const pick = bank => bank[Math.floor(Math.random() * bank.length)];

// Damped resonances of a hollow shell, its plastic surface and the enclosure.
// Each row specifies centre (Hz), relative resonance, level and decay in ms.
const shell = [
  [320, 5, .65, 16], [510, 8, 1.2, 15], [665, 8, 1.05, 10], [852, 8, .55, 7],
  [1370, 11, .68, 5], [1880, 11, .78, 4], [2390, 16, .87, 3.5],
  [3650, 16, .69, 1.8], [4950, 14, .52, 1.3],
];
const housing = [
  [205, 3, .65, 24], [320, 4, .68, 21], [510, 6, .88, 18],
  [688, 5, .67, 15], [1180, 8, .34, 10], [2220, 10, .21, 4],
];
const mechanism = [
  [226, 4, .59, 25], [436, 6, .94, 17], [635, 9, .75, 13], [960, 9, .6, 8],
  [1810, 12, .47, 5], [3310, 12, .64, 3], [5350, 10, .42, 2],
];

function texture(ctx, bands, duration, sustained = false) {
  const buffer = ctx.createBuffer(1, Math.ceil(duration * rate), rate);
  const out = buffer.getChannelData(0);
  for (const [hz, q, weight, tail] of bands) {
    const w = 2 * Math.PI * hz * random(.93, 1.07) / rate;
    // Drive and slide use filtered friction noise. Hard contacts use a
    // short impulse and a narrower resonance for each material.
    const alpha = Math.sin(w) / ((sustained ? 2 : 7.5) * q);
    const a = 2 * Math.cos(w) / (1 + alpha);
    const b = (1 - alpha) / (1 + alpha);
    const decay = sustained ? 1 : Math.exp(-1000 / (rate * tail * random(.85, 1.15)));
    let level = weight * (sustained ? Math.sqrt(alpha) : 1) * random(.85, 1.15);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < out.length; i++) {
      const x = !sustained && i === 0 ? 1 : random(-1, 1) * (sustained ? 1 : .001);
      const y = x - x2 + a * y1 - b * y2;
      out[i] += level * y;
      x2 = x1; x1 = x; y2 = y1; y1 = y;
      level *= decay;
    }
  }
  // Short reflections from the globe and the studio, with no feedback loop.
  if (!sustained) {
    const dry = out.slice();
    for (const [ms,gain] of [[3,.26],[7,-.25],[13,.19],[22,.15],[34,-.12],[50,.105],[65,-.063]]) {
      const delay = Math.round(rate * (ms + random(-1, 1)) / 1000);
      for (let i = delay; i < out.length; i++) out[i] += dry[i-delay] * gain;
    }
  }
  let peak = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / out.length;
    out[i] *= sustained ? Math.sin(Math.PI * t) : Math.min(1, i/7, (1-t)*6);
    peak = Math.max(peak, Math.abs(out[i]));
  }
  for (let i = 0; i < out.length; i++) out[i] /= peak || 1;
  return buffer;
}

function soundBank(ctx) {
  const bank = (n, bands, seconds, sustained) =>
    Array.from({length:n}, () => texture(ctx, bands, seconds, sustained));
  const tap = bank(16, shell, .11);
  // Bake adjacent contacts into small groups. The initial 49-ball drop
  // would otherwise need hundreds of short-lived source nodes per second.
  function group(count) {
    const buffer = ctx.createBuffer(1, Math.ceil(.18 * rate), rate);
    const out = buffer.getChannelData(0);
    for (let j = 0; j < count; j++) {
      const hit = pick(tap).getChannelData(0);
      const offset = j === 0 ? 0 : Math.floor(random(.002, .066) * rate);
      const level = j === 0 ? 1.2 : random(.28, .81);
      for (let i = 0; i < hit.length; i++) out[offset+i] += hit[i] * level;
    }
    return buffer;
  }
  return {
    tap,
    tumble: Array.from({length:18}, () => group(3)),
    drop: Array.from({length:10}, () => group(9)),
    knock: bank(8, housing, .16),
    latch: bank(5, mechanism, .14),
    drive: bank(4, [[143,1.8,.39],[310,2.8,.49],[480,4.6,.8],[645,4.5,.77],[920,2.4,.33]], .42, true),
    slide: bank(3, [[270,1.1,.5],[670,1.6,.7],[1320,1,.57],[3480,1.3,.24]], .29, true),
  };
}

export class MachineSound {
  constructor(context) {
    this.context = context;
    this.bank = soundBank(context);
    this.output = context.createDynamicsCompressor();
    this.output.threshold.value = -8;
    this.output.knee.value = 6;
    this.output.ratio.value = 8;
    this.output.attack.value = .002;
    this.output.release.value = .09;
    const level = context.createGain();
    this.master = level.gain;
    this.master.value = .70;
    this.output.connect(level).connect(context.destination);
    this.voices = new Map();
    this.reset();
  }

  reset(machine) {
    this.phase = machine?.release?.phase ?? '';
    this.count = machine?.drawn.length ?? 0;
    this.nextDrive = this.nextTap = this.nextKnock = this.nextSlide = 0;
    this.peak = this.energy = this.ticks = 0;
  }

  silence(machine) {
    const now = this.context.currentTime;
    for (const [source, volume] of this.voices) {
      volume.gain.setTargetAtTime(0, now, .003);
      source.stop(now + .015);
    }
    this.voices.clear();
    this.reset(machine);
  }

  play(type, gain, delay = 0) {
    if (gain <= .001 || this.voices.size >= 32) return;
    const ctx = this.context;
    const source = ctx.createBufferSource();
    source.buffer = pick(this.bank[type]);
    const volume = ctx.createGain();
    volume.gain.value = gain;
    source.connect(volume).connect(this.output);
    this.voices.set(source, volume);
    source.onended = () => {
      this.voices.delete(source);
      source.disconnect();
      volume.disconnect();
    };
    source.start(ctx.currentTime + delay);
  }

  // Sample all physics steps between renders. A ball at rest still reports
  // the impulse cancelling gravity, so it must not sound like a collision.
  collect(machine) {
    this.ticks++;
    this.peak = Math.max(this.peak, machine.impact);
    for (const ball of machine.balls) {
      if (ball.feedLane !== null || ball.impact < .85) continue;
      const impulse = Math.min(7, ball.impact - .85);
      this.energy += impulse * impulse;
    }
  }

  update(machine, accelerated) {
    const now = this.context.currentTime;
    const running = machine.state === 'running';
    const release = machine.release;
    const phase = release?.phase ?? (machine.inFeed && running ? 'gate' : machine.state);
    const peak = this.peak;
    const activity = Math.min(1, Math.sqrt(this.energy / Math.max(1,this.ticks)) / 8);
    const span = Math.min(.075, this.ticks * TIME_STEP);
    this.peak = this.energy = this.ticks = 0;

    if (phase !== this.phase) {
      if (phase === 'gate' && machine.feedGate < 1 && !accelerated) {
        this.play('latch', .38);
        this.play('slide', .066);
        this.play('knock', .25, .095);
        this.play('tap', .18, .29);
      } else if (phase === 'lift' && !accelerated) {
        this.play('latch', .32);
      } else if (phase === 'rail' && !accelerated) {
        this.play('tap', .28);
        this.play('tap', .18, .039);
      }
      this.phase = phase;
    }
    if (machine.drawn.length > this.count && (!accelerated || !running)) {
      this.play('latch', .34);
      this.play('tap', .22, .031);
      this.play('tap', .13, .079);
    }
    this.count = machine.drawn.length;
    if (!running) return;

    // All scheduling uses real audio time. Bound the lookahead so a slow
    // frame or 22x fast draw cannot dump a backlog of clacks into one frame.
    const level = accelerated ? .40 : release ? .73 : 1;
    if (machine.power && now >= this.nextDrive) {
      this.play('drive', level * machine.power * (.126 + .017 * activity));
      this.nextDrive = now + random(.14, .2);
    }
    if (release && !accelerated && now >= this.nextSlide) {
      const motion = phase === 'lift' ? Math.abs(machine.liftSpeed) / 7 : release.omega / 5;
      this.play('slide', .035 * Math.min(1, motion));
      this.nextSlide = now + .12;
    }
    if (!span || (!activity && !machine.power)) return;
    if (peak > 3 && now >= this.nextKnock) {
      this.play('knock', level * Math.min(.25, .114 + peak * .013));
      this.play('tap', level * Math.min(.165, peak * .016), random(.004, .024));
      this.nextKnock = now + random(.038, .082);
    }
    const drop = machine.time < 1 && !accelerated;
    const spacing = (drop ? .031 : accelerated ? .07 : .034) / (.48 + activity * .88);
    this.nextTap = Math.max(this.nextTap, now);
    while (this.nextTap < now + span) {
      const strength = random(.72, 1.22) * (.114 + .086 * activity);
      this.play(drop ? 'drop' : 'tumble', level * strength * (drop ? .85 : 1), this.nextTap - now);
      this.nextTap += random(.53, 1.47) * spacing;
    }
  }
}

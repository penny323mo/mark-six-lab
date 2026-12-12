import { DrawMachine, TIME_STEP } from './physics.js';
import { BALL_NUMBERS, PRIZE_DIVISIONS, validNumbers, shuffledNumbers } from './rules.js';

export const MODEL = '2.0';
export const DEFAULTS = Object.freeze({ motor:1, delay:0, friction:0.22, restitution:0.63 });
export const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
export function validRecipe(r) {
  return r?.version === MODEL && validNumbers(r.rack,49) && Number.isInteger(r.seed)
    && r.seed >= 0 && r.seed < 2**32 && Object.entries({
      motor:[0.85,1.15], delay:[0,10], friction:[0.12,0.32], restitution:[0.50,0.75],
    }).every(([k,[lo,hi]]) => Number.isFinite(r[k]) && r[k] >= lo && r[k] <= hi);
}
export function setupRound(experiment) {
  // A fresh, independent cryptographic permutation is fixed before the doors open.
  const recipe = experiment ?? { version:MODEL, ...DEFAULTS, seed:newSeed(), rack:shuffledNumbers() };
  if (!validRecipe(recipe)) throw new RangeError('Invalid round parameters');
  const machine = new DrawMachine(recipe.rack, recipe.seed / 2**32 * (2 * Math.PI), recipe);
  return {machine, recipe, experimental: Boolean(experiment)};
}

export function validEntry(entry) {
  if (!entry || !Array.isArray(entry.pool) || !Array.isArray(entry.bank)) return false;
  const n = entry.pool.length + entry.bank.length;
  return n >= 6 && n <= BALL_NUMBERS.length && entry.bank.length <= 5
    && validNumbers([...entry.bank,...entry.pool], n);
}
export function choose(n,k) {
  if (k > n || k < 0) return 0;
  let v = 1;
  for (let i = 1; i <= k; i++) v = v * (n-i+1) / i;
  return v;
}
export function lines(entry) {
  return validEntry(entry) ? choose(entry.pool.length, 6-entry.bank.length) : 0;
}
export const totalLines = entries => entries.reduce((s,e) => s+lines(e),0);

// Group combinations by outcome instead of allocating millions of six-number tickets.
export function scoreEntries(entries, draw) {
  if (!validNumbers(draw,7)) return null;
  const main = new Set(draw.slice(0,6)), extra = draw[6];
  const counts = PRIZE_DIVISIONS.map(() => 0);
  for (const entry of entries) {
    if (!validEntry(entry)) continue;
    const {bank,pool} = entry;
    const fixed = bank.filter(n => main.has(n)).length;
    const hits = pool.filter(n => main.has(n)).length;
    const bonus = Number(pool.includes(extra));
    const misses = pool.length - hits - bonus;
    for (let h = 0; h <= hits; h++) {
      for (let b = 0; b <= bonus; b++) {
        const prize = PRIZE_DIVISIONS.findIndex(p => p.main === fixed+h && p.extra === (bank.includes(extra) || b===1));
        if (prize >= 0) counts[prize] += choose(hits,h) * choose(misses,6-bank.length-h-b);
      }
    }
  }
  return counts;
}

// Visual samples only. The player never advances or rewinds the live solver.
// Each tick is about 1.2 KB and the buffer is discarded at the next draw.
export class ReplayTape {
  frames = [];
  cues = [];
  capture(m) {
    if (this.frames.length > 90/TIME_STEP) return;
    const data = new Float32Array(m.balls.length * 7);
    let i=0;
    for (const ball of m.balls) {
      data[i++]=ball.number;
      data[i++]=ball.x; data[i++]=ball.y; data[i++]=ball.z;
      data[i++]=ball.ax; data[i++]=ball.ay; data[i++]=ball.az;
    }
    const release = m.release;
    if (release && !this.cues[m.drawn.length]) {
      this.cues.push({number:release.ball.number, start:Math.max(0,this.frames.length-42)});
    }
    const last = this.cues[m.drawn.length-1];
    if (last && last.end == null) last.end=this.frames.length;
    this.frames.push({
      data, time:m.time, state:m.state, inFeed:m.inFeed, angles:[...m.angles],
      drawn:[...m.drawn], feedGate:m.feedGate, liftY:m.liftY, parkedAt:m.parkedAt,
      release:release && {phase:release.phase, angle:release.angle, startedAt:release.startedAt,
        ball:{number:release.ball.number}},
      carriedPosition:m.carriedPosition,
    });
  }
  at(index) {
    const {data,...frame} = this.frames[index];
    const balls=[];
    for(let i=0;i<data.length;i+=7) {
      balls.push({number:data[i],x:data[i+1],y:data[i+2],z:data[i+3],ax:data[i+4],ay:data[i+5],az:data[i+6]});
    }
    return {...frame, balls};
  }
}

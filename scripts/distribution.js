import assert from 'node:assert/strict';
import { BALL_RADIUS } from '../src/physics.js';
import { setupRound } from '../src/round.js';
import { validNumbers } from '../src/rules.js';

const rounds = Number(process.argv[2] ?? 512);
assert.ok(Number.isSafeInteger(rounds) && rounds > 0);
const counts = () => Array.from({length:49}, () => ({first:0,main:0,extra:0}));
const numbers = counts(), slots = counts();
for (let i=0; i<rounds; i++) {
  const { machine, recipe } = setupRound();
  try {
    machine.start();
    while (machine.state==='running' && machine.time<60) {
      machine.advance();
      if (machine.release?.phase !== 'lift') continue;
      const p = machine.carriedPosition;
      for (const b of machine.balls) {
        assert.ok(Math.hypot(b.x-p.x,b.y-p.y,b.z-p.z) >= 2*BALL_RADIUS-1e-7, 'Lift overlap');
      }
    }
    assert.equal(machine.state, 'complete');
    assert.ok(validNumbers(machine.drawn,7));
    machine.drawn.forEach((n,index) => {
      for (const c of [numbers[n-1],slots[recipe.rack.indexOf(n)]]) {
        if (index===0) c.first++;
        if (index<6) c.main++;
        else c.extra++;
      }
    });
  } catch (error) {
    console.error('Replay input', recipe);
    throw error;
  }
}
// Slot frequencies are diagnostic. Only the independently shuffled labels are
// expected to be uniform. Use a conservative alarm for gross regressions.
const p = 6/49;
const deviations = numbers.map(c => (c.main-rounds*p)/Math.sqrt(rounds*p*(1-p)));
const peak = Math.max(...deviations.map(Math.abs));
console.log(JSON.stringify({rounds,numbers,slots,peak},null,2));
if (rounds>=256) assert.ok(peak<5, 'Investigate number frequency beyond 5 standard deviations');

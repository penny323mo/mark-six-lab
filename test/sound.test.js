import assert from 'node:assert/strict';
import test from 'node:test';
import { MachineSound } from '../src/sound.js';
import { DrawMachine, TIME_STEP } from '../src/physics.js';
import { BALL_NUMBERS } from '../src/rules.js';

// Record scheduling without a real-time clock. Finished voices are released
// at frame boundaries, just as onended callbacks are on the browser thread.
function harness() {
  const starts = [];
  const connection = { connect(target) { return target; }, disconnect() {} };
  const ctx = {
    currentTime: 0,
    createDynamicsCompressor: () => ({
      ...connection, threshold:{}, knee:{}, ratio:{}, attack:{}, release:{},
    }),
    createGain: () => ({...connection, gain:{setTargetAtTime() {}}}),
    createBuffer(channels, length, rate) {
      const samples = new Float32Array(length);
      return {duration:length/rate, getChannelData:()=>samples};
    },
    createBufferSource: () => ({
      ...connection,
      start(time) {
        this.end = time + this.buffer.duration;
        starts.push({time, buffer:this.buffer, loop:this.loop});
      },
      stop(time) { this.end = Math.min(this.end,time); },
    }),
  };
  return {ctx, starts, sound:new MachineSound(ctx)};
}

test('only finite, short sounds play and the last ball comes to rest at low frame rates', () => {
  const {ctx, starts, sound} = harness();
  const m = new DrawMachine(BALL_NUMBERS, .9);
  m.start();
  const stops = [];
  for (let frame = 0; m.state === 'running' && frame < 600; frame++) {
    ctx.currentTime = frame / 15;
    for (const node of sound.voices.keys()) if (node.end <= ctx.currentTime) node.onended();
    for (let tick = 0; tick < 8 && m.state === 'running'; tick++) {
      if (m.advance() !== undefined) stops.push(ctx.currentTime);
      sound.collect(m);
    }
    sound.update(m, false);
    assert.ok(sound.voices.size < 32);
  }
  assert.equal(stops.length, 7);
  for (const time of stops) {
    assert.ok(starts.some(s=>s.time === time && sound.bank.latch.includes(s.buffer)));
  }
  assert.ok(starts.some(s=>sound.bank.drop.includes(s.buffer)));
  assert.ok(starts.some(s=>sound.bank.tumble.includes(s.buffer)));
  assert.ok(starts.every(s=>!s.loop && s.buffer.duration < .5));
  for (const buffer of new Set(starts.map(s=>s.buffer))) {
    const samples = buffer.getChannelData(0);
    assert.ok(samples.every(Number.isFinite));
    assert.ok(samples.some(v=>Math.abs(v)>.05));
    assert.ok(Math.abs(samples.at(-1)) < .02);
  }
});

test('the mixer ignores resting contacts, keeps intermediate impacts and cancels queued audio', () => {
  const {ctx, starts, sound} = harness();
  const m = new DrawMachine(BALL_NUMBERS, .9);
  m.start();
  m.inFeed = 0;
  m.time = 2;
  const ball = m.balls[0];
  ball.feedLane = null;
  ball.impact = m.impact = .5;
  sound.collect(m);
  sound.update(m,false);
  assert.equal(starts.length,0);
  ball.impact = m.impact = 5;
  sound.collect(m);
  ball.impact = m.impact = 0;
  for (let i=0; i<2/TIME_STEP; i++) sound.collect(m);
  sound.update(m,true);
  assert.ok(starts.some(s=>sound.bank.knock.includes(s.buffer)));
  assert.ok(starts.every(s=>s.time<=ctx.currentTime+.075));
  const voices=[...sound.voices.keys()];
  sound.silence(m);
  assert.ok(voices.every(v=>v.end<=ctx.currentTime+.015));
  assert.equal(sound.voices.size,0);
});

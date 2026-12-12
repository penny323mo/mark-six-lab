import test from 'node:test';
import assert from 'node:assert/strict';
import { BALL_RADIUS, TIME_STEP, DrawMachine } from '../src/physics.js';
import { BALL_NUMBERS, validNumbers, matchEntry, PRIZE_DIVISIONS } from '../src/rules.js';
import { validRecipe, setupRound, ReplayTape, lines, scoreEntries } from '../src/round.js';
import { shotFraming } from '../src/camera.js';

const complete = (m, visit) => {
  m.start();
  while (m.state==='running' && m.time<60) {
    m.advance();
    visit?.(m);
  }
  assert.equal(m.state,'complete');
  assert.ok(validNumbers(m.drawn,7));
  return m.drawn;
};

test('the rack remains a permutation and the actual numbers follow the saved physical slots', () => {
  const {machine,recipe,experimental}=setupRound();
  assert.equal(experimental,false);
  assert.ok(validRecipe(recipe));
  assert.notDeepEqual(recipe.rack,BALL_NUMBERS);
  assert.deepEqual(machine.balls.map(b=>b.number),recipe.rack);
  const draw=complete(machine);
  const {machine:copy,experimental:lab}=setupRound(recipe);
  assert.ok(lab);
  assert.deepEqual(complete(copy),draw);
  const slots=complete(setupRound({...recipe,rack:BALL_NUMBERS}).machine);
  assert.deepEqual(draw,slots.map(s=>recipe.rack[s-1]));
  assert.throws(()=>setupRound({...recipe,motor:Infinity}),RangeError);
  assert.throws(()=>setupRound({...recipe,rack:Array(49).fill(2)}),RangeError);
});

test('the rising ball clears all loose balls at each tick, including sensor capture', () => {
  for (const phase of [0,0.62,1,3.5,4.4,6]) {
    const m=new DrawMachine(BALL_NUMBERS,phase);
    let checks=0;
    complete(m, frame=>{
      if (frame.release?.phase!=='lift') return;
      const p=frame.carriedPosition;
      checks++;
      for (const b of frame.balls) {
        assert.ok(Math.hypot(b.x-p.x,b.y-p.y,b.z-p.z)>=2*BALL_RADIUS-1e-7);
      }
    });
    assert.ok(checks>690);
  }
});

test('recording stores the actual path of every ball and seeking does not modify a draw',()=>{
  const m=new DrawMachine(BALL_NUMBERS,0.75);
  const tape=new ReplayTape();
  tape.capture(m);
  const draw=complete(m,frame=>tape.capture(frame));
  assert.deepEqual(tape.cues.map(c=>c.number),draw);
  for(const [i,cue] of tape.cues.entries()) {
    assert.equal(tape.at(cue.start).drawn.length,i);
    const frame=tape.at(cue.end-1);
    assert.equal(frame.release.phase,'rail');
    assert.equal(frame.release.ball.number,draw[i]);
    assert.equal(tape.at(cue.end).drawn.at(-1),draw[i]);
    assert.ok(Math.abs(tape.at(cue.end).time-frame.time - TIME_STEP)<1e-10);
  }
  assert.equal(tape.at(0).balls.length,49);
  assert.equal(m.balls.length,42);
  assert.equal(m.state,'complete');
});

test('director covers rack, mixing, lift and both rails then returns to a wide shot',()=>{
  const machine=new DrawMachine(BALL_NUMBERS,2);
  const shots=new Set();
  complete(machine,m=>{
    const shot=shotFraming(m,'director');
    if(m.inFeed && m.time<0.1 && shot.target.y>3) shots.add('rack');
    if(!m.inFeed && !m.release && shot.distance>=7) shots.add('wide');
    if(m.release?.phase==='lift' && shot.distance<7) shots.add('lift');
    if(m.release?.phase==='rail' && shot.distance<4) shots.add(shot.target.x>0?'right':'left');
  });
  assert.equal(shots.size,5);
  for(let i=0;i<200;i++)machine.advance();
  assert.deepEqual(shotFraming(machine,'director'),shotFraming(machine,'front'));
});

test('group scoring agrees with enumerating singles even when the extra ball is a banker',()=>{
  const draw=[9,1,5,4,2,3,7];
  const entries=[
    {bank:[],pool:[1,2,3,4,5,6,7]},
    {bank:[1,2],pool:[3,4,5,6,7]},
    {bank:[7,9],pool:[1,2,3,4,5,6,10,11,13,14]},
    {bank:[1,2,3,4,5],pool:[6,7,8,9,10,11,12]},
  ];
  assert.equal(lines(entries[0]),7);
  assert.equal(lines(entries[1]),5);
  assert.equal(lines({bank:[1],pool:[1,2,3,4,5,6]}),0);
  const totals=Array(7).fill(0);
  for(const {bank,pool} of entries) {
    function enumerate(entry,offset) {
      if (entry.length===6) {
        const {prize}=matchEntry(entry,draw);
        if (prize) totals[PRIZE_DIVISIONS.findIndex(p=>p.name===prize)]++;
        return;
      }
      for(let i=offset;i<pool.length;i++) enumerate([...entry,pool[i]],i+1);
    }
    enumerate(bank,0);
  }
  assert.deepEqual(scoreEntries(entries,draw),totals);
  const full={bank:[],pool:BALL_NUMBERS};
  assert.equal(lines(full),13983816);
  assert.deepEqual(scoreEntries([full],draw),[1,6,252,630,12915,17220,229600]);
});

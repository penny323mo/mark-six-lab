import { TIME_STEP } from './physics.js';
import { formatNumber } from './rules.js';

export function replayPlayer(start, finish) {
  const $ = id => document.getElementById(id);
  const seek = $('seek');
  let tape, cue, position, playing, lastTime, cached, cachedIndex;
  function play(enabled) {
    playing = enabled;
    lastTime = performance.now();
    $('play-replay').textContent = playing ? '暫停' : '播放';
  }
  function move(index) {
    position = Math.min(cue.end, Math.max(cue.start, index));
    seek.value = Math.floor(position);
    $('previous-frame').disabled = position <= cue.start;
    $('next-frame').disabled = position >= cue.end;
    if (position >= cue.end) play(false);
  }
  function close() {
    if (!tape) return;
    play(false);
    tape = cue = cached = null;
    $('replay-bar').hidden = true;
    document.querySelector('.draw-controls').hidden = false;
    finish();
  }
  $('exit-replay').onclick=close;
  $('play-replay').onclick=()=>{
    if (position>=cue.end) move(cue.start);
    play(!playing);
  };
  seek.oninput=()=>{play(false);move(seek.valueAsNumber);};
  $('previous-frame').onclick=()=>{play(false);move(Math.floor(position)-1);};
  $('next-frame').onclick=()=>{play(false);move(Math.floor(position)+1);};
  document.addEventListener('visibilitychange',()=>{lastTime=performance.now();});
  return {
    close,
    get active(){ return !!tape; },
    open(recording,number) {
      const next=recording.cues.find(c=>c.number===number);
      if (!next || next.end==null) return;
      if (!tape) start();
      tape=recording;
      cue=next;
      cachedIndex=-1;
      $('replay-bar').hidden=false;
      document.querySelector('.draw-controls').hidden=true;
      $('replay-title').textContent=formatNumber(number)+' 號慢鏡';
      seek.min=cue.start;
      seek.max=cue.end;
      move(cue.start);
      play(true);
    },
    frame(now) {
      if (playing) move(position+Math.min(0.16,Math.max(0,(now-lastTime)/1000))*Number($('speed').value)/TIME_STEP);
      lastTime=now;
      const index=Math.floor(position);
      if (cachedIndex!==index) {
        cached=tape.at(index);
        cachedIndex=index;
      }
      return cached;
    },
  };
}

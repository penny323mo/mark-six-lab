import recording from './cantonese.mp3';
import cues from './cues.json';

// One local audio sprite. Scheduling against the Web Audio clock keeps the special
// number prefix and its value together even if a rendered frame takes a long time.
export function announcer(music, getContext, onError) {
  let gain, buffer, pending, sequence = 0;
  const sources = new Set();

  function prepare() {
    const ctx = getContext();
    if (!ctx) return Promise.reject(new Error('Audio unavailable'));
    if (!gain) {
      gain = ctx.createGain();
      gain.connect(ctx.destination);
    }
    if (!pending) {
      pending = fetch(new URL(recording, import.meta.url)).then(r => {
        if (!r.ok) throw new Error('Missing voice track');
        return r.arrayBuffer();
      }).then(data => ctx.decodeAudioData(data)).then(decoded => { buffer = decoded; })
        .catch(error => { pending = null; throw error; });
    }
    return pending;
  }
  function stop() {
    sequence++;
    for (const source of sources) source.stop();
    sources.clear();
    music.duck(false);
  }
  async function say(numbers, volume) {
    stop();
    if (!volume || document.hidden) return;
    const id = sequence;
    try {
      if (!buffer) await prepare();
      if (id !== sequence || document.hidden) return;
      if (gain.context.state === 'suspended') await gain.context.resume();
      if (id !== sequence || document.hidden) return;
      const ctx = gain.context;
      gain.gain.value = volume;
      let when = ctx.currentTime + 0.055;
      music.duck(true);
      for (const number of numbers) {
        const [start,length] = cues[number];
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(gain);
        sources.add(source);
        source.onended = () => {
          source.disconnect();
          sources.delete(source);
          if (sequence === id && !sources.size) music.duck(false);
        };
        source.start(when,start,length);
        when += length + 0.08;
      }
    } catch {
      if (id === sequence) { stop(); onError(); }
    }
  }
  return {
    stop, say,
    preload() { prepare().catch(onError); },
    setLevel(value) { if (gain) gain.gain.value = value; },
  };
}

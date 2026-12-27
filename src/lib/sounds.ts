import { startSiren } from './siren';

/**
 * Plays one of the app preview's example sounds for a few seconds. Returns a function that stops it.
 * The dog bark is a public-domain recording (Wikimedia Commons, "George vuf 1996" by Broadbeer).
 * The siren and bell are made in the browser. None of them is the device's own sound.
 */
export function playSound(name: string) {
  if (name === 'Dog bark') {
    const bark = new Audio('/sounds/dog-bark.mp3');
    let repeats = 2; // three barks in all
    bark.onended = () => {
      if (repeats-- > 0) void bark.play();
    };
    void bark.play();
    return () => {
      bark.onended = null;
      bark.pause();
    };
  }

  const ctx = new AudioContext();
  const close = () => {
    if (ctx.state !== 'closed') void ctx.close();
  };
  if (name === 'Siren') startSiren(ctx);
  else {
    // A struck bell: overtones that die away, struck eight times a second.
    for (let hit = 0; hit < 20; hit++) {
      const at = ctx.currentTime + hit * 0.125;
      for (const [ratio, level] of [[1, 0.09], [2.76, 0.05], [5.4, 0.025]]) {
        const tone = ctx.createOscillator();
        const volume = ctx.createGain();
        tone.frequency.value = 850 * ratio;
        volume.gain.setValueAtTime(level, at);
        volume.gain.exponentialRampToValueAtTime(0.001, at + 0.4);
        tone.connect(volume).connect(ctx.destination);
        tone.start(at);
        tone.stop(at + 0.4);
      }
    }
  }
  const timer = setTimeout(close, 3000);
  return () => {
    clearTimeout(timer);
    close();
  };
}

/**
 * A repeating siren made in the browser, an example sound and not the device's own.
 * Returns a function that stops it. Create the AudioContext inside a click so it may play.
 */
export function startSiren(ctx: AudioContext = new AudioContext()) {
  const tone = ctx.createOscillator();
  const sweep = ctx.createOscillator();
  const depth = ctx.createGain();
  const volume = ctx.createGain();
  tone.type = 'sawtooth';
  tone.frequency.value = 950;
  sweep.frequency.value = 2; // rises and falls twice a second
  depth.gain.value = 350;
  volume.gain.value = 0.12;
  sweep.connect(depth).connect(tone.frequency);
  tone.connect(volume).connect(ctx.destination);
  tone.start();
  sweep.start();
  return () => { if (ctx.state !== 'closed') void ctx.close(); };
}

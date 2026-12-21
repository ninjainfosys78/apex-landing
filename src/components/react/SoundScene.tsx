import { useEffect, useRef, useState } from 'react';

interface Props { field: string; device: string; sit: string; run: string }

const phases = ['watch', 'detect', 'siren', 'flee', 'safe'] as const;
const startsAt = [0, 1300, 2500, 3200, 5600]; // ms from the start of the story
const captions = {
  watch: 'APEX is watching the field',
  detect: 'Monkey detected',
  siren: 'Siren on!',
  flee: 'The monkey panics and runs',
  safe: 'The field is clear again',
};

/** A short siren made in the browser. It is an example, not the device's own sound. */
function siren(delay: number) {
  const ctx = new AudioContext();
  const from = ctx.currentTime + delay;
  const tone = ctx.createOscillator();
  const volume = ctx.createGain();
  tone.type = 'sawtooth';
  for (let i = 0; i < 5; i++) {
    tone.frequency.setValueAtTime(600, from + i * 0.5);
    tone.frequency.linearRampToValueAtTime(1300, from + i * 0.5 + 0.25);
    tone.frequency.linearRampToValueAtTime(600, from + i * 0.5 + 0.5);
  }
  volume.gain.setValueAtTime(0.12, from);
  volume.gain.linearRampToValueAtTime(0, from + 2.5);
  tone.connect(volume).connect(ctx.destination);
  tone.onended = () => ctx.close();
  tone.start(from);
  tone.stop(from + 2.5);
}

export default function SoundScene({ field, device, sit, run }: Props) {
  const [play, setPlay] = useState(0); // 0 until the scene is on screen
  const [step, setStep] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(1); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!play) return;
    // Without motion, show the moment the siren has scared the monkey off.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(3); return; }
    setStep(0);
    const timers = startsAt.slice(1).map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, [play]);
  const phase = phases[step];
  return (
    <figure className="scene-fig">
      <div className={`scene is-${phase}`} ref={box} key={play}>
        <img className="sc-field" src={field} width={1200} height={789} alt="A farm field in a Nepali valley" />
        <span className="sc-monkey sc-sit">
          <img src={sit} width={477} height={515} alt="A monkey sitting in the crop, eating" />
          <b className="sc-shock" aria-hidden="true">!</b>
          <span className="sc-target" aria-hidden="true">Monkey</span>
        </span>
        <span className="sc-monkey sc-run">
          <i className="sc-shadow" />
          <img src={run} width={1000} height={437} alt="The frightened monkey sprinting out of the field" />
        </span>
        <span className="sc-dust" aria-hidden="true"><i /><i /><i /></span>
        {/* The same photo again, only its lowest plants, so the monkey sits among them. */}
        <img className="sc-field sc-front" src={field} width={1200} height={789} alt="" />
        <img className="sc-device" src={device} width={304} height={405} alt="The APEX device on its pole" />
        <span className="sc-beacon" aria-hidden="true" />
        <span className="sc-waves" aria-hidden="true"><i /><i /><i /></span>
        <span className="sc-status">{captions[phase]}</span>
      </div>
      <figcaption>
        <button type="button" className="btn btn-light" onClick={() => { setPlay(play + 1); siren(2.5); }}>Replay with sound</button>
        <span>Illustration made from photos, with an example siren</span>
      </figcaption>
    </figure>
  );
}

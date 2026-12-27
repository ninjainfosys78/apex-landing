import { useEffect, useRef, useState } from 'react';
import { startSiren } from '../../lib/siren';

// Seconds into the clip at which each part of the system reacts.
const stages = [
  { name: 'Camera', idle: 'Watching the field', done: 'Sees movement', at: 0.5 },
  { name: 'AI model', idle: 'Waiting', done: 'Monkey recognised', at: 1.6 },
  { name: 'Speaker', idle: 'Quiet', done: 'Playing the siren', at: 2.6 },
  { name: 'Your phone', idle: 'No alerts', done: 'Alert received', at: 3.4 },
];

// Where the monkey is in the clip: [seconds, left %, top %, width %, height %].
const track = [
  [1.4, 48, 44, 12, 28], [1.9, 46, 46, 16, 30], [2.4, 44, 47, 17, 33], [2.9, 42, 48, 16, 33],
  [3.4, 43, 49, 17, 32], [3.9, 37, 50, 18, 36], [4.4, 34, 55, 18, 34], [4.9, 31, 58, 18, 34],
  [5.4, 29, 59, 18, 32], [5.9, 27, 59, 19, 32], [6.9, 26, 59, 19, 34],
];

function boxAt(t: number) {
  const next = track.findIndex((k) => k[0] > t);
  const b = next === -1 ? track[track.length - 1] : track[Math.max(next, 1)];
  const a = next === -1 ? b : track[Math.max(next, 1) - 1];
  const f = a === b ? 0 : Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
  const [left, top, width, height] = [1, 2, 3, 4].map((i) => `${a[i] + (b[i] - a[i]) * f}%`);
  return { left, top, width, height };
}

/** One detection played on a clip from the product video. It controls no device. */
export default function DetectionDemo({ photo }: { photo: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const stop = useRef<(() => void) | null>(null);
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);
  const reached = (i: number) => running && time >= stages[i].at;

  // Follow the clip frame by frame so the box stays on the monkey.
  useEffect(() => {
    if (!running) return;
    let frame = requestAnimationFrame(function follow() {
      setTime(video.current?.currentTime ?? 0);
      frame = requestAnimationFrame(follow);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);

  const sirenOn = reached(2) && time < 7;
  useEffect(() => {
    if (!sirenOn || !audio.current) return;
    stop.current = startSiren(audio.current);
    return () => stop.current?.();
  }, [sirenOn]);

  function send() {
    stop.current?.();
    audio.current = new AudioContext();
    setTime(0);
    setRunning(true);
    const v = video.current!;
    v.currentTime = 0;
    void v.play();
  }
  function reset() {
    stop.current?.();
    void (audio.current?.state !== 'closed' && audio.current?.close());
    video.current!.pause();
    video.current!.currentTime = 0;
    setRunning(false);
    setTime(0);
  }

  return (
    <div className="demo-box">
      <div className="demo-head">
        <h2>Try a detection</h2>
        <div className="demo-buttons">
          {running && <button type="button" className="btn btn-secondary" onClick={reset}>Reset</button>}
          <button type="button" className="btn btn-primary" onClick={send}>{running ? 'Send again' : 'Send a monkey in'}</button>
        </div>
      </div>
      <div className="demo-body">
        <div className={`demo-field${sirenOn ? ' alarm' : ''}`}>
          {/* Keeps the clip's 16:9 shape, so the box stays on the monkey when the sides are trimmed. */}
          <div className="demo-view">
            <video ref={video} src="/video/detect.mp4" muted playsInline preload="auto" aria-label="Camera view: a monkey walks into a maize field and the siren sounds" />
            {!running && <img src="/video/field.jpg" width={960} height={540} alt="A maize field with no monkey in it" />}
            {reached(1) && <span className="demo-target" style={boxAt(time)} aria-hidden="true">Monkey</span>}
          </div>
          <span className="demo-tag">{sirenOn ? 'Siren on' : reached(1) ? 'Monkey detected' : running ? 'Watching' : 'The field is clear'}</span>
        </div>
        <div className={`demo-phone${reached(3) ? ' ringing' : ''}`}>
          <i className="p-island" aria-hidden="true" />
          <p className="demo-clock">6:12<span>Friday, 18 December</span></p>
          <div role="status">
            {reached(3) ? (
              <div className="demo-note">
                <img src={photo} width={520} height={390} alt="" />
                <p><span>APEX · now</span><b>Monkey detected</b>The siren sounded in your field.</p>
              </div>
            ) : <p className="demo-quiet">No notifications</p>}
          </div>
          <i className="p-homebar" aria-hidden="true" />
        </div>
      </div>
      <ol className="demo-stages">
        {stages.map((s, i) => <li key={s.name} className={reached(i) ? 'on' : ''}><b>{s.name}</b><span>{!reached(i) ? s.idle : i === 2 && !sirenOn ? 'Siren played' : s.done}</span></li>)}
      </ol>
      <p className="small muted">A clip from the product video with sample alerts and an example siren.</p>
    </div>
  );
}

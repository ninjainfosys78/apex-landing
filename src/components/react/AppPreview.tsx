import { useEffect, useRef, useState } from 'react';
import { startSiren } from '../../lib/siren';
import { playSound } from '../../lib/sounds';

const tabs = ['Live', 'History', 'Sounds'] as const;
const sounds = ['Siren', 'Dog bark', 'Alarm bell'];
const records = ['Today, 6:12 AM', 'Yesterday, 5:40 PM', 'Yesterday, 7:05 AM'];
const icons = {
  Live: 'M3 7h12v10H3zM15 10.5 21 7v10l-6-3.5',
  History: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  Sounds: 'M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
};

/** An illustration of the APEX app with sample data. It controls no device. */
export default function AppPreview({ photo }: { photo: string }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Live');
  const [siren, setSiren] = useState(false);
  const [sound, setSound] = useState(sounds[0]);
  // Sounds only while the button is on; also stops if the preview goes away.
  useEffect(() => (siren ? startSiren() : undefined), [siren]);
  const stopSound = useRef<(() => void) | null>(null);
  useEffect(() => () => stopSound.current?.(), []);
  function preview(name: string) {
    stopSound.current?.();
    setSound(name);
    stopSound.current = playSound(name);
  }
  const list = (n: number) => (
    <ul className="p-list">
      {records.slice(0, n).map((t) => (
        <li key={t}><img src={photo} width={520} height={390} alt="" /><span><b>Monkey detected</b>{t}</span></li>
      ))}
    </ul>
  );
  return (
    <figure className="phone-fig">
      <div className="phone">
        <div className="p-screen">
          <div className="p-status" aria-hidden="true">
            <span>6:12</span>
            <i className="p-island" />
            <svg viewBox="0 0 46 12" width="46" height="12" fill="currentColor"><path d="M0 8h3v4H0zM5 5h3v7H5zM10 2h3v10h-3z" /><path d="M22 4h17v8H22z" /><path d="M40 6h2v4h-2z" /></svg>
          </div>
          <div className="p-head"><b>APEX</b><span><i />Field unit online</span></div>
          <div className="p-body">
            {tab === 'Live' && (
              <>
                <div className="p-cam">
                  <img src={photo} width={520} height={390} alt="Camera view: a monkey standing in a maize field" />
                  <span className="p-live">LIVE</span>
                  <span className="p-box" aria-hidden="true">Monkey</span>
                </div>
                <p className="p-alert">Monkey detected</p>
                <button type="button" className="p-siren" aria-pressed={siren} onClick={() => setSiren(!siren)}>
                  {siren ? 'Turn siren off' : 'Turn siren on'}
                </button>
                <p className="p-sub">Recent</p>
                {list(2)}
              </>
            )}
            {tab === 'History' && list(3)}
            {tab === 'Sounds' && (
              <ul className="p-list">
                {sounds.map((s) => (
                  <li key={s}><label><input type="radio" name="sound" checked={sound === s} onChange={() => setSound(s)} onClick={() => preview(s)} /> {s}</label></li>
                ))}
              </ul>
            )}
          </div>
          <div className="p-tabs">
            {tabs.map((t) => (
              <button type="button" key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setSiren(false); stopSound.current?.(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[t]} /></svg>
                {t}
              </button>
            ))}
          </div>
          <i className="p-homebar" aria-hidden="true" />
        </div>
      </div>
    </figure>
  );
}

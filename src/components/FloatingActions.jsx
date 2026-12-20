import { useEffect, useRef, useState } from 'react';

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path className="camera-body" d="M4.3 7.1h3l1.4-2h6.6l1.4 2h3A1.8 1.8 0 0 1 21.5 9v9a1.8 1.8 0 0 1-1.8 1.8H4.3A1.8 1.8 0 0 1 2.5 18V8.9a1.8 1.8 0 0 1 1.8-1.8Z" />
      <path className="camera-top" d="M8.4 5.1 9.2 3.8h5.6l.8 1.3" />
      <circle className="camera-lens" cx="12" cy="13.4" r="4.2" />
      <circle className="camera-lens-glass" cx="12" cy="13.4" r="2.5" />
      <circle className="camera-light" cx="18.2" cy="9.8" r=".8" />
    </svg>
  );
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4l-4.6 1.2 1.2-4.4A8.4 8.4 0 1 1 20.5 11.7Z"/><path d="M9.3 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.7c-.2.2-.2.4 0 .6.5.9 1.3 1.7 2.3 2.2.2.1.4.1.6-.1l.8-.9c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.6 0 .5-.2 1.1-.7 1.4-.5.4-1.1.6-1.8.5-1.1-.1-2.5-.8-4-2.1-1.4-1.3-2.4-2.8-2.6-4-.1-.7.1-1.4.5-1.9Z"/></svg>;
}

export default function FloatingActions() {
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  const takePhoto = () => {
    window.clearTimeout(flashTimer.current);
    setFlash(false);
    requestAnimationFrame(() => setFlash(true));
    flashTimer.current = window.setTimeout(() => setFlash(false), 900);
  };

  return (
    <div className="floating-actions" aria-label="Quick contact">
      <div className="camera-action">
        <button className={`float-camera${flash ? ' is-flashing' : ''}`} type="button" onClick={takePhoto} aria-label="Take a playful photo">
          <CameraIcon />
          {flash && <>
            <span className="camera-flash" aria-hidden="true">✦</span>
            <span className="camera-print" aria-hidden="true">
              <span className="camera-print-scene">
                <i className="camera-print-sun" />
                <i className="camera-print-hill camera-print-hill-back" />
                <i className="camera-print-hill camera-print-hill-front" />
              </span>
            </span>
          </>}
        </button>
      </div>
      <a className="float-whatsapp" href="https://wa.me/919934824640" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>
    </div>
  );
}

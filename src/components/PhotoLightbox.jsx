import { useEffect, useRef, useState } from 'react';
import '../styles/lightbox.css';

export function PhotoLightboxProvider({ children }) {
  const [photo, setPhoto] = useState(null);
  const closeRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    const openPhoto = (trigger) => {
      const src = trigger?.dataset.lightboxSrc;
      if (!src) return;
      returnFocusRef.current = document.activeElement;
      setPhoto({ src, alt: trigger.dataset.lightboxAlt || trigger.getAttribute('aria-label') || 'Expanded photograph' });
    };

    const onClick = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target || target.closest('[data-lightbox-ignore]')) return;
      const trigger = target.closest('[data-lightbox-src]');
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      openPhoto(trigger);
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPhoto(null);
        return;
      }
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = document.activeElement instanceof Element ? document.activeElement : null;
      if (!target || target.closest('[data-lightbox-ignore]')) return;
      const trigger = target.closest('[data-lightbox-src]');
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      openPhoto(trigger);
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, []);

  useEffect(() => {
    if (!photo) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus?.();
    };
  }, [photo]);

  return (
    <>
      {children}
      {photo && (
        <div className="photo-lightbox" onClick={() => setPhoto(null)}>
          <section className="photo-lightbox-panel" role="dialog" aria-modal="true" aria-label={photo.alt} onClick={(event) => event.stopPropagation()}>
            <button ref={closeRef} className="photo-lightbox-close" type="button" aria-label="Close enlarged photo" onClick={() => setPhoto(null)}>×</button>
            <img src={photo.src} alt={photo.alt} />
          </section>
        </div>
      )}
    </>
  );
}

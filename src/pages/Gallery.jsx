import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import { photoCollections } from '../data/photoCollections.js';
import '../styles/gallery.css';

const galleryInfo = {
  '/family': { title: 'Family', label: 'Family portraits', folder: 'Family', description: 'The people who make every moment feel like home.' },
  '/pair': { title: 'Couples', label: 'Couple portraits', folder: 'Couples', description: 'Two people, one story, and all the little moments in between.' },
  '/portrait': { title: 'Portrait', label: 'Portrait collection', folder: 'Portrait', description: 'Portraits that bring each personality into the light.' },
};

export default function Gallery() {
  const { pathname } = useLocation();
  const info = galleryInfo[pathname] || galleryInfo['/pair'];
  const photos = photoCollections[info.folder] || [];
  return (
    <div className="gallery-page">
      <Navbar gallery />
      <main>
        <section className="gallery-intro">
          <p className="eyebrow">Studio Keshri · {info.label}</p>
          <h1>{info.title}<em> stories</em></h1>
          <p>{info.description}</p>
          <span className="gold-rule" />
          <Link to="/#gallery" className="back-link">← Back to collections</Link>
        </section>
        <section className="gallery-grid content-width" aria-label={info.label}>
          {photos.map(({ src: photoUrl }, index) => (
            <figure className="gallery-photo" key={photoUrl} data-lightbox-src={photoUrl} data-lightbox-alt={`${info.title} photograph ${index + 1}`} role="button" tabIndex={0} aria-label={`Enlarge ${info.title} photograph ${index + 1}`}>
              <img src={photoUrl} alt={`${info.title} photograph ${index + 1}`} loading={index > 5 ? 'lazy' : 'eager'} />
            </figure>
          ))}
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

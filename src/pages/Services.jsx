import { Link } from 'react-router-dom';
import PageNavbar from '../components/PageNavbar.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import '../styles/services.css';

import wedding from '../assets/Photos/service-wedding.jpg';
import bridal from '../assets/Photos/service-bridal.jpg';
import prewedding from '../assets/Photos/service-prewedding.jpg';
import postwedding from '../assets/Photos/service-postwedding.jpg';
import restoration from '../assets/Photos/service-restoration.jpg';

const services = [
  { title: 'Wedding Photography', copy: 'Cinematic coverage of every ritual, glance and golden moment of your wedding day.', image: wedding },
  { title: 'Bridal & Marriage Card', copy: 'Editorial bridal portraits and elegant marriage card photoshoots crafted in studio light.', image: bridal },
  { title: 'Pre-Wedding Shoots', copy: 'Romantic outdoor stories shot at golden hour — your love, captured like a film still.', image: prewedding },
  { title: 'Post-Wedding Shoots', copy: 'Intimate post-wedding sessions that celebrate your new beginning with grace.', image: postwedding },
  { title: 'Old Photo Restoration', copy: 'Old to new, colorized and enhanced — bringing your treasured memories back to life.', image: restoration },
];

export default function Services() {
  return (
    <div className="subpage services-page">
      <PageNavbar />
      <main>
        <h1 className="subpage-screen-reader">Signature Services</h1>
        <section className="subpage-intro">
          <SectionHeading
            eyebrow="Our craft"
            title="Signature Services"
            description="From sacred vows to timeless restorations — every frame is treated as art."
          />
        </section>
        <section className="service-page-grid content-width" aria-label="Photography services">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 70}>
              <article className="photo-card service-page-card" data-lightbox-src={service.image} data-lightbox-alt={service.title} role="button" tabIndex={0} aria-label={`Enlarge ${service.title} photograph`} style={{ '--card-image': `url("${service.image}")` }}>
                <div className="card-copy">
                  <h2>{service.title}</h2>
                  <p>{service.copy}</p>
                  <Link to="/contact" className="service-inquiry" data-lightbox-ignore>Enquire about this service <span>→</span></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </section>
        <div className="content-width"><div className="section-divider services-divider" /></div>
        <section className="service-note">
          <p className="eyebrow">Made with care in Bhagalpur</p>
          <h2>Every story deserves<br />to be remembered.</h2>
          <a className="button button-gold" href="/contact">Book your session</a>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

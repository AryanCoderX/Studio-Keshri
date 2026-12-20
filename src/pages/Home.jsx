import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import Footer from '../components/Footer.jsx';
import Reveal from '../components/Reveal.jsx';
import { getCollectionCover } from '../data/photoCollections.js';
import { studioLocationLabel, studioMapEmbed, studioMapLink } from '../data/studioLocation.js';
import '../styles/home.css';

import hero from '../assets/Photos/hero-wedding.jpg';
import wedding from '../assets/Photos/service-wedding.jpg';
import bridal from '../assets/Photos/service-bridal.jpg';
import prewedding from '../assets/Photos/service-prewedding.jpg';
import postwedding from '../assets/Photos/service-postwedding.jpg';
import restoration from '../assets/Photos/service-restoration.jpg';
import owner from '../assets/Photos/owner_picture.png';

const services = [
  { title: 'Wedding Photography', copy: 'Cinematic coverage of every ritual, glance and golden moment of your wedding day.', image: wedding },
  { title: 'Bridal & Marriage Card', copy: 'Editorial bridal portraits and elegant marriage card photoshoots crafted in studio light.', image: bridal },
  { title: 'Pre-Wedding Shoots', copy: 'Romantic outdoor stories shot at golden hour — your love, captured like a film still.', image: prewedding },
  { title: 'Post-Wedding Shoots', copy: 'Intimate post-wedding sessions that celebrate your new beginning with grace.', image: postwedding },
  { title: 'Old Photo Restoration', copy: 'Old to new, colorized and enhanced — bringing your treasured memories back to life.', image: restoration },
];

const collections = [
  { title: 'Family', copy: 'Heartwarming family portraits capturing precious moments and genuine connections.', ...getCollectionCover('Family', 'DSC_0132 copy.jpg'), path: '/family' },
  { title: 'Couples', copy: 'Romantic couple portraits capturing the chemistry between two souls.', ...getCollectionCover('Couples', 'DSC_3707 copy.jpg'), path: '/pair' },
  { title: 'Portrait', copy: 'Professional portrait photography showcasing personality and character.', ...getCollectionCover('Portrait', 'DSC_0199 copy showcase.jpg'), path: '/portrait' },
];

const reviews = [
  { name: 'Pooja Kumari', text: '“Awesome photography and videography. They are very polite and deliver everything on time.”', stars: '★★★★☆' },
  { name: 'Kundan Kumar', text: '“Best photography in Bhagalpur. Their attention to detail and ability to capture candid moments is unmatched.”', stars: '★★★★★' },
  { name: 'Suraj Kumar', text: '“Best studio in Bhagalpur. Very nice photography and an extremely professional team.”', stars: '★★★★★' },
  { name: 'Rakesh Roshan', text: '“Superb working styles, nice behaviour, and good quality of photos and videos. Highly recommended.”', stars: '★★★★★' },
  { name: 'Shubham Singh', text: '“Studio Keshri made our wedding memories feel as beautiful as the day itself.”', stars: '★★★★★' },
];

function Icon({ name }) {
  const paths = {
    phone: <><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 3.2 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.5 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.2 2.6Z"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

export default function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <main>
        <section className="hero" id="home" style={{ '--hero-image': `url("${hero}")` }}>
          <div className="hero-content">
            <p className="hero-location">Bhagalpur <i /> Bihar <i /> India</p>
            <h1>Studio <em>Keshri</em></h1>
            <span className="hero-rule" />
            <p className="hero-tagline">Capturing Moments, Creating Memories</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#contact" data-lightbox-ignore>Book now</a>
              <a className="button button-outline" href="#gallery" data-lightbox-ignore>Our work</a>
            </div>
          </div>
          <a href="#services" className="scroll-cue" data-lightbox-ignore><span>Scroll</span><i /></a>
        </section>

        <section className="section services-section" id="services">
          <div className="content-width">
            <SectionHeading eyebrow="Our craft" title="Signature Services" description="From sacred vows to timeless restorations — every frame is treated as art." />
            <div className="service-grid">
              {services.map((item, index) => (
                <Reveal key={item.title} delay={index * 80} className="service-reveal">
                  <Link className="photo-card service-card" to="/services" style={{ '--card-image': `url("${item.image}")` }}>
                    <div className="card-copy"><h3>{item.title}</h3><p>{item.copy}</p></div>
                  </Link>
                </Reveal>
              ))}
            </div>
            <div className="section-divider" />
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="content-width">
            <SectionHeading eyebrow="Our portfolio" title="Gallery Collections" description="Explore our curated collections across different photography styles. Each category offers a unique perspective and artistic approach." />
            <div className="collection-grid">
              {collections.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <Link className="photo-card collection-card" to={item.path} style={{ '--card-image': `url("${item.image}")` }}>
                    <span className="photo-count">{item.count} photos</span>
                    <div className="card-copy"><h3>{item.title}</h3><p>{item.copy}</p><span className="collection-link">View collection <b>→</b></span></div>
                  </Link>
                </Reveal>
              ))}
            </div>
            <div className="section-divider" />
          </div>
        </section>

        <section className="section studio-section" id="studio">
          <div className="content-width studio-grid">
            <Reveal className="map-wrap">
              <iframe title="Studio Keshri location in Bhagalpur" src={studioMapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </Reveal>
            <Reveal className="founder-reveal" delay={100}>
              <article className="founder-card">
                <Link className="founder-photo-link" to="/studio" aria-label="Meet Raghunandan Prasad Keshri">
                  <img className="founder-photo" src={owner} alt="Raghunandan Prasad Keshri, founder and lead photographer" />
                </Link>
                <p className="eyebrow">Founder &amp; lead photographer</p>
                <h2>Raghunandan Prasad Keshri</h2>
                <span className="gold-rule" />
                <p className="founder-copy">With over a decade behind the lens, Raghunandan Prasad Keshri blends documentary intimacy with editorial elegance. Every frame from Studio Keshri is crafted with patience, light and a deep love for storytelling.</p>
                <div className="studio-stats"><div><strong>10+</strong><span>Years</span></div><div><strong>500+</strong><span>Weddings</span></div><div><strong>∞</strong><span>Memories</span></div></div>
              </article>
            </Reveal>
          </div>
          <div className="content-width"><div className="section-divider" /></div>
        </section>

        <section className="section testimonials-section" aria-labelledby="testimonial-title">
          <div className="content-width">
            <SectionHeading eyebrow="Client stories" title="What Our Clients Say" description="Don't just take our word for it. Here is what some of our wonderful clients have to say about their experience with Studio Keshri." />
          </div>
          <div className="review-window">
            <div className="review-track">
              {[...reviews, ...reviews].map((review, index) => (
                <article className="review-card" key={`${review.name}-${index}`}>
                  <div className="review-stars" aria-label={`${review.stars.length} stars`}>{review.stars}</div>
                  <p className="review-quote">{review.text}</p>
                  <div className="review-author"><span>{review.name.charAt(0)}</span><div><strong>{review.name}</strong><small><b>G</b> Google review</small></div></div>
                </article>
              ))}
            </div>
          </div>
          <div className="content-width"><div className="section-divider" /></div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="content-width">
            <SectionHeading eyebrow="Get in touch" title={<>Let's Create Something<br />Timeless</>} description="Reach out to book your session or simply say hello." />
            <div className="contact-grid">
              <a className="contact-card" href="tel:+919934824640"><span className="contact-icon"><Icon name="phone" /></span><small>Call us</small><strong>+91 9934824640</strong></a>
              <a className="contact-card" href={studioMapLink} target="_blank" rel="noreferrer"><span className="contact-icon"><Icon name="pin" /></span><small>Visit</small><strong>{studioLocationLabel}</strong></a>
              <a className="contact-card" href="mailto:hello@studiokeshri.in"><span className="contact-icon"><Icon name="mail" /></span><small>Email</small><strong>hello@studiokeshri.in</strong></a>
            </div>
            <a className="button button-gold booking-button" href="https://wa.me/919934824640" target="_blank" rel="noreferrer">Book your session</a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

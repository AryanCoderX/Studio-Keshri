import PageNavbar from '../components/PageNavbar.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import { studioLocationLabel, studioMapEmbed, studioMapLink } from '../data/studioLocation.js';
import '../styles/studio.css';

import owner from '../assets/Photos/owner_picture.png';

export default function Studio() {
  return (
    <div className="subpage studio-page">
      <PageNavbar />
      <main>
        <h1 className="subpage-screen-reader">Studio Keshri</h1>
        <section className="subpage-intro">
          <SectionHeading
            eyebrow="Behind the lens"
            title="A Studio for Stories"
            description="Established in 1965, Studio Keshri brings a personal approach and a little Bhagalpur warmth to every frame."
          />
        </section>
        <section className="studio-profile content-width">
          <Reveal className="studio-portrait-wrap">
            <img className="studio-portrait" src={owner} alt="Raghunandan Prasad Keshri, founder of Studio Keshri" data-lightbox-src={owner} data-lightbox-alt="Raghunandan Prasad Keshri in his studio" tabIndex={0} role="button" />
            <span className="portrait-caption">Raghunandan Prasad Keshri · Photographer</span>
          </Reveal>
          <Reveal className="studio-story" delay={120}>
            <p className="eyebrow">Founder &amp; lead photographer</p>
            <h2>Raghunandan Prasad Keshri</h2>
            <span className="gold-rule" />
            <p>Since 1965, Studio Keshri has been part of Bhagalpur’s stories. Raghunandan Prasad Keshri continues that tradition, blending documentary intimacy with editorial elegance in every frame.</p>
            <div className="studio-page-stats">
              <div><strong>1965</strong><span>Established</span></div>
              <div><strong>500+</strong><span>Weddings</span></div>
              <div><strong>∞</strong><span>Memories</span></div>
            </div>
          </Reveal>
        </section>
        <section className="studio-location content-width">
          <Reveal className="studio-location-copy">
            <p className="eyebrow">Come say hello</p>
            <h2>Rooted in<br />Bhagalpur, Bihar.</h2>
            <p>Our studio is here for portraits, planning, and the conversations that turn an idea into a story.</p>
            <a className="text-link" href={studioMapLink} target="_blank" rel="noreferrer">Find us on the map <span>↗</span></a>
          </Reveal>
          <Reveal className="studio-map" delay={100}>
            <iframe title={studioLocationLabel} src={studioMapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

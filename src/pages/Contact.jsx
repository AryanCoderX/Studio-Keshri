import PageNavbar from '../components/PageNavbar.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import { studioLocationLabel, studioMapLink } from '../data/studioLocation.js';
import '../styles/contact.css';

function ContactIcon({ type }) {
  const shapes = {
    phone: <path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 3.2 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.5 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.2 2.6Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{shapes[type]}</svg>;
}

const contactMethods = [
  { label: 'Call us', value: '+91 9934824640', href: 'tel:+919934824640', icon: 'phone' },
  { label: 'Visit', value: studioLocationLabel, href: studioMapLink, icon: 'pin' },
  { label: 'Email', value: 'hello@studiokeshri.in', href: 'mailto:hello@studiokeshri.in', icon: 'mail' },
];

export default function Contact() {
  return (
    <div className="subpage contact-page">
      <PageNavbar />
      <main>
        <h1 className="subpage-screen-reader">Contact Studio Keshri</h1>
        <section className="contact-intro subpage-intro">
          <SectionHeading
            eyebrow="Get in touch"
            title={<>Let's Create Something<br />Timeless</>}
            description="Reach out to book your session or simply say hello."
          />
        </section>
        <section className="contact-page-methods content-width" aria-label="Contact Studio Keshri">
          {contactMethods.map((method, index) => (
            <Reveal key={method.label} delay={index * 80}>
              <a className="contact-card" href={method.href} target={method.icon === 'pin' ? '_blank' : undefined} rel={method.icon === 'pin' ? 'noreferrer' : undefined}>
                <span className="contact-icon"><ContactIcon type={method.icon} /></span>
                <small>{method.label}</small>
                <strong>{method.value}</strong>
              </a>
            </Reveal>
          ))}
        </section>
        <section className="contact-booking">
          <p className="eyebrow">Your next chapter starts here</p>
          <h2>Tell us what<br />you’re dreaming of.</h2>
          <p>Share your date and the moments you want to remember. We’ll take it from there.</p>
          <a className="button button-gold" href="https://wa.me/919934824640" target="_blank" rel="noreferrer">Book your session</a>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

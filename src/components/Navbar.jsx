import { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Studio', '#studio'],
  ['Contact', '#contact'],
];

export default function Navbar({ gallery = false }) {
  const [open, setOpen] = useState(false);
  const href = (anchor) => gallery ? `/${anchor}` : anchor;

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="wordmark" to="/" aria-label="Studio Keshri home">
          <span>Studio</span> Keshri
        </Link>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, anchor]) => (
            <a key={label} href={href(anchor)} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="nav-book" href={gallery ? '/#contact' : '#contact'}>Book now</a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

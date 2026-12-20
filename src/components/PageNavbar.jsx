import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const pageLinks = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Studio', '/studio'],
  ['Contact', '/contact'],
];

export default function PageNavbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="site-header subpage-header">
      <div className="nav-shell">
        <Link className="wordmark" to="/" aria-label="Studio Keshri home">
          <span>Studio</span> Keshri
        </Link>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {pageLinks.map(([label, path]) => (
            <Link
              key={path}
              className={pathname === path ? 'current-page' : ''}
              to={path}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="nav-book" to="/contact">Book now</Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="wordmark footer-wordmark" to="/"><span>Studio</span> Keshri</Link>
      <p>Capturing moments, creating memories.</p>
      <div className="footer-meta"><span>Bhagalpur · Bihar · India</span><span>© {new Date().getFullYear()} Studio Keshri</span></div>
    </footer>
  );
}

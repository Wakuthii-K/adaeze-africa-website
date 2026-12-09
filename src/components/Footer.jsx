import { Link } from 'react-router-dom';
import { SITE } from '../config.js';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="cols">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 420 }}>
            <div className="wm">adaeze<span>Africa Group Ltd</span></div>
            <p style={{ lineHeight: 1.65, fontSize: 15 }}>A for-profit organisation building resilience for vulnerable communities through enterprise.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/indigenous-connection">Indigenous Connection</Link>
            <Link to="/invest">Invest in us</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Connect</h4>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            {SITE.instagram && <a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>{SITE.region}</span>
        </div>
      </div>
    </footer>
  );
}

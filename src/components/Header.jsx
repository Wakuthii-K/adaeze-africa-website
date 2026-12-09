import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="hdr">
      <div className="wrap">
        <Link to="/" aria-label="Adaeze Africa home">
          <picture>
            <source media="(max-width:640px)" srcSet="/logo-mark.png" />
            <img src="/logo.png" alt="Adaeze Africa Group Ltd" />
          </picture>
        </Link>
        <button
          type="button"
          className={open ? 'burger open' : 'burger'}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          <NavLink to="/" end className="hide-s">Our work</NavLink>
          <NavLink to="/indigenous-connection">Indigenous Connection</NavLink>
          <NavLink to="/invest">Invest in us</NavLink>
          <NavLink to="/contact" className="btn btn-p nav-cta">Contact us</NavLink>
        </nav>
      </div>
    </header>
  );
}

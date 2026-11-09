import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="hdr">
      <div className="wrap">
        <Link to="/" aria-label="Adaeze Africa home">
          <picture>
            <source media="(max-width:640px)" srcSet="/logo-mark.png" />
            <img src="/logo.png" alt="Adaeze Africa Group Ltd" />
          </picture>
        </Link>
        <nav className="nav">
          <NavLink to="/" end className="hide-s">Our work</NavLink>
          <NavLink to="/indigenous-connection">Indigenous Connection</NavLink>
          <NavLink to="/contact" className="btn btn-p" style={{ padding: '11px 18px' }}>Contact us</NavLink>
        </nav>
      </div>
    </header>
  );
}

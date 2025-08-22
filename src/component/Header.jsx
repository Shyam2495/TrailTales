import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

const Header = () => {
  return (
    <header className="main-nav">
      <div className="container">
        <div className="header-wrap">
          <div className="logo">
            <Link to="/">
              <img src={logo} alt="Company Logo" className="h-12 w-auto" />
            </Link>
          </div>

          <nav>
            <ul className="flex gap-6">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  end
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/career"
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  Career
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/blog"
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  Blogs
                </NavLink>
              </li>
            </ul>
          </nav>
          <div className="header-right">
            <a href="#" title="contact us" className="cta-btn">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

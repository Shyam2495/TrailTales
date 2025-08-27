import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-trailtales-dark border-b border-gray-800 sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="TrailTales" className="h-10 w-auto" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-lg font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-trailtales-primary border-b-2 border-trailtales-primary'
                    : 'text-gray-300 hover:text-white'
                }`
              }
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/destinations"
              className={({ isActive }) =>
                `text-lg font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-trailtales-primary border-b-2 border-trailtales-primary'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              Destinations
            </NavLink>
            <NavLink
              to="/packages"
              className={({ isActive }) =>
                `text-lg font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-trailtales-primary border-b-2 border-trailtales-primary'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              Packages
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-lg font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-trailtales-primary border-b-2 border-trailtales-primary'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-lg font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-trailtales-primary border-b-2 border-trailtales-primary'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="btn-primary">Book Now</button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md-hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-trailtales-secondary rounded-lg mt-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-trailtales-primary bg-trailtales-dark'
                      : 'text-gray-300 hover:text-white hover:bg-trailtales-dark'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
                end
              >
                Home
              </NavLink>
              <NavLink
                to="/destinations"
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-trailtales-primary bg-trailtales-dark'
                      : 'text-gray-300 hover:text-white hover:bg-trailtales-dark'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Destinations
              </NavLink>
              <NavLink
                to="/packages"
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-trailtales-primary bg-trailtales-dark'
                      : 'text-gray-300 hover:text-white hover:bg-trailtales-dark'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Packages
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-trailtales-primary bg-trailtales-dark'
                      : 'text-gray-300 hover:text-white hover:bg-trailtales-dark'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-trailtales-primary bg-trailtales-dark'
                      : 'text-gray-300 hover:text-white hover:bg-trailtales-dark'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </NavLink>
              <div className="pt-4">
                <button className="btn-primary w-full">Book Now</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

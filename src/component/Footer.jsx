import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    destinations: [
      { name: 'Asia', href: '/destinations?region=Asia' },
      { name: 'Europe', href: '/destinations?region=Europe' },
      { name: 'North America', href: '/destinations?region=North America' },
      { name: 'South America', href: '/destinations?region=South America' },
      { name: 'Africa', href: '/destinations?region=Africa' },
      { name: 'Australia', href: '/destinations?region=Australia' },
    ],
    packages: [
      { name: 'Beach & Island', href: '/packages?category=beach' },
      { name: 'Cultural & Heritage', href: '/packages?category=cultural' },
      { name: 'Adventure & Nature', href: '/packages?category=adventure' },
      { name: 'Luxury & Premium', href: '/packages?category=luxury' },
      { name: 'Honeymoon', href: '/packages?category=honeymoon' },
      { name: 'Family Tours', href: '/packages?category=family' },
    ],
    services: [
      { name: 'Flight Booking', href: '/services/flights' },
      { name: 'Hotel Reservations', href: '/services/hotels' },
      { name: 'Car Rentals', href: '/services/cars' },
      { name: 'Travel Insurance', href: '/services/insurance' },
      { name: 'Visa Services', href: '/services/visa' },
      { name: 'Custom Itineraries', href: '/services/custom' },
    ],
    support: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Travel Tips', href: '/blog/travel-tips' },
      { name: 'Emergency Support', href: '/support/emergency' },
      { name: 'FAQ', href: '/support/faq' },
      { name: 'Terms & Conditions', href: '/legal/terms' },
      { name: 'Privacy Policy', href: '/legal/privacy' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: 'https://facebook.com/trailtales' },
    { name: 'Instagram', icon: '📷', href: 'https://instagram.com/trailtales' },
    { name: 'Twitter', icon: '🐦', href: 'https://twitter.com/trailtales' },
    { name: 'YouTube', icon: '📺', href: 'https://youtube.com/trailtales' },
    {
      name: 'LinkedIn',
      icon: '💼',
      href: 'https://linkedin.com/company/trailtales',
    },
  ];

  return (
    <footer className="bg-trailtales-dark text-white">
      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-trailtales-primary mb-4">
                  TrailTales
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Your trusted partner for extraordinary travel experiences. We
                  create unforgettable journeys that connect you with the
                  world's most amazing destinations.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-trailtales-secondary rounded-lg">
                    <div className="text-2xl font-bold text-trailtales-primary">
                      50K+
                    </div>
                    <div className="text-sm text-gray-400">Happy Travelers</div>
                  </div>
                  <div className="text-center p-3 bg-trailtales-secondary rounded-lg">
                    <div className="text-2xl font-bold text-trailtales-primary">
                      100+
                    </div>
                    <div className="text-sm text-gray-400">Destinations</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-trailtales-primary">
                Destinations
              </h4>
              <ul className="space-y-2">
                {footerLinks.destinations.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Packages */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-trailtales-primary">
                Packages
              </h4>
              <ul className="space-y-2">
                {footerLinks.packages.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-trailtales-primary">
                Services
              </h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-trailtales-primary">
                Support
              </h4>
              <ul className="space-y-2">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-8 bg-trailtales-secondary">
        <div className="container-custom">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">
              Stay Updated with Travel Deals
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive offers, travel tips, and
              destination inspiration
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-trailtales-dark text-white border border-gray-600 focus:border-trailtales-primary focus:outline-none"
                />
                <button className="px-6 py-3 bg-trailtales-primary hover:bg-trailtales-accent rounded-lg font-medium transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="py-6 bg-black">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} TrailTales. All rights reserved. |
              <Link
                to="/legal/terms"
                className="ml-2 hover:text-trailtales-primary"
              >
                Terms
              </Link>{' '}
              |
              <Link
                to="/legal/privacy"
                className="ml-2 hover:text-trailtales-primary"
              >
                Privacy
              </Link>
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-trailtales-primary transition-colors duration-200"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="py-6 bg-trailtales-dark border-t border-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-2xl mb-2">📞</div>
              <h5 className="font-semibold mb-1">24/7 Support</h5>
              <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">✉️</div>
              <h5 className="font-semibold mb-1">Email Us</h5>
              <p className="text-gray-400 text-sm">info@trailtales.com</p>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🌍</div>
              <h5 className="font-semibold mb-1">Global Offices</h5>
              <p className="text-gray-400 text-sm">Worldwide Presence</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

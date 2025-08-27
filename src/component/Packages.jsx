import { useState, useEffect } from 'react';
import { Tabs } from 'antd';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // Mock packages data
    const mockPackages = [
      {
        id: 1,
        name: 'Bali Paradise Package',
        category: 'beach',
        image:
          'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400',
        price: 1299,
        originalPrice: 1599,
        duration: '7 Days / 6 Nights',
        rating: 4.8,
        description:
          'Experience the magic of Bali with this comprehensive package including flights, luxury accommodation, and guided tours.',
        includes: [
          'Return Flights',
          '5-Star Hotel',
          'Airport Transfers',
          'Daily Breakfast',
          'Guided Tours',
          'Welcome Dinner',
        ],
        highlights: [
          'Visit Sacred Monkey Forest',
          'Sunset at Tanah Lot',
          'Ubud Cultural Tour',
          'Beach Club Access',
        ],
        departureDate: '2024-06-15',
        groupSize: 'Max 12 people',
      },
      {
        id: 2,
        name: 'European Adventure',
        category: 'cultural',
        image:
          'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400',
        price: 2499,
        originalPrice: 2999,
        duration: '12 Days / 11 Nights',
        rating: 4.9,
        description:
          'Explore the best of Europe including Paris, Rome, Venice, and Barcelona with expert guides.',
        includes: [
          'Multi-City Flights',
          '4-Star Hotels',
          'Train Passes',
          'Daily Breakfast',
          'City Tours',
          'Museum Passes',
        ],
        highlights: [
          'Eiffel Tower',
          'Colosseum',
          'Gondola Ride',
          'Sagrada Familia',
          'Louvre Museum',
        ],
        departureDate: '2024-07-20',
        groupSize: 'Max 15 people',
      },
      {
        id: 3,
        name: 'Maldives Luxury Escape',
        category: 'luxury',
        image:
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400',
        price: 3499,
        originalPrice: 3999,
        duration: '8 Days / 7 Nights',
        rating: 4.7,
        description:
          'Ultimate luxury experience in overwater bungalows with private pool and butler service.',
        includes: [
          'Business Class Flights',
          'Overwater Villa',
          'Private Pool',
          'Butler Service',
          'All Meals',
          'Spa Credit',
        ],
        highlights: [
          'Private Beach Access',
          'Sunset Cruises',
          'Underwater Dining',
          'Couples Spa Treatment',
        ],
        departureDate: '2024-08-10',
        groupSize: 'Max 8 people',
      },
      {
        id: 4,
        name: 'Swiss Alps Explorer',
        category: 'adventure',
        image:
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        price: 1899,
        originalPrice: 2299,
        duration: '10 Days / 9 Nights',
        rating: 4.6,
        description:
          'Adventure through the Swiss Alps with hiking, skiing, and mountain experiences.',
        includes: [
          'Return Flights',
          'Mountain Lodge',
          'Lift Passes',
          'Guided Hikes',
          'Equipment Rental',
          'Mountain Meals',
        ],
        highlights: [
          'Jungfraujoch Peak',
          'Zermatt Skiing',
          'Lucerne Lake',
          'Interlaken Adventure',
        ],
        departureDate: '2024-09-05',
        groupSize: 'Max 10 people',
      },
      {
        id: 5,
        name: 'Tokyo & Kyoto Discovery',
        category: 'cultural',
        image:
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
        price: 2199,
        originalPrice: 2599,
        duration: '9 Days / 8 Nights',
        rating: 4.8,
        description:
          'Immerse yourself in Japanese culture with visits to ancient temples and modern cities.',
        includes: [
          'Return Flights',
          '4-Star Hotels',
          'Bullet Train Pass',
          'Daily Breakfast',
          'Cultural Tours',
          'Tea Ceremony',
        ],
        highlights: [
          'Senso-ji Temple',
          'Fushimi Inari Shrine',
          'Arashiyama Bamboo Grove',
          'Shibuya Crossing',
        ],
        departureDate: '2024-10-15',
        groupSize: 'Max 12 people',
      },
      {
        id: 6,
        name: 'Peru Machu Picchu Trek',
        category: 'adventure',
        image:
          'https://images.unsplash.com/photo-1587595431973-160d2d94add1?w=400',
        price: 1699,
        originalPrice: 1999,
        duration: '11 Days / 10 Nights',
        rating: 4.5,
        description:
          'Trek the ancient Inca Trail to the magnificent Machu Picchu with experienced guides.',
        includes: [
          'Return Flights',
          'Mountain Lodges',
          'Permits & Fees',
          'Guided Trek',
          'All Meals',
          'Porter Service',
        ],
        highlights: [
          'Inca Trail Trek',
          'Machu Picchu Sunrise',
          'Sacred Valley',
          'Cusco City Tour',
        ],
        departureDate: '2024-11-20',
        groupSize: 'Max 8 people',
      },
    ];

    setPackages(mockPackages);
  }, []);

  const categories = [
    { key: 'all', label: 'All Packages', icon: '🌍' },
    { key: 'beach', label: 'Beach & Island', icon: '🏖️' },
    { key: 'cultural', label: 'Cultural & Heritage', icon: '🏛️' },
    { key: 'adventure', label: 'Adventure & Nature', icon: '🏔️' },
    { key: 'luxury', label: 'Luxury & Premium', icon: '✨' },
  ];

  const filteredPackages =
    selectedCategory === 'all'
      ? packages
      : packages.filter((pkg) => pkg.category === selectedCategory);

  const items = categories.map((category) => ({
    key: category.key,
    label: (
      <span className="flex items-center gap-2 text-white">
        <span>{category.icon}</span>
        {category.label}
      </span>
    ),
    children: (
      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-trailtales-secondary rounded-xl border border-gray-700 overflow-hidden card-hover"
            >
              <div className="card-image relative">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  {Math.round(
                    ((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100
                  )}
                  % OFF
                </div>
                <div className="absolute top-4 right-4 bg-trailtales-primary text-white px-3 py-1 rounded-full shadow-lg">
                  <span className="font-semibold">${pkg.price}</span>
                </div>
              </div>

              <div className="card-content p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-white">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center">
                    <span className="text-trailtales-primary mr-1">★</span>
                    <span className="text-sm text-gray-300">{pkg.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3 text-sm text-gray-300">
                  <span>⏱️ {pkg.duration}</span>
                  <span>👥 {pkg.groupSize}</span>
                  <span>
                    📅 {new Date(pkg.departureDate).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-gray-300 mb-4">{pkg.description}</p>

                <div className="includes mb-4">
                  <h4 className="font-semibold mb-2 text-white">
                    What's Included:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {pkg.includes.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-gray-300"
                      >
                        <span className="text-green-400 mr-2">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="highlights mb-4">
                  <h4 className="font-semibold mb-2 text-white">Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="bg-trailtales-dark text-trailtales-primary text-xs px-2 py-1 rounded-full border border-trailtales-primary/30"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="price-section mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-trailtales-primary">
                      ${pkg.price}
                    </span>
                    <span className="text-lg text-gray-400 line-through">
                      ${pkg.originalPrice}
                    </span>
                    <span className="text-sm text-green-400 font-semibold">
                      Save ${pkg.originalPrice - pkg.price}
                    </span>
                  </div>
                </div>

                <div className="card-actions space-y-3">
                  <button className="btn-primary w-full">Book Now</button>
                  <button className="btn-secondary w-full">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className="bg-trailtales-dark min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="heading-primary mb-6">Travel Packages</h1>
            <p className="text-body max-w-2xl mx-auto">
              Choose from our carefully curated travel packages designed to give
              you the best experience
            </p>
          </div>
        </div>
      </section>

      {/* Packages Tabs */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="bg-trailtales-dark p-8 rounded-xl border border-gray-700">
            <Tabs
              defaultActiveKey="all"
              items={items}
              onChange={(key) => setSelectedCategory(key)}
              className="packages-tabs"
              tabBarStyle={{
                color: 'white',
                borderBottom: '1px solid #374151',
              }}
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-body mb-10 max-w-2xl mx-auto">
            Our travel experts can create a custom package tailored to your
            specific needs and preferences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-outline">Custom Package</button>
            <button className="btn-secondary">Browse Destinations</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;

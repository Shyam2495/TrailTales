import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');

  useEffect(() => {
    // Mock destinations data
    const mockDestinations = [
      {
        id: 1,
        name: 'Bali, Indonesia',
        region: 'Asia',
        image:
          'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400',
        price: 899,
        duration: '7 Days',
        rating: 4.8,
        description:
          'Tropical paradise with beautiful beaches, temples, and culture',
        highlights: ['Beaches', 'Temples', 'Culture', 'Nature'],
      },
      {
        id: 2,
        name: 'Santorini, Greece',
        region: 'Europe',
        image:
          'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400',
        price: 1299,
        duration: '6 Days',
        rating: 4.9,
        description: 'Stunning white architecture and breathtaking sunsets',
        highlights: ['Sunsets', 'Architecture', 'Islands', 'Mediterranean'],
      },
      {
        id: 3,
        name: 'Maldives',
        region: 'Asia',
        image:
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400',
        price: 1899,
        duration: '8 Days',
        rating: 4.7,
        description: 'Overwater bungalows and crystal clear waters',
        highlights: ['Overwater Bungalows', 'Diving', 'Luxury', 'Beaches'],
      },
      {
        id: 4,
        name: 'Swiss Alps',
        region: 'Europe',
        image:
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        price: 1499,
        duration: '10 Days',
        rating: 4.6,
        description: 'Majestic mountains and world-class skiing',
        highlights: ['Mountains', 'Skiing', 'Hiking', 'Scenery'],
      },
      {
        id: 5,
        name: 'Machu Picchu, Peru',
        region: 'South America',
        image:
          'https://images.unsplash.com/photo-1587595431973-160d2d94add1?w=400',
        price: 999,
        duration: '9 Days',
        rating: 4.5,
        description: 'Ancient Incan citadel in the Andes Mountains',
        highlights: ['History', 'Mountains', 'Archaeology', 'Culture'],
      },
      {
        id: 6,
        name: 'Tokyo, Japan',
        region: 'Asia',
        image:
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
        price: 1199,
        duration: '8 Days',
        rating: 4.7,
        description: 'Modern metropolis with traditional culture',
        highlights: ['Technology', 'Culture', 'Food', 'Shopping'],
      },
    ];

    setDestinations(mockDestinations);
    setFilteredDestinations(mockDestinations);
  }, []);

  useEffect(() => {
    let filtered = destinations;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (dest) =>
          dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dest.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by region
    if (selectedRegion !== 'all') {
      filtered = filtered.filter((dest) => dest.region === selectedRegion);
    }

    // Filter by price
    if (selectedPrice !== 'all') {
      switch (selectedPrice) {
        case 'budget':
          filtered = filtered.filter((dest) => dest.price < 1000);
          break;
        case 'mid':
          filtered = filtered.filter(
            (dest) => dest.price >= 1000 && dest.price < 1500
          );
          break;
        case 'luxury':
          filtered = filtered.filter((dest) => dest.price >= 1500);
          break;
        default:
          break;
      }
    }

    setFilteredDestinations(filtered);
  }, [searchTerm, selectedRegion, selectedPrice, destinations]);

  const regions = [
    'all',
    'Asia',
    'Europe',
    'North America',
    'South America',
    'Africa',
    'Australia',
  ];
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'budget', label: 'Under $1000' },
    { value: 'mid', label: '$1000 - $1500' },
    { value: 'luxury', label: 'Over $1500' },
  ];

  return (
    <div className="bg-trailtales-dark min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="heading-primary mb-6">Explore Destinations</h1>
            <p className="text-body max-w-2xl mx-auto">
              Discover amazing places around the world and start planning your
              next adventure
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="bg-trailtales-dark p-8 rounded-xl border border-gray-700">
            <h2 className="heading-secondary mb-6 text-center">
              Find Your Perfect Destination
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-trailtales-dark border border-gray-600 rounded-lg focus:ring-2 focus:ring-trailtales-primary focus:border-transparent text-white placeholder-gray-400"
                />
              </div>

              <div className="region-filter">
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-4 py-3 bg-trailtales-dark border border-gray-600 rounded-lg focus:ring-2 focus:ring-trailtales-primary focus:border-transparent text-white"
                >
                  {regions.map((region) => (
                    <option
                      key={region}
                      value={region}
                      className="bg-trailtales-dark text-white"
                    >
                      {region === 'all' ? 'All Regions' : region}
                    </option>
                  ))}
                </select>
              </div>

              <div className="price-filter">
                <select
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                  className="w-full px-4 py-3 bg-trailtales-dark border border-gray-600 rounded-lg focus:ring-2 focus:ring-trailtales-primary focus:border-transparent text-white"
                >
                  {priceRanges.map((range) => (
                    <option
                      key={range.value}
                      value={range.value}
                      className="bg-trailtales-dark text-white"
                    >
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="results-count flex items-center justify-center">
                <div className="bg-trailtales-primary text-white px-4 py-3 rounded-lg">
                  <span className="font-semibold">
                    {filteredDestinations.length}
                  </span>{' '}
                  destinations found
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section-padding bg-trailtales-dark">
        <div className="container-custom">
          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((destination) => (
                <div
                  key={destination.id}
                  className="bg-trailtales-secondary rounded-xl border border-gray-700 overflow-hidden card-hover"
                >
                  <div className="card-image relative">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-trailtales-primary text-white px-3 py-1 rounded-full shadow-lg">
                      <span className="font-semibold">
                        ${destination.price}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-trailtales-dark/90 text-white px-3 py-1 rounded-full shadow-lg">
                      <span className="text-sm">{destination.duration}</span>
                    </div>
                  </div>

                  <div className="card-content p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold text-white">
                        {destination.name}
                      </h3>
                      <div className="flex items-center">
                        <span className="text-trailtales-primary mr-1">★</span>
                        <span className="text-sm text-gray-300">
                          {destination.rating}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4">
                      {destination.description}
                    </p>

                    <div className="highlights mb-4">
                      <div className="flex flex-wrap gap-2">
                        {destination.highlights.map((highlight, index) => (
                          <span
                            key={index}
                            className="bg-trailtales-dark text-trailtales-primary text-xs px-2 py-1 rounded-full border border-trailtales-primary/30"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="card-actions space-y-3">
                      <button className="btn-primary w-full">
                        View Details
                      </button>
                      <button className="btn-secondary w-full">Book Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-trailtales-secondary p-8 rounded-xl border border-gray-700">
                <h3 className="text-2xl font-semibold text-gray-300 mb-4">
                  No destinations found
                </h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your search criteria or filters
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedRegion('all');
                    setSelectedPrice('all');
                  }}
                  className="btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-6">Need Help Choosing?</h2>
          <p className="text-body mb-10 max-w-2xl mx-auto">
            Our travel experts are here to help you find the perfect destination
            for your next adventure
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-outline">Contact Expert</button>
            <button className="btn-secondary">View Packages</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Destinations;

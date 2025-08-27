import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import bannerImage from '../assets/banner-image.jpg';

const HomePage = () => {
  const [destinations, setDestinations] = useState([]);
  
  useEffect(() => {
    // Mock destinations data
    setDestinations([
      {
        id: 1,
        name: 'Bali, Indonesia',
        image:
          'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400',
        price: '$899',
        duration: '7 Days',
        rating: 4.8,
      },
      {
        id: 2,
        name: 'Santorini, Greece',
        image:
          'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400',
        price: '$1299',
        duration: '6 Days',
        rating: 4.9,
      },
      {
        id: 3,
        name: 'Maldives',
        image:
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400',
        price: '$1899',
        duration: '8 Days',
        rating: 4.7,
      },
      {
        id: 4,
        name: 'Swiss Alps',
        image:
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        price: '$1499',
        duration: '10 Days',
        rating: 4.6,
      },
    ]);
  }, []);

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York',
      text: 'Amazing experience with TrailTales! The Bali trip was perfectly organized and exceeded all expectations.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'San Francisco',
      text: 'Professional service and unforgettable memories. The Santorini package was worth every penny!',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emma Davis',
      location: 'London',
      text: 'TrailTales made our Maldives honeymoon absolutely perfect. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <div className="bg-trailtales-dark min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-bottom"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-trailtales-dark/80 via-trailtales-secondary/70 to-trailtales-dark/80" />
        <div className="relative z-10 h-full">
          <div className="container-custom h-full">
            <div className="h-full flex items-center justify-center text-center">
              <div className="max-w-4xl">
                <h1 className="heading-primary mb-6">
                  Discover Your Next
                  <span className="text-trailtales-primary"> Adventure</span>
                </h1>
                <p className="text-body mb-10 max-w-3xl mx-auto">
                  From pristine beaches to majestic mountains, from bustling cities
                  to serene countryside, we bring you the most extraordinary
                  destinations and unforgettable experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-primary">Explore Destinations</button>
                  <button className="btn-secondary">View Packages</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-secondary mb-4">Popular Destinations</h2>
            <p className="text-body max-w-2xl mx-auto">
              Discover the most sought-after travel destinations around the
              world
            </p>
          </div>
          
          <div className="destinations-slider">
            <Slider {...settings}>
              {destinations.map((destination) => (
                <div key={destination.id} className="px-4">
                  <div className="bg-trailtales-dark rounded-xl overflow-hidden shadow-2xl card-hover">
                    <div className="relative">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-trailtales-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {destination.price}
                      </div>
                      <div className="absolute bottom-4 left-4 bg-trailtales-dark/90 text-white px-3 py-1 rounded-full text-sm">
                        {destination.duration}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold text-white">
                          {destination.name}
                        </h3>
                        <div className="flex items-center">
                          <span className="text-trailtales-primary mr-1">
                            ★
                          </span>
                          <span className="text-sm text-gray-300">
                            {destination.rating}
                          </span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <button className="btn-primary w-full">
                          View Details
                        </button>
                        <button className="btn-secondary w-full">
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-trailtales-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="heading-secondary">
                Why Choose{' '}
                <span className="text-trailtales-primary">TrailTales?</span>
              </h2>
              <p className="text-body">
                With over 10 years of experience in the travel industry, we've
                helped thousands of travelers create unforgettable memories
                around the world. Our expert team ensures every detail is
                perfect, from the moment you book until you return home.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-trailtales-secondary rounded-lg">
                  <div className="text-3xl mb-2">✈️</div>
                  <h4 className="font-semibold text-white mb-1">Best Prices</h4>
                  <p className="text-sm text-gray-400">
                    Guaranteed lowest prices
                  </p>
                </div>
                <div className="text-center p-4 bg-trailtales-secondary rounded-lg">
                  <div className="text-3xl mb-2">🛡️</div>
                  <h4 className="font-semibold text-white mb-1">Safe Travel</h4>
                  <p className="text-sm text-gray-400">24/7 support & safety</p>
                </div>
                <div className="text-center p-4 bg-trailtales-secondary rounded-lg">
                  <div className="text-3xl mb-2">🌟</div>
                  <h4 className="font-semibold text-white mb-1">
                    Premium Service
                  </h4>
                  <p className="text-sm text-gray-400">Luxury accommodations</p>
                </div>
                <div className="text-center p-4 bg-trailtales-secondary rounded-lg">
                  <div className="text-3xl mb-2">🎯</div>
                  <h4 className="font-semibold text-white mb-1">
                    Expert Guides
                  </h4>
                  <p className="text-sm text-gray-400">Local knowledge</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500"
                alt="Travel Experience"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-trailtales-primary text-white p-4 rounded-lg">
                <div className="text-2xl font-bold">10+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-secondary mb-4">What Our Travelers Say</h2>
            <p className="text-body max-w-2xl mx-auto">
              Real experiences from real travelers around the world
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-trailtales-dark p-8 rounded-xl text-center card-hover"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-trailtales-primary text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-body mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-semibold text-white text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-body mb-10 max-w-2xl mx-auto">
            Join thousands of happy travelers who have discovered the world with
            TrailTales. Your next adventure is just a click away!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-outline">Browse Packages</button>
            <button className="btn-secondary">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const About = () => {
  const [stats, setStats] = useState([]);
  const [team, setTeam] = useState([]);

  useEffect(() => {
    // Mock stats data
    setStats([
      { number: '10+', label: 'Years Experience', icon: '🎯' },
      { number: '50K+', label: 'Happy Travelers', icon: '✈️' },
      { number: '100+', label: 'Destinations', icon: '🌍' },
      { number: '24/7', label: 'Support', icon: '🛡️' },
    ]);

    // Mock team data
    setTeam([
      {
        id: 1,
        name: 'Sarah Johnson',
        position: 'Founder & CEO',
        image:
          'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300',
        bio: 'Former travel journalist with 15+ years exploring the world. Passionate about creating authentic travel experiences.',
        expertise: ['Luxury Travel', 'Cultural Tourism', 'Sustainable Tourism'],
      },
      {
        id: 2,
        name: 'Michael Chen',
        position: 'Head of Operations',
        image:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
        bio: 'Operations expert with deep knowledge of logistics and customer service. Ensures every trip runs smoothly.',
        expertise: ['Logistics', 'Customer Service', 'Quality Assurance'],
      },
      {
        id: 3,
        name: 'Emma Davis',
        position: 'Travel Curator',
        image:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
        bio: 'Travel enthusiast who has visited 60+ countries. Specializes in creating unique and off-the-beaten-path experiences.',
        expertise: [
          'Adventure Travel',
          'Local Experiences',
          'Photography Tours',
        ],
      },
      {
        id: 4,
        name: 'David Rodriguez',
        position: 'Customer Success Manager',
        image:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
        bio: 'Dedicated to ensuring every traveler has an exceptional experience from booking to return.',
        expertise: [
          'Customer Relations',
          'Travel Planning',
          'Post-Trip Support',
        ],
      },
    ]);
  }, []);

  const sliderSettings = {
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

  const values = [
    {
      icon: '🌍',
      title: 'Global Perspective',
      description:
        'We believe in connecting people with diverse cultures and experiences around the world.',
    },
    {
      icon: '🤝',
      title: 'Authentic Connections',
      description:
        'We create genuine connections between travelers and local communities.',
    },
    {
      icon: '♻️',
      title: 'Sustainable Travel',
      description:
        'Committed to responsible tourism that benefits both travelers and destinations.',
    },
    {
      icon: '💎',
      title: 'Quality Excellence',
      description:
        'Every detail is carefully curated to ensure exceptional travel experiences.',
    },
  ];

  const milestones = [
    {
      year: '2014',
      title: 'Company Founded',
      description:
        'TrailTales was born from a passion for authentic travel experiences.',
    },
    {
      year: '2016',
      title: 'First 1000 Travelers',
      description: 'Reached our first major milestone of happy customers.',
    },
    {
      year: '2018',
      title: 'International Expansion',
      description:
        'Opened offices in Europe and Asia to better serve global travelers.',
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched our comprehensive online platform and mobile app.',
    },
    {
      year: '2022',
      title: 'Sustainability Initiative',
      description:
        'Introduced eco-friendly travel options and carbon offset programs.',
    },
    {
      year: '2024',
      title: '50K+ Happy Travelers',
      description:
        'Celebrated helping over 50,000 travelers explore the world.',
    },
  ];

  return (
    <div className="bg-trailtales-dark min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="heading-primary mb-6">About TrailTales</h1>
            <p className="text-body max-w-3xl mx-auto">
              We're passionate about creating extraordinary travel experiences
              that connect people with the world's most amazing destinations
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="bg-trailtales-dark p-8 rounded-xl border border-gray-700">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="heading-secondary">
                  Our <span className="text-trailtales-primary">Story</span>
                </h2>
                <p className="text-body">
                  Founded in 2014, TrailTales began with a simple mission: to
                  make extraordinary travel experiences accessible to everyone.
                  What started as a small team of passionate travelers has grown
                  into a trusted travel partner for thousands of adventurers
                  worldwide.
                </p>
                <p className="text-body">
                  We believe that travel has the power to transform lives,
                  broaden perspectives, and create lasting memories. That's why
                  we go beyond just booking trips – we craft journeys that
                  inspire, educate, and connect travelers with the authentic
                  essence of each destination.
                </p>
                <p className="text-body">
                  Today, our team of travel experts works tirelessly to ensure
                  every journey is perfect, from the initial planning stages to
                  the moment you return home with stories to tell.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500"
                  alt="TrailTales Team"
                  className="w-full h-96 object-cover rounded-xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-trailtales-primary text-white p-4 rounded-lg">
                  <div className="text-2xl font-bold">10+</div>
                  <div className="text-sm">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-trailtales-dark">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-trailtales-secondary p-6 rounded-xl border border-gray-700 text-center card-hover"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-trailtales-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Our Values</h2>
            <p className="text-body max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-trailtales-dark text-center p-6 rounded-xl border border-gray-700 card-hover"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-trailtales-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Meet Our Team</h2>
            <p className="text-body max-w-2xl mx-auto">
              The passionate travel experts behind every journey
            </p>
          </div>

          <div className="bg-trailtales-secondary p-8 rounded-xl border border-gray-700">
            <Slider {...sliderSettings}>
              {team.map((member) => (
                <div key={member.id} className="px-4">
                  <div className="bg-trailtales-dark rounded-xl border border-gray-700 overflow-hidden card-hover">
                    <div className="member-image">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-64 object-cover"
                      />
                    </div>
                    <div className="member-content p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {member.name}
                      </h3>
                      <p className="text-trailtales-primary font-medium mb-3">
                        {member.position}
                      </p>
                      <p className="text-gray-300 mb-4">{member.bio}</p>
                      <div className="expertise">
                        <h4 className="font-semibold mb-2 text-white">
                          Expertise:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((skill, index) => (
                            <span
                              key={index}
                              className="bg-trailtales-secondary text-trailtales-primary text-xs px-2 py-1 rounded-full border border-trailtales-primary/30"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Our Journey</h2>
            <p className="text-body max-w-2xl mx-auto">
              Key milestones in our company's growth
            </p>
          </div>

          <div className="bg-trailtales-dark p-8 rounded-xl border border-gray-700">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="bg-trailtales-primary text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1 bg-trailtales-secondary p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-300">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-6">Ready to Travel with Us?</h2>
          <p className="text-body mb-10 max-w-2xl mx-auto">
            Join thousands of happy travelers who have discovered the world with
            TrailTales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-outline">View Packages</button>
            <button className="btn-secondary">Get in Touch</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

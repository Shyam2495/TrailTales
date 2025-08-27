import { useState } from 'react';
import { Form, Input, Button, message } from 'antd';

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success(
        'Thank you for your message! We will get back to you soon.'
      );
      form.resetFields();
    } catch (error) {
      console.error('Contact form error:', error);
      message.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: '\ud83d\udccd',
      title: 'Main Office',
      address: '123 Travel Street, Adventure City, AC 12345',
      phone: '+1 (555) 123-4567',
      email: 'info@trailtales.com',
    },
    {
      icon: '\ud83c\udf0d',
      title: 'International Office',
      address: '456 Global Avenue, World City, WC 67890',
      phone: '+44 (0) 20 1234 5678',
      email: 'international@trailtales.com',
    },
    {
      icon: '✈️',
      title: 'Airport Office',
      address: '789 Terminal Road, Airport City, AC 11111',
      phone: '+1 (555) 987-6543',
      email: 'airport@trailtales.com',
    },
  ];

  const services = [
    {
      icon: '\ud83c\udfaf',
      title: 'Travel Planning',
      description: 'Custom itineraries tailored to your preferences',
    },
    {
      icon: '\ud83c\udfe8',
      title: 'Accommodation',
      description: 'Best deals on hotels, resorts, and unique stays',
    },
    {
      icon: '✈️',
      title: 'Flight Booking',
      description: 'Competitive airfares and flexible booking options',
    },
    {
      icon: '\ud83d\ude97',
      title: 'Transportation',
      description: 'Car rentals, transfers, and local transportation',
    },
    {
      icon: '\ud83c\udfad',
      title: 'Experiences',
      description: 'Guided tours, activities, and cultural experiences',
    },
    {
      icon: '🛡️',
      title: 'Travel Insurance',
      description: 'Comprehensive coverage for worry-free travel',
    },
  ];

  return (
    <div className="bg-trailtales-dark min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="heading-primary mb-6">Contact Us</h1>
            <p className="text-body max-w-2xl mx-auto">
              Ready to start your next adventure? Get in touch with our travel
              experts today!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-trailtales-dark p-8 rounded-xl shadow-2xl">
              <h2 className="heading-secondary mb-6">Send us a Message</h2>
              <p className="text-body mb-8">
                Fill out the form below and we'll get back to you within 24
                hours. For urgent inquiries, please call us directly.
              </p>

              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Form.Item
                    name="firstName"
                    label="First Name"
                    rules={[
                      {
                        required: true,
                        message: 'Please enter your first name',
                      },
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="Enter your first name"
                      className="bg-trailtales-dark border-gray-600 text-white placeholder-gray-400 focus:border-trailtales-primary"
                    />
                  </Form.Item>

                  <Form.Item
                    name="lastName"
                    label="Last Name"
                    rules={[
                      {
                        required: true,
                        message: 'Please enter your last name',
                      },
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="Enter your last name"
                      className="bg-trailtales-dark border-gray-600 text-white placeholder-gray-400 focus:border-trailtales-primary"
                    />
                  </Form.Item>
                </div>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' },
                  ]}
                >
                  <Input
                    size="large"
                    placeholder="Enter your email address"
                    className="bg-trailtales-dark border-gray-600 text-white placeholder-gray-400 focus:border-trailtales-primary"
                  />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="Phone Number"
                  rules={[
                    {
                      required: true,
                      message: 'Please enter your phone number',
                    },
                  ]}
                >
                  <Input
                    size="large"
                    placeholder="Enter your phone number"
                    className="bg-trailtales-dark border-gray-600 text-white placeholder-gray-400 focus:border-trailtales-primary"
                  />
                </Form.Item>

                <Form.Item
                  name="subject"
                  label="Subject"
                  rules={[
                    { required: true, message: 'Please enter a subject' },
                  ]}
                >
                  <Input
                    size="large"
                    placeholder="What is this regarding?"
                    className="bg-trailtales-dark border-gray-600 text-white placeholder-gray-400 focus:border-trailtales-primary"
                  />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="Message"
                  rules={[
                    { required: true, message: 'Please enter your message' },
                  ]}
                >
                  <Input.TextArea
                    rows={6}
                    placeholder="Tell us about your travel plans, questions, or how we can help you..."
                    className="bg-trailtales-dark border-gray-600 text-white placeholder-gray-400 focus:border-trailtales-primary"
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={loading}
                    className="w-full bg-trailtales-primary hover:bg-trailtales-accent border-0 h-12 text-lg font-semibold"
                  >
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h2 className="heading-secondary mb-6">Get in Touch</h2>
              <p className="text-body mb-8">
                We're here to help you plan the perfect trip. Contact us through
                any of the methods below.
              </p>

              <div className="space-y-6">
                {contactInfo.map((location, index) => (
                  <div
                    key={index}
                    className="bg-trailtales-dark p-6 rounded-xl border border-gray-700"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{location.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {location.title}
                        </h3>
                        <p className="text-gray-300 mb-2">{location.address}</p>
                        <p className="text-trailtales-primary font-medium">
                          <a href={`tel:${location.phone}`}>{location.phone}</a>
                        </p>
                        <p className="text-trailtales-primary font-medium">
                          <a href={`mailto:${location.email}`}>
                            {location.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-red-400 mb-2">
                  Emergency Contact
                </h3>
                <p className="text-red-300 mb-2">
                  For urgent travel assistance:
                </p>
                <p className="text-red-200 font-semibold">
                  +1 (555) 911-TRAVEL
                </p>
                <p className="text-sm text-red-300">
                  Available 24/7 for emergency support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-trailtales-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Our Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              We offer comprehensive travel services to make your journey
              unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-trailtales-secondary p-6 rounded-xl border border-gray-700 card-hover"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-trailtales-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              Find answers to common questions about our services
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-trailtales-dark p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-3">
                How far in advance should I book my trip?
              </h3>
              <p className="text-gray-300">
                We recommend booking international trips 3-6 months in advance
                for the best prices and availability. For peak seasons, consider
                booking 6-12 months ahead.
              </p>
            </div>

            <div className="bg-trailtales-dark p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-3">
                What is included in your travel packages?
              </h3>
              <p className="text-gray-300">
                Our packages typically include flights, accommodation,
                transfers, guided tours, and some meals. Each package is
                different, so check the detailed itinerary for specifics.
              </p>
            </div>

            <div className="bg-trailtales-dark p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-3">
                Do you offer travel insurance?
              </h3>
              <p className="text-gray-300">
                Yes, we offer comprehensive travel insurance options to protect
                your investment and provide peace of mind during your travels.
              </p>
            </div>

            <div className="bg-trailtales-dark p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-3">
                Can you customize packages for special occasions?
              </h3>
              <p className="text-gray-300">
                Absolutely! We specialize in creating custom packages for
                honeymoons, anniversaries, family reunions, and other special
                occasions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-trailtales-primary to-trailtales-accent">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-6">Ready to Start Planning?</h2>
          <p className="text-body mb-10 max-w-2xl mx-auto">
            Let our travel experts help you create the perfect itinerary for
            your next adventure
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-outline">View Packages</button>
            <button className="btn-outline">Explore Destinations</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

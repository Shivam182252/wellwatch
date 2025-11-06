import Link from 'next/link';

export default function Home() {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies for optimal performance and user experience.',
    },
    {
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android devices.',
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for your business needs.',
    },
    {
      title: 'IT Consulting',
      description: 'Expert guidance on technology strategy, digital transformation, and IT infrastructure.',
    },
    {
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to grow your online presence.',
    },
    {
      title: 'Data Analytics',
      description: 'Transform your data into actionable insights with advanced analytics solutions.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Welcome to Wellwatch Technologies LLP
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Transforming Businesses Through Innovative IT & ITeS Solutions
            </p>
            <p className="text-lg mb-10 text-gray-300">
              We deliver cutting-edge technology services that drive growth, efficiency, and digital transformation for businesses worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/services"
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Explore Our Services
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Choose Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results for our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white text-2xl font-bold">10+</span>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">Years of Experience</h3>
              <p className="text-gray-600 text-center">
                Over a decade of delivering successful IT solutions across various industries.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white text-2xl font-bold">500+</span>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">Projects Completed</h3>
              <p className="text-gray-600 text-center">
                Successfully delivered projects for clients ranging from startups to enterprises.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white text-2xl font-bold">98%</span>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">Client Satisfaction</h3>
              <p className="text-gray-600 text-center">
                Our commitment to excellence ensures high client satisfaction and retention.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive IT and ITeS solutions tailored to meet your business objectives.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-primary"
              >
                <h3 className="text-xl font-semibold mb-3 text-primary">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors duration-300"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl mb-8 text-gray-200">
              Let's discuss how we can help you achieve your technology goals.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

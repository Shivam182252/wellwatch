export default function AboutPage() {
  const team = [
    {
      name: 'John Anderson',
      position: 'CEO & Founder',
      description: '15+ years of experience in IT industry leadership and strategic planning.',
    },
    {
      name: 'Sarah Mitchell',
      position: 'CTO',
      description: 'Technology visionary with expertise in cloud architecture and AI solutions.',
    },
    {
      name: 'Michael Chen',
      position: 'Head of Development',
      description: 'Full-stack expert leading our development team to deliver excellence.',
    },
    {
      name: 'Emily Rodriguez',
      position: 'Head of Operations',
      description: 'Ensuring seamless project delivery and client satisfaction.',
    },
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We constantly explore new technologies and methodologies to stay ahead of the curve.',
    },
    {
      title: 'Quality',
      description: 'Excellence is not an option but a standard in everything we deliver.',
    },
    {
      title: 'Integrity',
      description: 'We build trust through transparency, honesty, and ethical business practices.',
    },
    {
      title: 'Collaboration',
      description: 'We work closely with our clients as partners in their success journey.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Wellwatch Technologies</h1>
            <p className="text-xl text-gray-200">
              Pioneering IT Solutions Since 2013
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-6 text-center">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Founded in 2013, Wellwatch Technologies LLP emerged from a vision to bridge the gap between 
                businesses and cutting-edge technology. What started as a small team of passionate technologists 
                has grown into a leading IT and ITeS solutions provider serving clients across the globe.
              </p>
              <p>
                Over the years, we have evolved with the rapidly changing technology landscape, continuously 
                expanding our expertise and service offerings. From web development to cloud solutions, from 
                mobile applications to data analytics, we have consistently delivered innovative solutions that 
                drive business growth and digital transformation.
              </p>
              <p>
                Today, Wellwatch Technologies stands as a trusted partner for businesses of all sizes, from 
                startups to Fortune 500 companies. Our success is built on a foundation of technical excellence, 
                client-centric approach, and an unwavering commitment to quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6">Our Mission</h2>
                <p className="text-gray-700 leading-relaxed">
                  To empower businesses with innovative technology solutions that drive growth, efficiency, 
                  and competitive advantage. We strive to be the catalyst for digital transformation, helping 
                  our clients navigate the complexities of modern technology and achieve their strategic objectives.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6">Our Vision</h2>
                <p className="text-gray-700 leading-relaxed">
                  To be recognized globally as the most trusted and innovative IT solutions provider, setting 
                  industry standards for excellence, reliability, and customer satisfaction. We envision a future 
                  where technology seamlessly integrates with business operations to create unprecedented value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-primary"
              >
                <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Meet Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-white text-3xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-primary">{member.name}</h3>
                <p className="text-gray-600 font-medium mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Why Partner With Us?</h2>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Proven Track Record</h3>
                  <p className="text-gray-200">500+ successful projects delivered across various industries</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Expert Team</h3>
                  <p className="text-gray-200">Highly skilled professionals with diverse technical expertise</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Agile Methodology</h3>
                  <p className="text-gray-200">Flexible and iterative approach ensuring timely delivery</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">24/7 Support</h3>
                  <p className="text-gray-200">Round-the-clock support to keep your systems running smoothly</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

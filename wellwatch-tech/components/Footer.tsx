import React from 'react';
import Link from 'next/link';
import Logo from './Logo';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Logo size={40} />
              <div className="flex flex-col">
                <span className="text-lg font-bold">Wellwatch Technologies</span>
                <span className="text-xs">LLP</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Leading IT and ITeS solutions provider, delivering innovative technology services to businesses worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white transition-colors duration-300">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-white transition-colors duration-300">
                  Portfolio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Web Development</li>
              <li className="text-gray-300 text-sm">Mobile App Development</li>
              <li className="text-gray-300 text-sm">Cloud Solutions</li>
              <li className="text-gray-300 text-sm">IT Consulting</li>
              <li className="text-gray-300 text-sm">Digital Marketing</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Email: info@wellwatch.tech</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Tech Street, Silicon Valley, CA 94025</li>
            </ul>
            <div className="mt-4">
              <Link
                href="/career"
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                Career Opportunities
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            &copy; {currentYear} Wellwatch Technologies LLP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

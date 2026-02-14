import React from 'react';
import { FaBus, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <FaBus className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-poppins font-bold text-2xl">BusRoute Pro</h3>
                <p className="font-inter text-gray-400 text-sm">Premium Transportation</p>
              </div>
            </div>
            <p className="font-inter text-gray-400 mb-6">
              Premium transportation solutions for corporate events, group travel, and private tours. Reliable, comfortable, and professional.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-poppins font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="font-inter text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="font-inter text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#fleet" className="font-inter text-gray-400 hover:text-white transition-colors">Our Fleet</a></li>
            
            </ul>
          </div>

          {/* Services Section */}
          <div>
            <h4 className="font-poppins font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="font-inter text-gray-400">Corporate Shuttle</li>
              <li className="font-inter text-gray-400">Airport Transfers</li>
              <li className="font-inter text-gray-400">Wedding Events</li>
              <li className="font-inter text-gray-400">School Trips</li>
              <li className="font-inter text-gray-400">Private Tours</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <FaMapMarkerAlt className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="font-inter text-gray-400">
                  123 Transport Avenue<br />
                  London, UK SW1A 1AA
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="font-inter text-gray-400">+44 (0)20 7123 4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="font-inter text-gray-400">info@busroutepro.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-inter text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} BusRoute Pro. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
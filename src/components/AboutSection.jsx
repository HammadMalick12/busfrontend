import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Centered Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center space-x-3 mb-6">
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
            <span className="font-poppins font-semibold text-primary text-lg">About Us</span>
            <div className="w-16 h-1 bg-gradient-to-r from-secondary to-primary rounded-full"></div>
          </div>
          
          <h2 className="font-poppins font-bold text-5xl text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">BusRoute Pro</span>
          </h2>
          
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Since 2010, BusRoute Pro has been redefining premium transportation across the UK and Europe with 
            unmatched reliability, safety, and luxury in every journey.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="p-10">
              <h3 className="font-poppins font-bold text-3xl text-gray-900 mb-10 flex items-center">
                <div className="w-3 h-8 bg-gradient-to-b from-primary to-secondary rounded-full mr-4"></div>
                Our Vision & Mission
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h4 className="font-poppins font-semibold text-2xl text-gray-800 mb-2">Our Foundation</h4>
                  <p className="font-inter text-lg text-gray-600 leading-relaxed">
                    Founded with a passion for exceptional travel experiences, BusRoute Pro has grown from 
                    a single vehicle operation to a premier transportation service provider with a fleet of 
                    state-of-the-art buses serving corporate clients, tour groups, and private travelers.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-poppins font-semibold text-2xl text-gray-800 mb-2">Our Commitment</h4>
                  <p className="font-inter text-lg text-gray-600 leading-relaxed">
                    Our vision is to set the standard for luxury coach travel by combining modern technology 
                    with traditional hospitality, ensuring every passenger enjoys a seamless and memorable 
                    journey from start to finish.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-gray-200 text-center"
        >
          <p className="font-inter text-gray-500 italic max-w-2xl mx-auto">
            "Trusted by corporations, tour operators, and individual travelers across Europe for 
            reliable, comfortable, and professional transportation services."
          //</p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
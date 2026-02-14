import React from 'react';
import { motion } from 'framer-motion';

import {
  IoChatbubbleEllipses,
  IoCarSport,
  IoCheckmarkCircle,
  IoTime
} from 'react-icons/io5';

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: <IoChatbubbleEllipses className="w-10 h-10 text-blue-500" />,
      title: "Request Quote",
    },
    {
      number: "02",
      icon: <IoCarSport className="w-10 h-10 text-green-500" />,
      title: "Choose Vehicle",
    },
    {
      number: "03",
      icon: <IoCheckmarkCircle className="w-10 h-10 text-purple-500" />,
      title: "Confirm Trip",
    },
    {
      number: "04",
      icon: <IoTime className="w-10 h-10 text-orange-500" />,
      title: "Arrive in Style",
    }
  ];

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-4xl text-dark mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>

          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Simple process from booking to arrival
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gray-200"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-poppins font-bold text-lg z-10">
                  {step.number}
                </div>

                {/* Step Card */}
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center pt-12 relative z-0 hover:shadow-xl transition-shadow duration-300">
                  <div className="mb-6 flex justify-center">
                    {step.icon}
                  </div>

                  <h3 className="font-poppins font-bold text-xl text-gray-500 mb-3">
                    {step.title}
                  </h3>

                  <p className="font-inter text-gray-800">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
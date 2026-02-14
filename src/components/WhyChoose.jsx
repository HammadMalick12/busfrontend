import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUserFriends, FaCarSide, FaCalendarCheck, FaTags,
  FaCreditCard as FaCard, FaUserShield, FaChair, FaUserTie,
} from 'react-icons/fa';

const WhyChooseSection = () => {
  const features = [
    {
      icon: <FaUserFriends className="w-10 h-10 text-blue-500" />,
      title: "Local, Friendly & Reliable",
      description: "Approachable and dependable service you can trust. We know the roads like no other."
    },
    {
      icon: <FaCarSide className="w-10 h-10 text-green-500" />,
      title: "Safe & Comfortable",
      description: "Maintained to the highest standards. Clean, well-kept vehicles for your absolute comfort."
    },
    {
      icon: <FaCalendarCheck className="w-10 h-10 text-purple-500" />,
      title: "On Time & Hassle Free",
      description: "Punctual service and smooth trips. We value your time as much as you do."
    },
    {
      icon: <FaTags className="w-10 h-10 text-red-500" />,
      title: "Competitive Prices",
      description: "Affordable luxury travel pricing. Premium service without premium prices."
    },
    {
      icon: <FaCard className="w-10 h-10 text-indigo-500" />,
      title: "All Cards Accepted",
      description: "Flexible payment options. We accept all major credit cards for your convenience."
    },
    {
      icon: <FaUserShield className="w-10 h-10 text-yellow-500" />,
      title: "Safety First",
      description: "Seatbelts in all vehicles. Your safety is our non-negotiable priority on every mile."
    },
    {
      icon: <FaChair className="w-10 h-10 text-pink-500" />,
      title: "Standard & Executive",
      description: "Toilets, DVD players, and reclining seats available. Choose the tier that fits your needs."
    },
    {
      icon: <FaUserTie className="w-10 h-10 text-teal-500" />,
      title: "Experienced Drivers",
      description: "Professional, licensed drivers with years of experience and excellent customer service skills."
    }
  ];

  return (
    <section className="py-20 bg-white">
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
              Why Choose BusRoute Pro
            </span>
          </h2>

          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference with our premium transportation services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-light p-6 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-4">
                {feature.icon}
              </div>

              <h3 className="font-poppins font-semibold text-lg text-dark mb-3">
                {feature.title}
              </h3>

              <p className="font-inter text-gray-600 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;
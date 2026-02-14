import React from 'react';
import { motion } from 'framer-motion';
import {
  FaPlane, FaHome, FaHotel, FaSchool,
  FaCalendarAlt, FaUsers, FaBus,
  FaMapMarkerAlt, FaBuilding, FaCar
} from 'react-icons/fa';

const ServicesSection = () => {
  const services = [
    {
      icon: <FaPlane className="w-8 h-8" />,
      title: "Airport Transfers",
      description: "Timely airport pickups and drop-offs",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaHome className="w-8 h-8" />,
      title: "Family Trips",
      description: "Comfortable travel for family vacations",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaHotel className="w-8 h-8" />,
      title: "Hotel Shuttles",
      description: "Regular shuttle services for hotels",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaSchool className="w-8 h-8" />,
      title: "School Trips",
      description: "Safe transportation for students",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: <FaCalendarAlt className="w-8 h-8" />,
      title: "Event Transfers",
      description: "Transport for weddings, concerts, sports",
      gradient: "from-red-500 to-rose-500"
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Group Tours",
      description: "Customized tours for groups",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      icon: <FaBus className="w-8 h-8" />,
      title: "Local Sports Teams",
      description: "Team transportation services",
      gradient: "from-teal-500 to-green-500"
    },
    {
      icon: <FaMapMarkerAlt className="w-8 h-8" />,
      title: "Regional Travel",
      description: "Inter-city bus services",
      gradient: "from-orange-500 to-amber-500"
    },
    {
      icon: <FaBuilding className="w-8 h-8" />,
      title: "Corporate Events",
      description: "Business meeting transportation",
      gradient: "from-gray-600 to-gray-800"
    },
    {
      icon: <FaCar className="w-8 h-8" />,
      title: "Private Tours",
      description: "Personalized tour experiences",
      gradient: "from-cyan-500 to-blue-500"
    },
  ];

  return (
    <section id="services" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-poppins font-bold text-4xl text-dark mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>

          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive transportation solutions for all your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <div className={`bg-gradient-to-r ${service.gradient} p-3 rounded-xl inline-block mb-4`}>
                <div className="text-white">
                  {service.icon}
                </div>
              </div>
              <h3 className="font-poppins font-semibold text-lg text-dark mb-2">
                {service.title}
              </h3>
              <p className="font-inter text-gray-600 text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
import React from 'react';
import { motion } from 'framer-motion';
import { FaWifi, FaSnowflake, FaTv, FaToilet, FaCouch, FaPlug, FaCar, FaShieldAlt } from 'react-icons/fa';

const FleetSection = () => {
  const fleet = [
    {
      image: "/9Seater.jpg",
      title: "Luxury Minivan",
      capacity: "9 Seater",
      features: ["Air Conditioning", "Reclining Seats", "Entertainment System", "Bluetooth Audio"],
      badge: "Popular"
    },
    {
      image: "/12Seater.jpg",
      title: "Executive Van",
      capacity: "12 Seater",
      features: ["WiFi", "Power Outlets", "Premium Sound", "Climate Control"],
      badge: "Executive"
    },
    {
      image: "/16Seater.jpg",
      title: "Mini Coach",
      capacity: "16 Seater",
      features: ["Overhead Storage", "Reading Lights", "PA System", "Refreshment Area"],
      badge: "Versatile"
    },
    {
      image: "/30Seater.jpg",
      title: "Standard Coach",
      capacity: "30 Seater",
      features: ["Reclining Seats", "Individual Vents", "Storage Space", "Safety Belts"],
      badge: "Economical"
    },
    {
      image: "/50Seater.jpg",
      title: "Premium Coach",
      capacity: "50 Seater",
      features: ["Toilet Facility", "Entertainment System", "WiFi", "Power Outlets"],
      badge: "Premium"
    },
    {
      image: "/70Seater.jpg",
      title: "Double Decker Coach",
      capacity: "70 Seater",
      features: ["Restroom", "Meal Service", "Premium Sound", "Panoramic Windows"],
      badge: "Maximum"
    }
  ];

  return (
    <section id="fleet" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins font-bold text-4xl text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Our Premium Fleet
            </span>
          </h2>

          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our wide range of vehicles, designed to accommodate groups of all sizes with maximum comfort
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fleet.map((bus, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={bus.image}
                  alt={bus.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    {bus.capacity}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-poppins font-bold text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {bus.title}
                  </h3>
                </div>

                <div className="mb-6">
                  <h4 className="font-inter font-semibold text-gray-700 mb-3 flex items-center">
                    <FaCouch className="w-4 h-4 mr-2 text-primary" />
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {bus.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                        <span className="font-inter text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-center text-white shadow-xl"
        >
          <div className="flex flex-col items-center">
            <FaShieldAlt className="w-12 h-12 mb-4 text-white/90" />
            <h3 className="font-poppins font-bold text-3xl mb-2">
              All Vehicles Include Standard Features
            </h3>
            <p className="font-inter text-lg mb-6 max-w-2xl opacity-90">
              Every vehicle in our fleet comes equipped with essential amenities for your comfort and safety
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FleetSection;

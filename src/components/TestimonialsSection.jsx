import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight,
  FaRoute, FaSmile, FaClock, FaPhoneAlt,
} from 'react-icons/fa';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Corporate Event Planner",
      company: "Tech Solutions Inc.",
      rating: 5,
      comment: "BusRoute Pro handled our annual conference transportation flawlessly. Professional drivers and comfortable buses made the experience exceptional.",
      image: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      name: "Michael Chen",
      role: "School Principal",
      company: "Greenwood Academy",
      rating: 5,
      comment: "Our school trips have never been smoother. The safety standards and punctuality are outstanding. Highly recommended!",
      image: "https://randomuser.me/api/portraits/men/54.jpg"
    },
    {
      name: "Emily Rodriguez",
      role: "Wedding Planner",
      company: "Elegant Events",
      rating: 5,
      comment: "They transported our wedding guests with grace and professionalism. The luxury coaches added elegance to our special day.",
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      name: "David Wilson",
      role: "Sports Team Manager",
      company: "City United FC",
      rating: 5,
      comment: "Reliable transportation for our away games. The buses are always clean and the drivers are courteous and professional.",
      image: "https://randomuser.me/api/portraits/men/75.jpg"
    }
  ];

  const stats = [
    {
      icon: <FaRoute className="w-10 h-10 text-primary" />,
      value: "1000+",
      label: "Trips Completed",
      color: "text-primary"
    },
    {
      icon: <FaSmile className="w-10 h-10 text-green-600" />,
      value: "98%",
      label: "Customer Satisfaction",
      color: "text-green-600"
    },
    {
      icon: <FaClock className="w-10 h-10 text-blue-600" />,
      value: "99%",
      label: "On-Time Rate",
      color: "text-blue-600"
    },
    {
      icon: <FaPhoneAlt className="w-10 h-10 text-purple-600" />,
      value: "24/7",
      label: "Support Available",
      color: "text-purple-600"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-20 bg-gray-50">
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
              What Our Clients Say
            </span>
          </h2>

          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by businesses, schools, and families across the country
          </p>
        </motion.div>

        <div className="relative">
          {/* Carousel Container */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-8 md:p-10 max-w-4xl mx-auto border border-gray-100"
          >
            <FaQuoteLeft className="w-10 h-10 text-gray-300 mb-6" />

            <p className="font-inter text-lg text-gray-700 mb-8 leading-relaxed">
              "{testimonials[currentIndex].comment}"
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
                />
                <div>
                  <h4 className="font-poppins font-semibold text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="font-inter text-gray-600 text-sm">
                    {testimonials[currentIndex].role}
                  </p>
                  <p className="font-inter text-xs text-gray-500">
                    {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <FaStar key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center space-x-6 mt-10">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-primary"
            >
              <FaChevronLeft className="w-4 h-4 text-gray-600" />
            </button>

            {/* Indicators */}
            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? 'bg-primary' : 'bg-gray-300'
                    }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-primary"
            >
              <FaChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-center mb-3">
                {stat.icon}
              </div>
              <div className={`font-poppins font-bold text-3xl ${stat.color} mb-1 text-center`}>
                {stat.value}
              </div>
              <div className="font-inter text-sm text-gray-600 text-center font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
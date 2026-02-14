import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from 'react-icons/fa';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I book a vehicle?",
      answer: "Booking with BusRoute Pro is simple. To set up your transport, you can call us, e-mail, or use our online booking form available on our website."
    },
    {
      question: "Do you provide airport transfer services?",
      answer: "Yes, we offer comprehensive airport transfer services for all major airports. Our services include meet-and-greet, luggage assistance, and timely transfers."
    },
    {
      question: "Can I book a minibus or coach for long-distance travel?",
      answer: "Absolutely! We specialize in long-distance travel with comfortable coaches equipped for extended journeys. Our services should be booked two months in advance to ensure availability."
    },
    {
      question: "Do all vehicles come with a driver in the UK?",
      answer: "Yes, all our vehicles come with professional, licensed drivers. We offer services for all kinds of events including weddings, corporate events, and family trips."
    },
    {
      question: "How much does a minibus hire cost in the UK?",
      answer: "Our minibus hire services include seating options like 9, 12, 16, 30, 50 and 70 seats to accommodate small to medium-sized groups. Prices vary based on distance, duration, and specific requirements."
    },
    {
      question: "What amenities are included in your buses?",
      answer: "Our minibus hire amenities include reclining seats, air conditioning, WiFi, ample luggage space, and entertainment systems in premium vehicles."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <FaQuestionCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-poppins font-bold text-4xl text-dark mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h2>

          <p className="font-inter text-xl text-gray-600">
            Find answers to common questions about our services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-primary/30 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-poppins font-semibold text-lg text-dark">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <FaChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <FaChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6"
                >
                  <p className="font-inter text-gray-600">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white text-center"
        >
          <h3 className="font-poppins font-bold text-2xl mb-4">
            Still have questions?
          </h3>
          <p className="font-inter text-lg mb-6">
            Our team is ready to help you with any queries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Contact Support
            </button>
            <button className="bg-transparent border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Call Now: +1 (555) 123-4567
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
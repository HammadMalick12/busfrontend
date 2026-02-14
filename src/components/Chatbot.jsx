import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaQuestionCircle, FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedQuestions, setExpandedQuestions] = useState({});

  const faqs = [
    {
      question: "What bus types are available?",
      answer: "We offer Standard (AC, reclining seats), Premium (extra legroom, Wi-Fi), and Luxury (business class) buses."
    },
    {
      question: "How do I book a trip?",
      answer: "1. Select route and dates\n2. Choose number of passengers\n3. Fill passenger details\n4. Review and confirm booking\n5. Receive Confirmation via email"
    },
    {
      question: "Can I cancel or modify my booking?",
      answer: "Yes! Free cancellation upto 24 hours before departure. Date changes allowed 48 hours before travel. Contact support for assistance."
    },
    {
      question: "How is fare calculated?",
      answer: "Fare = Base fare × Passengers + Taxes. Base fare depends on route distance and bus type selected. All prices are displayed before booking."
    }
  ];

  const toggleQuestion = (index) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <>
      {/* Chatbot Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-primary shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
      >
        <FaQuestionCircle className="w-6 h-6 text-white" />
      </button>

      {/* Chatbot Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Chatbot Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-20 right-6 z-50 w-full max-w-sm bg-white rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-poppins font-bold text-lg text-white">Help Center</h3>
                  <p className="font-inter text-white/90 text-sm">Frequently asked questions</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* FAQ Content */}
            <div className="p-4 max-h-80 overflow-y-auto">
              {faqs.map((faq, index) => (
                <div key={index} className="mb-3 last:mb-0">
                  <button
                    onClick={() => toggleQuestion(index)}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-inter font-semibold text-dark">
                        {faq.question}
                      </h4>
                      {expandedQuestions[index] ? (
                        <FaChevronUp className="w-4 h-4 text-gray-500" />
                      ) : (
                        <FaChevronDown className="w-4 h-4 text-gray-500" />
                      )}
                    </div>
                    
                    {expandedQuestions[index] && (
                      <p className="font-inter text-gray-600 mt-2 text-sm whitespace-pre-line">
                        {faq.answer}
                      </p>
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t p-3 bg-gray-50">
              <p className="font-inter text-center text-sm text-gray-600">
                Need more help? Call <span className="font-semibold text-primary">1-800-BUS-HELP</span>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
};

export default Chatbot;
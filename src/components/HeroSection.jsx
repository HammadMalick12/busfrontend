import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import BookingForm from './BookingForm';
import { FaArrowDown, FaBars, FaTimes ,  FaBus} from 'react-icons/fa';
import { FiPhone } from 'react-icons/fi'
const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  // ADDED (required for header)
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // ADDED (required for nav rendering)
  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "fleet", label: "Our Fleet" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    setLoaded(true);
  }, []);

  // Function to scroll to footer
  const scrollToFooter = (e) => {
    if (e && e.preventDefault) e.preventDefault(); // <-- safe check
    const footer = document.querySelector('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "BusRoute Pro - Home",
            "description": "Premium bus booking service for all your travel needs",
            "publisher": {
              "@type": "Organization",
              "name": "BusRoute Pro"
            }
          })}
        </script>
      </Helmet>

      {/* Header */}
      <header className="fixed w-full z-50 backdrop-blur-lg bg-dark/80 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">

            {/* Brand */}
            <div className="flex items-center gap-3">
              <FaBus className="w-8 h-8 text-white/90 opacity-90" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white/90">
                  BusRoute Pro
                </h1>
                <p className="text-xs text-white/90">
                  Premium Transportation
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              {navItems.map((item) => (
                <motion.a
                  key={item.id}
                  href={item.id === "contact" ? "#footer" : `#${item.id}`}
                  onClick={(e) => {
                    if (item.id === "contact") {
                      e.preventDefault();
                      scrollToFooter();
                      setActive(item.id);
                    } else {
                      setActive(item.id);
                    }
                  }}
                  whileHover={{ scale: 1.05 }}
                  className={`px-5 py-2 rounded-full text-2*l font-medium transition-all text-white/90
        ${active === item.id
                      ? "bg-darkBlueLight text-white shadow-lg"
                      : "bg-dark/10 text-white/90 hover:bg-darkBlueLight hover:text-white"
                    }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>


            {/* Phone */}
            <div className="hidden sm:flex items-center px-4 py-2 bg-dark/10 text-white/90 text-lg font-bold shadow-lg">
              <FiPhone className="w-5 h-5 mr-2 text-white/90" />
              +1 (555) 123-4567
            </div>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-smokeWhite text-xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 rounded-1xl bg-dark/text-white/90"
            >
              {navItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    if (item.id === "contact") {
                      scrollToFooter();
                      setActive(item.id);
                      setMenuOpen(false);
                    } else {
                      setActive(item.id);
                      setMenuOpen(false);
                    }
                  }}
                  className="block px-6 py-3 text-sm font-medium text-white/90"
                >
                  {item.label}
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </header>{/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="/UkBus.jpg"
            alt="Modern luxury bus traveling on highway"
            className="w-full h-full object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center min-h-[80vh] pt-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
              transition={{ duration: 0.6 }}
              className="text-white text-center max-w-4xl"
            >
              <h1 className="font-poppins font-bold text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 leading-tight">
                Premium Bus Travel
                <span className="block text-accent">Made Simple</span>
              </h1>

              <p className="font-inter text-lg sm:text-xl text-gray-100 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
                Experience luxury travel with our modern fleet, professional drivers, and unmatched customer service. Book your journey with confidence.
              </p>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-8 sm:mt-12"
              >
                <FaArrowDown className="w-6 h-6 sm:w-8 sm:h-8 text-white/80 mx-auto" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="relative bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 sm:w-64 sm:h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 sm:w-64 sm:h-64 bg-accent/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-8 border border-gray-100"
          >
            <div className="mb-6">
              <h3
                className="font-poppins font-bold text-xl sm:text-2xl text-center
               bg-gradient-to-r from-sky-500 to-blue-600
               bg-clip-text text-transparent"
              >
                Quick & Easy Booking
              </h3>
            </div>


            <BookingForm />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;

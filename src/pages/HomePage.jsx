import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import FleetSection from '../components/FleetSection';
import HowItWorksSection from '../components/HowItWorks';
import WhyChooseSection from '../components/WhyChoose';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/Qa';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import SEO from '../components/SEO';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <SEO 
        title="BusRoute Pro | Premium Transportation Services"
        description="Premium bus transportation for corporate events, group travel, airport transfers, and private tours. Modern fleet, professional drivers, 24/7 support."
        keywords="bus rental, corporate transportation, group travel, airport transfers, wedding transportation, school trips, private tours, UK bus hire"
      />
      
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <FleetSection />
        <HowItWorksSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      
      <Footer />
      <Chatbot />
    </div>
  );
};

export default HomePage;
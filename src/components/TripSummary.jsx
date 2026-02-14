import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaSuitcase, FaInfoCircle, FaRoute, FaCalendarAlt, FaClock } from 'react-icons/fa';

const TripSummary = ({ onContinue }) => {
  const location = useLocation();
  const [bookingData, setBookingData] = useState(null);
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bags: 0,
    additionalInfo: ''
  });

  useEffect(() => {
    const data = location.state?.bookingData || 
                 JSON.parse(localStorage.getItem('bookingData'));
    if (data) {
      setBookingData(data);
      calculateTripDetails(data);
    }
  }, [location]);

  const [tripDetails, setTripDetails] = useState({
    distance: 'Calculating...',
    duration: 'Calculating...',
    baseFare: 'Calculating...',
    tax: 'Calculating...',
    totalFare: 'Calculating...'
  });

  const calculateTripDetails = (data) => {
    setTimeout(() => {
      const distance = Math.floor(Math.random() * 500) + 100;
      const duration = `${Math.floor(distance / 60)}h ${distance % 60}m`;
      const baseFare = distance * 1.5;
      const passengerFare = baseFare * data.passengers;
      const tax = passengerFare * 0.08;
      const totalFare = data.tripType === 'two-way' 
        ? (passengerFare + tax) * 2 
        : passengerFare + tax;

      setTripDetails({
        distance: `${distance} miles`,
        duration,
        baseFare: `$${passengerFare.toFixed(2)}`,
        tax: `$${tax.toFixed(2)}`,
        totalFare: `$${totalFare.toFixed(2)}`
      });
    }, 300);
  };

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const completeBooking = {
      ...bookingData,
      ...personalInfo,
      ...tripDetails,
      bookingId: `BUS${Date.now().toString().slice(-8)}`
    };
    
    if (onContinue) onContinue(completeBooking);
  };

  if (!bookingData) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Loading booking details...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Trip Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card border border-gray-200"
      >
        <h2 className="font-poppins font-bold text-2xl text-dark mb-6 pb-4 border-b">
          Trip Summary
        </h2>
        
        <div className="space-y-4">
          {/* Route Info */}
          <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
            <FaRoute className="w-6 h-6 text-primary" />
            <div>
              <p className="font-inter text-sm text-gray-600">Route</p>
              <p className="font-poppins font-semibold text-lg">
                {bookingData.from} → {bookingData.to}
              </p>
            </div>
          </div>

          {/* Trip Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-inter text-sm text-gray-600">Trip Type</p>
              <p className="font-poppins font-semibold text-lg capitalize">
                {bookingData.tripType.replace('-', ' ')}
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-inter text-sm text-gray-600">Passengers</p>
              <p className="font-poppins font-semibold text-lg">
                {bookingData.passengers} {bookingData.passengers === 1 ? 'person' : 'people'}
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-inter text-sm text-gray-600">Distance</p>
              <p className="font-poppins font-semibold text-lg">{tripDetails.distance}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-inter text-sm text-gray-600">Duration</p>
              <p className="font-poppins font-semibold text-lg">{tripDetails.duration}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-inter text-sm text-gray-600">Base Fare</p>
              <p className="font-poppins font-semibold text-lg">{tripDetails.baseFare}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-inter text-sm text-gray-600">Tax & Fees</p>
              <p className="font-poppins font-semibold text-lg">{tripDetails.tax}</p>
            </div>
          </div>

          {/* Total Fare */}
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-inter text-sm text-gray-600">Total Fare</p>
                <p className="font-poppins font-bold text-2xl text-primary">
                  {tripDetails.totalFare}
                </p>
              </div>
              <div className="text-right">
                <p className="font-inter text-sm text-gray-600">Includes all taxes</p>
                <p className="font-inter text-xs text-gray-500">Free cancellation upto 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Personal Information Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit}
        className="card border border-gray-200"
      >
        <h2 className="font-poppins font-bold text-2xl text-dark mb-6 pb-4 border-b">
          Passenger Details
        </h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block font-inter font-medium text-dark text-sm flex items-center space-x-2">
                <FaUser className="w-4 h-4 text-gray-400" />
                <span>First Name *</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={personalInfo.firstName}
                onChange={handlePersonalInfoChange}
                className="input-field"
                required
                placeholder="Enter first name"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-inter font-medium text-dark text-sm flex items-center space-x-2">
                <FaUser className="w-4 h-4 text-gray-400" />
                <span>Last Name *</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={personalInfo.lastName}
                onChange={handlePersonalInfoChange}
                className="input-field"
                required
                placeholder="Enter last name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block font-inter font-medium text-dark text-sm flex items-center space-x-2">
                <FaEnvelope className="w-4 h-4 text-gray-400" />
                <span>Email Address *</span>
              </label>
              <input
                type="email"
                name="email"
                value={personalInfo.email}
                onChange={handlePersonalInfoChange}
                className="input-field"
                required
                placeholder="Enter email address"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-inter font-medium text-dark text-sm flex items-center space-x-2">
                <FaPhone className="w-4 h-4 text-gray-400" />
                <span>Phone Number *</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={personalInfo.phone}
                onChange={handlePersonalInfoChange}
                className="input-field"
                required
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-inter font-medium text-dark text-sm flex items-center space-x-2">
              <FaSuitcase className="w-4 h-4 text-gray-400" />
              <span>Luggage (Optional)</span>
            </label>
            <select
              name="bags"
              value={personalInfo.bags}
              onChange={handlePersonalInfoChange}
              className="input-field"
            >
              <option value="0">No luggage</option>
              <option value="1">1 small bag</option>
              <option value="2">2 bags</option>
              <option value="3">3 bags</option>
              <option value="4">4 bags</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block font-inter font-medium text-dark text-sm flex items-center space-x-2">
              <FaInfoCircle className="w-4 h-4 text-gray-400" />
              <span>Special Requirements (Optional)</span>
            </label>
            <textarea
              name="additionalInfo"
              value={personalInfo.additionalInfo}
              onChange={handlePersonalInfoChange}
              className="input-field min-h-[100px]"
              placeholder="Any special requirements or accessibility needs..."
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-6 border-t">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-primary flex-1 py-3"
          >
            <span className="flex items-center justify-center space-x-2">
              <span>Confirm Booking</span>
            </span>
          </motion.button>
          
          <button
            type="button"
            onClick={() => window.history.back()}
            className="btn-secondary flex-1 py-3"
          >
            Edit Details
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default TripSummary;
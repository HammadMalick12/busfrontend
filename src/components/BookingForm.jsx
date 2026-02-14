import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaCalendar, FaClock, FaUsers, FaMapMarkerAlt, FaExchangeAlt } from 'react-icons/fa';

const BookingForm = () => {
  const [tripType, setTripType] = useState('one-way');
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    passengers: '',
    pickUpDate: '',
    pickUpTime: '',
    returnDate: '',
    returnTime: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const formattedDate = tomorrow.toISOString().split('T')[0];

    setFormData(prev => ({
      ...prev,
      pickUpDate: formattedDate,
      pickUpTime: '09:00'
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSwapCities = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  
  // Format data for backend (YYYY-MM-DD)
  const formattedData = {
    ...formData,
    pickUpDate: formData.pickUpDate,  
    returnDate: formData.returnDate,  
    tripType: tripType
  };

  // Store in localStorage
  localStorage.setItem('bookingData', JSON.stringify(formattedData));

  // Navigate
  navigate('/booking', {
    state: { bookingData: formattedData }
  });
};
  // Custom styles for form elements
  const inputFieldClass = "w-full px-4 py-3 bg-white border border-gray-300 rounded-xl font-inter text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-300 hover:border-primary/50";
  const btnPrimaryClass = "bg-gradient-to-r from-primary to-primary/90 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:from-primary/90 hover:to-primary focus:outline-none focus:ring-2 focus:ring-primary/50 w-1/2 py-4 text-lg";
  const labelClass = "block font-roboto font-bold text-dark text-sm"; // Updated for bold Roboto

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Trip Type Selection */}
      <div className="flex space-x-2 justify-center">
        {['one-way', 'two-way'].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setTripType(type)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 flex-1 max-w-xs ${tripType === type
              ? 'bg-primary text-white shadow-md'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            {type === 'one-way' ? 'One Way' : 'Round Trip'}
          </button>
        ))}
      </div>

      {/* Route Selection with Swap Button */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 space-y-2">
          <label className={labelClass}>
            From City
          </label>
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              name="from"
              value={formData.from}
              onChange={handleChange}
              className={`${inputFieldClass} pl-10`}
              placeholder="Enter departure city"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-center lg:justify-center">
          <button
            type="button"
            onClick={handleSwapCities}
            className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors border border-gray-300 hover:border-primary/50"
            title="Swap cities"
          >
            <FaExchangeAlt className="w-5 h-5 text-gray-600 hover:text-primary" />
          </button>
        </div>

        <div className="lg:col-span-2 space-y-2">
          <label className={labelClass}>
            To City
          </label>
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              name="to"
              value={formData.to}
              onChange={handleChange}
              className={`${inputFieldClass} pl-10`}
              placeholder="Enter arrival city"
              required
            />
          </div>
        </div>
      </div>

      {/* Date, Time & Passengers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className={labelClass}>
            Travel Date
          </label>
          <div className="relative">
            <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="date"
              name="pickUpDate"
              value={formData.pickUpDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className={`${inputFieldClass} pl-10`}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClass}>
            Preferred Time
          </label>
          <div className="relative">
            <FaClock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="time"
              name="pickUpTime"
              value={formData.pickUpTime}
              onChange={handleChange}
              className={`${inputFieldClass} pl-10`}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClass}>
            Passengers
          </label>
          <div className="relative">
            <FaUsers className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="number"
              name="passengers"
              value={formData.passengers}
              onChange={handleChange}
              min="1"
              max="100"
              className={`${inputFieldClass} pl-10`}
              placeholder="Number of passengers"
              required
            />
          </div>
        </div>

        {/* Return Date (only for two-way) */}
        <div className="space-y-2">
          <label className={labelClass}>
            Return Date
          </label>
          <div className="relative">
            <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              min={formData.pickUpDate || new Date().toISOString().split('T')[0]}
              className={`${inputFieldClass} pl-10`}
              required={tripType === 'two-way'}
              disabled={tripType !== 'two-way'}
              placeholder={tripType === 'two-way' ? '' : 'Select for round trip'}
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className={`${btnPrimaryClass} px-3 py-2 w-48`} // smaller horizontal padding
        >
          <span className="font-semibold">Get A Quote</span>
        </motion.button>
      </div>

    </form>
  );
};

export default BookingForm;

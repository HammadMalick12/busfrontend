import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCalendar, FaUsers, FaMapMarkerAlt, FaRoute, FaArrowLeft, FaSuitcase, FaUser, FaPhone, FaEnvelope, FaInfoCircle } from 'react-icons/fa';
import { BsArrowLeftRight } from 'react-icons/bs';
import Footer from '../components/Footer';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    lastName: '',
    phoneCode: '+44',
    phoneNumber: '',
    email: '',
    smallSuitcases: 0,
    largeSuitcases: 0,
    additionalInfo: ''
  });
  const [distance] = useState('180.32');

  useEffect(() => {
    // Get booking data from navigation state
    const data = location.state?.bookingData;
    if (!data) {
      navigate('/');
      return;
    }
    setBookingData(data);
  }, [location, navigate]);

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSuitcaseChange = (type, increment) => {
    setPersonalInfo(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + (increment ? 1 : -1))
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Combine all data
    const completeBookingData = {
      ...bookingData,
      personalInfo,
      distance: parseFloat(distance),
      bookingId: `BUS-${Date.now().toString().slice(-6)}`
    };

    console.log('%c📋 Complete Booking Data:', 'color: #4CAF50; font-weight: bold; font-size: 14px;', completeBookingData);
    console.log('%c📍 From:', 'color: #2196F3;', bookingData.from);
    console.log('%c🎯 To:', 'color: #FF5722;', bookingData.to);
    console.log('%c👥 Passengers:', 'color: #FF9800;', bookingData.passengers);
    console.log('%c📅 Departure:', 'color: #9C27B0;', `${bookingData.pickUpDate} at ${bookingData.pickUpTime}`);
    console.log('%c🛄 Small Suitcases:', 'color: #00BCD4;', personalInfo.smallSuitcases);
    console.log('%c🧳 Large Suitcases:', 'color: #8BC34A;', personalInfo.largeSuitcases);

    alert('Booking submitted successfully! Check console for colorful details.');
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          <p className="mt-6 text-gray-700 text-lg font-roboto">Loading booking details...</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg transition-all font-roboto font-semibold"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-roboto">
      {/* Header with Back Button */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-700 hover:text-blue-700 transition-all duration-300 group"
          >
            <FaArrowLeft className="mr-3 text-lg group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-lg">Back</span>
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Page Title with Gradient */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-block px-6 py-4 rounded-2xl
                  bg-gradient-to-r from-gray-200 via-white to-gray-100 shadow-sm">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold
                   bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800
                   bg-clip-text text-transparent">
              Complete Your Booking
            </h1>

            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base lg:text-base mt-2">
              Review your trip details and provide personal information for confirmation
            </p>
          </div>
        </motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Left Column - Trip Information */}
          <div className="lg:col-span-2 space-y-8 lg:space-y-10">
            {/* Trip Information Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-200"
            >
              <div className="flex items-center mb-6 sm:mb-8">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mr-4">
                  <FaRoute className="text-white text-xl sm:text-2xl" />
                </div>
                <h2 className="text-sm font-bold text-gray-800">
                  Trip Information
                </h2>
              </div>

              {/* Route Details */}
              <div className="mb-8 sm:mb-10 p-5 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
                  <div className="flex-1 w-full">
                    <div className="flex items-center mb-3">
                      <div className="p-2 bg-gradient-to-r from-green-400 to-green-500 rounded-lg mr-3">
                        <FaMapMarkerAlt className="text-white" />
                      </div>
                      <span className="font-bold text-gray-700 text-sm">From</span>
                    </div>
                    <p className="text-base font-medium text-gray-800 pl-4 bg-white p-4 rounded-xl border-2 border-green-100 shadow-sm">
                      {bookingData.from || 'Airport Way, Luton LU2 9LY, UK'}
                    </p>
                  </div>

                  <div className="flex flex-col items-center my-4 lg:my-0">
                    <div className="p-3 bg-gray-200 rounded-full">
                      <BsArrowLeftRight className="text-gray-700 text-xl sm:text-2xl" />
                    </div>

                    <div className="mt-3">
                      <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full text-sm font-bold">
                        {distance} Miles
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 w-full">
                    <div className="flex items-center mb-3">
                      <div className="p-2 bg-gradient-to-r from-red-400 to-red-500 rounded-lg mr-3">
                        <FaMapMarkerAlt className="text-white" />
                      </div>
                      <span className="font-bold text-gray-700 text-sm">To</span>
                    </div>
                    <p className="text-base font-medium text-gray-800 pl-4 bg-white p-4 rounded-xl border-2 border-red-100 shadow-sm">
                      {bookingData.to || 'New Street station, Station St, Birmingham B2 4QA, UK'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Trip Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {/* Trip Type */}
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-5 sm:p-6 border-2 border-blue-300">
                  <div className="flex items-center mb-3">
                    <FaRoute className="text-blue-700 mr-3 text-xl" />
                    <span className="font-bold text-gray-800 text-lg">Trip Type</span>
                  </div>
                  <p className="text-base font-bold text-gray-800 text-center">
                    Type: {bookingData.tripType === 'two-way' ? 'Round Trip' : 'One Way'}
                  </p>

                </div>

                {/* Departure */}
                <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl p-5 sm:p-6 border-2 border-green-300">
                  <div className="flex items-center mb-3">
                    <FaCalendar className="text-green-700 mr-3 text-xl" />
                    <span className="font-bold text-gray-800 text-lg">Departure</span>
                  </div>

                  <p className="text-base font-bold text-gray-800 text-center">
                    Date: {formatDate(bookingData.pickUpDate)}
                  </p>

                  <p className="text-base font-semibold text-gray-800 mt-2 text-center">
                    Time: {formatTime(bookingData.pickUpTime)}
                  </p>
                </div>


                {/* Passengers */}
                <div className="bg-gradient-to-br from-amber-100 to-orange-200 rounded-2xl p-5 sm:p-6 border-2 border-amber-300">
                  <div className="flex items-center mb-3">
                    <FaUsers className="text-amber-700 mr-3 text-xl" />
                    <span className="font-bold text-gray-800 text-lg">Passengers</span>
                  </div>
                  <p className="text-base font-semibold text-gray-800 text-center">
                    Total Passengers: {bookingData.passengers}
                  </p>

                </div>

                {/* Return (if two-way) */}
                {bookingData.tripType === 'two-way' && bookingData.returnDate && (
                  <div className="bg-gradient-to-br from-purple-100 to-violet-200 rounded-2xl p-5 sm:p-6 border-2 border-purple-300 sm:col-span-2 lg:col-span-3">
                    <div className="flex items-center mb-3">
                      <FaCalendar className="text-purple-700 mr-3 text-xl" />
                      <span className="font-bold text-gray-800 text-lg">Return Journey</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xl font-bold text-gray-800">
                          Date: {formatDate(bookingData.returnDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xl font-bold text-purple-700">
                          Time: {formatTime(bookingData.returnTime)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Personal Information Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-200"
            >
              <div className="flex items-center mb-6 sm:mb-8">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl mr-4">
                  <FaUser className="text-white text-xl sm:text-2xl" />
                </div>
                <h2 className="text base font-bold text-gray-800">
                  Personal Information
                </h2>
              </div>

              <p className="text-gray-600 mb-8 text-base bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200">
                Please complete the below information. It is necessary for journey confirmation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <label className="block font-bold text-gray-800 mb-3 text-base">First Name</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-100 to-blue-200 p-2 rounded-lg">
                        <FaUser className="text-blue-700" />
                      </div>
                      <input
                        type="text"
                        name="firstName"
                        value={personalInfo.firstName}
                        onChange={handlePersonalInfoChange}
                        className="w-full pl-16 pr-4 py-4 bg-gray-50 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all text-base hover:border-blue-400"
                        placeholder="Enter First Name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-3 text-base">Last Name</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-100 to-blue-200 p-2 rounded-lg">
                        <FaUser className="text-blue-700" />
                      </div>
                      <input
                        type="text"
                        name="lastName"
                        value={personalInfo.lastName}
                        onChange={handlePersonalInfoChange}
                        className="w-full pl-16 pr-4 py-4 bg-gray-50 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all text-base hover:border-blue-400"
                        placeholder="Enter Last Name"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <label className="block font-bold text-gray-800 mb-3 text-base">Telephone</label>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <div className="relative flex-1">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-100 to-green-200 p-2 rounded-lg">
                          <FaPhone className="text-green-700" />
                        </div>
                        <select
                          name="phoneCode"
                          value={personalInfo.phoneCode}
                          onChange={handlePersonalInfoChange}
                          className="w-full pl-16 pr-4 py-4 bg-gray-50 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 text-base"
                        >
                          <option value="+44">+44 United Kingdom</option>
                          <option value="+1">+1 United States</option>
                          <option value="+91">+91 India</option>
                          <option value="+61">+61 Australia</option>
                          <option value="+49">+49 Germany</option>
                          <option value="+33">+33 France</option>
                          <option value="+81">+81 Japan</option>
                          <option value="+86">+86 China</option>
                          <option value="+7">+7 Russia</option>
                          <option value="+55">+55 Brazil</option>
                        </select>
                      </div>
                      <div className="flex-2">
                        <input
                          type="tel"
                          name="phoneNumber"
                          value={personalInfo.phoneNumber}
                          onChange={handlePersonalInfoChange}
                          className="w-full px-4 py-4 bg-gray-50 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 text-base"
                          placeholder="e.g., 7123456789"
                          required
                          pattern="[0-9]{10,11}"
                          title="Enter 10-11 digit phone number without country code"
                        />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2 ml-1">
                      UK numbers: e.g. 7123456789
                    </p>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-3 text-base">Email</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-100 to-purple-200 p-2 rounded-lg">
                        <FaEnvelope className="text-purple-700" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={personalInfo.email}
                        onChange={handlePersonalInfoChange}
                        className="w-full pl-16 pr-4 py-4 bg-gray-50 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all text-base"
                        placeholder="abc@xyz.com"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Luggage Section */}
                <div>
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl mr-4">
                      <FaSuitcase className="text-white text-base" />
                    </div>
                    <h3 className="text-base font-bold text-gray-800">Luggage Information</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {/* Small Suitcases */}
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 border-2 border-blue-300">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                          <FaSuitcase className="text-blue-700 mr-4 text-base" />
                          <div>
                            <h4 className="font-bold text-gray-800 text-base">Small Suitcases</h4>
                            <p className="text-sm text-gray-600">Max 55x40x20 cm</p>
                          </div>
                        </div>
                        <span className="text-base font-bold bg-gradient-to-r from-blue-700 to-blue-800 bg-clip-text text-transparent">
                          {personalInfo.smallSuitcases}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleSuitcaseChange('smallSuitcases', false)}
                          className="flex-1 bg-gradient-to-r from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 text-gray-800 font-bold py-3 sm:py-4 rounded-xl transition-all duration-300 text-base shadow-md"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSuitcaseChange('smallSuitcases', true)}
                          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-all duration-300 text-base shadow-md"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Large Suitcases */}
                    <div className="bg-gradient-to-br from-emerald-100 to-green-200 rounded-2xl p-6 border-2 border-emerald-300">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                          <FaSuitcase className="text-emerald-700 mr-4 text-base" />
                          <div>
                            <h4 className="font-bold text-gray-800 text-base">Large Suitcases</h4>
                            <p className="text-sm text-gray-600">Max 75x55x35 cm</p>
                          </div>
                        </div>
                        <span className="text-base font-bold bg-gradient-to-r from-emerald-700 to-green-800 bg-clip-text text-transparent">
                          {personalInfo.largeSuitcases}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleSuitcaseChange('largeSuitcases', false)}
                          className="flex-1 bg-gradient-to-r from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 text-gray-800 font-bold py-3 sm:py-4 rounded-xl transition-all duration-300 text-base shadow-md"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSuitcaseChange('largeSuitcases', true)}
                          className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-all duration-300 text-base shadow-md"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl mr-4">
                      <FaInfoCircle className="text-white text-base" />
                    </div>
                    <h3 className="text-base font-bold text-gray-800">Additional Information</h3>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200">
                    <textarea
                      name="additionalInfo"
                      value={personalInfo.additionalInfo}
                      onChange={handlePersonalInfoChange}
                      className="w-full px-4 py-4 bg-white border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-base"
                      placeholder="Write any special requests or notes for the driver here..."
                      rows="4"
                      maxLength="200"
                    />
                    <div className="flex justify-between text-base text-gray-600 mt-4 px-2">
                      <span>Optional: Special requests for driver</span>
                      <span className="font-semibold">{personalInfo.additionalInfo.length}/200 characters</span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex items-center justify-center
                    bg-gray-300 hover:bg-gray-200
                    text-gray-900 font-bold
                    py-5 sm:py-6 px-8
                    rounded-2xl shadow-xl hover:shadow-2xl
                    transform transition-all duration-300 text-base"
                  >
                    <span className="mr-3 text-gray-700">Submit Booking Details</span>
                    <FaInfoCircle className="text-gray-700" />
                  </motion.button>

                </div>
              </form>
            </motion.div>
          </div>

          {/* Right Column - Important Information */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24 space-y-6"
            >
              {/* Important Information Card */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-white border border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-xl mr-4">
                    <FaInfoCircle className="text-white text-base" />
                  </div>
                  <h3 className="text-base font-bold text-white">Important Information</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg mr-3 mt-1">
                      <FaCalendar className="text-white text-base" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-white">Free Cancellation</h4>
                      <p className="text-gray-300 text-base">Cancel up to 24 hours before departure for full refund</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg mr-3 mt-1">
                      <FaUsers className="text-white text-base" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base mb-1 text-white">Professional Drivers</h4>
                      <p className="text-gray-300 text-base">All drivers are 5-star rated and professionally trained</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mr-3 mt-1">
                      <FaPhone className="text-white text-base" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-white">24/7 Support</h4>
                      <p className="text-gray-300 text-base">Round-the-clock customer support available</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Journey Details Card - Light Blue Tone with Smoke White Text */}
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-blue-300">
                <div className="relative group">
                  <div className="absolute -inset-1 w-40 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                  <h3 className="relative text-base font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    Journey Details
                  </h3>
                </div><div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                    <p className="text-base text-gray-600 mb-2">Distance</p>
                    <p className="text-base font-bold text-gray-600">{distance} Miles</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                    <p className="text-base text-gray-600 mb-2">Estimated Travel Time</p>
                    <p className="text-base font-bold text-gray-600">3 Hours 15 Min</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                    <p className="text-base text-gray-600 mb-2">Next Available Bus</p>
                    <p className="text-base font-bold text-gray-600">Every 30 minutes</p>
                  </div>
                </div>
              </div>

              {/* Need Help Card - Light Green Tone with Smoke White Text */}
              <div className="bg-gradient-to-br from-emerald-100 to-green-200 rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-emerald-300">
                <div className="relative group">
                  <div className="absolute -inset-1 w-40 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                  <div className="flex items-center mb-4 relative">
                    <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl mr-4">
                      <FaPhone className="text-white text-base" />
                    </div>
                    <h3 className="text-base font-bold text-gray-600">Need Help?</h3>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-gray-600">
                    Our customer support team is available 24/7 to assist you with your booking.
                  </p>
                  <div className="bg-gradient-to-r from-emerald-50 to-green-100 rounded-xl p-4 border border-emerald-200">
                    <p className="text-base text-gray-600">Call us at:</p>
                    <p className="text-base font-bold text-gray-600">+44 800 123 4567</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-100 rounded-xl p-4 border border-green-200">
                    <p className="text-base text-gray-600">Email us:</p>
                    <p className="text-base font-bold text-gray-600">support@busbooking.com</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default BookingPage;
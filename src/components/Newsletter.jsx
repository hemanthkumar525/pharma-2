import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiMail, FiCheck, FiGift, FiTrendingUp, FiBell, FiHeart } = FiIcons;

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const benefits = [
    {
      icon: FiHeart,
      title: 'Health Tips',
      description: 'Weekly wellness advice from our experts'
    },
    {
      icon: FiGift,
      title: 'Exclusive Offers',
      description: 'Special discounts and member-only deals'
    },
    {
      icon: FiTrendingUp,
      title: 'Latest Updates',
      description: 'New products and service announcements'
    },
    {
      icon: FiBell,
      title: 'Medication Reminders',
      description: 'Important health and safety alerts'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-64 h-64 border-2 border-white rounded-full"
        />
        <motion.div
          animate={{ y: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-48 h-48 bg-white rounded-full"
        />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white/20 rounded-full transform -translate-x-16 -translate-y-16"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
                <SafeIcon icon={FiMail} className="w-4 h-4 mr-2" />
                Subscribe Now
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Subscribe Now for{' '}
                <span className="text-yellow-300">
                  Wellness & Care
                </span>
                {' '}Insights
              </h2>
              <p className="text-xl text-emerald-100 leading-relaxed mb-8">
                Join thousands of health-conscious individuals who receive our expert insights, 
                exclusive health tips, and special offers directly in their inbox.
              </p>
            </motion.div>

            {/* Benefits Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid sm:grid-cols-2 gap-6 mb-8"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                  className="flex items-start space-x-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/40 transition-all cursor-pointer group"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-all"
                  >
                    <SafeIcon icon={benefit.icon} className="w-5 h-5 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-white mb-1 group-hover:text-yellow-300 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-emerald-100 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex items-center space-x-6 text-emerald-100"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white">25K+</div>
                <div className="text-sm">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">4.9★</div>
                <div className="text-sm">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">Weekly</div>
                <div className="text-sm">Updates</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Subscription Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20 backdrop-blur-sm relative z-10"
            >
              {!isSubscribed ? (
                <>
                  <div className="text-center mb-8">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                    >
                      <SafeIcon icon={FiMail} className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Get Health Insights
                    </h3>
                    <p className="text-gray-600">
                      Join our community for expert health advice and exclusive offers
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02 }}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-500"
                      />
                    </div>

                    <div className="flex items-start space-x-3">
                      <motion.input
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        type="checkbox"
                        id="privacy"
                        required
                        className="mt-1 w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                      />
                      <label htmlFor="privacy" className="text-sm text-gray-600">
                        I agree to receive health tips, product updates, and promotional emails. 
                        You can unsubscribe at any time.
                      </label>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ 
                        scale: 1.05, 
                        boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)" 
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Subscribe Now</span>
                      <SafeIcon icon={FiMail} className="w-5 h-5" />
                    </motion.button>
                  </form>

                  <div className="mt-6 text-center text-sm text-gray-500">
                    <p>We respect your privacy. No spam, ever.</p>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <SafeIcon icon={FiCheck} className="w-8 h-8 text-green-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome Aboard!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Thank you for subscribing! You'll receive your first health insight email soon.
                  </p>
                  <div className="text-sm text-gray-500">
                    Check your inbox for a confirmation email.
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute -top-6 -left-6 w-24 h-24 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg z-20"
            >
              <SafeIcon icon={FiGift} className="w-8 h-8 text-yellow-800" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="absolute -bottom-6 -right-6 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg z-20 border-2 border-white"
            >
              <SafeIcon icon={FiHeart} className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
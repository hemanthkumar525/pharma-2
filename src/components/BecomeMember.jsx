import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiCheck, FiGift, FiTruck, FiPercent, FiClock, FiUsers } = FiIcons;

const BecomeMember = () => {
  const benefits = [
    {
      icon: FiPercent,
      title: 'Exclusive Discounts',
      description: 'Up to 25% off on all products',
    },
    {
      icon: FiTruck,
      title: 'Free Delivery',
      description: 'Free shipping on orders over $25',
    },
    {
      icon: FiGift,
      title: 'Birthday Rewards',
      description: 'Special gifts on your birthday',
    },
    {
      icon: FiClock,
      title: 'Priority Support',
      description: '24/7 dedicated customer service',
    },
    {
      icon: FiUsers,
      title: 'Health Consultations',
      description: 'Free monthly health check-ups',
    },
    {
      icon: FiCheck,
      title: 'Early Access',
      description: 'First access to new products',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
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
                Membership Program
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Become a{' '}
                <span className="text-yellow-300">
                  VIP Member
                </span>
                {' '}Today
              </h2>
              <p className="text-xl text-emerald-100 leading-relaxed mb-8">
                Join our exclusive membership program and enjoy premium benefits, 
                special discounts, and personalized healthcare services tailored just for you.
              </p>
            </motion.div>

            {/* Membership Plans */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid sm:grid-cols-2 gap-6 mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all cursor-pointer"
              >
                <h3 className="text-xl font-bold mb-2">Basic Plan</h3>
                <div className="text-3xl font-bold mb-2">Free</div>
                <p className="text-emerald-100 text-sm">
                  Essential benefits for regular customers
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white/20 backdrop-blur-sm rounded-xl border-2 border-yellow-300 hover:bg-white/30 transition-all cursor-pointer relative"
              >
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-yellow-300 text-emerald-800 text-xs font-bold rounded-full">
                  POPULAR
                </div>
                <h3 className="text-xl font-bold mb-2">Premium Plan</h3>
                <div className="text-3xl font-bold mb-2">
                  $9.99<span className="text-lg font-normal">/month</span>
                </div>
                <p className="text-emerald-100 text-sm">
                  All benefits plus exclusive perks
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 10px 30px rgba(255, 255, 255, 0.3)" 
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Join Premium Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-emerald-600 transition-all"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.2)"
                }}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/40 transition-all cursor-pointer group"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition-all"
                >
                  <SafeIcon 
                    icon={benefit.icon} 
                    className="w-6 h-6 text-white" 
                  />
                </motion.div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-emerald-100 text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { number: '25K+', label: 'Active Members' },
            { number: '95%', label: 'Satisfaction Rate' },
            { number: '$2.5M', label: 'Savings Generated' },
            { number: '24/7', label: 'Support Available' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="text-center group cursor-pointer"
            >
              <div className="text-4xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                {stat.number}
              </div>
              <div className="text-emerald-100 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BecomeMember;
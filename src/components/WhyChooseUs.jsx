import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiShield, FiTruck, FiClock, FiUsers, FiAward, FiHeart, FiCheck, FiStar } = FiIcons;

const WhyChooseUs = () => {
  const features = [
    {
      icon: FiShield,
      title: 'FDA Approved Products',
      description: 'All our medications are FDA approved and sourced from certified manufacturers.',
      color: 'emerald',
      stats: '100% Certified'
    },
    {
      icon: FiTruck,
      title: 'Fast & Secure Delivery',
      description: 'Quick delivery within 2 hours with temperature-controlled packaging.',
      color: 'blue',
      stats: '2 Hour Delivery'
    },
    {
      icon: FiClock,
      title: '24/7 Expert Support',
      description: 'Round-the-clock support from licensed pharmacists and healthcare experts.',
      color: 'purple',
      stats: 'Always Available'
    },
    {
      icon: FiUsers,
      title: 'Trusted by Thousands',
      description: 'Over 50,000 satisfied customers trust us with their health needs.',
      color: 'orange',
      stats: '50K+ Customers'
    },
    {
      icon: FiAward,
      title: 'Award-Winning Service',
      description: 'Recognized for excellence in pharmaceutical care and customer service.',
      color: 'red',
      stats: 'Industry Leader'
    },
    {
      icon: FiHeart,
      title: 'Personalized Care',
      description: 'Tailored health solutions and medication management for each customer.',
      color: 'pink',
      stats: 'Individual Focus'
    },
  ];

  const testimonialStats = [
    { number: '4.9', label: 'Average Rating', suffix: '/5' },
    { number: '99%', label: 'Customer Satisfaction' },
    { number: '15+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 bg-emerald-100 rounded-full text-emerald-700 text-sm font-medium mb-4"
          >
            Why Choose Us
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Health is Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Top Priority
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing exceptional pharmaceutical care with the highest 
            standards of quality, safety, and customer service.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 25px 50px rgba(0,0,0,0.1)" 
              }}
              className="group p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 hover:border-emerald-200 transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <SafeIcon icon={feature.icon} className="w-full h-full" />
              </div>

              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-br from-${feature.color}-100 to-${feature.color}-200 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-all relative z-10`}
              >
                <SafeIcon 
                  icon={feature.icon} 
                  className={`w-8 h-8 text-${feature.color}-600`} 
                />
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors relative z-10">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-4 relative z-10">
                {feature.description}
              </p>

              <div className={`text-sm font-bold text-${feature.color}-600 relative z-10`}>
                {feature.stats}
              </div>

              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-${feature.color}-500 to-${feature.color}-600 transition-all duration-300`}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Trusted by Healthcare Professionals
            </h3>
            <p className="text-lg text-gray-600">
              Our commitment to excellence is reflected in our outstanding ratings and reviews.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonialStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all"
                >
                  <SafeIcon icon={FiStar} className="w-8 h-8 text-emerald-600" />
                </motion.div>
                <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Experience Our Service
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
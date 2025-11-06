import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiHeart, FiShield, FiTruck, FiClock, FiUsers, FiAward } = FiIcons;

const WhatWeOffer = () => {
  const services = [
    {
      icon: FiHeart,
      title: 'Prescription Services',
      description: 'Expert pharmacists provide personalized medication management and consultation services.',
      color: 'emerald'
    },
    {
      icon: FiShield,
      title: 'Quality Assurance',
      description: 'All medications are sourced from certified manufacturers with strict quality controls.',
      color: 'blue'
    },
    {
      icon: FiTruck,
      title: 'Home Delivery',
      description: 'Fast and secure delivery of medications right to your doorstep within 2 hours.',
      color: 'purple'
    },
    {
      icon: FiClock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support and emergency consultation services available.',
      color: 'orange'
    },
    {
      icon: FiUsers,
      title: 'Health Consultation',
      description: 'Professional health advice and wellness programs tailored to your needs.',
      color: 'teal'
    },
    {
      icon: FiAward,
      title: 'Certified Pharmacy',
      description: 'Licensed and accredited pharmacy with certified healthcare professionals.',
      color: 'red'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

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
            What We Offer
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Healthcare{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From prescription medications to wellness products, we provide complete healthcare solutions 
            with professional expertise and personalized care.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)" 
              }}
              className="group p-8 bg-white rounded-2xl border border-gray-100 hover:border-emerald-200 transition-all duration-300 cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-br from-${service.color}-100 to-${service.color}-200 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-all`}
              >
                <SafeIcon 
                  icon={service.icon} 
                  className={`w-8 h-8 text-${service.color}-600`} 
                />
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                className="h-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full mt-6 transition-all duration-300"
              />
            </motion.div>
          ))}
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
            Explore All Services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
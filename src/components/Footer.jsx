import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiPhone, FiMail, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiClock, FiShield, FiHeart } = FiIcons;

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Health Blog', href: '#blog' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Careers', href: '#careers' },
  ];

  const services = [
    { name: 'Prescription Services', href: '#prescriptions' },
    { name: 'Health Consultations', href: '#consultations' },
    { name: 'Home Delivery', href: '#delivery' },
    { name: 'Medication Management', href: '#management' },
    { name: 'Health Screenings', href: '#screenings' },
    { name: 'Immunizations', href: '#immunizations' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'HIPAA Compliance', href: '#hipaa' },
    { name: 'Refund Policy', href: '#refund' },
    { name: 'Accessibility', href: '#accessibility' },
  ];

  const socialLinks = [
    { icon: FiFacebook, href: '#facebook', color: 'text-blue-600' },
    { icon: FiTwitter, href: '#twitter', color: 'text-blue-400' },
    { icon: FiInstagram, href: '#instagram', color: 'text-pink-600' },
    { icon: FiLinkedin, href: '#linkedin', color: 'text-blue-700' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-400 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400 rounded-full translate-x-48 translate-y-48"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-3 mb-6"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">H+</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">HealthPharm</h3>
                  <p className="text-emerald-300 text-sm">Your Wellness Partner</p>
                </div>
              </motion.div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Committed to providing exceptional pharmaceutical care and personalized 
                health solutions for over 15 years. Your health is our priority.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <SafeIcon icon={FiPhone} className="w-5 h-5 text-emerald-400" />
                  <span>+1 (555) 123-4567</span>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <SafeIcon icon={FiMail} className="w-5 h-5 text-emerald-400" />
                  <span>info@healthpharm.com</span>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <SafeIcon icon={FiMapPin} className="w-5 h-5 text-emerald-400" />
                  <span>123 Health Street, Medical District</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-lg font-bold mb-6 text-emerald-300">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-emerald-300 transition-all cursor-pointer"
                  >
                    <a href={link.href} className="flex items-center space-x-2">
                      <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                      <span>{link.name}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-bold mb-6 text-emerald-300">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-emerald-300 transition-all cursor-pointer"
                  >
                    <a href={service.href} className="flex items-center space-x-2">
                      <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                      <span>{service.name}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Business Hours & Legal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-lg font-bold mb-6 text-emerald-300">Business Hours</h4>
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3 text-gray-300">
                  <SafeIcon icon={FiClock} className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="font-medium">Mon - Fri: 8:00 AM - 10:00 PM</div>
                    <div className="text-sm text-gray-400">Saturday: 9:00 AM - 8:00 PM</div>
                    <div className="text-sm text-gray-400">Sunday: 10:00 AM - 6:00 PM</div>
                  </div>
                </div>
              </div>

              <h4 className="text-lg font-bold mb-4 text-emerald-300">Legal</h4>
              <ul className="space-y-2">
                {legalLinks.map((link, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-emerald-300 transition-all cursor-pointer text-sm"
                  >
                    <a href={link.href} className="flex items-center space-x-2">
                      <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                      <span>{link.name}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Certifications & Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 pt-8 border-t border-gray-700"
          >
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-3 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all cursor-pointer"
              >
                <SafeIcon icon={FiShield} className="w-8 h-8 text-emerald-400" />
                <div>
                  <h5 className="font-bold text-emerald-300">FDA Approved</h5>
                  <p className="text-gray-400 text-sm">Licensed & Certified Pharmacy</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-3 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all cursor-pointer"
              >
                <SafeIcon icon={FiHeart} className="w-8 h-8 text-emerald-400" />
                <div>
                  <h5 className="font-bold text-emerald-300">HIPAA Compliant</h5>
                  <p className="text-gray-400 text-sm">Your Privacy Protected</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-3 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all cursor-pointer"
              >
                <SafeIcon icon={FiClock} className="w-8 h-8 text-emerald-400" />
                <div>
                  <h5 className="font-bold text-emerald-300">24/7 Support</h5>
                  <p className="text-gray-400 text-sm">Always Here for You</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 bg-gray-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © 2024 HealthPharm. All rights reserved. | Made with{' '}
                <SafeIcon icon={FiHeart} className="w-4 h-4 text-red-500 inline mx-1" />
                for your health.
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-gray-400 text-sm mr-2">Follow us:</span>
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all ${social.color}`}
                  >
                    <SafeIcon icon={social.icon} className="w-5 h-5 text-white hover:text-emerald-300 transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
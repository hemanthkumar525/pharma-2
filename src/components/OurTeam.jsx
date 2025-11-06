import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiLinkedin, FiMail, FiPhone, FiAward, FiBookOpen, FiHeart } = FiIcons;

const OurTeam = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Mitchell',
      role: 'Chief Pharmacist',
      specialization: 'Clinical Pharmacy & Patient Care',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '15+ Years',
      education: 'PharmD, University of California',
      certifications: ['Board Certified Pharmacist', 'Clinical Specialist'],
      description: 'Specialized in medication therapy management and patient counseling with extensive experience in chronic disease management.',
      social: {
        linkedin: '#',
        email: 'sarah.mitchell@healthpharm.com',
        phone: '+1-555-0101'
      }
    },
    {
      id: 2,
      name: 'Dr. Michael Rodriguez',
      role: 'Senior Clinical Pharmacist',
      specialization: 'Cardiovascular & Diabetes Care',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '12+ Years',
      education: 'PharmD, Johns Hopkins University',
      certifications: ['Diabetes Care Specialist', 'Cardiovascular Pharmacist'],
      description: 'Expert in cardiovascular medications and diabetes management, dedicated to improving patient outcomes through personalized care.',
      social: {
        linkedin: '#',
        email: 'michael.rodriguez@healthpharm.com',
        phone: '+1-555-0102'
      }
    },
    {
      id: 3,
      name: 'Dr. Emily Chen',
      role: 'Pediatric Pharmacist',
      specialization: 'Pediatric & Maternal Health',
      image: 'https://images.unsplash.com/photo-1594824947592-c1c0d6b8e9b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '10+ Years',
      education: 'PharmD, Stanford University',
      certifications: ['Pediatric Pharmacy Specialist', 'Maternal Health Expert'],
      description: 'Focused on safe medication practices for children and pregnant women, ensuring optimal health outcomes for families.',
      social: {
        linkedin: '#',
        email: 'emily.chen@healthpharm.com',
        phone: '+1-555-0103'
      }
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      role: 'Geriatric Care Specialist',
      specialization: 'Senior Health & Medication Management',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '18+ Years',
      education: 'PharmD, Harvard Medical School',
      certifications: ['Geriatric Pharmacy Specialist', 'Consultant Pharmacist'],
      description: 'Specializes in medication optimization for elderly patients, preventing drug interactions and adverse effects.',
      social: {
        linkedin: '#',
        email: 'james.wilson@healthpharm.com',
        phone: '+1-555-0104'
      }
    },
    {
      id: 5,
      name: 'Dr. Lisa Thompson',
      role: 'Mental Health Pharmacist',
      specialization: 'Psychiatric Medications & Wellness',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '8+ Years',
      education: 'PharmD, Yale University',
      certifications: ['Psychiatric Pharmacy Specialist', 'Mental Health Advocate'],
      description: 'Dedicated to mental health medication management and supporting patients on their wellness journey.',
      social: {
        linkedin: '#',
        email: 'lisa.thompson@healthpharm.com',
        phone: '+1-555-0105'
      }
    },
    {
      id: 6,
      name: 'Dr. Robert Kim',
      role: 'Oncology Pharmacist',
      specialization: 'Cancer Care & Specialty Medications',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '14+ Years',
      education: 'PharmD, Mayo Clinic College',
      certifications: ['Board Certified Oncology Pharmacist', 'Specialty Care Expert'],
      description: 'Specializes in complex oncology medications and supportive care, helping cancer patients through their treatment journey.',
      social: {
        linkedin: '#',
        email: 'robert.kim@healthpharm.com',
        phone: '+1-555-0106'
      }
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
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
            Our Expert Team
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Caring Experts
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of licensed pharmacists and healthcare professionals are dedicated to 
            providing personalized care and expert guidance for all your health needs.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
              }}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:border-emerald-200 transition-all duration-300 cursor-pointer"
            >
              {/* Profile Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                
                {/* Overlay with Social Links */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-600/40 to-transparent flex items-end justify-center pb-6"
                >
                  <div className="flex space-x-3">
                    <motion.a
                      href={member.social.linkedin}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-emerald-600 transition-all"
                    >
                      <SafeIcon icon={FiLinkedin} className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      href={`mailto:${member.social.email}`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-emerald-600 transition-all"
                    >
                      <SafeIcon icon={FiMail} className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      href={`tel:${member.social.phone}`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-emerald-600 transition-all"
                    >
                      <SafeIcon icon={FiPhone} className="w-5 h-5" />
                    </motion.a>
                  </div>
                </motion.div>

                {/* Experience Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                  {member.experience}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">
                  {member.name}
                </h3>
                <div className="text-emerald-600 font-semibold mb-2">
                  {member.role}
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  {member.specialization}
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {member.description}
                </p>

                {/* Education & Certifications */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <SafeIcon icon={FiBookOpen} className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-gray-900">Education</div>
                      <div className="text-xs text-gray-600">{member.education}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <SafeIcon icon={FiAward} className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-gray-900">Certifications</div>
                      <div className="text-xs text-gray-600">
                        {member.certifications.join(', ')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all group-hover:from-emerald-700 group-hover:to-teal-700"
                >
                  <SafeIcon icon={FiHeart} className="w-4 h-4" />
                  <span>Book Consultation</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl"
        >
          {[
            { number: '25+', label: 'Licensed Pharmacists', icon: FiAward },
            { number: '50K+', label: 'Patients Served', icon: FiHeart },
            { number: '15+', label: 'Years Combined Experience', icon: FiBookOpen },
            { number: '24/7', label: 'Expert Support', icon: FiPhone },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-xl transition-all"
              >
                <SafeIcon icon={stat.icon} className="w-6 h-6 text-emerald-600" />
              </motion.div>
              <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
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
            Schedule a Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OurTeam;
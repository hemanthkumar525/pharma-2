import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiCalendar, FiUser, FiArrowRight, FiClock, FiBookOpen } = FiIcons;

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Understanding Your Prescription: A Complete Guide',
      excerpt: 'Learn how to read prescription labels, understand dosages, and manage your medications safely for optimal health outcomes.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      category: 'Medication Guide',
      author: 'Dr. Sarah Mitchell',
      date: 'December 15, 2024',
      readTime: '5 min read',
      featured: true
    },
    {
      id: 2,
      title: 'Seasonal Health Tips: Staying Healthy This Winter',
      excerpt: 'Essential tips for maintaining your immune system, preventing seasonal illnesses, and staying healthy during colder months.',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      category: 'Health Tips',
      author: 'Dr. Michael Rodriguez',
      date: 'December 12, 2024',
      readTime: '4 min read',
      featured: false
    },
    {
      id: 3,
      title: 'Drug Interactions: What You Need to Know',
      excerpt: 'Important information about medication interactions, how to avoid them, and when to consult your pharmacist.',
      image: 'https://images.unsplash.com/photo-1550572017-edd951aa8ca6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      category: 'Safety',
      author: 'Dr. Emily Chen',
      date: 'December 10, 2024',
      readTime: '6 min read',
      featured: false
    },
    {
      id: 4,
      title: 'Managing Chronic Conditions: A Comprehensive Approach',
      excerpt: 'Strategies for effectively managing chronic health conditions with proper medication, lifestyle changes, and regular monitoring.',
      image: 'https://images.unsplash.com/photo-1582560469781-1965b9af903d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      category: 'Chronic Care',
      author: 'Dr. James Wilson',
      date: 'December 8, 2024',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 5,
      title: 'Mental Health and Medications: Breaking the Stigma',
      excerpt: 'Understanding mental health medications, their benefits, and how to maintain mental wellness with proper pharmaceutical care.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      category: 'Mental Health',
      author: 'Dr. Lisa Thompson',
      date: 'December 5, 2024',
      readTime: '7 min read',
      featured: false
    },
    {
      id: 6,
      title: 'Pediatric Pharmacy: Safe Medications for Children',
      excerpt: 'Essential guidelines for administering medications to children, dosage calculations, and safety considerations for parents.',
      image: 'https://images.unsplash.com/photo-1594824947592-c1c0d6b8e9b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      category: 'Pediatric Care',
      author: 'Dr. Emily Chen',
      date: 'December 3, 2024',
      readTime: '5 min read',
      featured: false
    }
  ];

  const categories = ['All', 'Medication Guide', 'Health Tips', 'Safety', 'Chronic Care', 'Mental Health'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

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
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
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
            Health Blog
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Latest Health{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Insights
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with our expert articles on health, wellness, medication management, 
            and the latest developments in pharmaceutical care.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 border border-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Post */}
        {selectedCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            {blogPosts
              .filter(post => post.featured)
              .map((post) => (
                <motion.div
                  key={post.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:border-emerald-200 transition-all duration-300 cursor-pointer"
                >
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="relative overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover min-h-[400px]"
                      />
                      <div className="absolute top-6 left-6 px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-full">
                        Featured
                      </div>
                    </div>
                    <div className="p-12 flex flex-col justify-center">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full">
                          {post.category}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <SafeIcon icon={FiClock} className="w-4 h-4 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      
                      <h3 className="text-3xl font-bold text-gray-900 mb-4 hover:text-emerald-600 transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <SafeIcon icon={FiUser} className="w-4 h-4 mr-1" />
                            {post.author}
                          </div>
                          <div className="flex items-center">
                            <SafeIcon icon={FiCalendar} className="w-4 h-4 mr-1" />
                            {post.date}
                          </div>
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.05, x: 5 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center space-x-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
                        >
                          <span>Read More</span>
                          <SafeIcon icon={FiArrowRight} className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        )}

        {/* Blog Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPosts
            .filter(post => !post.featured || selectedCategory !== 'All')
            .map((post, index) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                }}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:border-emerald-200 transition-all duration-300 cursor-pointer"
              >
                {/* Post Image */}
                <div className="relative overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                    {post.category}
                  </div>
                  <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full flex items-center">
                    <SafeIcon icon={FiClock} className="w-3 h-3 mr-1" />
                    {post.readTime}
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center">
                      <SafeIcon icon={FiUser} className="w-3 h-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <SafeIcon icon={FiCalendar} className="w-3 h-3 mr-1" />
                      {post.date}
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center space-x-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors group-hover:translate-x-1"
                  >
                    <span>Read Article</span>
                    <SafeIcon icon={FiArrowRight} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.article>
            ))}
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl text-white text-center"
        >
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <SafeIcon icon={FiBookOpen} className="w-8 h-8 text-white" />
          </motion.div>
          <h3 className="text-2xl font-bold mb-4">Stay Updated with Health Tips</h3>
          <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest health insights, medication tips, 
            and wellness advice delivered to your inbox.
          </p>
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 10px 30px rgba(255, 255, 255, 0.3)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Subscribe to Newsletter
          </motion.button>
        </motion.div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Load More Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiStar, FiShoppingCart, FiEye, FiHeart } = FiIcons;

const TopProducts = () => {
  const [activeTab, setActiveTab] = useState('bestsellers');

  const tabs = [
    { id: 'bestsellers', label: 'Best Sellers' },
    { id: 'new', label: 'New Arrivals' },
    { id: 'featured', label: 'Featured' },
  ];

  const products = {
    bestsellers: [
      {
        id: 1,
        name: 'Vitamin D3 + K2',
        category: 'Supplements',
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.8,
        reviews: 324,
        image: 'https://images.unsplash.com/photo-1550572017-edd951aa8ca6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'Best Seller',
        badgeColor: 'emerald'
      },
      {
        id: 2,
        name: 'Omega-3 Fish Oil',
        category: 'Heart Health',
        price: 24.99,
        rating: 4.9,
        reviews: 567,
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'Top Rated',
        badgeColor: 'blue'
      },
      {
        id: 3,
        name: 'Multivitamin Complex',
        category: 'Daily Health',
        price: 19.99,
        rating: 4.7,
        reviews: 892,
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'Popular',
        badgeColor: 'purple'
      },
      {
        id: 4,
        name: 'Probiotics Advanced',
        category: 'Digestive Health',
        price: 34.99,
        rating: 4.6,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1582560469781-1965b9af903d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'New',
        badgeColor: 'orange'
      },
    ],
    new: [
      {
        id: 5,
        name: 'Immune Booster Plus',
        category: 'Immunity',
        price: 27.99,
        rating: 4.8,
        reviews: 156,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'New Arrival',
        badgeColor: 'green'
      },
      {
        id: 6,
        name: 'Sleep Support Formula',
        category: 'Sleep Aid',
        price: 22.99,
        rating: 4.5,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1550572017-edd951aa8ca6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'Just Launched',
        badgeColor: 'indigo'
      },
    ],
    featured: [
      {
        id: 7,
        name: 'Premium CoQ10',
        category: 'Heart Health',
        price: 45.99,
        originalPrice: 59.99,
        rating: 4.9,
        reviews: 445,
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'Featured',
        badgeColor: 'red'
      },
      {
        id: 8,
        name: 'Collagen Peptides',
        category: 'Beauty & Wellness',
        price: 39.99,
        rating: 4.7,
        reviews: 678,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        badge: 'Editor\'s Choice',
        badgeColor: 'pink'
      },
    ],
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 bg-emerald-100 rounded-full text-emerald-700 text-sm font-medium mb-4"
          >
            Top Products
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Best Products
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most popular and highest-rated health products, 
            carefully selected for their quality and effectiveness.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="flex space-x-1 bg-white p-1 rounded-xl shadow-lg border">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products[activeTab].map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)" 
                }}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:border-emerald-200 transition-all duration-300 cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Badge */}
                  <div className={`absolute top-3 left-3 px-3 py-1 bg-${product.badgeColor}-500 text-white text-xs font-medium rounded-full`}>
                    {product.badge}
                  </div>

                  {/* Hover Actions */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center space-x-3"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white text-gray-800 rounded-full shadow-lg hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                    >
                      <SafeIcon icon={FiEye} className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-white text-gray-800 rounded-full shadow-lg hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <SafeIcon icon={FiHeart} className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="text-sm text-emerald-600 font-medium mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <SafeIcon
                          key={i}
                          icon={FiStar}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all group-hover:from-emerald-700 group-hover:to-teal-700"
                  >
                    <SafeIcon icon={FiShoppingCart} className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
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
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TopProducts;
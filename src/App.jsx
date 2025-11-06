import React from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeOffer from './components/WhatWeOffer';
import AboutUs from './components/AboutUs';
import ProductCategories from './components/ProductCategories';
import TopProducts from './components/TopProducts';
import BecomeMember from './components/BecomeMember';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import OurTeam from './components/OurTeam';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <WhatWeOffer />
        <AboutUs />
        <ProductCategories />
        <TopProducts />
        <BecomeMember />
        <WhyChooseUs />
        <Testimonials />
        <OurTeam />
        <Blog />
        <Newsletter />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
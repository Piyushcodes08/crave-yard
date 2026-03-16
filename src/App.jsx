import React from 'react';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import FoodShowcase from './components/sections/FoodShowcase';
import Features from './components/sections/Features';
import Menu from './components/sections/Menu';
import Gallery from './components/sections/Gallery';
import OrderBanner from './components/sections/OrderBanner';
import Location from './components/sections/Location';
import Reviews from './components/sections/Reviews';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen font-poppins selection:bg-primary/30 selection:text-primary">
      <Header />
      <main>
        <Hero />
        <FoodShowcase />
        <Features />
        <Gallery />
        <Menu />
        <OrderBanner />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { themeContext } from './components/layout/ThemeToggle'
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
import { useState } from 'react';


function App() {

  const [theme, setTheme] = useState(true)

  return (
     <themeContext.Provider value={{theme, setTheme}}>
    <div className="min-h-screen font-poppins"> 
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
      </themeContext.Provider>
  );
}

export default App;

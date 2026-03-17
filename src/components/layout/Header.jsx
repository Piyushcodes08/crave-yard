import { useState, useEffect, useContext } from "react";
import { Menu as MenuIcon, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon  } from 'lucide-react';
import { themeContext } from './ThemeToggle';

const Header = () => {
  const {theme, setTheme} = useContext(themeContext)
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location", href: "#location" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-secondary/90 backdrop-blur-xl py-3 shadow-lg"
        : "bg-transparent py-5"
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-110 group-hover:scale-125 transition-all duration-300"></div>
            <img
              src="/assets/logo.png"
              alt="Crave Yard Logo"
              className="relative h-14 w-14 md:h-16 md:w-16 object-contain rounded-full shadow-lg"
            />
          </div>

          <div className="leading-tight">
            <span
              className={`block font-heading text-xl md:text-2xl font-bold tracking-tight transition-colors ${isScrolled ? "text-accent" : "text-secondary"
                }`}
            >
              Crave <span className="text-primary">Yard</span>
            </span>
            <span
              className={`block text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${isScrolled ? "text-accent/70" : "text-secondary/80"
                }`}
            >
              Momos & More
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-semibold hover:text-black transition-colors ${isScrolled ? "text-accent" : "text-secondary"
                }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="tel:+918734080875"
            className="bg-primary text-secondary px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            <Phone size={18} />
            Order Now
          </a>
        
        </nav>
  <button 
          className={isScrolled ? "text-accent" : "text-secondary"
                }
          onClick={()=>setTheme(!theme)}>
                {!theme ? <Sun /> : <Moon />}
          </button>
        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 rounded-xl transition-colors ${isScrolled ? "text-accent" : "text-secondary"
            }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-semibold text-accent hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              <a
                href="tel:+918734080875"
                className="bg-primary text-secondary text-center py-4 rounded-2xl font-bold flex justify-center items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Phone size={20} />
                Call +91 87340 80875
              </a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
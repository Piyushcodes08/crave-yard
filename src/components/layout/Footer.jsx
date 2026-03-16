import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-accent text-secondary pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Logo & Info */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-8">
              <div className="bg-primary p-2 rounded-xl rotate-3">
                <span className="text-secondary font-bold text-xl font-heading tracking-tighter">CY</span>
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight">
                Crave <span className="text-primary">Yard</span>
              </span>
            </a>
            <p className="text-secondary/60 leading-relaxed mb-8">
              Ahmedabad's favorite spot for authentic Indo-Chinese street food and mouth-watering momos.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="bg-secondary/10 p-3 rounded-full hover:bg-primary transition-colors text-secondary">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4 text-secondary/60">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#location" className="hover:text-primary transition-colors">Location</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-xl mb-8">Contact Info</h4>
            <ul className="space-y-4 text-secondary/60">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0" />
                <span>Supath Complex, Vijay Cross Road, Navrangpura, Ahmedabad</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <span>+91 87340 80875</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary shrink-0" />
                <span>hello@craveyard.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-xl mb-8">Newsletter</h4>
            <p className="text-secondary/60 mb-6 font-medium">Get updates and special offers!</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-secondary/10 border-2 border-secondary/10 rounded-2xl py-3 px-4 focus:outline-none focus:border-primary transition-all text-secondary"
              />
              <button className="absolute right-2 top-2 bg-primary text-secondary px-4 py-1.5 rounded-xl font-bold text-sm">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-secondary/10 pt-10 text-center text-secondary/40 text-sm">
          <p>© {new Date().getFullYear()} Crave Yard Momos & Chinese. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

 import { useContext } from 'react';
import { themeContext } from '../layout/ThemeToggle';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const Location = () => {
    const {theme} = useContext(themeContext)
  return (
    <section id="location" className={`py-24  ${theme?'bg-secondary':'bg-gray-900'}`}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full h-[400px] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
              {/* In a real scenario, an iframe or map component would go here */}
              <div className="text-center p-8">
                <MapPin size={48} className="text-primary mx-auto mb-4" />
                <p className="text-accent font-bold text-xl">Supath Complex, Vijay Cross Road</p>
                <p className="text-accent/60">Navrangpura, Ahmedabad</p>
              </div>
            </div>
            {/* Visual Map Mimic */}
            <div className="w-full h-full bg-[#f8f9fa] opacity-80 flex flex-col items-center justify-center">
              <div className="w-full h-1 bg-accent/5 my-4"></div>
              <div className="w-full h-1 bg-accent/5 my-4"></div>
              <div className="w-1 h-full bg-accent/5 mx-4 absolute left-1/4"></div>
              <div className="w-1 h-full bg-accent/5 mx-4 absolute left-3/4"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className={`text-4xl md:text-5xl  mb-8 ${theme?'text-accent':'text-secondary'}`}>FIND US HERE</h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary p-3 rounded-2xl text-secondary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className={`font-bold text-xl  mb-1 ${theme?'text-accent':'text-secondary'}`}>Our Address</h4>
                  <p className={theme?'text-accent/60':'text-secondary'}>Crave Yard – Momos & Chinese, Supath Complex, Vijay Cross Road, Navrangpura, Ahmedabad</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent p-3 rounded-2xl text-secondary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className={`font-bold text-xl  mb-1 ${theme? 'text-accent':'text-secondary'}`}>Call Us</h4>
                  <p className={theme?'text-accent/60':'text-secondary'}>+91 87340 80875</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-highlight p-3 rounded-2xl text-accent">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className={`font-bold text-xl  mb-1 ${theme?'text-accent':'text-secondary'}`}>Opening Hours</h4>
                  <p className={theme?'text-accent/60':'text-secondary'}>Everyday: 11:00 AM – 11:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;

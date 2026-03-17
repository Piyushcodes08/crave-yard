import { themeContext } from '../layout/ThemeToggle';
import { useContext } from 'react';
import { motion } from 'framer-motion';

const OrderBanner = () => {
  const {theme} = useContext(themeContext)

  return (
    <section className={`py-20 relative overflow-hidden ${theme? 'bg-secondary':'bg-accent'}`}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={` rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl  ${theme? 'bg-primary shadow-primary/30':'bg-gray-900'}`}
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

          <h2 className="text-4xl md:text-6xl text-secondary mb-8 font-heading">
            Order Your Favorite <br /> Momos Now
          </h2>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://swiggy.com"
              target="_blank"
              className="bg-secondary text-primary px-10 py-4 rounded-2xl font-bold text-xl hover:scale-110 transition-transform active:scale-95 shadow-xl"
            >
              Order on Swiggy
            </a>
            <a
              href="https://zomato.com"
              target="_blank"
              className="bg-accent text-secondary px-10 py-4 rounded-2xl font-bold text-xl hover:scale-110 transition-transform active:scale-95 shadow-xl"
            >
              Order on Zomato
            </a>
          </div>

          <p className="mt-10 text-secondary/80 font-medium text-lg">
            ⚡ Quick delivery across Navrangpura & Ahmedabad
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OrderBanner;

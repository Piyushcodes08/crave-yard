
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
      {/* Curved Background - Adjusted for better coverage */}
      <div className="absolute top-0 left-0 right-0 h-[85%] bg-primary curved-bg -z-20"></div>

      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center  lg:gap-12 relative">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2 text-center lg:text-left z-10"
        >
          <div className="inline-block bg-highlight text-accent px-4 py-1.5 rounded-full font-bold text-xs md:text-sm mb-6 animate-bounce shadow-lg">
            🔥 THE BEST MOMOS IN AHMEDABAD
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-secondary leading-tight mb-4 font-heading drop-shadow-lg">
            SUPER DELICIOUS <br />
            <span className="text-highlight">MOMOS</span> & CHINESE
          </h1>
          <p className="text-secondary/90 text-base md:text-xl mb-4 font-medium max-w-lg mx-auto lg:mx-0">
            "Making people happy through food"
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button className="bg-accent text-secondary px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-2xl">
              Order Online
              <ArrowRight size={20} />
            </button>
            <button className="bg-secondary text-accent px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:scale-105 active:scale-95 transition-all shadow-xl bg-white/10 backdrop-blur-sm border border-white/20">
              View Menu
            </button>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          viewport={{ once: true }}
          className="lg:w-1/2 relative flex justify-center mt-12 lg:mt-0"
        >
          {/* Main Hero Image - Improved proportions and z-index */}
          <div className="relative z-0 p-2 md:p-2">
            <div className="bg-black/30 rounded-full blur-3xl absolute inset-0 -z-10 transform scale-90"></div>
            <img
              src="/assets/dish2.jpg"
              alt="Sizzling Momos"
              className="w-full max-w-[320px] md:max-w-[450px] lg:min-w-[300px] mx-auto rounded-full border-[8px] md:border-[12px] border-secondary shadow-2xl transition-transform duration-700 hover:rotate-6 cursor-pointer"
            />
          </div>

          {/* Floating Icons - Adjusted positions to avoid clipping */}
          <motion.img
            animate={{
              y: [0, -15, 0],
              rotate: [0, 15, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            src="/assets/dish4.jpg"
            className="absolute -top-4 -right-2 md:top-0 md:right-0 w-16 h-16 md:w-34 md:h-34 rounded rounded-full border-4 border-secondary shadow-lg z-20"
          />
          <motion.img
            animate={{
              y: [0, 15, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            src="/assets/dish5.jpg"
            className="absolute -bottom-4 -left-2 md:bottom-10 md:left-0 w-14 h-14 md:w-34 md:h-34 rounded-full border-4 border-secondary shadow-lg z-20"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 180, 270, 360]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-12 left-0 md:-top-10 md:left-10 text-highlight opacity-50 text-3xl md:text-4xl hidden md:block"
          >
            ✧
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

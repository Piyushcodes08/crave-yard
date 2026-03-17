import { useContext } from 'react';
import { themeContext } from '../layout/ThemeToggle';
import { motion } from 'framer-motion';

const FoodShowcase = () => {
 const {theme} = useContext(themeContext)

  const showcaseItems = [
    {
      id: 1,
      name: "Steamed Momos",
      image: "/assets/showcase_steamed_premium.png"
    },
    {
      id: 2,
      name: "Tandoori Momos",
      image: "/assets/showcase_tandoori.png"
    },
    {
      id: 3,
      name: "Kurkure Momos",
      image: "/assets/showcase_kurkure.png"
    },
    {
      id: 4,
      name: "Cooler Drinks",
      image: "/assets/showcase_drinks.png"
    },
    {
      id: 5,
      name: "Momos Burger",
      image: "/assets/showcase_burger.png"
    },
    {
      id: 6,
      name: "Chinese Dishes",
      image: "/assets/showcase_chinese.png"
    },

  ];

  return (
    <section className={`py-16 md:py-24  overflow-hidden
    ${theme ? 'bg-secondary': 'bg-gray-900'}`}>
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#FBBF24] text-black px-4 py-1.5 rounded-md font-bold text-xs md:text-sm mb-4"
          >
            📸 FOOD CORN
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className={`text-4xl md:text-5xl font-heading font-black  mb-2 ${theme?'text-gray-900':'text-white'}`}
          >
            Looks <span className="text-primary">Bussin'</span> fr fr
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 font-medium text-sm md:text-base"
          >
            every dish is instagram-worthy 📱
          </motion.p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-x-12 md:gap-y-16 max-w-6xl mx-auto">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative w-full aspect-square max-w-[280px]">
                {/* Decorative shadow/ring */}
                <div className="absolute inset-0 bg-gray-100 rounded-full -z-10 transform scale-105 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="w-full h-full rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all duration-300 shadow-xl group-hover:shadow-2xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              <h3 className={`mt-6 font-bold  text-xs md:text-sm uppercase tracking-widest text-center group-hover:text-primary transition-colors duration-300 ${theme? 'text-gray-800':'text-white'}`}>
                {item.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodShowcase;

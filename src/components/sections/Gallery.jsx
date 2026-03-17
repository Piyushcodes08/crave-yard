
 import { useContext } from 'react';
import { themeContext } from '../layout/ThemeToggle';
import { motion } from 'framer-motion';

const images = [
  { src: '/assets/afghani_momos.jpg', title: 'Afghani Momos' },
  { src: '/assets/dish6.jpg', title: 'Steamed Momos' },
  { src: '/assets/dish7.jpg', title: 'Fried Momos' },
  { src: '/assets/dish8.jpg', title: 'Kurkure Momos' },
  { src: '/assets/dish9.jpg', title: 'Momo Burger' },
  { src: '/assets/dish10.jpg', title: 'Special Platter' },
  { src: '/assets/dish11.jpg', title: 'Coolers' },
  { src: '/assets/dish12.jpg', title: 'Cold Coffee' },
];

const Gallery = () => {

   const {theme} = useContext(themeContext)
  return (
    <section id="gallery" className={`py-24 ${theme?'bg-secondary':'bg-gray-900'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block bg-highlight text-accent px-4 py-1.5 rounded-full font-bold text-sm mb-4 uppercase"
          >
            Visual Feast
          </motion.div>
          <h2 className={`text-4xl md:text-5xl  mb-4 ${theme ? 'text-accent':'text-secondary'}`}>FOOD GALLERY</h2>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
            >
              <div className="aspect-square rounded-full overflow-hidden border-8 border-secondary group-hover:border-primary group-hover:scale-105 transition-all duration-500 shadow-xl group-hover:shadow-primary/20">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-primary text-secondary px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  {img.title}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

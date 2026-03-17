import { themeContext } from '../layout/ThemeToggle';
import { motion } from 'framer-motion';
import { Flame, Star, Zap } from 'lucide-react';
import { useContext } from 'react';

const Features = () => {
  
   const {theme} = useContext(themeContext)
  const features = [
    {
      icon: <Flame className="text-secondary" size={32} />,
      title: "Fresh Handmade Momos",
      desc: "Prepared daily with garden-fresh ingredients and secret spice blends.",
      color: "bg-[#F35A1F]"
    },
    {
      icon: <Star className="text-secondary" size={32} />,
      title: "Authentic Flavors",
      desc: "Bringing you the true taste of Indo-Chinese street food royalty.",
      color: "bg-accent"
    },
    {
      icon: <Zap className="text-secondary" size={32} />,
      title: "Fast & Affordable",
      desc: "Premium quality street food that won't break the bank. Quick service guaranteed.",
      color: "bg-[#FFD166]"
    }
  ];

  return (
    <section className={`py-20  ${theme? 'bg-secondary' : 'bg-gray-900'}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[40px] border-2 border-accent/5 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
            >
              <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl mb-4 text-accent">{feature.title}</h3>
              <p className="text-accent/60 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

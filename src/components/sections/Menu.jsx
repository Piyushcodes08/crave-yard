import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const menuData = [
  {
    category: "MOMOS",
    items: [
      { name: "Veg Momos", prices: { steam: 100, fried: 120 }, image: "/assets/momos_steamed_v2.jpg" },
      { name: "Veg Cheese Momos", prices: { steam: 130, fried: 150 }, image: "/assets/momos_fried_v2.jpg" },
      { name: "Veg Paneer Momos", prices: { steam: 130, fried: 150 }, image: "/assets/dish3.jpg" },
      { name: "Cheese Paneer Momos", prices: { steam: 150, fried: 170 }, image: "/assets/momos_platter.jpg" },
      { name: "Cheese Chilli Momos", prices: { steam: 150, fried: 170 }, image: "/assets/dish10.jpg" },
      { name: "Crave Yard Special Momos", prices: { steam: 180, fried: 200 }, image: "/assets/dish2.jpg" },
    ]
  },
  {
    category: "KURKURE MOMOS",
    items: [
      { name: "Veg Kurkure Momos", price: 180, image: "/assets/momos_kurkure_premium_1773697145670.png" },
      { name: "Paneer Kurkure Momos", price: 220, image: "/assets/momos_kurkure_premium_1773697145670.png" },
      { name: "Cheese Kurkure Momos", price: 220, image: "/assets/momos_kurkure_premium_1773697145670.png" },
      { name: "Crave Yard Special Kurkure Momos", price: 250, image: "/assets/momos_kurkure_premium_1773697145670.png" },
    ]
  },
  {
    category: "MOMOS CHILLI DRY",
    items: [
      { name: "Veg Momos Chilli Dry", price: 180, image: "/assets/dish11.jpg" },
      { name: "Paneer Momos Chilli Dry", price: 200, image: "/assets/chinese_dry.jpg" },
      { name: "Cheese Momos Chilli Dry", price: 250, image: "/assets/chinese_dry.jpg" },
      { name: "Crave Yard Special Momos Chilli Dry", price: 250, image: "/assets/dish4.jpg" },
    ]
  },
  {
    category: "TANDOORI MOMOS",
    items: [
      { name: "Veg Tandoori Momos", price: 180, image: "/assets/dish13.jpg" },
      { name: "Paneer Tandoori Momos", price: 200, image: "/assets/dish13.jpg" },
      { name: "Cheese Tandoori Momos", price: 220, image: "/assets/dish13.jpg" },
      { name: "Crave Yard Special Tandoori Momos", price: 250, image: "/assets/dish13.jpg" },
    ]
  },
  {
    category: "AFGHANI MOMOS",
    items: [
      { name: "Veg Afghani Momos", price: 180, image: "/assets/afghani_momos.jpg" },
      { name: "Paneer Afghani Momos", price: 200, image: "/assets/afghani_momos.jpg" },
      { name: "Cheese Afghani Momos", price: 220, image: "/assets/afghani_momos.jpg" },
      { name: "Crave Yard Special Afghani Momos", price: 230, image: "/assets/afghani_momos.jpg" },
    ]
  },
  {
    category: "MOMOS BURGER",
    items: [
      { name: "Veg Momos Burger", price: 100, image: "/assets/momos_burger.jpg" },
      { name: "Cheese Momos Burger", price: 150, image: "/assets/momos_burger.jpg" },
    ]
  },
  {
    category: "BEVERAGES",
    items: [
      { name: "Cranberry Cooler", price: 130, image: "/assets/beverage_1.jpg" },
      { name: "Green Apple Cooler", price: 130, image: "/assets/iced_tea_v2.jpg" },
      { name: "Raspberry Cooler", price: 130, image: "/assets/beverage_1.jpg" },
      { name: "Litchi Cooler", price: 130, image: "/assets/iced_tea_v2.jpg" },
      { name: "Peach Ice Tea with Boba", price: 180, image: "/assets/iced_tea_v2.jpg" },
      { name: "Lemon Ice Tea with Boba", price: 180, image: "/assets/iced_tea_v2.jpg" },
      { name: "Mint Mojito", price: 150, image: "/assets/mint_mojito_v2.jpg" },
      { name: "Cold Coffee", price: 160, image: "/assets/cold_coffee_v2.jpg" },
      { name: "Hazelnut Cold Coffee", price: 180, image: "/assets/coffee_1.jpg" },
      { name: "Nutella Cold Coffee", price: 200, image: "/assets/coffee_2.jpg" },
    ]
  }
];

const MenuItem = ({ item, idx }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: idx * 0.04 }}
      className="group py-5 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors duration-300 px-4 -mx-4 rounded-xl"
    >
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-baseline gap-4">
          <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300">
            {item.name}
          </h3>
          <div className="h-[1px] flex-grow border-b border-dashed border-white/10 group-hover:border-primary/20 transition-colors" />
          {item.prices ? (
            <div className="flex gap-4 text-right">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest text-white/40 mb-1">Steam</span>
                <span className="text-lg font-bold text-primary">₹{item.prices.steam}</span>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-4">
                <span className="text-[9px] uppercase tracking-widest text-white/40 mb-1">Fried</span>
                <span className="text-lg font-bold text-primary">₹{item.prices.fried}</span>
              </div>
            </div>
          ) : (
            <span className="text-xl font-bold text-primary whitespace-nowrap">₹{item.price}</span>
          )}
        </div>
        <p className="max-w-xl text-sm md:text-base text-white/50 leading-relaxed font-light">
          Freshly prepared with bold flavors and our signature crave-worthy finish.
        </p>
      </div>
    </motion.div>
  );
};

const MenuGrid = ({ items, activeTab }) => {
  return (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2"
    >
      {items.map((item, idx) => (
        <MenuItem key={item.name} item={item} idx={idx} />
      ))}
    </motion.div>
  );
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState(menuData[0].category);
  const currentCategory = menuData.find((c) => c.category === activeTab);

  return (
    <section
      id="menu"
      className="relative py-24 md:py-28 overflow-hidden bg-[#0d0d0d]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,153,0,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_22%)]" />
        <div className="absolute top-16 left-[-60px] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-[-60px] h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-primary font-semibold text-xs md:text-sm uppercase tracking-[0.2em] mb-5"
          >
            Signature Menu
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading text-white leading-tight"
          >
            CRAVE YARD <span className="text-primary">MENU</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-5 text-white/65 text-base md:text-lg leading-relaxed"
          >
            Explore our handcrafted selection of premium momos, signature flavors,
            and refreshing beverages curated for a bold dining experience.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="mb-10 md:mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {menuData.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActiveTab(cat.category)}
                className={`relative overflow-hidden rounded-full px-5 md:px-6 py-3 text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 ${activeTab === cat.category
                  ? "bg-primary text-black shadow-[0_10px_30px_rgba(255,153,0,0.25)]"
                  : "border border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/[0.08] hover:text-white"
                  }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="relative min-h-[420px]">
          <AnimatePresence mode="wait">
            <MenuGrid
              items={currentCategory?.items || []}
              activeTab={activeTab}
              key={activeTab}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Menu;
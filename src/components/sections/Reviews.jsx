 import { useContext } from 'react';
import { themeContext } from '../layout/ThemeToggle';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Rahul Sharma",
    text: "The Kurkure Momos are out of this world! Best I've had in Ahmedabad.",
    rating: 5,
    date: "2 days ago"
  },
  {
    name: "Priya Patel",
    text: "Super fast delivery and the momos were piping hot. Love the special chutney!",
    rating: 5,
    date: "1 week ago"
  },
  {
    name: "Anas Khan",
    text: "Authentic Indo-Chinese vibes. The Cheese Chilli Momos are a must try.",
    rating: 4.5,
    date: "3 weeks ago"
  }
];

const Reviews = () => {
  const {theme} = useContext(themeContext)
  return (
    <section className={`py-24  ${theme? 'bg-white':'bg-gray-900'}`}>
      <div className="container mx-auto px-6 text-center">
        <h2 className={`text-4xl md:text-5xl  mb-4 uppercase ${theme?'text-accent':'text-secondary'}`}>Customer Reviews</h2>
        <div className="flex items-center justify-center gap-1 mb-12">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={28} className="text-highlight fill-highlight" />
          ))}
          <span className={`ml-4 font-bold text-2xl ${theme?'text-accent':'text-secondary'}`}>4.8/5 on Google</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-secondary p-8 rounded-[2.5rem] relative card-shadow border border-accent/5"
            >
              <Quote size={40} className="text-primary/10 absolute top-4 left-4" />
              <p className="text-accent/80 italic mb-8 relative z-10">"{rev.text}"</p>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-primary w-12 h-12 rounded-full flex items-center justify-center text-secondary font-bold text-xl uppercase">
                  {rev.name[0]}
                </div>
                <div className="text-left">
                  <h5 className="font-bold text-accent">{rev.name}</h5>
                  <p className="text-sm text-accent/40">{rev.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

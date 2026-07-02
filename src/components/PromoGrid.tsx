import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { promos } from '../data/mockData';
import PromoCard from './PromoCard';

const categories = ['Tous', 'High-Tech', 'Mode', 'Maison', 'Beauté', 'Voyage'];

const PromoGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filtered =
    activeCategory === 'Tous'
      ? promos
      : promos.filter((p) => p.category === activeCategory);

  return (
    <section id="promos" className="py-20 sm:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#E60023]/10 text-[#E60023] text-xs sm:text-sm font-semibold rounded-full mb-4">
            Promotions du moment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Les meilleures offres
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent"> du jour</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
            Découvrez une sélection de promotions vérifiées, mises à jour en temps réel
            pour vous faire économiser sur vos achats préférés.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                activeCategory === cat
                  ? 'text-white'
                  : 'text-gray-600 bg-white hover:bg-gray-50 shadow-sm'
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {filtered.map((promo, i) => (
              <PromoCard key={promo.id} promo={promo} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-black text-white font-semibold rounded-2xl hover:bg-[#E60023] transition-colors shadow-lg"
          >
            Voir toutes les promotions
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoGrid;

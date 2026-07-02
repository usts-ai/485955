import React from 'react';
import { motion } from 'framer-motion';
import { Promo } from '../data/mockData';

interface PromoCardProps {
  promo: Promo;
  index: number;
}

const PromoCard: React.FC<PromoCardProps> = ({ promo, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-[#E60023]/10 transition-shadow duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={promo.image}
          alt={promo.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {promo.isHot && (
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-3 left-3 px-3 py-1 bg-[#E60023] text-white text-xs font-bold rounded-full shadow-lg"
          >
            🔥 Hot
          </motion.span>
        )}

        <span className="absolute top-3 right-3 px-3 py-1 bg-[#FF6F00] text-white text-xs sm:text-sm font-bold rounded-full shadow-lg">
          {promo.discount}
        </span>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 rounded-lg">
            {promo.category}
          </span>
          <span className="px-2 py-1 bg-black/70 backdrop-blur-sm text-xs text-white rounded-lg">
            Expire dans {promo.expiresIn}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-[#E60023] uppercase tracking-wider">{promo.brand}</span>
        </div>
        <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-3 line-clamp-2 group-hover:text-[#E60023] transition-colors">
          {promo.title}
        </h3>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs text-gray-400 line-through">{promo.originalPrice}€</span>
            <div className="text-xl sm:text-2xl font-black text-[#4CAF50]">{promo.salePrice}€</div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-black text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-[#E60023] transition-colors"
          >
            Voir l&apos;offre
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};

export default PromoCard;

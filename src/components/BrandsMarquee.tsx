import React from 'react';
import { motion } from 'framer-motion';
import { brands } from '../data/mockData';

const BrandsMarquee: React.FC = () => {
  const doubled = [...brands, ...brands];

  return (
    <section id="enseignes" className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#FF6F00]/10 text-[#FF6F00] text-xs sm:text-sm font-semibold rounded-full mb-4">
            Enseignes partenaires
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Suivez vos marques
            <span className="bg-gradient-to-r from-[#FF6F00] to-[#E60023] bg-clip-text text-transparent"> préférées</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
            Plus de 350 enseignes référencées. Cliquez pour suivre et recevoir
            des alertes dès qu&apos;une nouvelle promotion est disponible.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 mb-12">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="group relative bg-[#FAFAFA] rounded-2xl p-4 sm:p-5 text-center cursor-pointer border border-transparent hover:border-[#E60023]/20 hover:shadow-xl hover:shadow-[#E60023]/5 transition-all duration-300"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 rounded-xl overflow-hidden ring-2 ring-gray-100 group-hover:ring-[#E60023]/30 transition-all">
                <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-sm text-gray-900 group-hover:text-[#E60023] transition-colors">
                {brand.name}
              </h3>
              <p className="text-xs text-gray-400 mt-1">{brand.promoCount} promos</p>
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-[#4CAF50] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex gap-6 w-max"
          >
            {doubled.map((brand, i) => (
              <div
                key={`${brand.id}-${i}`}
                className="flex items-center gap-3 px-6 py-3 bg-[#FAFAFA] rounded-full border border-gray-100 shrink-0"
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden">
                  <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">{brand.name}</span>
                <span className="text-xs text-[#4CAF50] font-medium whitespace-nowrap">{brand.promoCount} offres</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandsMarquee;

import React from 'react';
import { motion } from 'framer-motion';
import { steps } from '../data/mockData';

const HowItWorks: React.FC = () => {
  return (
    <section id="comment" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-[#FFC0CB]/30 text-[#E60023] text-xs sm:text-sm font-semibold rounded-full mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
            3 étapes pour
            <span className="bg-gradient-to-r from-[#E60023] to-[#FFC0CB] bg-clip-text text-transparent"> économiser</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#4CAF50]" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center shadow-xl shadow-[#E60023]/20"
                >
                  <span className="text-2xl sm:text-3xl font-black text-white">{step.number}</span>
                </motion.div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-24 relative rounded-3xl overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80"
            alt="Bons plans shopping"
            className="w-full h-48 sm:h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex items-center">
            <div className="px-6 sm:px-12 max-w-lg">
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
                Prêt à économiser ?
              </h3>
              <p className="text-white/70 text-sm sm:text-base mb-6">
                Rejoignez des milliers d&apos;utilisateurs qui économisent chaque jour grâce à TINI.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-semibold rounded-2xl shadow-lg"
              >
                Commencer gratuitement
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;

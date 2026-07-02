import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats } from '../data/mockData';

const AnimatedNumber: React.FC<{ value: string; inView: boolean }> = ({ value, inView }) => {
  const numericMatch = value.match(/^([\d\s]+)/);
  const suffix = value.replace(/^[\d\s]+/, '');
  const target = numericMatch ? parseInt(numericMatch[1].replace(/\s/g, ''), 10) : 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || !numericMatch) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCurrent(target);
        clearInterval(timer);
      } else {
        setCurrent(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [inView, target, numericMatch]);

  if (!numericMatch) {
    return <span>{value}</span>;
  }

  const formatted = current.toLocaleString('fr-FR');

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
};

const StatsBar: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-16 sm:py-20 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#E60023] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
                <AnimatedNumber value={stat.value} inView={inView} />
              </div>
              <div className="text-xs sm:text-sm text-white/80 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;

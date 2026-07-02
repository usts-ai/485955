import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PromoGrid from '../components/PromoGrid';
import BrandsMarquee from '../components/BrandsMarquee';
import WhatsAppBanner from '../components/WhatsAppBanner';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import StatsBar from '../components/StatsBar';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <PromoGrid />
        <StatsBar />
        <BrandsMarquee />
        <WhatsAppBanner />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;

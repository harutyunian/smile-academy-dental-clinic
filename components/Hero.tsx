import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Content } from '../types';
import { IMAGES } from '../constants';

interface HeroProps {
  content: Content['hero'];
  onBook: () => void;
}

const Hero: React.FC<HeroProps> = ({ content, onBook }) => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.hero} 
          alt="Dental Clinic Interior" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>
      
      <div className="container relative z-10 pt-20">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 drop-shadow-sm">
            {content.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 font-light mb-10 max-w-lg leading-relaxed">
            {content.subtitle}
          </p>
          
          <button 
            onClick={onBook} 
            className="group flex items-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-primary/30 hover:-translate-y-1"
          >
            {content.cta} 
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/20">
            {content.stats.map((stat, idx) => (
              <div key={idx}>
                <h3 className="text-4xl font-bold text-primary mb-1">{stat.value}</h3>
                <p className="text-sm uppercase tracking-wider text-gray-300 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
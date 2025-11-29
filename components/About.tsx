import React from 'react';
import { Content } from '../types';
import { IMAGES } from '../constants';
import { Check } from 'lucide-react';

interface AboutProps {
  content: Content['about'];
}

const About: React.FC<AboutProps> = ({ content }) => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-dark-bg overflow-hidden">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={IMAGES.about} 
                alt="About Clinic" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full -z-10 blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-secondary/10 rounded-full -z-10 blur-3xl"></div>
          </div>
          
          <div>
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-2 block">{content.subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-8">
              {content.title}
            </h2>
            
            <div className="space-y-6 text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-10">
              {content.text.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="space-y-4">
              {content.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-4 text-slate-800 dark:text-slate-200 font-medium text-lg">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light dark:bg-primary/20 text-primary">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
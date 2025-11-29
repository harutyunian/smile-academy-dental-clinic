import React from 'react';
import { Content } from '../types';
import * as LucideIcons from 'lucide-react';

interface ServicesProps {
  content: Content['services'];
}

const Services: React.FC<ServicesProps> = ({ content }) => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-dark-bg">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-3">{content.subtitle}</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            {content.title}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((item, index) => {
            const IconComponent = (LucideIcons as any)[item.icon] || LucideIcons.Circle;
            
            return (
              <div 
                key={index} 
                className="group bg-white dark:bg-dark-card p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-full bg-primary-light dark:bg-slate-800 flex items-center justify-center text-primary dark:text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <IconComponent size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
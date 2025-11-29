import React from 'react';
import { Content } from '../types';
import { IMAGES } from '../constants';

interface GalleryProps {
  content: Content['gallery'];
}

const Gallery: React.FC<GalleryProps> = ({ content }) => {
  return (
    <section id="gallery" className="py-24 bg-slate-50 dark:bg-dark-bg">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-3">{content.subtitle}</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">{content.title}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {IMAGES.gallery.map((src, idx) => (
            <div 
              key={idx} 
              className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer group relative h-64 md:h-80 ${idx === 0 || idx === 7 ? 'md:col-span-2' : ''}`}
            >
              <img 
                src={src} 
                alt={`Gallery ${idx + 1}`} 
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
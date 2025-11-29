import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';
import { Language } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.AM);
  const [isDark, setIsDark] = useState<boolean>(false); 
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    document.title = `Smile Academy - ${TRANSLATIONS[lang].hero.title}`;
  }, [lang]);

  const toggleTheme = () => setIsDark(!isDark);
  const content = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen">
      <Header 
        lang={lang} 
        setLang={setLang} 
        isDark={isDark} 
        toggleTheme={toggleTheme}
        content={content.nav}
        onBook={() => setIsBookingOpen(true)}
      />
      
      <main>
        <Hero content={content.hero} onBook={() => setIsBookingOpen(true)} />
        <Services content={content.services} />
        <About content={content.about} />
        <Gallery content={content.gallery} />
        <Contact content={content.contact} />
      </main>

      <footer className="py-8 text-center bg-gray-100 dark:bg-slate-900 text-slate-500 text-sm border-t border-gray-200 dark:border-slate-800">
        <p>© {new Date().getFullYear()} Smile Academy. All rights reserved.</p>
      </footer>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
};

export default App;
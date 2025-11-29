import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Globe, Calendar } from 'lucide-react';
import { Language, Content } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  isDark: boolean;
  toggleTheme: () => void;
  content: Content['nav'];
  onBook: () => void;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang, isDark, toggleTheme, content, onBook }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: content.home, href: '#home' },
    { label: content.services, href: '#services' },
    { label: content.about, href: '#about' },
    { label: content.gallery, href: '#gallery' },
    { label: content.contact, href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-dark-bg/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container flex items-center justify-between">
        
        <a href="#" className="text-2xl font-bold font-serif tracking-tight">
          <span className="text-primary">Smile</span><span className="text-slate-800 dark:text-white">Academy</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 items-center">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className={`text-sm font-medium hover:text-primary transition-colors relative group ${isScrolled ? 'text-slate-600 dark:text-slate-300' : 'text-slate-800 dark:text-white'}`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button 
                className={`flex items-center gap-1 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isScrolled ? 'text-slate-600 dark:text-slate-300' : 'text-slate-800 dark:text-white'}`}
                onClick={() => setIsLangOpen(!isLangOpen)}
              >
                <Globe size={18} /> 
                <span className="text-xs font-bold">{lang}</span>
              </button>
              
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-1 min-w-[80px] flex flex-col animate-fade-in overflow-hidden">
                  {Object.values(Language).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setIsLangOpen(false); }}
                      className={`text-left px-3 py-2 text-sm rounded-lg hover:bg-primary-light dark:hover:bg-slate-700 transition-colors ${lang === l ? 'text-primary font-bold' : 'text-slate-600 dark:text-slate-300'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>

          <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isScrolled ? 'text-slate-600 dark:text-slate-300' : 'text-slate-800 dark:text-white'}`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            onClick={onBook}
          >
            <Calendar size={16} />
            <span>{content.book}</span>
          </button>

          <button 
            className="md:hidden p-2 text-slate-800 dark:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-dark-card border-t border-gray-100 dark:border-gray-800 shadow-xl md:hidden flex flex-col p-4 animate-fade-in">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              className="py-3 text-lg font-medium text-slate-800 dark:text-slate-200 border-b border-gray-50 dark:border-gray-800 last:border-0"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button 
            className="mt-4 w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold"
            onClick={() => {
              setIsMenuOpen(false);
              onBook();
            }}
          >
            <Calendar size={18} /> {content.book}
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
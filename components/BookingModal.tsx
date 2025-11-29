import React from 'react';
import { X, ExternalLink, Calendar } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-[fadeIn_0.3s_ease-out]" 
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-dark-card w-full max-w-4xl h-[90vh] rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-[slideUp_0.4s_ease-out]" 
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-slate-900">
            <div className="flex items-center gap-3">
                <Calendar size={20} className="text-primary"/>
                <span className="text-lg font-bold text-slate-800 dark:text-white">Book Appointment</span>
            </div>
            <button 
              className="p-2 rounded-full text-slate-500 hover:bg-gray-200 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white transition-colors" 
              onClick={onClose}
            >
                <X size={24} />
            </button>
        </div>
        
        {/* Iframe */}
        <div className="flex-1 bg-white relative">
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
          <iframe 
            src={SOCIAL_LINKS.booking} 
            title="Smile Academy Booking"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
        
        {/* Fallback */}
        <div className="p-3 bg-gray-50 dark:bg-slate-900 text-center border-t border-gray-100 dark:border-gray-800">
          <a 
            href={SOCIAL_LINKS.booking} 
            target="_blank" 
            rel="noreferrer"
            className="text-xs text-slate-500 hover:text-primary inline-flex items-center gap-1"
          >
            Having trouble? Open in new window <ExternalLink size={12}/>
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
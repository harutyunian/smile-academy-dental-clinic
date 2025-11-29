import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { Content } from '../types';
import { SOCIAL_LINKS } from '../constants';

interface ContactProps {
  content: Content['contact'];
}

const Contact: React.FC<ContactProps> = ({ content }) => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-serif font-bold mb-6">{content.title}</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Visit our modern clinic in the heart of Yerevan. We provide a comfortable environment for your perfect smile.
            </p>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-8">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 text-white shadow-lg shadow-primary/30">
                        <Phone size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Phone</h4>
                        <a href={`tel:${SOCIAL_LINKS.phone.replace(/\s/g, '')}`} className="text-xl font-medium hover:text-primary transition-colors">
                        {SOCIAL_LINKS.phoneFormatted}
                        </a>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 text-white shadow-lg shadow-primary/30">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Address</h4>
                        <p className="text-xl font-medium">{content.address}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 text-white shadow-lg shadow-primary/30">
                        <Mail size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Email</h4>
                        <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-xl font-medium hover:text-primary transition-colors break-all">
                        {SOCIAL_LINKS.email}
                        </a>
                    </div>
                </div>
            </div>

            <div className="mt-8">
              <a 
                href={SOCIAL_LINKS.instagram} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-3 w-full border border-white/20 hover:bg-white hover:text-slate-900 text-white py-4 rounded-full font-semibold transition-all duration-300"
              >
                <Instagram size={20} /> Follow us on Instagram
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 h-[400px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
             <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.563608149842!2d44.50978731538964!3d40.17424497939396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406abce3e0b85293%3A0x6b77247239243775!2s12%20Movses%20Khorenatsi%20Street%2C%20Yerevan%200010!5e0!3m2!1sen!2sam!4v1677611234567!5m2!1sen!2sam" 
              className="w-full h-full grayscale-[0.8] invert-[0.9]"
              style={{border:0}} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
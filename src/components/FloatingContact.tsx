import React from 'react';
import { Phone, Send, Instagram } from 'lucide-react';

export const FloatingContact: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* Instagram */}
      <a
        href="https://www.instagram.com/zinalux_uzb/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-xl hover:scale-110 hover:bg-neutral-800 transition-all group"
        title="Instagram: @zinalux_uzb"
      >
        <Instagram className="w-5 h-5" />
      </a>

      {/* Telegram */}
      <a
        href="https://t.me/Azimboy_2828"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-xl hover:scale-110 hover:bg-neutral-800 transition-all group"
        title="Telegram: @Azimboy_2828"
      >
        <Send className="w-5 h-5" />
      </a>

      {/* Phone */}
      <a
        href="tel:+998972552828"
        className="w-12 h-12 rounded-full gold-gradient-bg text-black flex items-center justify-center shadow-xl shadow-amber-600/40 hover:scale-110 transition-all animate-bounce"
        title="Telefon: +998 97 255 28 28"
      >
        <Phone className="w-5 h-5 fill-current" />
      </a>
    </div>
  );
};

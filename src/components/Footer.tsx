import React from 'react';
import { Phone, Instagram, Send, MapPin, Sparkles, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="aloqa" className="bg-black text-gray-400 border-t border-amber-500/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-neutral-900">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg gold-gradient-bg flex items-center justify-center text-black font-extrabold font-luxury text-xl">
                Z
              </div>
              <div>
                <span className="text-2xl font-black font-luxury tracking-widest gold-gradient-text">ZINALUX</span>
                <span className="block text-[9px] tracking-[0.25em] text-amber-300/70 uppercase">Premium Interyer</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              15 yillik tajriba va mahorat bilan oshxona mebellari, yog‘och zinapoyalar va MDF eshiklar yasash bo‘yicha yetakchi ustaxona.
            </p>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>15 Yillik Tajriba</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold font-luxury text-white uppercase tracking-wider mb-4">Sahifalar</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#katalog" className="hover:text-amber-400 transition-colors">Oshxona Mebellari</a></li>
              <li><a href="#katalog" className="hover:text-amber-400 transition-colors">Yog‘och Zinapoyalar</a></li>
              <li><a href="#katalog" className="hover:text-amber-400 transition-colors">MDF Eshiklar</a></li>
              <li><a href="#tajriba" className="hover:text-amber-400 transition-colors">15 Yillik Tajriba</a></li>
              <li><a href="#instagram" className="hover:text-amber-400 transition-colors">Instagram Reels</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold font-luxury text-white uppercase tracking-wider mb-4">Bog'lanish</h4>
            <ul className="space-y-3 text-xs">
              <li>
                <a href="tel:+998972552828" className="flex items-center space-x-2 hover:text-amber-400 transition-colors">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-semibold text-white">+998 97 255 28 28</span>
                </a>
              </li>
              <li>
                <a href="https://t.me/Azimboy_2828" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-amber-400 transition-colors">
                  <Send className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Telegram: @Azimboy_2828</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/zinalux_uzb/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-amber-400 transition-colors">
                  <Instagram className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Instagram: @zinalux_uzb</span>
                </a>
              </li>
              <li className="flex items-start space-x-2 pt-1">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>O‘zbekiston Respublikasi, Toshkent shahri va viloyatlar</span>
              </li>
            </ul>
          </div>

          {/* Working Hours / Note */}
          <div>
            <h4 className="text-sm font-bold font-luxury text-white uppercase tracking-wider mb-4">Ish Vaqti</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Dushanba — Shanba: 09:00 — 19:00<br />
              Yakshanba: Dam olish kuni
            </p>
            <div className="mt-6 p-4 rounded-xl bg-neutral-900 border border-amber-500/20 text-xs text-amber-300">
              <p className="font-semibold">Bepul maslahat va o'lchov uchun hoziroq qo'ng'iroq qiling!</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} ZINALUX. Barcha huquqlar himoyalangan.</p>
          <p className="text-amber-400/80 font-medium">15 Yillik Tajriba — Sifat va Mahorat</p>
        </div>
      </div>
    </footer>
  );
};

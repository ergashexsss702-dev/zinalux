import React from 'react';
import { Sparkles, ArrowRight, Award, ShieldCheck, CheckCircle } from 'lucide-react';

interface HeroSectionProps {
  onOpenOrder: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenOrder }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-neutral-950 to-black py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Luxury Glows & Image Overlay */}
      <div className="absolute inset-0 opacity-25 mix-blend-luminosity bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')` }}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      
      {/* Golden ambient light circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative max-w-5xl mx-auto text-center z-10 space-y-8">
        {/* Experience Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-amber-500/10 animate-float">
          <Award className="w-4 h-4 text-amber-400" />
          <span>15 YILLIK TAJRIBA — SIFAT VA MAHORAT</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-luxury tracking-wider leading-tight">
          HAYOTINGIZGA <span className="gold-gradient-text">HASHAMAT</span> VA GO‘ZALLIK ULASHING
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-xl text-gray-300 font-light leading-relaxed">
          ZINALUX — Yuqori sifatli oshxona mebellari, betakror yog‘och zinapoyalar va eksklyuziv MDF eshiklar ishlab chiqarish bo‘yicha sizning ishonchli ustaxonangiz.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenOrder}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold tracking-wider text-black gold-gradient-bg shadow-xl shadow-amber-600/30 hover:opacity-95 transition-all transform hover:-translate-y-1 uppercase text-sm flex items-center justify-center space-x-3 group"
          >
            <Sparkles className="w-4 h-4" />
            <span>BUYURTMA BERISH</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#katalog"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold tracking-wider text-amber-300 bg-neutral-900/80 border border-amber-500/40 hover:bg-neutral-800 transition-all text-center text-sm uppercase"
          >
            Katalogni Ko‘rish
          </a>
        </div>

        {/* Features list */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 max-w-3xl mx-auto text-left">
          <div className="luxury-card p-5 rounded-xl border border-amber-500/20 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-luxury text-amber-300">15 Yillik Tajriba</h3>
              <p className="text-xs text-gray-400 mt-1">Professional ustalar jamoasi va mukammal natija</p>
            </div>
          </div>

          <div className="luxury-card p-5 rounded-xl border border-amber-500/20 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-luxury text-amber-300">Individual O‘lchov</h3>
              <p className="text-xs text-gray-400 mt-1">Har bir xonadonga maxsus dizayn va loyiha</p>
            </div>
          </div>

          <div className="luxury-card p-5 rounded-xl border border-amber-500/20 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-luxury text-amber-300">Sifat Kafolati</h3>
              <p className="text-xs text-gray-400 mt-1">Faqat saralangan va ekologik toza materiallar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Award, Hammer, ShieldCheck, Star, Users, CheckCircle2 } from 'lucide-react';

export const MastersSection: React.FC = () => {
  return (
    <section id="tajriba" className="py-24 bg-neutral-950 relative overflow-hidden border-y border-amber-500/20">
      {/* Ambient background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase">
            <Award className="w-4 h-4" />
            <span>Professional Ustaxona</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-luxury tracking-wider gold-gradient-text">
            15 YILLIK TAJRIBA — SIFAT VA MAHORAT
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
            Bizning ustalarimiz har bir yog‘och bo‘lagi va MDF panelga o‘z tajribasi, muhabbati va mukammallik ruhini singdiradi. Har bir buyurtma — bu san'at asari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="luxury-card p-8 rounded-2xl border border-amber-500/20 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
              <Hammer className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-luxury text-amber-300">15+ Yillik Tajriba</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              2011 yildan buyon minglab mamnun mijozlar uchun eng sara oshxona mebellari, zinapoyalar va eshiklarni yasab kelmoqdamiz.
            </p>
          </div>

          <div className="luxury-card p-8 rounded-2xl border border-amber-500/20 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
              <Star className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-luxury text-amber-300">Premium Materiallar</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Faqat eng yuqori navli tabiiy yog‘ochlar (eman, yong‘oq) va Germaniya hamda Italiya ishlab chiqaruvchilarining furnituralaridan foydalanamiz.
            </p>
          </div>

          <div className="luxury-card p-8 rounded-2xl border border-amber-500/20 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-luxury text-amber-300">Ishonchli Kafolat</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Barcha tayyor mahsulotlarimizga 15 yilgacha rasmiy kafolat beramiz. O‘rnatish va texnik xizmat ko‘rsatish o‘z zimmamizda.
            </p>
          </div>
        </div>

        {/* Master Showcase Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 luxury-card p-8 sm:p-12">
          <div className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1600&q=80')` }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>

          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center space-x-2 text-amber-400 text-xs font-semibold uppercase tracking-widest">
              <Users className="w-4 h-4" />
              <span>ZINALUX Ustaxona Jamoasi</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold font-luxury text-white">
              Har bir tafsilotda mukammallik va e'tibor
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
              Bizning ustalarimiz o‘z kasbining haqiqiy ustalari bo‘lib, uyingizning o‘lchami va dizayniga mos keladigan eng mukammal yechimlarni taqdim etadilar.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center space-x-2 text-amber-300 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Bepul o'lchov va maslahat</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-300 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Tezkor va sifatli o'rnatish</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

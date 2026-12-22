import React from 'react';
import { Instagram, Play, ExternalLink } from 'lucide-react';
import { InstagramReel } from '../types';

interface InstagramReelsSectionProps {
  reels: InstagramReel[];
}

export const InstagramReelsSection: React.FC<InstagramReelsSectionProps> = ({ reels }) => {
  return (
    <section id="instagram" className="py-24 bg-neutral-950 relative border-t border-amber-500/20">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase">
              <Instagram className="w-3.5 h-3.5" />
              <span>@zinalux_uzb</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-luxury tracking-wider gold-gradient-text">
              INSTAGRAM REELS & VIDEO
            </h2>
            <p className="text-gray-400 text-sm sm:text-base font-light max-w-xl">
              Ish jarayonimiz, tayyor mahsulotlarimiz va mijozlarimiz sharhlarini Instagram sahifamizda kuzatib boring.
            </p>
          </div>

          <a
            href="https://www.instagram.com/zinalux_uzb/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-neutral-900 border border-amber-500/40 text-amber-300 hover:bg-neutral-800 transition-all shadow-lg"
          >
            <Instagram className="w-4 h-4 text-amber-400" />
            <span>Instagram Sahifasiga O'tish</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1" />
          </a>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="luxury-card rounded-2xl overflow-hidden border border-amber-500/20 group relative flex flex-col"
            >
              {/* Thumbnail with play button overlay */}
              <div className="relative h-96 overflow-hidden bg-neutral-900">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-black/40 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <a
                    href="https://www.instagram.com/zinalux_uzb/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center text-black shadow-xl shadow-amber-600/40 group-hover:scale-110 transition-transform"
                    title="Instagram-da videoni ko'rish"
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </a>
                </div>

                <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                  {reel.category}
                </span>
              </div>

              {/* Title and Action */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <h3 className="text-lg font-bold font-luxury text-white group-hover:text-amber-300 transition-colors">
                  {reel.title}
                </h3>

                <a
                  href="https://www.instagram.com/zinalux_uzb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-neutral-900 border border-amber-500/30 text-amber-300 hover:bg-neutral-800 transition-all flex items-center justify-center space-x-2"
                >
                  <Instagram className="w-3.5 h-3.5 text-amber-400" />
                  <span>Instagram-da Ko'rish</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

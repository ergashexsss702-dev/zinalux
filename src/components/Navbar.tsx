import React, { useState } from 'react';
import { Phone, Shield, Menu, X, Instagram, Send, Sparkles } from 'lucide-react';
import { Customer } from '../types';

interface NavbarProps {
  currentUser: Customer | null;
  onOpenOrder: () => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, onOpenOrder, onOpenAdmin, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-lg gold-gradient-bg flex items-center justify-center text-black font-extrabold font-luxury text-xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            Z
          </div>
          <div>
            <span className="text-2xl font-black font-luxury tracking-widest gold-gradient-text">ZINALUX</span>
            <span className="block text-[9px] tracking-[0.25em] text-amber-300/70 uppercase">Premium Interyer</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#katalog" className="text-sm font-medium text-gray-300 hover:text-amber-400 transition-colors">Katalog</a>
          <a href="#tajriba" className="text-sm font-medium text-gray-300 hover:text-amber-400 transition-colors">15 Yillik Tajriba</a>
          <a href="#instagram" className="text-sm font-medium text-gray-300 hover:text-amber-400 transition-colors">Instagram</a>
          <a href="#aloqa" className="text-sm font-medium text-gray-300 hover:text-amber-400 transition-colors">Bog'lanish</a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:+998972552828"
            className="flex items-center space-x-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-neutral-900 border border-amber-500/30 text-amber-300 hover:border-amber-400 hover:bg-neutral-800 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>+998 97 255 28 28</span>
          </a>

          <button
            onClick={onOpenOrder}
            className="flex items-center space-x-2 text-xs font-bold px-4 py-2.5 rounded-lg gold-gradient-bg text-black shadow-md shadow-amber-600/20 hover:opacity-95 transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Buyurtma Berish</span>
          </button>

          <button
            onClick={onOpenAdmin}
            title="Admin panel"
            className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-gray-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
          >
            <Shield className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            onClick={onOpenOrder}
            className="text-xs font-bold px-3 py-2 rounded-lg gold-gradient-bg text-black uppercase tracking-wider"
          >
            Buyurtma
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-300 hover:text-amber-400"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-neutral-950 border-b border-amber-500/20 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          <a
            href="#katalog"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-gray-300 hover:text-amber-400 border-b border-neutral-900"
          >
            Katalog
          </a>
          <a
            href="#tajriba"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-gray-300 hover:text-amber-400 border-b border-neutral-900"
          >
            15 Yillik Tajriba
          </a>
          <a
            href="#instagram"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-gray-300 hover:text-amber-400 border-b border-neutral-900"
          >
            Instagram
          </a>
          <a
            href="#aloqa"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-gray-300 hover:text-amber-400 border-b border-neutral-900"
          >
            Bog'lanish
          </a>

          <div className="pt-2 flex flex-col space-y-2">
            <a
              href="tel:+998972552828"
              className="flex items-center justify-center space-x-2 text-xs font-semibold py-2.5 rounded-lg bg-neutral-900 border border-amber-500/30 text-amber-300"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+998 97 255 28 28</span>
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
              className="flex items-center justify-center space-x-2 text-xs font-medium py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-gray-400"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

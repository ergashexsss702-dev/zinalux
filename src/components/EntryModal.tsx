import React, { useState } from 'react';
import { ShieldCheck, User, Phone, CheckCircle2 } from 'lucide-react';
import { addCustomer } from '../services/storage';
import { Customer } from '../types';

interface EntryModalProps {
  onSuccess: (customer: Customer) => void;
}

export const EntryModal: React.FC<EntryModalProps> = ({ onSuccess }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Iltimos, ism va familiyangizni kiriting.');
      return;
    }
    const cleanPhone = phone.replace(/[^\+\d]/g, '');
    if (cleanPhone.length < 9) {
      setError('Iltimos, to‘g‘ri telefon raqam kiriting.');
      return;
    }
    if (!agreed) {
      setError('Saytdan foydalanish uchun shartlarga rozilik berishingiz kerak.');
      return;
    }

    const customer = addCustomer({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: cleanPhone,
      agreedToTerms: agreed
    });

    onSuccess(customer);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md p-8 overflow-hidden luxury-card rounded-2xl border border-amber-500/30">
        {/* Background ambient glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3 shadow-lg shadow-amber-500/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold font-luxury tracking-wider gold-gradient-text">ZINALUX</h2>
          <p className="text-sm text-gray-400 mt-1">Premium interyer va mebellar olamiga xush kelibsiz</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Ism</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                placeholder="Ismingizni kiriting"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Familiya</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                placeholder="Familiyangizni kiriting"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Telefon Raqam</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <Phone className="w-4 h-4" />
              </span>
              <input
                type="tel"
                required
                placeholder="+998 97 255 28 28"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
              />
            </div>
          </div>

          <div className="flex items-start space-x-3 pt-2">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-amber-500/40 text-amber-600 focus:ring-amber-500 bg-neutral-900"
            />
            <label htmlFor="terms" className="text-xs text-gray-400 leading-relaxed">
              Shaxsiy ma'lumotlarim xavfsiz saqlanishiga va ZINALUX mutaxassislari men bilan bog‘lanishiga roziman.
            </label>
          </div>

          {error && (
            <p className="text-xs text-red-400 font-medium text-center bg-red-950/40 py-2 rounded-lg border border-red-900/50">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl font-bold tracking-wider text-black gold-gradient-bg shadow-lg shadow-amber-600/30 hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5 uppercase text-sm mt-4 flex items-center justify-center space-x-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>KIRISH VA DAVOM ETISH</span>
          </button>
        </form>
      </div>
    </div>
  );
};

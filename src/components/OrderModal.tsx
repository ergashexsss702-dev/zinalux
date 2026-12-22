import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, User, Phone, Layers, FileText } from 'lucide-react';
import { addOrder } from '../services/storage';
import { Customer } from '../types';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: Customer | null;
  initialProduct?: string;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  initialProduct
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [productType, setProductType] = useState('Oshxona mebellari');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setFirstName(currentUser.firstName);
      setLastName(currentUser.lastName);
      setPhone(currentUser.phone);
    }
    if (initialProduct) {
      if (initialProduct.toLowerCase().includes('oshxona')) setProductType('Oshxona mebellari');
      else if (initialProduct.toLowerCase().includes('zinapoya')) setProductType('Yog‘och zinapoyalar');
      else if (initialProduct.toLowerCase().includes('eshik')) setProductType('MDF eshiklar');
      else setProductType('Oshxona mebellari');
    }
  }, [currentUser, initialProduct, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) return;

    addOrder({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      productType,
      notes: notes.trim()
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg p-8 overflow-hidden luxury-card rounded-2xl border border-amber-500/30">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-neutral-900 text-gray-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-12 space-y-4 animate-fadeIn">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold font-luxury gold-gradient-text">Buyurtmangiz qabul qilindi!</h3>
            <p className="text-sm text-gray-300 max-w-sm mx-auto">
              Tez orada ZINALUX mutaxassislari siz bilan bog‘lanib, barcha tafsilotlarni kelishib oladilar.
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-luxury tracking-wider gold-gradient-text">BUYURTMA BERISH</h3>
              <p className="text-sm text-gray-400 mt-1">Ma'lumotlaringizni qoldiring, mutaxassislarimiz aloqaga chiqishadi</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Ism</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Ismingiz"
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
                      placeholder="Familiyangiz"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
                    />
                  </div>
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

              <div>
                <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Mahsulot Turi</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    <Layers className="w-4 h-4" />
                  </span>
                  <select
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input bg-neutral-900"
                  >
                    <option value="Oshxona mebellari">Oshxona mebellari</option>
                    <option value="Yog‘och zinapoyalar">Yog‘och zinapoyalar</option>
                    <option value="MDF eshiklar">MDF eshiklar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Qo'shimcha Izoh (Ixtiyoriy)</label>
                <div className="relative">
                  <span className="absolute top-3 left-3 text-gray-500">
                    <FileText className="w-4 h-4" />
                  </span>
                  <textarea
                    rows={3}
                    placeholder="O'lcham, dizayn yoki savollaringiz..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl font-bold tracking-wider text-black gold-gradient-bg shadow-lg shadow-amber-600/30 hover:opacity-95 transition-all uppercase text-sm mt-2 flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>BUYURTMANI YUBORISH</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

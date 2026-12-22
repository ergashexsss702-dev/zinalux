import React, { useState, useEffect } from 'react';
import { X, Shield, Lock, User, Phone, Trash2, Plus, Package, ClipboardList, Instagram, CheckCircle, LogOut } from 'lucide-react';
import { Product, Order, Customer, InstagramReel } from '../types';
import {
  getProducts,
  addProduct,
  deleteProduct,
  getOrders,
  updateOrderStatus,
  deleteOrder,
  getCustomers,
  getReels,
  saveReels
} from '../services/storage';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'customers' | 'reels'>('orders');

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [reels, setReels] = useState<InstagramReel[]>([]);

  // New product form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'oshxona' | 'zinapoya' | 'eshik'>('oshxona');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      setProducts(getProducts());
      setOrders(getOrders());
      setCustomers(getCustomers());
      setReels(getReels());
    }
  }, [isLoggedIn]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'zinalux2026') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Login yoki parol noto‘g‘ri!');
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newImage) return;

    addProduct({
      title: newTitle,
      category: newCategory,
      description: newDesc || 'Premium sifatli ZINALUX mahsuloti.',
      images: [newImage],
      features: ['Tabiiy material', '15 yil kafolat', 'Individual o‘lchov']
    });

    setProducts(getProducts());
    setNewTitle('');
    setNewDesc('');
    setNewImage('');
  };

  const handleDeleteProd = (id: string) => {
    deleteProduct(id);
    setProducts(getProducts());
  };

  const handleUpdateStatus = (id: string, status: Order['status']) => {
    updateOrderStatus(id, status);
    setOrders(getOrders());
  };

  const handleDeleteOrd = (id: string) => {
    deleteOrder(id);
    setOrders(getOrders());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[85vh] p-6 sm:p-8 overflow-hidden luxury-card rounded-3xl border border-amber-500/40 flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2.5 rounded-xl bg-neutral-900 text-gray-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isLoggedIn ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-md p-8 bg-neutral-950/80 rounded-2xl border border-amber-500/30 shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-luxury gold-gradient-text">ADMIN PANEL</h3>
                <p className="text-xs text-gray-400">ZINALUX boshqaruv tizimiga kirish</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Login</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="admin"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-300/80 uppercase tracking-wider mb-1">Parol</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm rounded-xl luxury-input"
                    />
                  </div>
                </div>

                {loginError && (
                  <p className="text-xs text-red-400 font-medium text-center bg-red-950/40 py-2 rounded-lg border border-red-900/50">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-bold tracking-wider text-black gold-gradient-bg shadow-lg shadow-amber-600/30 hover:opacity-95 transition-all uppercase text-sm mt-2"
                >
                  KIRISH
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header & Tabs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-neutral-900 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg gold-gradient-bg flex items-center justify-center text-black font-bold">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-luxury gold-gradient-text">ZINALUX ADMIN</h3>
                  <p className="text-xs text-gray-400">Buyurtmalar va mahsulotlarni boshqarish</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                    activeTab === 'orders' ? 'gold-gradient-bg text-black' : 'bg-neutral-900 text-gray-400 hover:text-amber-300'
                  }`}
                >
                  Buyurtmalar ({orders.length})
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                    activeTab === 'products' ? 'gold-gradient-bg text-black' : 'bg-neutral-900 text-gray-400 hover:text-amber-300'
                  }`}
                >
                  Mahsulotlar ({products.length})
                </button>
                <button
                  onClick={() => setActiveTab('customers')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                    activeTab === 'customers' ? 'gold-gradient-bg text-black' : 'bg-neutral-900 text-gray-400 hover:text-amber-300'
                  }`}
                >
                  Mijozlar ({customers.length})
                </button>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="p-2 rounded-lg bg-neutral-900 text-red-400 hover:bg-red-950/40 transition-colors ml-2"
                  title="Chiqish"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto py-6 pr-2">
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider">Kelib tushgan buyurtmalar</h4>
                  {orders.length === 0 ? (
                    <p className="text-sm text-gray-500 py-8 text-center">Hozircha buyurtmalar mavjud emas.</p>
                  ) : (
                    <div className="grid grid-cols-1 gap-4">
                      {orders.map((ord) => (
                        <div key={ord.id} className="p-5 rounded-2xl bg-neutral-900/80 border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-white text-base">{ord.firstName} {ord.lastName}</span>
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                ord.status === 'yangi' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                                ord.status === 'bajarilmoqda' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' :
                                'bg-green-500/20 text-green-300 border border-green-500/40'
                              }`}>
                                {ord.status}
                              </span>
                            </div>
                            <p className="text-xs text-amber-400 font-semibold">{ord.productType}</p>
                            <p className="text-xs text-gray-400">Tel: <a href={`tel:${ord.phone}`} className="text-white hover:underline">{ord.phone}</a></p>
                            {ord.notes && <p className="text-xs text-gray-300 italic pt-1">"{ord.notes}"</p>}
                            <p className="text-[10px] text-gray-500">{new Date(ord.createdAt).toLocaleString()}</p>
                          </div>

                          <div className="flex items-center space-x-2">
                            <select
                              value={ord.status}
                              onChange={(e) => handleUpdateStatus(ord.id, e.target.value as Order['status'])}
                              className="px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-amber-300 font-medium"
                            >
                              <option value="yangi">Yangi</option>
                              <option value="bajarilmoqda">Bajarilmoqda</option>
                              <option value="bajarildi">Bajarildi</option>
                            </select>

                            <button
                              onClick={() => handleDeleteOrd(ord.id)}
                              className="p-2 rounded-xl bg-red-950/40 border border-red-900/50 text-red-400 hover:bg-red-900/50 transition-colors"
                              title="O'chirish"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'products' && (
                <div className="space-y-6">
                  {/* Add Product Form */}
                  <div className="p-6 rounded-2xl bg-neutral-900/60 border border-amber-500/20 space-y-4">
                    <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center space-x-2">
                      <Plus className="w-4 h-4" />
                      <span>Yangi Mahsulot Qo'shish</span>
                    </h4>

                    <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 mb-1">Nomi</label>
                        <input
                          type="text"
                          required
                          placeholder="Masalan: Luxury Eman Oshxona"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm rounded-xl luxury-input"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-400 mb-1">Kategoriya</label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as any)}
                          className="w-full px-4 py-2.5 text-sm rounded-xl luxury-input bg-neutral-900"
                        >
                          <option value="oshxona">Oshxona mebellari</option>
                          <option value="zinapoya">Yog‘och zinapoyalar</option>
                          <option value="eshik">MDF eshiklar</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-400 mb-1">Rasm URL (Unsplash yoki rasm havolasi)</label>
                        <input
                          type="url"
                          required
                          placeholder="https://images.unsplash.com/..."
                          value={newImage}
                          onChange={(e) => setNewImage(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm rounded-xl luxury-input"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-400 mb-1">Tavsif</label>
                        <textarea
                          rows={2}
                          placeholder="Mahsulot haqida qisqacha ma'lumot..."
                          value={newDesc}
                          onChange={(e) => setNewDesc(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm rounded-xl luxury-input"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <button
                          type="submit"
                          className="py-3 px-6 rounded-xl font-bold text-xs uppercase tracking-wider gold-gradient-bg text-black shadow-md hover:opacity-95 transition-all flex items-center justify-center space-x-2"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Mahsulotni Saqlash</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Existing Products list */}
                  <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider pt-4">Mavjud Mahsulotlar</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((p) => (
                      <div key={p.id} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex space-x-4 items-center">
                        <img src={p.images[0]} alt="" className="w-16 h-16 object-cover rounded-lg shrink-0 border border-neutral-800" />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-bold text-white truncate">{p.title}</h5>
                          <span className="text-[10px] text-amber-400 uppercase font-semibold">{p.category}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteProd(p.id)}
                          className="p-2 rounded-lg bg-red-950/40 text-red-400 hover:bg-red-900/50 transition-colors"
                          title="O'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'customers' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider">Ro'yxatdan o'tgan mijozlar</h4>
                  {customers.length === 0 ? (
                    <p className="text-sm text-gray-500 py-8 text-center">Hozircha mijozlar mavjud emas.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {customers.map((c) => (
                        <div key={c.id} className="p-4 rounded-xl bg-neutral-900/80 border border-amber-500/20 flex items-center justify-between">
                          <div className="space-y-1">
                            <h5 className="font-bold text-white text-sm">{c.firstName} {c.lastName}</h5>
                            <p className="text-xs text-amber-400 font-medium">Tel: <a href={`tel:${c.phone}`} className="hover:underline">{c.phone}</a></p>
                            <p className="text-[10px] text-gray-500">{new Date(c.createdAt).toLocaleString()}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-[10px] font-bold">
                            Faol
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

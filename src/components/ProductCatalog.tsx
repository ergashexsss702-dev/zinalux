import React, { useState } from 'react';
import { Product } from '../types';
import { Sparkles, Eye, Check, ChevronRight, Layers, Home, DoorClosed } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  onOpenOrderWithProduct: (productName: string) => void;
  onOpenImageModal: (url: string, title: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onOpenOrderWithProduct,
  onOpenImageModal
}) => {
  const [activeTab, setActiveTab] = useState<'oshxona' | 'zinapoya' | 'eshik'>('oshxona');

  const filteredProducts = products.filter(p => p.category === activeTab);

  return (
    <section id="katalog" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Eksklyuziv Katalog</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-luxury tracking-wider gold-gradient-text">
            MAHSULOTLARIMIZ
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-light">
            Uyingiz ko‘rki va qulayligi uchun yaratilgan eng sara mebel va interyer elementlari
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          <button
            onClick={() => setActiveTab('oshxona')}
            className={`flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wider transition-all duration-300 uppercase ${
              activeTab === 'oshxona'
                ? 'gold-gradient-bg text-black shadow-lg shadow-amber-600/30 scale-105'
                : 'bg-neutral-900 text-gray-300 border border-neutral-800 hover:border-amber-500/40 hover:text-amber-300'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Oshxona Mebellari</span>
          </button>

          <button
            onClick={() => setActiveTab('zinapoya')}
            className={`flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wider transition-all duration-300 uppercase ${
              activeTab === 'zinapoya'
                ? 'gold-gradient-bg text-black shadow-lg shadow-amber-600/30 scale-105'
                : 'bg-neutral-900 text-gray-300 border border-neutral-800 hover:border-amber-500/40 hover:text-amber-300'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Yog‘och Zinapoyalar</span>
          </button>

          <button
            onClick={() => setActiveTab('eshik')}
            className={`flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wider transition-all duration-300 uppercase ${
              activeTab === 'eshik'
                ? 'gold-gradient-bg text-black shadow-lg shadow-amber-600/30 scale-105'
                : 'bg-neutral-900 text-gray-300 border border-neutral-800 hover:border-amber-500/40 hover:text-amber-300'
            }`}
          >
            <DoorClosed className="w-4 h-4" />
            <span>MDF Eshiklar</span>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="luxury-card rounded-2xl overflow-hidden border border-amber-500/20 flex flex-col group"
            >
              {/* Product Image & Gallery preview */}
              <div className="relative h-72 overflow-hidden bg-neutral-900">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80"></div>
                
                {/* Zoom button overlay */}
                <button
                  onClick={() => onOpenImageModal(product.images[0], product.title)}
                  className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-amber-500/40 text-amber-300 hover:bg-black hover:text-amber-400 transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                  title="Kattalashtirib ko'rish"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {product.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-amber-500 text-black text-xs font-bold uppercase tracking-wider shadow-md">
                    Top Model
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold font-luxury text-white group-hover:text-amber-300 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-1.5 pt-2">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-amber-300/80">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional gallery thumbs if available */}
                {product.images.length > 1 && (
                  <div className="flex space-x-2 pt-2 border-t border-neutral-900">
                    {product.images.slice(1, 4).map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => onOpenImageModal(img, `${product.title} - Rasm ${idx + 2}`)}
                        className="w-12 h-12 rounded-lg overflow-hidden border border-neutral-800 hover:border-amber-500 transition-colors"
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Order Button (NO PRICES) */}
                <div className="pt-4 border-t border-neutral-900">
                  <button
                    onClick={() => onOpenOrderWithProduct(product.title)}
                    className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider gold-gradient-bg text-black shadow-md shadow-amber-600/20 hover:opacity-95 transition-all flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Buyurtma Berish</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

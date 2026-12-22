import React, { useState, useEffect } from 'react';
import { getCurrentUser, logoutUser, getProducts, getReels } from './services/storage';
import { Customer, Product, InstagramReel } from './types';
import { EntryModal } from './components/EntryModal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MastersSection } from './components/MastersSection';
import { ProductCatalog } from './components/ProductCatalog';
import { InstagramReelsSection } from './components/InstagramReelsSection';
import { OrderModal } from './components/OrderModal';
import { ImageModal } from './components/ImageModal';
import { AdminModal } from './components/AdminModal';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';

export default function App() {
  const [currentUser, setCurrentUser] = useState<Customer | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [reels, setReels] = useState<InstagramReel[]>([]);

  // Modals state
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<string | undefined>(undefined);
  
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [activeImageUrl, setActiveImageUrl] = useState('');
  const [activeImageTitle, setActiveImageTitle] = useState('');

  const [adminModalOpen, setAdminModalOpen] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    setProducts(getProducts());
    setReels(getReels());
  }, []);

  const handleEntrySuccess = (customer: Customer) => {
    setCurrentUser(customer);
  };

  const handleOpenOrderWithProduct = (productName: string) => {
    setSelectedProductForOrder(productName);
    setOrderModalOpen(true);
  };

  const handleOpenImageModal = (url: string, title: string) => {
    setActiveImageUrl(url);
    setActiveImageTitle(title);
    setImageModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col selection:bg-amber-500 selection:text-black">
      {/* First-time Entry Modal if user hasn't registered */}
      {!currentUser && (
        <EntryModal onSuccess={handleEntrySuccess} />
      )}

      {/* Navigation */}
      <Navbar
        currentUser={currentUser}
        onOpenOrder={() => {
          setSelectedProductForOrder(undefined);
          setOrderModalOpen(true);
        }}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onLogout={() => {
          logoutUser();
          setCurrentUser(null);
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection
          onOpenOrder={() => {
            setSelectedProductForOrder(undefined);
            setOrderModalOpen(true);
          }}
        />

        <MastersSection />

        <ProductCatalog
          products={products}
          onOpenOrderWithProduct={handleOpenOrderWithProduct}
          onOpenImageModal={handleOpenImageModal}
        />

        <InstagramReelsSection reels={reels} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Contact Widget */}
      <FloatingContact />

      {/* Modals */}
      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        currentUser={currentUser}
        initialProduct={selectedProductForOrder}
      />

      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        imageUrl={activeImageUrl}
        imageTitle={activeImageTitle}
      />

      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => {
          setAdminModalOpen(false);
          // Refresh products after admin changes
          setProducts(getProducts());
          setReels(getReels());
        }}
      />
    </div>
  );
}

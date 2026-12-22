import React from 'react';
import { X } from 'lucide-react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  imageTitle: string;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  imageTitle
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fadeIn">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-3 rounded-full bg-neutral-900/80 border border-amber-500/40 text-amber-300 hover:bg-black hover:text-amber-400 transition-colors shadow-2xl"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="relative max-w-5xl max-h-[90vh] flex flex-col items-center">
        <img
          src={imageUrl}
          alt={imageTitle}
          className="max-w-full max-h-[80vh] object-contain rounded-2xl border border-amber-500/30 shadow-2xl"
        />
        <h3 className="mt-4 text-lg font-bold font-luxury text-amber-300 text-center tracking-wider">
          {imageTitle}
        </h3>
      </div>
    </div>
  );
};

import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { ProductModalProps } from '../types';
import { modalSizes } from '../data/products';

const ProductModal: React.FC<ProductModalProps> = ({
  selectedProductModal,
  setSelectedProductModal,
  selectedSize,
  setSelectedSize,
  handleCompletePurchase
}) => {
  if (!selectedProductModal) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#e5e2e1] animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={() => setSelectedProductModal(null)}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#f1edec] hover:bg-[#e5e2e1] text-[#1c1b1b] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <span className={`${selectedProductModal.badgeColor} text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}>
            {selectedProductModal.badge}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
            {selectedProductModal.category}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5 aspect-[3/4] rounded-2xl overflow-hidden bg-[#f7f3f2]">
            <img
              src={selectedProductModal.image}
              alt={selectedProductModal.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div>
              <h3 className="font-extrabold text-2xl text-[#1c1b1b]">
                {selectedProductModal.name}
              </h3>
              <p className="text-xl font-bold text-[#005ab4] mt-1">€{selectedProductModal.price}</p>
            </div>

            <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
              {selectedProductModal.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-2 pt-2 border-t border-[#e5e2e1]">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#747875] block">
                Select Size (EU)
              </label>
              <div className="grid grid-cols-6 gap-2">
                {modalSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#181c22] text-white border-[#181c22]'
                        : 'bg-white text-[#181c22] border-gray-200 hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                handleCompletePurchase([selectedProductModal], selectedSize);
              }}
              className="w-full mt-4 bg-[#0a73e0] hover:bg-[#005ab4] text-white py-4 rounded-full font-bold text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer accent-glow flex items-center justify-center gap-2 shadow-md"
            >
              <span>Reserve Size {selectedSize}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

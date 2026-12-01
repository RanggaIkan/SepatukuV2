import React, { useEffect, useState } from 'react';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { modalSizes } from '../data/products';
import { ProductModalProps } from '../types';

const ProductModal: React.FC<ProductModalProps> = ({
  selectedProductModal,
  setSelectedProductModal,
  onOpenCart,
  onInstantReserve,
  onViewFullProduct
}) => {
  const { addToCart } = useShop();
  const [selectedSize, setSelectedSize] = useState<number>(42);
  const [selectedColorway, setSelectedColorway] = useState<string>('Sand / Sage');

  useEffect(() => {
    if (selectedProductModal) {
      setSelectedColorway(selectedProductModal.defaultColorway);
    }
  }, [selectedProductModal]);

  useEffect(() => {
    if (!selectedProductModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProductModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProductModal, setSelectedProductModal]);

  if (!selectedProductModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setSelectedProductModal(null)}
    >
      <div
        className="bg-[#F9F8F6] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#111315]/12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setSelectedProductModal(null)}
          aria-label="Close product modal"
          className="absolute top-6 right-6 p-2 rounded-full bg-white hover:bg-[#e5e2e1] text-[#111315] transition-colors cursor-pointer border border-[#111315]/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 pr-10">
          <span
            className={`${selectedProductModal.badgeColor} text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}
          >
            {selectedProductModal.badge}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
            {selectedProductModal.category}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5 aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-[#111315]/10">
            <img
              src={selectedProductModal.image}
              alt={selectedProductModal.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div>
              <h3 className="font-extrabold text-2xl text-[#111315]">{selectedProductModal.name}</h3>
              <div className="flex items-baseline gap-2.5 mt-1">
                <p className="text-xl font-bold text-[#111315]">€{selectedProductModal.price}</p>
                {selectedProductModal.originalPrice && (
                  <p className="text-xs text-[#747875] line-through">
                    €{selectedProductModal.originalPrice}
                  </p>
                )}
              </div>
            </div>

            <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
              {selectedProductModal.description}
            </p>

            {/* Colorway Selector */}
            <div className="space-y-2 pt-2 border-t border-[#111315]/10">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-[#747875]">Colorway</span>
                <span className="text-[#964400]">{selectedColorway}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProductModal.colorways.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorway(color.name)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-2 border transition-colors cursor-pointer ${
                      selectedColorway === color.name
                        ? 'bg-[#111315] text-white border-[#111315]'
                        : 'bg-white text-[#111315] border-[#111315]/15 hover:border-[#111315]'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${color.swatchClass}`} />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2 pt-2 border-t border-[#111315]/10">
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
                        ? 'bg-[#111315] text-white border-[#111315]'
                        : 'bg-white text-[#111315] border-gray-200 hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(selectedProductModal, {
                    size: selectedSize,
                    colorway: selectedColorway,
                    quantity: 1
                  });
                  setSelectedProductModal(null);
                  onOpenCart();
                }}
                className="w-full bg-[#111315] hover:bg-black text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Reserve — EU {selectedSize}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onInstantReserve(
                      {
                        product: selectedProductModal,
                        size: selectedSize,
                        colorway: selectedColorway,
                        quantity: 1
                      },
                      'Instant Vault Reserve'
                    );
                    setSelectedProductModal(null);
                  }}
                  className="py-2.5 px-3 rounded-full bg-[#964400] hover:bg-[#7a3700] text-white font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>Instant Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const target = selectedProductModal;
                    setSelectedProductModal(null);
                    onViewFullProduct(target);
                  }}
                  className="py-2.5 px-3 rounded-full bg-white border border-[#111315]/20 hover:border-[#111315] text-[#111315] font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Full Spec Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

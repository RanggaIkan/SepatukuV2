import React from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { CartDrawerProps } from '../types';

const CartDrawer: React.FC<CartDrawerProps> = ({
  isCartOpen,
  setIsCartOpen,
  cartItems,
  cartTotal,
  removeFromCart,
  handleCompletePurchase,
  selectedSize
}) => {
  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)} />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="font-bold text-lg uppercase tracking-wider text-[#181c22]">
                Your Atelier Reserve ({cartItems.length})
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {cartItems.length === 0 ? (
                <p className="text-xs text-gray-500 py-12 text-center">Your reserve list is empty.</p>
              ) : (
                cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-3 rounded-xl bg-[#f9f8f6] items-center justify-between">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-1">
                      <p className="font-bold text-xs uppercase">{item.name}</p>
                      <p className="text-xs text-gray-500">€{item.price}</p>
                    </div>
                    <button onClick={() => removeFromCart(idx)} className="text-xs text-red-500 hover:underline">Remove</button>
                  </div>
                ))
              )}
            </div>
          </div>

          {cartItems.length > 0 && (
            <div className="pt-4 border-t border-gray-100 space-y-4">
              <div className="flex justify-between font-bold text-sm">
                <span>Total Subtotal</span>
                <span>€{cartTotal}</span>
              </div>
              <button
                onClick={() => {
                  handleCompletePurchase(cartItems, selectedSize);
                }}
                className="w-full py-4 bg-[#181c22] text-white text-xs font-bold uppercase tracking-widest rounded-full cursor-pointer hover:bg-black"
              >
                Proceed to Secure Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;

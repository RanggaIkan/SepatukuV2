import React, { useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, UserCheck, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { CartDrawerProps } from '../types';

const CartDrawer: React.FC<CartDrawerProps> = ({ isCartOpen, setIsCartOpen, onCheckout }) => {
  const { isAuthenticated, userProfile } = useAuth();
  const { cartItems, cartTotals, updateCartQuantity, removeFromCart } = useShop();

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-label="Your Atelier Reserve">
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#F9F8F6] p-6 flex flex-col justify-between shadow-2xl border-l border-[#111315]/10">
          <div className="flex-1 overflow-y-auto pr-1">
            <div className="flex items-center justify-between pb-4 border-b border-[#111315]/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#964400]" />
                <h3 className="font-bold text-base sm:text-lg uppercase tracking-wider text-[#111315]">
                  Your Atelier Reserve ({cartTotals.itemCount})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close reserve drawer"
                className="p-2 hover:bg-[#111315]/5 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5 text-[#111315]" />
              </button>
            </div>

            <div className="py-5 space-y-3.5">
              {cartItems.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#E8DCC4]/50 text-[#964400] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#111315]">
                    Your reserve list is empty
                  </p>
                  <p className="text-xs text-[#4A4E57] max-w-xs mx-auto">
                    Select a numbered silhouette from the Vault to hold your EU size and colorway.
                  </p>
                </div>
              ) : (
                cartItems.map((entry) => {
                  const key = `${entry.product.id}-${entry.size}-${entry.colorway}`;
                  return (
                    <div
                      key={key}
                      className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#111315]/10 items-center shadow-2xs"
                    >
                      <img
                        src={entry.product.image}
                        alt={entry.product.name}
                        className="w-18 h-18 object-cover rounded-xl border border-[#111315]/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <p className="font-bold text-xs uppercase text-[#111315] truncate">
                          {entry.product.name}
                        </p>
                        <p className="text-[11px] text-[#4A4E57]">
                          EU {entry.size} · <span className="font-medium text-[#111315]">{entry.colorway}</span>
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center border border-[#111315]/15 rounded-full bg-[#F9F8F6]">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${entry.product.name}`}
                              onClick={() =>
                                updateCartQuantity(entry.product.id, entry.size, entry.colorway, -1)
                              }
                              className="p-1.5 text-[#111315] hover:bg-[#111315]/10 rounded-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold tabular-nums text-[#111315]">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${entry.product.name}`}
                              onClick={() =>
                                updateCartQuantity(entry.product.id, entry.size, entry.colorway, 1)
                              }
                              className="p-1.5 text-[#111315] hover:bg-[#111315]/10 rounded-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-extrabold text-xs text-[#111315]">
                            €{entry.product.price * entry.quantity}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${entry.product.name}`}
                        onClick={() => removeFromCart(entry.product.id, entry.size, entry.colorway)}
                        className="p-1.5 text-[#747875] hover:text-red-600 transition-colors cursor-pointer self-start"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-white border border-[#E8DCC4] space-y-2.5 mb-4">
                {isAuthenticated ? (
                  <div className="flex items-center gap-2 text-[11px] text-[#111315]">
                    <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">
                      Allocating to <strong>{userProfile.name}</strong> ({userProfile.email})
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#964400] block">
                      Guest Reserve Details (Optional)
                    </span>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full Name for Serial Certificate"
                      className="w-full px-3 py-2 rounded-xl bg-[#F9F8F6] border border-[#111315]/12 text-xs text-[#111315] focus:outline-none focus:border-[#111315]"
                    />
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="Email for Receipt Dispatch"
                      className="w-full px-3 py-2 rounded-xl bg-[#F9F8F6] border border-[#111315]/12 text-xs text-[#111315] focus:outline-none focus:border-[#111315]"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="pt-4 border-t border-[#111315]/10 space-y-3 bg-[#F9F8F6]">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#4A4E57]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#111315]">€{cartTotals.subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Vault Member Allocation (21%)</span>
                  <span>-€{cartTotals.discount}</span>
                </div>
                <div className="flex justify-between text-[#4A4E57]">
                  <span>DHL Express Air Freight</span>
                  <span className="font-bold text-emerald-700">COMPLIMENTARY</span>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-[#111315] pt-2 border-t border-[#111315]/10">
                  <span>Total Allocation</span>
                  <span>€{cartTotals.total}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onCheckout('Atelier Reserve Checkout (•••• 8842)', {
                    name: guestName,
                    email: guestEmail
                  })
                }
                className="w-full py-4 bg-[#111315] text-white text-xs font-bold uppercase tracking-widest rounded-full cursor-pointer hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <ShieldCheck className="w-4 h-4 text-[#E8DCC4]" />
                <span>Mint Allocation Pass — €{cartTotals.total}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;

import { useState } from "react";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";

export default function CartSlideOver({ isOpen, onClose, items, onUpdateQty, onRemove, onAddToCart, quickAddProducts = [], showQuickAdd = false }) {
  const [checkingOut, setCheckingOut] = useState(false);
  const total = items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);

  const handleCheckout = async () => {
    if (window.self !== window.top) {
      alert("Checkout works only from a published app. Please open the app in a new tab.");
      return;
    }

    setCheckingOut(true);
    try {
      const response = await base44.functions.invoke("create-checkout-session", { items });
      if (response.data?.url) {
        window.location.href = response.data.url;
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Checkout failed. Please try again.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 250 }}
            className="fixed top-0 right-0 bottom-0 z-[101] w-full md:w-[480px] bg-[#F9F7F2] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-7 border-b border-[#D1D1D1]">
              <span className="font-display text-xl tracking-wide">Your Bag</span>
              <button onClick={onClose} className="focus-copper" aria-label="Close cart">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {items.length === 0 && !showQuickAdd ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={40} strokeWidth={1} className="text-[#D1D1D1]" />
                  <p className="font-sans-clean text-[#121212]/50 text-sm tracking-wide">Your bag is empty.</p>
                </div>
              ) : (
                <>
                {items.length > 0 && (
                  <div className="flex flex-col gap-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 border-b border-[#D1D1D1]/50 pb-6">
                        <div className="w-20 h-20 bg-[#121212]/5 flex-shrink-0 overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col gap-2">
                          <div className="flex justify-between">
                            <span className="font-sans-clean text-sm font-medium">{item.name}</span>
                            <button onClick={() => onRemove(item.id)} className="text-[#D1D1D1] hover:text-[#121212] transition-colors focus-copper">
                              <X size={14} />
                            </button>
                          </div>
                          <span className="font-display text-lg">${item.price}</span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => onUpdateQty(item.id, item.qty - 1)}
                              className="w-7 h-7 border border-[#D1D1D1] flex items-center justify-center hover:border-[#121212] transition-colors focus-copper"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-sans-clean text-sm w-4 text-center">{item.qty}</span>
                            <button
                              onClick={() => onUpdateQty(item.id, item.qty + 1)}
                              className="w-7 h-7 border border-[#D1D1D1] flex items-center justify-center hover:border-[#121212] transition-colors focus-copper"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Add products */}
                {showQuickAdd && quickAddProducts.length > 0 && (
                  <div className="mt-6">
                    <p className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/40 mb-4">
                      {items.length === 0 ? "Choose your mask" : "Add another"}
                    </p>
                    <div className="flex flex-col gap-4">
                      {quickAddProducts.map((p) => {
                        const inCart = items.find((i) => i.id === p.id);
                        return (
                          <div key={p.id} className="flex gap-4 border border-[#D1D1D1] p-4">
                            <div className="w-16 h-16 bg-[#121212]/5 flex-shrink-0 overflow-hidden">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <span className="font-sans-clean text-sm font-medium">{p.name}</span>
                                <div className="font-sans-clean text-[10px] text-[#121212]/40 uppercase tracking-wide">{p.coverage} · {p.leds}</div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="font-display text-lg">${p.price}</span>
                                {inCart ? (
                                  <span className="font-sans-clean text-[10px] text-[#A67C52] tracking-wide uppercase">In Bag ✓</span>
                                ) : (
                                  <button
                                    onClick={() => onAddToCart && onAddToCart(p)}
                                    className="font-sans-clean text-[10px] tracking-[0.2em] uppercase text-[#121212] border border-[#121212] px-4 py-2 hover:bg-[#121212] hover:text-[#F9F7F2] transition-colors focus-copper"
                                  >
                                    Add
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                </>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-7 border-t border-[#D1D1D1]">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-sans-clean text-sm text-[#121212]/60 tracking-wider uppercase">Subtotal</span>
                  <span className="font-display text-3xl">${total}</span>
                </div>
                <p className="font-sans-clean text-xs text-[#A67C52] tracking-wide mb-5">
                  ✓ Complimentary shipping · ✓ 1-year warranty
                </p>
                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="w-full bg-[#121212] text-[#F9F7F2] py-4 font-sans-clean text-sm tracking-[0.2em] uppercase hover:bg-[#A67C52] transition-colors duration-300 focus-copper disabled:opacity-60"
                >
                  {checkingOut ? "Redirecting…" : "Proceed to Checkout"}
                </button>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <span className="font-sans-clean text-[10px] text-[#121212]/40 tracking-wide">Pay with</span>
                  <span className="font-sans-clean text-[10px] font-medium text-[#121212]/60 border border-[#D1D1D1] px-2 py-0.5 rounded">Apple Pay</span>
                  <span className="font-sans-clean text-[10px] font-medium text-[#121212]/60 border border-[#D1D1D1] px-2 py-0.5 rounded">Google Pay</span>
                </div>
                <p className="text-center font-sans-clean text-xs text-[#121212]/40 mt-3">
                  Taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
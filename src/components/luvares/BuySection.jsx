import { useState } from "react";
import { ShieldCheck, Truck, Clock, Award, Star, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { VARIANTS } from "./products";

export default function BuySection({ onAddToCart, onExpressCheckout, variant, onVariantChange }) {
  const [added, setAdded] = useState(false);

  const product = VARIANTS[variant];

  const handleAdd = () => {
    onAddToCart({
      id: product.id,
      priceId: product.priceId,
      name: product.name,
      price: product.price,
      qty: 1,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="buy" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Product image */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={variant}
                src={product.image}
                alt={product.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute top-4 left-4">
              <span className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#F9F7F2] bg-[#121212]/70 backdrop-blur-sm px-3 py-1">
                {product.badge}
              </span>
            </div>
          </div>

          {/* Buy module */}
          <div className="lg:sticky lg:top-32">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#A67C52" className="text-[#A67C52]" />
                ))}
              </div>
              <span className="font-sans-clean text-xs text-[#121212]/50">4.9 (500+ reviews)</span>
            </div>

            <h2 className="font-display text-[clamp(28px,3.5vw,48px)] leading-tight text-[#121212] mb-2 whitespace-pre-line">
              {product.fullTitle}
            </h2>
            <p className="font-sans-clean text-sm text-[#121212]/50 mb-3 max-w-sm">
              {product.desc}
            </p>
            <p className="font-sans-clean text-xs text-[#A67C52] mb-6 max-w-sm">
              {product.includes}
            </p>

            {/* Variant toggle */}
            <div className="mb-8">
              <p className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/40 mb-5">Coverage</p>
              <div className="grid grid-cols-2 gap-0 border border-[#D1D1D1]">
                {Object.entries(VARIANTS).map(([key, v]) => {
                  const isActive = key === variant;
                  return (
                    <button
                      key={key}
                      onClick={() => onVariantChange(key)}
                      className={`relative px-4 pt-5 pb-4 text-left transition-colors duration-200 focus-copper ${
                        isActive ? "bg-[#121212] text-[#F9F7F2]" : "bg-transparent text-[#121212] hover:bg-[#121212]/5"
                      }`}
                    >
                      {key === "face-neck" && (
                        <span className="absolute -top-px left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#A67C52] text-[#F9F7F2] font-sans-clean text-[8px] tracking-[0.2em] uppercase px-2.5 py-1 whitespace-nowrap z-10">
                          Most Popular
                        </span>
                      )}
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-sans-clean text-sm font-medium">{v.name}</span>
                        {isActive && <Check size={13} className="text-[#A67C52]" />}
                      </div>
                      <div className={`font-sans-clean text-[10px] tracking-wider uppercase ${isActive ? "text-[#F9F7F2]/50" : "text-[#121212]/35"}`}>
                        {v.coverage} · {v.leds}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-display text-5xl text-[#121212]">${product.price}</span>
              {product.originalPrice && (
                <span className="font-sans-clean text-sm text-[#D1D1D1] line-through">${product.originalPrice}</span>
              )}
            </div>
            <p className="font-sans-clean text-xs text-[#A67C52] tracking-wide mb-8">
              Or 4 interest-free payments of {product.payment} with Shop Pay
            </p>

            <div className="w-full h-px bg-[#D1D1D1] mb-8" />

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Award, text: "Clinically Proven" },
                { icon: Clock, text: "Cordless Design" },
                { icon: ShieldCheck, text: "1-Year Warranty" },
                { icon: Truck, text: "Free Expedited Shipping" },
              ].map(({ icon: IconComp, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <IconComp size={15} className="text-[#A67C52]" />
                  <span className="font-sans-clean text-xs text-[#121212]/70">{text}</span>
                </div>
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleAdd}
              className={`w-full py-5 font-sans-clean text-sm tracking-[0.2em] uppercase transition-colors duration-300 focus-copper mb-4 ${
                added
                  ? "bg-[#A67C52] text-[#F9F7F2]"
                  : "bg-[#121212] text-[#F9F7F2] hover:bg-[#A67C52]"
              }`}
            >
              {added ? "✓ Added to Bag" : `Add to Bag — $${product.price}`}
            </motion.button>

            <p className="font-sans-clean text-[11px] text-[#121212]/40 tracking-wide text-center mb-4">
              Free Expedited Shipping · 1-Year Warranty · Easy Returns
            </p>

            <button
              onClick={() => onExpressCheckout && onExpressCheckout(product)}
              className="w-full py-4 bg-[#D4C4A8] text-[#121212] font-sans-clean text-sm tracking-[0.1em] uppercase hover:bg-[#C9B99A] transition-colors duration-300 focus-copper flex items-center justify-center gap-2"
            >
              <span>Pay with</span>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span>Pay</span>
            </button>

            <div className="mt-8 pt-6 border-t border-[#D1D1D1]">
              <p className="font-sans-clean text-xs text-[#121212]/40 leading-relaxed">
                <strong className="text-[#121212]/60">1-Year Warranty:</strong> Every Luvarés device is covered by a full 1-year replacement warranty. If anything goes wrong, we'll send you a replacement — no questions asked. Last updated July 2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Truck, ShieldCheck } from "lucide-react";

export default function StickyCTABar({ product, onAddToCart }) {
  const [visible, setVisible] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const buySection = document.getElementById("buy");
    if (!buySection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    observer.observe(buySection);
    return () => observer.disconnect();
  }, []);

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
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: "spring", damping: 28, stiffness: 220 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-[#121212] text-[#F9F7F2] border-t border-[#A67C52]/30"
        >
          <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={product.image} alt="" className="w-10 h-10 object-cover hidden sm:block" />
              <div>
                <p className="font-sans-clean text-[10px] text-[#F9F7F2]/40 tracking-wider uppercase">{product.name}</p>
                <p className="font-display text-xl leading-none mt-0.5">${product.price}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-5 text-[#F9F7F2]/40">
                <span className="flex items-center gap-1.5 font-sans-clean text-[9px] tracking-wider uppercase"><Truck size={12} /> Free Expedited Shipping</span>
                <span className="flex items-center gap-1.5 font-sans-clean text-[9px] tracking-wider uppercase"><ShieldCheck size={12} /> 1-Yr Warranty</span>
              </div>
              <button
                onClick={handleAdd}
                className={`px-6 sm:px-8 py-3 font-sans-clean text-xs tracking-[0.2em] uppercase transition-colors duration-300 focus-copper ${
                  added ? "bg-[#A67C52] text-[#F9F7F2]" : "bg-[#F9F7F2] text-[#121212] hover:bg-[#A67C52]"
                }`}
              >
                {added ? "✓ Added" : `Add to Bag`}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { smoothScrollToElement } from "@/utils/smoothScroll";
import TrustBar from "@/components/luvares/TrustBar";

const HERO_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/75b223307_generated_image.png";

export default function HeroSection({ onShop }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setMousePos({ x, y });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#F9F7F2] flex items-center overflow-hidden"
    >
      {/* Left side — Typography */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#A67C52" className="text-[#A67C52]" />
              ))}
            </div>
            <span className="font-sans-clean text-xs text-[#121212]/60 tracking-widest uppercase">4.9 · 500+ Reviews</span>
          </div>

          <h1
            className="font-display text-[clamp(48px,8.5vw,112px)] leading-[0.95] text-[#121212] mb-6"
            style={{ letterSpacing: "0.14em", fontWeight: 300 }}
          >
            LUVΛRÉS
          </h1>

          <p className="font-sans-clean text-[clamp(13px,1.5vw,16px)] tracking-[0.3em] uppercase text-[#A67C52] mb-10">
            Light up your skin
          </p>
          <ul className="flex flex-col gap-2.5 mb-10 max-w-sm">
            {[
              "Four clinical wavelengths — 240 medical-grade LEDs",
              "Visible results in as few as 2 weeks",
              "Just 3–10 minutes, 4–5× per week",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A67C52] flex-shrink-0" />
                <span className="font-sans-clean text-sm text-[#121212]/60 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
            <button
              onClick={onShop}
              className="bg-[#121212] text-[#F9F7F2] px-10 py-4 font-sans-clean text-xs tracking-[0.25em] uppercase hover:bg-[#A67C52] transition-colors duration-400 focus-copper"
            >
              Get the Mask
            </button>
          </div>

        </motion.div>
      </div>

      {/* Right side — Product image with parallax */}
      <div className="hidden lg:flex flex-1 items-center justify-center h-screen relative overflow-hidden">
        <motion.div
          animate={{
            x: mousePos.x,
            y: mousePos.y,
            rotateX: -mousePos.y * 0.3,
            rotateY: mousePos.x * 0.3,
          }}
          transition={{ type: "spring", damping: 20, stiffness: 120 }}
          className="relative w-full h-full"
          style={{ perspective: "1000px" }}
        >
          <img
            src={HERO_IMG}
            alt="Luvares LED face mask — clinical red-light therapy device on concrete surface"
            className="w-full h-full object-cover object-center"
          />

        </motion.div>
      </div>

      {/* Mobile hero image */}
      <div className="lg:hidden absolute inset-0 z-0 opacity-10">
        <img src={HERO_IMG} alt="" className="w-full h-full object-cover" aria-hidden="true" />
      </div>

      {/* Trust bar anchored to bottom of hero */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <TrustBar />
      </div>
    </section>
  );
}
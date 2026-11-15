import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ANATOMY_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/3d8ffeb57_generated_862f26b1.png";
const MACRO_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/60cbd0b2a_generated_image.png";

const hotspots = [
  {
    id: 1,
    x: "30%",
    y: "25%",
    label: "240 Clinical LEDs",
    detail: "Four-wavelength array: 460nm blue light for acne-clearing, 520nm green for pigmentation correction, 630nm red for collagen stimulation, and 850nm near-infrared for deep tissue recovery. Clinical density — 240 LEDs across the full face for comprehensive coverage.",
  },
  {
    id: 2,
    x: "65%",
    y: "55%",
    label: "Flexible Silicone Body",
    detail: "Medical-grade silicone that molds to every face shape. Hypoallergenic, non-porous, and sterilizable. The flexible design ensures every LED makes contact with your skin for maximum efficacy.",
  },
  {
    id: 3,
    x: "50%",
    y: "80%",
    label: "USB-C Fast Charge",
    detail: "Universal USB-C charging with 90-minute full charge. One charge provides 14+ sessions. Magnetic indicator light confirms charge status at a glance.",
  },
];

export default function ProductAnatomy() {
  const [activeHotspot, setActiveHotspot] = useState(null);

  const active = hotspots.find((h) => h.id === activeHotspot);

  return (
    <section id="product" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            Technical Anatomy
          </p>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-tight text-[#121212]">
            Engineered to<br />
            <em>Clinical Standard.</em>
          </h2>
          <p className="font-sans-clean text-sm text-[#121212]/50 mt-4 max-w-md">
            Tap the <span className="text-[#A67C52]">+</span> markers to explore each component of the Luvarés mask.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Image with hotspots */}
          <div className="relative">
            <img
              src={ANATOMY_IMG}
              alt="Luvarés LED face mask product anatomy with labeled components — LED array, silicone body, USB-C port"
              className="w-full object-cover"
            />

            {/* Hotspot buttons */}
            {hotspots.map((h) => (
              <button
                key={h.id}
                onClick={() => setActiveHotspot(activeHotspot === h.id ? null : h.id)}
                className={`absolute w-8 h-8 rounded-full border flex items-center justify-center font-sans-clean text-lg font-light transition-all duration-300 focus-copper ${
                  activeHotspot === h.id
                    ? "bg-[#A67C52] border-[#A67C52] text-[#F9F7F2] scale-110"
                    : "bg-[#F9F7F2]/90 border-[#121212] text-[#121212] hover:bg-[#A67C52] hover:border-[#A67C52] hover:text-[#F9F7F2]"
                }`}
                style={{ left: h.x, top: h.y, transform: "translate(-50%, -50%)" }}
                aria-label={`View detail: ${h.label}`}
              >
                +
              </button>
            ))}

            {/* Hotspot label bubbles */}
            {hotspots.map((h) => (
              <div
                key={`label-${h.id}`}
                className={`absolute pointer-events-none transition-opacity duration-300 ${
                  activeHotspot === h.id ? "opacity-100" : "opacity-0"
                }`}
                style={{ left: h.x, top: `calc(${h.y} + 24px)` }}
              >
                <div className="bg-[#121212] text-[#F9F7F2] px-3 py-1 font-sans-clean text-[10px] tracking-wider uppercase -translate-x-1/2 whitespace-nowrap">
                  {h.label}
                </div>
              </div>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:sticky lg:top-32">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="border-l-2 border-[#A67C52] pl-8"
                >
                  <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-[#A67C52] block mb-4">
                    Component {active.id} of {hotspots.length}
                  </span>
                  <h3 className="font-display text-3xl text-[#121212] mb-6">{active.label}</h3>
                  <p className="font-sans-clean text-base leading-relaxed text-[#121212]/70">{active.detail}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                >
                  <p className="font-sans-clean text-sm text-[#121212]/40 italic">Select a marker to explore the engineering behind Luvarés.</p>
                  <div className="mt-6 space-y-4">
                    {hotspots.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => setActiveHotspot(h.id)}
                        className="flex items-center gap-4 text-left w-full group focus-copper"
                      >
                        <span className="w-8 h-8 rounded-full border border-[#D1D1D1] flex items-center justify-center font-sans-clean text-lg text-[#D1D1D1] group-hover:border-[#A67C52] group-hover:text-[#A67C52] transition-colors flex-shrink-0">+</span>
                        <span className="font-sans-clean text-sm text-[#121212]/60 group-hover:text-[#121212] transition-colors">{h.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Macro detail image */}
            <div className="mt-12">
              <img
                src={MACRO_IMG}
                alt="Extreme close-up of Luvarés LED array showing individual red-light diodes and silicone texture"
                className="w-full object-cover"
              />
              <p className="font-sans-clean text-[10px] text-[#121212]/30 tracking-wider mt-3 uppercase">
                Macro detail — individual diodes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
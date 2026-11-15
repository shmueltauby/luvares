import { motion } from "framer-motion";
import { Check } from "lucide-react";

const FACE_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/69d0c3c23_generated_image.png";
const NECK_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/27e38af4b_generated_image.png";

export default function ProductVariantsSection({ onAddToCart }) {
  const variants = [
    {
      id: "luvares-face",
      name: "Luvares Face",
      tagline: "The Essential",
      price: 299,
      image: FACE_IMG,
      coverage: "Full face",
      leds: "240 LEDs",
      desc: "The complete facial treatment. Covers forehead, eye area, cheeks, jaw, and chin with all four clinical wavelengths.",
      features: [
        "Full-face LED coverage",
        "240 dual-wavelength diodes",
        "Flexible medical-grade silicone",
        "USB-C fast charging",
      ],
    },
    {
      id: "luvares-face-neck",
      name: "Luvares Face + Neck",
      tagline: "The Complete",
      price: 350,
      originalPrice: 400,
      image: NECK_IMG,
      coverage: "Full face + neck",
      leds: "360 LEDs",
      desc: "Everything in the Face, plus a dedicated neck collar. The neck is often the first area to show visible aging — this extends the same clinical treatment below the jawline.",
      features: [
        "Everything in Luvares Face",
        "Additional neck collar module",
        "120 extra LEDs for neck coverage",
        "Unified controller — both zones in one session",
      ],
      featured: true,
    },
  ];

  const handleAdd = (variant) => {
    onAddToCart({
      id: variant.id,
      name: variant.name,
      price: variant.price,
      qty: 1,
      image: variant.image,
    });
  };

  return (
    <section id="variants" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            Choose Your Coverage
          </p>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-tight text-[#121212]">
            Two Versions.<br />
            <em>Same Clinical Standard.</em>
          </h2>
          <p className="font-sans-clean text-sm text-[#121212]/50 mt-4 max-w-md mx-auto">
            Whether you target the face alone or extend treatment to the neck, both deliver the full four-wavelength protocol.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {variants.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col border ${
                v.featured ? "border-[#A67C52]" : "border-[#D1D1D1]"
              } bg-white/40`}
            >
              {/* Badge */}
              {v.featured && (
                <div className="bg-[#A67C52] text-[#F9F7F2] text-center py-2">
                  <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase">Most Popular</span>
                </div>
              )}

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#121212]/5">
                <img
                  src={v.image}
                  alt={`${v.name} — LED light therapy mask${v.coverage.includes("neck") ? " with neck collar" : ""} on concrete surface`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#F9F7F2] bg-[#121212]/70 backdrop-blur-sm px-3 py-1">
                    {v.tagline}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-8">
                <h3 className="font-display text-2xl text-[#121212] mb-1">{v.name}</h3>
                <p className="font-sans-clean text-xs text-[#121212]/40 tracking-wider uppercase mb-4">
                  {v.coverage} · {v.leds}
                </p>
                <p className="font-sans-clean text-sm leading-relaxed text-[#121212]/60 mb-6">{v.desc}</p>

                {/* Features */}
                <ul className="space-y-2 mb-8 flex-1">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={14} className="text-[#A67C52] flex-shrink-0 mt-0.5" />
                      <span className="font-sans-clean text-xs text-[#121212]/70">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="flex items-baseline justify-between mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl text-[#121212]">${v.price}</span>
                    {v.originalPrice && (
                      <span className="font-sans-clean text-sm text-[#121212]/35 line-through">${v.originalPrice}</span>
                    )}
                  </div>
                  <span className="font-sans-clean text-[10px] text-[#A67C52] tracking-wider">60-night trial</span>
                </div>
                <button
                  onClick={() => handleAdd(v)}
                  className="w-full py-4 bg-[#121212] text-[#F9F7F2] font-sans-clean text-xs tracking-[0.2em] uppercase hover:bg-[#A67C52] transition-colors duration-300 focus-copper"
                >
                  Add to Bag
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison summary strip */}
        <div className="mt-12 p-6 border border-[#D1D1D1] bg-[#121212]/[0.02] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <span className="font-sans-clean text-xs tracking-wider text-[#121212]/50">Not sure which to choose?</span>
            <p className="font-sans-clean text-sm text-[#121212]/70 mt-1">
              The neck shows signs of aging faster than the face. The Face + Neck extends the same clinical protocol to the area that needs it most.
            </p>
          </div>
          <a
            href="#faq"
            className="flex-shrink-0 font-sans-clean text-xs tracking-[0.2em] uppercase text-[#A67C52] border-b border-[#A67C52] pb-1 hover:text-[#121212] hover:border-[#121212] transition-colors"
          >
            Read FAQ →
          </a>
        </div>
      </div>
    </section>
  );
}
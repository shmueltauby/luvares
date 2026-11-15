import { motion } from "framer-motion";

const SCIENCE_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/0237f7b15_generated_image.png";

const wavelengths = [
  {
    nm: "460nm",
    color: "Blue Light",
    hex: "#0066FF",
    effect: "Acne & Clarifying",
    detail: "Blue light at 460nm targets acne-causing bacteria (P. acnes) beneath the skin surface, reducing breakouts and preventing future congestion while balancing oil production.",
  },
  {
    nm: "520nm",
    color: "Green Light",
    hex: "#009933",
    effect: "Pigmentation & Tone",
    detail: "Green light at 520nm addresses melanin production, helping to fade dark spots, hyperpigmentation, and sun damage for a more even, luminous complexion.",
  },
  {
    nm: "630nm",
    color: "Red Light",
    hex: "#FF0000",
    effect: "Collagen Synthesis",
    detail: "Red light at 630nm activates fibroblasts to produce new collagen and elastin — the proteins that give skin its firmness and elasticity. Measurable wrinkle reduction.",
  },
  {
    nm: "850nm",
    color: "Near-Infrared",
    hex: "#8B2252",
    effect: "Deep Tissue Recovery",
    detail: "Near-infrared at 850nm penetrates 5–10mm below the skin surface to reduce inflammation, accelerate healing, and improve circulation at the cellular level.",
  },
];

export default function ScienceSection() {
  return (
    <section id="science" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
              The Science
            </p>
            <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-tight text-[#121212] mb-8">
              Four Wavelengths.<br />
              <em>Proven by Dermatology.</em>
            </h2>
            <p className="font-sans-clean text-sm leading-relaxed text-[#121212]/60 mb-10">
              Photobiomodulation — the technical term for what Luvarés does — is one of the most studied areas of modern dermatology. Over 4,000 peer-reviewed studies document the measurable effects of specific light wavelengths on skin tissue. Luvarés uses four clinically validated wavelengths, each targeting a distinct skin concern.
            </p>

            <div className="space-y-4">
              {wavelengths.map((w) => (
                <motion.div
                  key={w.nm}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-6 p-6 bg-white/60 border border-[#D1D1D1]/50"
                >
                  <div
                    className="w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: w.hex }}
                  />
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                      <span className="font-display text-2xl text-[#121212]">{w.nm}</span>
                      <span
                        className="font-sans-clean text-xs tracking-widest uppercase font-medium"
                        style={{ color: w.hex }}
                      >
                        {w.color}
                      </span>
                    </div>
                    <div className="font-sans-clean text-sm font-medium text-[#121212] mb-1">{w.effect}</div>
                    <p className="font-sans-clean text-xs leading-relaxed text-[#121212]/55">{w.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Advisor */}
            <div className="mt-10 p-6 border-l-2 border-[#A67C52]">
              <p className="font-display italic text-lg text-[#121212]/80 leading-relaxed mb-3">
                "Red-light therapy is one of the very few at-home treatments with robust clinical evidence behind it. Wavelength precision and LED density are what separate effective devices from wellness theater."
              </p>
              <div className="font-sans-clean text-xs tracking-wider text-[#A67C52] uppercase">
                Dr. Sarah Chen, MD, FAAD · Board-Certified Dermatologist
              </div>
            </div>
          </div>

          {/* Smoothed science visual — now on ecru card instead of dark */}
          <div className="relative">
            <div className="bg-[#121212]/[0.03] border border-[#D1D1D1]/50 p-2">
              <img
                src={SCIENCE_IMG}
                alt="Luvarés Face and Luvarés Face + Neck LED therapy masks side by side, both glowing with red light"
                className="w-full object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <div className="font-sans-clean text-[10px] tracking-[0.2em] uppercase text-[#121212]/40">
                Researched since 1967 · Continuously validated
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
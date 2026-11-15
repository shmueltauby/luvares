import { motion } from "framer-motion";

const benefits = [
  {
    number: "01",
    title: "Smooths Fine Lines",
    body: "Red light at 630nm stimulates collagen and elastin production — the scaffolding your skin loses with age. Clinical studies show measurable wrinkle reduction in as few as 6 weeks.",
  },
  {
    number: "02",
    title: "Evens Tone & Redness",
    body: "Near-infrared at 850nm penetrates deeper to calm inflammation and reduce rosacea triggers, revealing a balanced, luminous complexion over time.",
  },
  {
    number: "03",
    title: "Restores Your Glow",
    body: "Accelerated cellular regeneration increases skin's natural luminosity. Users report visibly healthier skin tone within 2 weeks of consistent use.",
  },
  {
    number: "04",
    title: "Just 3–10 Minutes",
    body: "Shorter sessions drive consistency, which drives results. Luvarés fits into any routine — morning, evening, or both. No cords. No clinic required.",
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            What It Does
          </p>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-tight text-[#121212]">
            Four Promises.<br />
            <em>One Device.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0">
          {benefits.map((b, i) => (
            <motion.div
              key={b.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#D1D1D1] pt-8 pr-8 pb-8"
            >
              <span className="font-sans-clean text-[10px] tracking-[0.3em] text-[#D1D1D1] block mb-6">
                {b.number}
              </span>
              <h3 className="font-display text-xl mb-4 text-[#121212]">{b.title}</h3>
              <p className="font-sans-clean text-sm leading-relaxed text-[#121212]/60">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
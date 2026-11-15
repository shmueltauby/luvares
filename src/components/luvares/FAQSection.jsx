import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Is red-light therapy safe for my eyes?",
    a: "Yes — with proper precautions. The Luvarés mask is designed for eyes-closed use. We include optional eye shields and recommend keeping eyes shut during each session. The LED wavelengths used are non-ionizing and will not damage the retina when used as directed.",
  },
  {
    q: "Can I use Luvarés if I have rosacea?",
    a: "Red light therapy is actually one of the most clinically studied interventions for rosacea. Near-infrared at 830nm reduces the chronic inflammation that drives rosacea flares. Most users with rosacea report improvement. We recommend starting with shorter 3-minute sessions and building gradually.",
  },
  {
    q: "How often should I use the mask?",
    a: "We recommend 4–5 sessions per week for the first 12 weeks, then 2–3 sessions per week for maintenance. Consistency is the most important variable — short, regular sessions outperform occasional long ones.",
  },
  {
    q: "When will I see results?",
    a: "Most users notice improved skin texture and hydration within 2 weeks. Measurable changes in fine lines and tone typically appear at 6 weeks. Significant, lasting collagen remodeling occurs over 12 weeks. Honest timeline — no overnight claims.",
  },
  {
    q: "I'm on medication. Can I still use this?",
    a: "If you're on photosensitizing medications (some antibiotics, retinoids, certain antidepressants), please consult your dermatologist before use. The Luvarés wavelengths (blue 460nm, green 520nm, red 630nm, near-IR 850nm) are non-UV and generally safe, but certain drugs can alter your skin's response to light.",
  },
  {
    q: "What does the 1-year warranty cover?",
    a: "Every Luvarés device is covered by a full 1-year replacement warranty. If you experience any manufacturing defect or hardware issue within the first year, contact our team and we'll send you a replacement — no questions, no hassle. We stand behind the quality of every device we make.",
  },
  {
    q: "What's the difference between Luvarés and the $600 masks?",
    a: "Honest answer: the core technology is the same. Red light at 630nm, near-infrared at 850nm, plus blue and green wavelengths — the physics of photobiomodulation doesn't change based on brand. Luvarés matches or exceeds the LED count of masks costing 40–100% more. What remains is brand heritage and marketing spend.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            Questions Answered
          </p>
          <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-tight text-[#121212]">
            Everything You<br />
            <em>Need to Know.</em>
          </h2>
        </div>

        <div className="border-t border-[#D1D1D1]">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#D1D1D1]">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start justify-between py-6 text-left gap-8 focus-copper group"
                aria-expanded={open === i}
              >
                <span className="font-sans-clean text-base text-[#121212] group-hover:text-[#A67C52] transition-colors leading-snug">
                  {faq.q}
                </span>
                <span className="flex-shrink-0 mt-0.5">
                  {open === i
                    ? <Minus size={16} className="text-[#A67C52]" />
                    : <Plus size={16} className="text-[#121212]/40 group-hover:text-[#A67C52] transition-colors" />
                  }
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="font-sans-clean text-sm leading-relaxed text-[#121212]/60 pb-6 max-w-2xl">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
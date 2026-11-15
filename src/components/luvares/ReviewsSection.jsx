import { Star } from "lucide-react";
import { motion } from "framer-motion";

const LIFESTYLE_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/fe46d96de_generated_image.png";

const reviews = [
  {
    name: "Melissa R.",
    verified: true,
    stars: 5,
    weeks: "12 weeks in",
    text: "I've tried the $500 CurrentBody and two others. Luvarés gives me identical results at half the price. I knew by week 3 this was the one.",
  },
  {
    name: "Sophie L.",
    verified: true,
    stars: 5,
    weeks: "8 weeks in",
    text: "My dermatologist actually recommended LED therapy, but the branded clinical masks were $600+. This is literally the same wavelengths, same LED count — the science doesn't change based on branding.",
  },
  {
    name: "Aria K.",
    verified: true,
    stars: 5,
    weeks: "6 weeks in",
    text: "The before-and-after is undeniable. My laugh lines are softer and my skin tone is the most even it's been since my 20s. The 3–10 minute sessions fit into my morning coffee routine.",
  },
  {
    name: "Dana M.",
    verified: true,
    stars: 5,
    weeks: "1 year in",
    text: "I've now used this for over a year. The device has not degraded. The LEDs are as bright as day one.",
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
              Real Results
            </p>
            <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-tight text-[#121212] mb-6">
              4.9 Stars.<br />
              <em>500 Reviews.</em>
            </h2>
            <div className="flex items-center gap-3 mb-12">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#A67C52" className="text-[#A67C52]" />
                ))}
              </div>
              <span className="font-sans-clean text-sm text-[#121212]/50">Based on 500+ verified purchases</span>
            </div>

            <div className="space-y-8">
              {reviews.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="border-t border-[#D1D1D1] pt-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-sans-clean text-sm font-medium">{r.name}</span>
                        {r.verified && (
                          <span className="font-sans-clean text-[9px] tracking-wider uppercase text-[#A67C52] border border-[#A67C52]/30 px-1.5 py-0.5">
                            Verified
                          </span>
                        )}
                      </div>
                      <span className="font-sans-clean text-[10px] text-[#121212]/35 tracking-wider">{r.weeks}</span>
                    </div>
                    <div className="flex">
                      {[...Array(r.stars)].map((_, j) => (
                        <Star key={j} size={12} fill="#A67C52" className="text-[#A67C52]" />
                      ))}
                    </div>
                  </div>
                  <p className="font-sans-clean text-sm leading-relaxed text-[#121212]/65 italic">"{r.text}"</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Lifestyle image */}
          <div className="relative">
            <img
              src={LIFESTYLE_IMG}
              alt="Hands gently holding a Luvarés LED face mask, exploring the silicone texture — lifestyle editorial"
              className="w-full object-cover"
            />
            <div className="mt-8 p-8 bg-[#121212] text-[#F9F7F2]">
              <div className="w-full h-px bg-[#F9F7F2]/10 mb-6" />
              <p className="font-sans-clean text-xs leading-relaxed text-[#F9F7F2]/60">
                "Identical clinical wavelengths. Half the price. A ritual worth keeping."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
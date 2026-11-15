import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

const rows = [
  { feature: "LED Count", luvares: "240–360", currentbody: "132", omnilux: "132" },
  { feature: "Wavelengths", luvares: "4 (Blue, Green, Red, NIR)", currentbody: "2 (Red, NIR)", omnilux: "2 (Red, NIR)" },
  { feature: "Price", luvares: "$299–$350", currentbody: "$480", omnilux: "$395" },
  { feature: "Cordless Design", luvares: true, currentbody: false, omnilux: false },
  { feature: "Flexible Silicone", luvares: true, currentbody: true, omnilux: true },
  { feature: "Blue Light (Acne)", luvares: true, currentbody: false, omnilux: false },
  { feature: "Green Light (Pigmentation)", luvares: true, currentbody: false, omnilux: false },
  { feature: "1-Year Warranty", luvares: true, currentbody: true, omnilux: true },
  { feature: "Free Shipping", luvares: true, currentbody: true, omnilux: true },
];

function Cell({ value }) {
  if (value === true) return <Check size={16} className="text-[#A67C52] mx-auto" />;
  if (value === false) return <X size={16} className="text-[#121212]/20 mx-auto" />;
  return <span className="font-sans-clean text-sm text-[#121212]/70">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <section id="comparison" className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            The Difference
          </p>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-tight text-[#121212]">
            Same Science.<br />
            <em>Half the Price.</em>
          </h2>
          <p className="font-sans-clean text-sm text-[#121212]/50 mt-4 max-w-lg mx-auto">
            Clinical-grade LED therapy doesn't have to cost $600. Here's how Luvarés stacks up.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-[#D1D1D1] overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-4 bg-[#121212] text-[#F9F7F2]">
            <div className="px-4 py-5 font-sans-clean text-[10px] tracking-[0.2em] uppercase text-[#F9F7F2]/40">
              Feature
            </div>
            <div className="px-4 py-5 text-center bg-[#A67C52]">
              <p className="font-display text-lg leading-none">Luvarés</p>
            </div>
            <div className="px-4 py-5 text-center">
              <p className="font-sans-clean text-sm text-[#F9F7F2]/50">CurrentBody</p>
            </div>
            <div className="px-4 py-5 text-center">
              <p className="font-sans-clean text-sm text-[#F9F7F2]/50">Omnilux</p>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-4 items-center ${i % 2 === 0 ? "bg-[#F9F7F2]" : "bg-[#121212]/[0.02]"}`}
            >
              <div className="px-4 py-4 font-sans-clean text-xs text-[#121212]/70">
                {row.feature}
              </div>
              <div className="px-4 py-4 text-center bg-[#A67C52]/[0.06]">
                <Cell value={row.luvares} />
              </div>
              <div className="px-4 py-4 text-center">
                <Cell value={row.currentbody} />
              </div>
              <div className="px-4 py-4 text-center">
                <Cell value={row.omnilux} />
              </div>
            </div>
          ))}
        </motion.div>

        <p className="font-sans-clean text-[10px] text-[#121212]/30 tracking-wider mt-4 text-center">
          Competitor data based on publicly available product specifications as of July 2026.
        </p>
      </div>
    </section>
  );
}
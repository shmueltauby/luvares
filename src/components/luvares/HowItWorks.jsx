import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Cleanse",
    body: "Start with clean, dry skin. Remove all makeup and SPF. Pat dry — the LEDs work best on bare skin with no barrier.",
  },
  {
    step: "02",
    title: "Wear",
    body: "Position the mask comfortably. Adjust the head strap. Select your mode (Red for anti-aging, Near-IR for deep recovery) and set your 3–10 minute session.",
  },
  {
    step: "03",
    title: "Glow",
    body: "Remove and apply your serum immediately — light-activated skin absorbs actives up to 4× more effectively. Repeat 4–5x per week for best results.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#121212] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            The Ritual
          </p>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-tight text-[#F9F7F2]">
            Three Steps.<br />
            <em className="text-[#A67C52]">Real Results.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-0">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#F9F7F2]/10 pt-8 pr-8 pb-8"
            >
              <span className="font-display text-[80px] leading-none text-[#F9F7F2]/5 block -mb-4 select-none">
                {s.step}
              </span>
              <h3 className="font-display text-2xl mb-4 text-[#F9F7F2]">
                {s.title}
              </h3>
              <p className="font-sans-clean text-sm leading-relaxed text-[#F9F7F2]/50">{s.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Results timeline */}
        <div className="mt-20 pt-12 border-t border-[#F9F7F2]/10">
          <p className="font-sans-clean text-xs tracking-widest uppercase text-[#A67C52] mb-8">Honest Results Timeline</p>
          <div className="grid grid-cols-3 gap-0">
            {[
              { week: "2 Weeks", result: "Improved hydration, skin feels plumper and more supple." },
              { week: "6 Weeks", result: "Visible reduction in fine lines and improved overall tone." },
              { week: "12 Weeks", result: "Measurable collagen density increase. Lasting radiance." },
            ].map((t, i) => (
              <div key={i} className="border-l border-[#F9F7F2]/10 pl-6 pr-4">
                <div className="font-display text-lg text-[#A67C52] mb-2">{t.week}</div>
                <div className="font-sans-clean text-xs text-[#F9F7F2]/40 leading-relaxed">{t.result}</div>
              </div>
            ))}
          </div>
          <p className="font-sans-clean text-[10px] text-[#F9F7F2]/25 mt-6 italic">
            *Results are typical with consistent use 4–5× per week. Individual results vary.
          </p>
        </div>
      </div>
    </section>
  );
}
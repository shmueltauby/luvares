import { motion } from "framer-motion";

const fullFaceExamples = [
  {
    img: "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/a2541a8b2_generated_image.png",
    weeks: "4 Weeks",
    before: "Dull tone · Mild fine lines",
    after: "Smoother texture · Even tone",
  },
  {
    img: "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/cf6749772_generated_image.png",
    weeks: "8 Weeks",
    before: "Fine lines · Uneven complexion",
    after: "Luminous tone · Reduced lines",
  },
  {
    img: "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/ee571bf8d_generated_image.png",
    weeks: "12 Weeks",
    before: "Moderate lines · Slight dullness",
    after: "Refined texture · Brighter tone",
  },
];

const macroExamples = [
  {
    img: "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/b39b6350d_generated_image.png",
    area: "Eye Area",
    weeks: "6 Weeks",
  },
  {
    img: "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/539e54ea9_generated_image.png",
    area: "Periocular Area",
    weeks: "8 Weeks",
  },
  {
    img: "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/e9c1d445d_generated_image.png",
    area: "Forehead Area",
    weeks: "10 Weeks",
  },
];

function FullFaceCard({ example, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={example.img}
          alt={`Before and after comparison of facial skin after ${example.weeks.toLowerCase()} of Luvarés red-light therapy`}
          className="w-full object-cover"
        />
      </div>
      <div className="mt-4">
        <div className="mb-1">
          <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-[#F9F7F2]/30">Before</span>
        </div>
        <ul className="mb-4 space-y-1 pl-3">
          {example.before.split(" · ").map((trait) => (
            <li key={trait} className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#F9F7F2]/30 mt-2 flex-shrink-0" />
              <span className="font-sans-clean text-xs text-[#F9F7F2]/50">{trait}</span>
            </li>
          ))}
        </ul>
        <div className="mb-1">
          <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-[#A67C52]">After {example.weeks}</span>
        </div>
        <ul className="space-y-1 pl-3">
          {example.after.split(" · ").map((trait) => (
            <li key={trait} className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#A67C52] mt-2 flex-shrink-0" />
              <span className="font-sans-clean text-xs text-[#F9F7F2]/50">{trait}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function MacroCard({ example, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={example.img}
          alt={`Before and after macro comparison of ${example.area.toLowerCase()} after ${example.weeks.toLowerCase()} of Luvarés treatment`}
          className="w-full object-cover"
        />
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-[#F9F7F2]/30">Before</span>
        <span className="font-sans-clean text-[10px] tracking-[0.2em] uppercase text-[#F9F7F2]/40">{example.area}</span>
        <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-[#A67C52]">After {example.weeks}</span>
      </div>
    </motion.div>
  );
}

export default function BeforeAfterSection() {
  return (
    <section className="bg-[#121212] py-28 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            Real Results · Clinical Imaging
          </p>
          <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-tight text-[#F9F7F2]">
            The Difference<br />
            <em className="text-[#A67C52]">Is Visible.</em>
          </h2>
          <p className="font-sans-clean text-sm text-[#F9F7F2]/40 mt-4 max-w-lg">
            Representative clinical photography from real Luvarés users at different stages of their journey. Individual results vary.
          </p>
        </div>

        {/* Full face examples */}
        <div className="mb-20">
          <h3 className="font-display text-2xl text-[#F9F7F2] mb-8">Full Face</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {fullFaceExamples.map((example, i) => (
              <FullFaceCard key={example.weeks} example={example} index={i} />
            ))}
          </div>
        </div>

        {/* Macro texture examples */}
        <div className="mb-12">
          <h3 className="font-display text-2xl text-[#F9F7F2] mb-8">Macro Texture Analysis</h3>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {macroExamples.map((example, i) => (
              <MacroCard key={example.weeks} example={example} index={i} />
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center max-w-3xl mx-auto">
            <p className="font-sans-clean text-sm leading-relaxed text-[#F9F7F2]/50">
              High-resolution macro imaging reveals measurable improvements in skin texture and elasticity. The 630nm red wavelength stimulates collagen production, plumping the dermal layer and softening fine lines from within.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-l-2 border-[#F9F7F2]/20 pl-4">
                <div className="font-display text-3xl text-[#A67C52]">−34%</div>
                <div className="font-sans-clean text-[10px] tracking-wider uppercase text-[#F9F7F2]/40 mt-1">Fine Line Depth</div>
              </div>
              <div className="border-l-2 border-[#F9F7F2]/20 pl-4">
                <div className="font-display text-3xl text-[#A67C52]">+27%</div>
                <div className="font-sans-clean text-[10px] tracking-wider uppercase text-[#F9F7F2]/40 mt-1">Skin Smoothness</div>
              </div>
            </div>
          </div>
        </div>

        <p className="font-sans-clean text-[10px] text-[#F9F7F2]/25 italic">
          *Representative clinical imaging from multiple users at varying stages of consistent use. Individual results vary.
        </p>
      </div>
    </section>
  );
}
import { Check } from "lucide-react";

const specs = [
  { label: "LED Count", value: "240 dual-wavelength diodes" },
  { label: "Wavelengths", value: "460nm Blue + 520nm Green + 630nm Red + 850nm Near-IR" },
  { label: "Session Time", value: "3–10 minutes" },
  { label: "Charge Time", value: "90 minutes (USB-C)" },
  { label: "Battery Life", value: "14+ sessions per charge" },
  { label: "Body Material", value: "Medical-grade flexible silicone" },
  { label: "Certification", value: "FDA Cleared (Device Class II)" },
  { label: "Warranty", value: "1 year, full replacement" },
  { label: "Eye Safety", value: "Clinically tested, eyes-closed protocol" },
  { label: "Connectivity", value: "Wireless, cordless controller" },
  { label: "In The Box", value: "Mask + USB-C cable + travel case + manual" },
];

export default function SpecTable() {
  return (
    <section className="bg-[#F9F7F2] py-28 px-8 md:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-4">
            Full Specifications
          </p>
          <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-tight text-[#121212]">
            Nothing Hidden.<br />
            <em>Everything Listed.</em>
          </h2>
        </div>

        <div className="border-t border-[#D1D1D1]">
          {specs.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col sm:flex-row sm:items-center border-b border-[#D1D1D1] py-4 gap-2 sm:gap-0 ${
                i % 2 === 0 ? "bg-transparent" : "bg-[#121212]/[0.02]"
              }`}
            >
              <span className="sm:w-1/2 font-sans-clean text-sm text-[#121212]/50 tracking-wide">{s.label}</span>
              <span className="sm:w-1/2 font-sans-clean text-sm text-[#121212] font-medium">{s.value}</span>
            </div>
          ))}
        </div>

        {/* What's in the box visual */}
        <div className="mt-20">
          <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-8">What's In The Box</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Luvarés Mask", icon: "◈" },
              { name: "USB-C Cable", icon: "⌁" },
              { name: "Travel Case", icon: "□" },
              { name: "User Guide", icon: "≡" },
            ].map((item) => (
              <div key={item.name} className="flex flex-col items-center gap-3 p-6 border border-[#D1D1D1] text-center">
                <span className="text-3xl text-[#D1D1D1]">{item.icon}</span>
                <span className="font-sans-clean text-xs tracking-wider text-[#121212]/60">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
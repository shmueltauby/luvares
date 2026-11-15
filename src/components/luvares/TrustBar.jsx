import { ShieldCheck, Award, Clock, Truck, Stethoscope } from "lucide-react";

const badges = [
  { icon: Award, label: "FDA Cleared" },
  { icon: Stethoscope, label: "Dermatologist-Backed" },
  { icon: ShieldCheck, label: "1-Year Warranty" },
  { icon: Clock, label: "Cordless Design" },
  { icon: Truck, label: "Free Expedited Shipping" },
];

export default function TrustBar() {
  return (
    <section className="bg-[#121212] py-5 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        {badges.map(({ icon: IconComp, label }) => (
          <div key={label} className="flex items-center gap-2.5">
            <IconComp size={14} strokeWidth={1.5} className="text-[#A67C52] flex-shrink-0" />
            <span className="font-sans-clean text-[11px] tracking-[0.2em] uppercase text-[#F9F7F2]/80">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
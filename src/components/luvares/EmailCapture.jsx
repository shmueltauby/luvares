import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="bg-[#121212] py-28 px-8 md:px-16">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-sans-clean text-[11px] tracking-[0.3em] uppercase text-[#A67C52] mb-6">
          Join the Ritual
        </p>
        <h2 className="font-display text-[clamp(32px,4vw,54px)] leading-tight text-[#F9F7F2] mb-6">
          $20 Off Your First Order.<br />
          <em className="text-[#A67C52]">Science in Your Inbox.</em>
        </h2>
        <p className="font-sans-clean text-sm text-[#F9F7F2]/50 mb-12 max-w-md mx-auto">
          Subscribe for your $20 welcome discount, skincare science insights, and early access to new formulations.
        </p>

        {submitted ? (
          <div className="text-center">
            <div className="font-display text-3xl text-[#A67C52] mb-3">✦</div>
            <p className="font-sans-clean text-sm text-[#F9F7F2]/70 tracking-wider">Your $20 code is on its way.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-[#F9F7F2]/5 border border-[#F9F7F2]/10 text-[#F9F7F2] placeholder-[#F9F7F2]/30 px-5 py-4 font-sans-clean text-sm outline-none focus:border-[#A67C52] transition-colors"
            />
            <button
              type="submit"
              className="bg-[#A67C52] text-[#F9F7F2] px-7 py-4 font-sans-clean text-xs tracking-[0.2em] uppercase hover:bg-[#F9F7F2] hover:text-[#121212] transition-colors focus-copper flex items-center gap-2"
            >
              Get $20 Off <ArrowRight size={14} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
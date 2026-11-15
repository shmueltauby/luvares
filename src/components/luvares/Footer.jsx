export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F9F7F2] border-t border-[#D1D1D1] py-16 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl tracking-[0.2em] text-[#121212] mb-4">LUVΛRÉS</div>
            <p className="font-sans-clean text-xs leading-relaxed text-[#121212]/45 mb-6">
              Clinical red-light therapy. luvares.com
            </p>
            <div className="flex gap-4">
              {["Instagram", "TikTok", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-sans-clean text-[10px] tracking-wider text-[#121212]/35 hover:text-[#A67C52] transition-colors underline underline-offset-4"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <div className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/40 mb-5">Shop</div>
            <div className="flex flex-col gap-3">
              {["The Mask", "What's In The Box", "Buy Now", "Warranty"].map((l) => (
                <a key={l} href="#" className="font-sans-clean text-xs text-[#121212]/60 hover:text-[#A67C52] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Learn */}
          <div>
            <div className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/40 mb-5">Learn</div>
            <div className="flex flex-col gap-3">
              {["The Science", "How It Works", "Comparison", "Reviews", "FAQ"].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s+/g,"")}`} className="font-sans-clean text-xs text-[#121212]/60 hover:text-[#A67C52] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Help */}
          <div>
            <div className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/40 mb-5">Help</div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Contact Us", href: "mailto:hello@luvares.com" },
                { label: "Shipping Policy", href: "#" },
                { label: "Return Policy", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="font-sans-clean text-xs text-[#121212]/60 hover:text-[#A67C52] transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#D1D1D1] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans-clean text-[10px] text-[#121212]/30 tracking-wider">
            © {year} Luvarés. All rights reserved.
          </p>
          <p className="font-sans-clean text-[10px] text-[#121212]/25 tracking-wider text-center">
            Content last updated July 2026
          </p>
          <p className="font-sans-clean text-[10px] text-[#121212]/30 tracking-wider">
            luvares.com
          </p>
        </div>
      </div>
    </footer>
  );
}
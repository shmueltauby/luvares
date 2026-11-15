import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { smoothScrollToElement } from "@/utils/smoothScroll";

export default function Navbar({ onCartOpen, onBuyNow, cartCount = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    smoothScrollToElement(document.querySelector(href));
  };

  const links = [
    { label: "The Mask", href: "#buy" },
    { label: "Anatomy", href: "#product" },
    { label: "Science", href: "#science" },
    { label: "Results", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#D1D1D1]/50" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-8 md:px-16 py-5">
        {/* Logo */}
        <a href="#" className="font-display text-xl tracking-[0.3em] text-[#121212] focus-copper">
          LUVΛRÉS
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNavClick(e, l.href)}
              className="font-sans-clean text-sm tracking-widest uppercase text-[#121212]/70 hover:text-[#A67C52] transition-colors duration-300 focus-copper"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-6">
          <button
            onClick={onCartOpen}
            className="relative focus-copper"
            aria-label="Open cart"
          >
            <ShoppingBag size={20} strokeWidth={1.5} className="text-[#121212]" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#A67C52] text-white text-[10px] flex items-center justify-center font-sans-clean">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="hidden md:flex items-center gap-2 bg-[#121212] text-[#F9F7F2] text-xs tracking-widest uppercase px-5 py-2.5 hover:bg-[#A67C52] transition-colors duration-300 focus-copper"
            onClick={onBuyNow}
          >
            Buy Now
          </button>
          <button
            className="md:hidden focus-copper"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F9F7F2] border-t border-[#D1D1D1]/50 px-8 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNavClick(e, l.href)}
              className="font-sans-clean text-sm tracking-widest uppercase text-[#121212]/70 hover:text-[#A67C52] transition-colors focus-copper"
            >
              {l.label}
            </a>
          ))}
          <button
            className="mt-2 bg-[#121212] text-[#F9F7F2] text-xs tracking-widest uppercase px-5 py-3 hover:bg-[#A67C52] transition-colors focus-copper"
            onClick={() => {
              setMobileOpen(false);
              onBuyNow();
            }}
          >
            Buy Now — $299
          </button>
        </div>
      )}
    </header>
  );
}
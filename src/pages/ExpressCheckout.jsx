import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lock, ShieldCheck, Clock, Truck, Award, ChevronDown, CreditCard, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";

const AppleLogo = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);

const GooglePayLogo = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const ShopPayLogo = () => (
  <span className="text-white" style={{ fontStyle: "italic", fontWeight: 600, fontSize: "15px", letterSpacing: "-0.02em" }}>
    <span style={{ fontSize: "18px" }}>s</span>hop
  </span>
);

const PayPalLogo = () => (
  <span style={{ fontFamily: "Arial, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: "14px", letterSpacing: "-0.01em" }}>
    <span style={{ color: "#003087" }}>Pay</span>
    <span style={{ color: "#009CDE" }}>Pal</span>
  </span>
);

const trustItems = [
  { icon: ShieldCheck, title: "Secure & Safe Checkout", desc: "SSL & 256-bit encryption to protect and secure your data." },
  { icon: Award, title: "1-Year Device Warranty", desc: "Every Luvarés device is covered by a 1-year limited warranty." },
  { icon: Clock, title: "Clinically Proven", desc: "Clinically validated wavelengths, dermatologist-backed." },
  { icon: Truck, title: "Free Shipping", desc: "Complimentary shipping on all orders. 2–3 day dispatch." },
];

const inputClass =
  "w-full border border-[#D1D1D1] bg-white px-4 py-3.5 font-sans-clean text-sm text-[#121212] placeholder:text-[#121212]/30 focus:outline-none focus:border-[#A67C52] transition-colors";

const sectionLabel = "font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/50";

export default function ExpressCheckout() {
  const location = useLocation();
  const navigate = useNavigate();
  const items = location.state?.items || [];

  const [email, setEmail] = useState("");
  const [emailOffers, setEmailOffers] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apt, setApt] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [phone, setPhone] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const total = items.reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.qty) || 1), 0);

  const handlePay = async () => {
    if (items.length === 0) return;
    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setOrderNumber("LV-" + Math.random().toString(36).substring(2, 8).toUpperCase());
    setProcessing(false);
    setOrderComplete(true);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center">
        <div className="text-center">
          <p className="font-sans-clean text-[#121212]/50 mb-4">Your bag is empty.</p>
          <button onClick={() => navigate("/")} className="font-sans-clean text-sm tracking-widest uppercase text-[#A67C52] border-b border-[#A67C52] pb-0.5">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <div className="flex justify-center mb-8">
            <CheckCircle2 size={56} className="text-[#A67C52]" strokeWidth={1.5} />
          </div>
          <p className={sectionLabel + " mb-4"}>Order Confirmed</p>
          <h1 className="font-display text-[clamp(28px,4vw,40px)] leading-tight text-[#121212] mb-4">Thank you for your purchase.</h1>
          <p className="font-sans-clean text-sm text-[#121212]/50 mb-8 leading-relaxed">
            A confirmation email is on its way to you. Your order will ship within 2–3 business days.
          </p>
          <div className="bg-white border border-[#D1D1D1] p-8 mb-8 text-left">
            <div className="flex justify-between items-center mb-4">
              <span className={sectionLabel}>Order Number</span>
              <span className="font-sans-clean text-sm font-medium text-[#121212]">{orderNumber}</span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className={sectionLabel}>Items</span>
              <span className="font-sans-clean text-sm text-[#121212]">{items.reduce((s, i) => s + i.qty, 0)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-4 border-t border-[#D1D1D1]">
              <span className={sectionLabel}>Total Paid</span>
              <span className="font-display text-2xl text-[#121212]">${total}</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-[#A67C52] mb-8">
            <Truck size={15} />
            <span className="font-sans-clean text-xs tracking-wider">Free shipping · Arrives in 2–3 days</span>
          </div>
          <button
            onClick={() => navigate("/")}
            className="bg-[#121212] text-[#F9F7F2] px-10 py-4 font-sans-clean text-xs tracking-[0.25em] uppercase hover:bg-[#A67C52] transition-colors duration-300"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans-clean">
      {/* Header */}
      <header className="border-b border-[#D1D1D1] py-6 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-[#121212]/40 hover:text-[#121212] transition-colors">
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span className="font-sans-clean text-[11px] tracking-[0.2em] uppercase">Back</span>
          </button>
          <span className="font-display text-xl tracking-[0.3em] text-[#121212]">LUVΛRÉS</span>
          <div className="flex items-center gap-1.5 text-[#121212]/40">
            <Lock size={12} strokeWidth={1.5} />
            <span className="font-sans-clean text-[10px] tracking-[0.2em] uppercase">Secure</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row">
        {/* ── LEFT COLUMN ── */}
        <div className="flex-1 px-6 md:px-12 py-12 lg:py-16 lg:pr-20 lg:max-w-[560px]">

          <h1 className="font-display text-[clamp(26px,3.5vw,38px)] leading-tight text-[#121212] mb-10">Checkout</h1>

          {/* Express checkout */}
          <p className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#121212]/40 text-center mb-5">Express checkout</p>
          <div className="grid grid-cols-4 gap-2.5 mb-8">
            <button
              onClick={handlePay}
              className="bg-[#5A31F4] text-white py-3.5 flex items-center justify-center hover:bg-[#4A28E0] transition-colors"
            >
              <ShopPayLogo />
            </button>
            <button
              onClick={handlePay}
              className="bg-[#FFC845] py-3.5 flex items-center justify-center hover:bg-[#f5be3a] transition-colors"
            >
              <PayPalLogo />
            </button>
            <button
              onClick={handlePay}
              className="bg-[#121212] text-white py-3.5 flex items-center justify-center gap-1.5 hover:bg-[#121212]/85 transition-colors"
            >
              <AppleLogo /> <span className="font-sans-clean text-sm">Pay</span>
            </button>
            <button
              onClick={handlePay}
              className="bg-[#121212] text-white py-3.5 flex items-center justify-center gap-1.5 hover:bg-[#121212]/85 transition-colors"
            >
              <GooglePayLogo /> <span className="font-sans-clean text-sm">Pay</span>
            </button>
          </div>

          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-[#D1D1D1]" />
            <span className="font-sans-clean text-[10px] text-[#121212]/30 tracking-[0.25em] uppercase">OR</span>
            <div className="flex-1 h-px bg-[#D1D1D1]" />
          </div>

          {/* Contact */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl text-[#121212]">Contact</h2>
              <button className="font-sans-clean text-[11px] tracking-wider uppercase text-[#A67C52] hover:text-[#121212] transition-colors">Sign in</button>
            </div>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass + " mb-3.5"}
            />
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" checked={emailOffers} onChange={(e) => setEmailOffers(e.target.checked)} className="accent-[#A67C52] w-3.5 h-3.5" />
              <span className="font-sans-clean text-xs text-[#121212]/50">Email me with news and offers</span>
            </label>
          </div>

          {/* Delivery */}
          <div className="mb-10">
            <h2 className="font-display text-xl text-[#121212] mb-4">Delivery</h2>
            <div className="relative mb-3">
              <select className={inputClass + " appearance-none pr-10 text-[#121212]/70"}>
                <option>United States</option>
                <option>Canada</option>
                <option>United Kingdom</option>
                <option>Australia</option>
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#121212]/30 pointer-events-none" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={inputClass} />
              <input placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} className={inputClass} />
            </div>
            <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} className={inputClass + " mb-3"} />
            <input placeholder="Apartment, suite, etc. (optional)" value={apt} onChange={(e) => setApt(e.target.value)} className={inputClass + " mb-3"} />
            <div className="grid grid-cols-3 gap-3 mb-3">
              <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className={inputClass} />
              <div className="relative">
                <select className={inputClass + " appearance-none pr-8 text-[#121212]/50"}>
                  <option value="">State</option>
                  <option>CA</option><option>NY</option><option>TX</option><option>FL</option>
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#121212]/30 pointer-events-none" />
              </div>
              <input placeholder="ZIP code" value={zip} onChange={(e) => setZip(e.target.value)} className={inputClass} />
            </div>
            <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
          </div>

          {/* Shipping method notice */}
          <div className="mb-10">
            <h2 className="font-display text-xl text-[#121212] mb-4">Shipping method</h2>
            <div className="border border-[#D1D1D1] bg-[#F9F7F2] p-5">
              <p className="font-sans-clean text-xs text-[#121212]/50 leading-relaxed">
                Please review your cart carefully to ensure all information is correct. Once your order is submitted, we will be unable to make changes. Please allow 2–3 days for your order to ship out from our warehouse.
              </p>
            </div>
            <div className="border border-[#D1D1D1] bg-[#F9F7F2] px-5 py-3.5 mt-2">
              <p className="font-sans-clean text-xs text-[#121212]/40">Enter your shipping address to view available shipping methods.</p>
            </div>
          </div>

          {/* Payment */}
          <div className="mb-10">
            <h2 className="font-display text-xl text-[#121212] mb-1.5">Payment</h2>
            <p className="font-sans-clean text-xs text-[#121212]/40 mb-4 flex items-center gap-1.5"><Lock size={11} strokeWidth={1.5} /> All transactions are secure and encrypted.</p>
            <div className="border border-[#D1D1D1]">
              {/* Credit card header */}
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className="w-full px-5 py-4 flex items-center justify-between bg-[#F9F7F2] text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === "card" ? "border-[#A67C52]" : "border-[#D1D1D1]"}`}>
                    {paymentMethod === "card" && <div className="w-2 h-2 rounded-full bg-[#A67C52]" />}
                  </div>
                  <span className="font-sans-clean text-sm text-[#121212]">Credit card</span>
                </div>
                <div className="flex gap-1">
                  {["VISA", "MC", "AMEX"].map((c) => (
                    <span key={c} className="font-sans-clean text-[9px] border border-[#D1D1D1] px-1.5 py-0.5 text-[#121212]/40 font-medium tracking-wide">{c}</span>
                  ))}
                </div>
              </button>
              {/* Card fields */}
              {paymentMethod === "card" && (
                <div className="px-5 py-5 space-y-3">
                  <div className="relative">
                    <input placeholder="Card number" className={inputClass + " pr-10"} />
                    <CreditCard size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#121212]/25" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="Expiration date (MM / YY)" className={inputClass} />
                    <input placeholder="Security code" className={inputClass} />
                  </div>
                  <input placeholder="Name on card" className={inputClass} />
                  <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                    <input type="checkbox" defaultChecked className="accent-[#A67C52] w-3.5 h-3.5" />
                    <span className="font-sans-clean text-xs text-[#121212]/50">Use shipping address as billing address</span>
                  </label>
                </div>
              )}
              {/* Alt payment methods */}
              {[
                { key: "applepay", label: "Apple Pay", logo: <AppleLogo /> },
                { key: "shoppay", label: "Shop Pay · Pay in full or in installments", logo: null },
              ].map(({ key, label, logo }) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setPaymentMethod(key)}
                  className="w-full px-5 py-3.5 flex items-center justify-between border-t border-[#D1D1D1] text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === key ? "border-[#A67C52]" : "border-[#D1D1D1]"}`}>
                      {paymentMethod === key && <div className="w-2 h-2 rounded-full bg-[#A67C52]" />}
                    </div>
                    <span className={`font-sans-clean text-sm ${paymentMethod === key ? "text-[#121212]" : "text-[#121212]/60"}`}>{label}</span>
                  </div>
                  {logo && <span className="text-[#121212]/40">{logo}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Pay now */}
          <button
            onClick={handlePay}
            disabled={processing}
            className="w-full bg-[#121212] text-[#F9F7F2] py-4 font-sans-clean text-sm tracking-[0.25em] uppercase hover:bg-[#A67C52] transition-colors duration-300 disabled:opacity-60 mb-8 flex items-center justify-center gap-2"
          >
            {processing ? (<><Loader2 size={15} className="animate-spin" /> Processing…</>) : `Pay Now — $${total}`}
          </button>

          {/* Footer links */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center">
            {["Returns Policy", "Shipping", "Privacy Policy", "Terms of Service", "Cancellations", "Contact"].map((l) => (
              <a key={l} href="#" className="font-sans-clean text-[11px] text-[#121212]/35 hover:text-[#121212]/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="lg:w-[420px] border-t lg:border-t-0 lg:border-l border-[#D1D1D1] bg-[#F9F7F2] px-6 md:px-10 py-12 lg:py-16">
          <h2 className="font-display text-xl text-[#121212] mb-6">Order Summary</h2>

          {/* Items */}
          <div className="space-y-5 mb-8">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 items-center">
                <div className="relative flex-shrink-0 w-16 h-16 border border-[#D1D1D1] overflow-hidden bg-white">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#121212] text-[#F9F7F2] font-sans-clean text-[10px] flex items-center justify-center">
                    {item.qty}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-sans-clean text-sm font-medium text-[#121212]">{item.name}</p>
                </div>
                <span className="font-display text-lg text-[#121212]">${(Number(item.price) || 0) * (Number(item.qty) || 1)}</span>
              </div>
            ))}
          </div>

          {/* Discount code */}
          <div className="flex gap-2 mb-8">
            <input
              placeholder="Discount code or gift card"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              className="flex-1 border border-[#D1D1D1] bg-white px-4 py-2.5 font-sans-clean text-sm text-[#121212] placeholder:text-[#121212]/30 focus:outline-none focus:border-[#A67C52] transition-colors"
            />
            <button className="px-5 py-2.5 border border-[#D1D1D1] font-sans-clean text-[11px] tracking-[0.15em] uppercase text-[#121212]/60 hover:border-[#121212] hover:text-[#121212] transition-colors">Apply</button>
          </div>

          {/* Totals */}
          <div className="space-y-3 border-t border-[#D1D1D1] pt-5 mb-8">
            <div className="flex justify-between font-sans-clean text-sm text-[#121212]/50">
              <span>Subtotal · {items.reduce((s, i) => s + i.qty, 0)} {items.length === 1 ? "item" : "items"}</span>
              <span className="text-[#121212]">${total}</span>
            </div>
            <div className="flex justify-between font-sans-clean text-sm text-[#121212]/50">
              <span>Shipping</span>
              <span className="text-[#A67C52] font-medium">Free</span>
            </div>
            <div className="flex justify-between items-baseline pt-4 border-t border-[#D1D1D1]">
              <span className="font-display text-xl text-[#121212]">Total</span>
              <div className="text-right">
                <span className="font-sans-clean text-[10px] text-[#121212]/30 tracking-wider uppercase mr-2">USD</span>
                <span className="font-display text-3xl text-[#121212]">${total}</span>
              </div>
            </div>
          </div>

          {/* Trust section */}
          <div className="border border-[#D1D1D1] bg-white p-6">
            <p className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-center text-[#121212]/50 mb-5">Why Customers Choose Luvarés</p>
            <div className="space-y-4">
              {trustItems.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3 items-start">
                  <div className="w-8 h-8 border border-[#D1D1D1] flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-[#A67C52]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-sans-clean text-xs font-medium text-[#121212]">{title}</p>
                    <p className="font-sans-clean text-[11px] text-[#121212]/40 leading-relaxed mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { smoothScrollToElement } from "@/utils/smoothScroll";
import Navbar from "@/components/luvares/Navbar";
import HeroSection from "@/components/luvares/HeroSection";
import BenefitsSection from "@/components/luvares/BenefitsSection";
import HowItWorks from "@/components/luvares/HowItWorks";
import ProductAnatomy from "@/components/luvares/ProductAnatomy";
import ScienceSection from "@/components/luvares/ScienceSection";
import SpecTable from "@/components/luvares/SpecTable";
import BeforeAfterSection from "@/components/luvares/BeforeAfterSection";
import ReviewsSection from "@/components/luvares/ReviewsSection";
import BuySection from "@/components/luvares/BuySection";
import { PRODUCT_LIST, VARIANTS } from "@/components/luvares/products";
import FAQSection from "@/components/luvares/FAQSection";
import EmailCapture from "@/components/luvares/EmailCapture";
import Footer from "@/components/luvares/Footer";
import CartSlideOver from "@/components/luvares/CartSlideOver";
import StickyCTABar from "@/components/luvares/StickyCTABar";
import ComparisonTable from "@/components/luvares/ComparisonTable";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [buyNowMode, setBuyNowMode] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState("face-neck");

  const handleAddToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, item];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty < 1) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
    }
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const scrollToProduct = () => {
    smoothScrollToElement(document.getElementById("buy"));
  };

  const navigate = useNavigate();

  const handleExpressCheckout = (product) => {
    const item = {
      id: product.id,
      priceId: product.priceId,
      name: product.name,
      price: product.price,
      qty: 1,
      image: product.image,
    };
    navigate("/checkout", { state: { items: [item] } });
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2]">
      <Navbar
        onCartOpen={() => { setBuyNowMode(false); setCartOpen(true); }}
        onBuyNow={() => { setBuyNowMode(true); setCartOpen(true); }}
        cartCount={cartCount}
      />

      <HeroSection onShop={scrollToProduct} />
      <BuySection onAddToCart={handleAddToCart} onExpressCheckout={handleExpressCheckout} variant={selectedVariant} onVariantChange={setSelectedVariant} />
      <BenefitsSection />
      <HowItWorks />
      <ProductAnatomy />
      <ScienceSection />
      <ComparisonTable />
      <SpecTable />
      <BeforeAfterSection />
      <ReviewsSection />
      <FAQSection />
      <EmailCapture />
      <Footer />

      <StickyCTABar product={VARIANTS[selectedVariant]} onAddToCart={handleAddToCart} />

      <CartSlideOver
        isOpen={cartOpen}
        onClose={() => { setCartOpen(false); setBuyNowMode(false); }}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onAddToCart={handleAddToCart}
        quickAddProducts={PRODUCT_LIST}
        showQuickAdd={buyNowMode}
      />
    </div>
  );
}
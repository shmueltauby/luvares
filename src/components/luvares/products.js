const FACE_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/93279451b_generated_image.png";
const NECK_IMG = "https://media.base44.com/images/public/6a4f97dca829c79d0ecc19f7/1d0ef1f35_generated_image.png";

export const VARIANTS = {
  face: {
    id: "luvares-face",
    priceId: "price_1TrInyPV6ZEaiMgJgLzpQccr",
    name: "Luvarés Face",
    fullTitle: "Luvarés Clinical\nLED Mask",
    desc: "240 dual-wavelength LEDs · Clinically Proven · 1-Year Warranty",
    includes: "Includes: LED mask, premium leather travel case, USB-C charging cable, and quick-start guide.",
    price: 299,
    payment: "$74.75",
    image: FACE_IMG,
    alt: "Beige Luvarés LED face mask glowing with red light on stone surface",
    leds: "240 LEDs",
    coverage: "Full face",
    badge: "The Essential",
  },
  "face-neck": {
    id: "luvares-face-neck",
    priceId: "price_1TrInyPV6ZEaiMgJNaHZSACO",
    name: "Luvarés Face + Neck",
    fullTitle: "Luvarés Face + Neck\nLED Mask",
    desc: "360 dual-wavelength LEDs · Clinically Proven · 1-Year Warranty",
    includes: "Includes: LED face + neck mask, premium leather travel case, USB-C charging cable, and quick-start guide.",
    price: 350,
    originalPrice: 400,
    payment: "$87.50",
    image: NECK_IMG,
    alt: "Beige Luvarés LED face mask with neck collar, glowing with red light on stone surface",
    leds: "360 LEDs",
    coverage: "Full face + neck",
    badge: "The Complete",
  },
};

export const PRODUCT_LIST = Object.values(VARIANTS).map((v) => ({
  id: v.id,
  priceId: v.priceId,
  name: v.name,
  price: v.price,
  image: v.image,
  leds: v.leds,
  coverage: v.coverage,
  badge: v.badge,
}));
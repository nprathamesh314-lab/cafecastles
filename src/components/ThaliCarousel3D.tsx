import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Plus, Minus, ShoppingBag, Star, Check } from "lucide-react";
import { useCart } from "@/lib/cartStore";
import southIndianImg from "@/assets/thali-south-indian.webp";
import maharashtrianImg from "@/assets/thali-maharashtrian.webp";
import punjabiImg from "@/assets/thali-punjabi.webp";

export interface ThaliProduct {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  priceStr: string;
  rating: string;
  prepTime: string;
  image: string;
  items: string[];
}

export const THALI_PRODUCTS: ThaliProduct[] = [
  {
    id: "south-indian-thali",
    name: "South Indian Special Thali",
    subtitle: "Served on Fresh Banana Leaf",
    description:
      "Crispy golden Masala Dosa, fluffy steamed Idlis, aromatic Sambar, tangy Rasam, steamed rice, coconut & tomato chutneys, curd, papad, and warm Kesari Halwa.",
    price: 299,
    priceStr: "₹299",
    rating: "4.9",
    prepTime: "20–25 min",
    image: southIndianImg,
    items: [
      "Masala Dosa",
      "2 Steamed Idlis",
      "Sambar & Rasam",
      "Steamed Rice",
      "Coconut & Tomato Chutney",
      "Curd & Papad",
      "Kesari Halwa",
    ],
  },
  {
    id: "maharashtrian-thali",
    name: "Maharashtrian Special Veg Thali",
    subtitle: "Authentic Home-Style Feast",
    description:
      "Rich saffron Aamras, soft phulkas, spiced Batata Bhaji, Dal Tadka, steamed rice, fresh Koshimbir salad, green chutney, pickle, and crispy papad.",
    price: 329,
    priceStr: "₹329",
    rating: "4.9",
    prepTime: "20–25 min",
    image: maharashtrianImg,
    items: [
      "Saffron Aamras",
      "2 Soft Chapatis",
      "Batata Bhaji",
      "Dal Tadka & Rice",
      "Koshimbir Salad",
      "Green Chutney & Pickle",
      "Roasted Papad",
    ],
  },
  {
    id: "punjabi-thali",
    name: "Premium Punjabi Veg Thali",
    subtitle: "Royal North Indian Platter",
    description:
      "Creamy Paneer Butter Masala, slow-simmered Dal Makhani, Mix Veg, fragrant Jeera Rice, Garlic Butter Naan, tandoori roti, boondi raita, salad, and warm Gulab Jamun.",
    price: 369,
    priceStr: "₹369",
    rating: "4.9",
    prepTime: "25–30 min",
    image: punjabiImg,
    items: [
      "Paneer Butter Masala",
      "Dal Makhani",
      "Mix Veg Sabzi",
      "Butter Naan & Roti",
      "Jeera Rice",
      "Boondi Raita & Salad",
      "Warm Gulab Jamun",
    ],
  },
];

export function ThaliCarousel3D() {
  const { addItem } = useCart();
  const [activeIndex, setActiveIndex] = useState(1);
  const [qty, setQty] = useState(1);
  const [paused, setPaused] = useState(false);
  const [addedToast, setAddedToast] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % THALI_PRODUCTS.length);
    setQty(1);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + THALI_PRODUCTS.length) % THALI_PRODUCTS.length);
    setQty(1);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const activeThali = THALI_PRODUCTS[activeIndex];

  const handleAddToCart = () => {
    addItem({
      name: activeThali.name,
      priceNum: activeThali.price,
      priceStr: activeThali.priceStr,
      category: "Thali",
      quantity: qty,
    });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 1800);
  };

  const getRelativePos = (index: number) => {
    const diff = (index - activeIndex + THALI_PRODUCTS.length) % THALI_PRODUCTS.length;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  };

  return (
    <section
      aria-label="Special Indian Thalis"
      className="mt-10 rounded-3xl border border-amber-200/80 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EC] to-[#FFFDF9] p-6 sm:p-10 shadow-lg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      tabIndex={0}
    >
      {/* TOP HEADER */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-50 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-amber-800">
          Our Special Thalis
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900">
          A Feast of Authentic <span className="italic text-orange-600">Indian Flavours</span>
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          Discover delicious meals prepared fresh with love.
        </p>
      </div>

      {/* CENTER: 3D CIRCULAR CAROUSEL + DETAILS */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 items-center">
        {/* 3D Carousel Stage */}
        <div
          className="lg:col-span-7 relative flex flex-col items-center justify-center"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (dx > 40) prev();
            else if (dx < -40) next();
            touchStartX.current = null;
          }}
        >
          <div
            className="relative h-[300px] sm:h-[360px] w-full flex items-center justify-center overflow-visible"
            style={{ perspective: "1200px" }}
          >
            {THALI_PRODUCTS.map((thali, idx) => {
              const pos = getRelativePos(idx);
              const isCenter = pos === "center";
              const translateX = pos === "center" ? 0 : pos === "left" ? -155 : 155;
              const scale = isCenter ? 1 : 0.68;
              const rotateY = pos === "center" ? 0 : pos === "left" ? 28 : -28;
              const zIndex = isCenter ? 20 : 10;
              const opacity = isCenter ? 1 : 0.72;

              return (
                <motion.button
                  key={thali.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setQty(1);
                  }}
                  aria-label={`Select ${thali.name}`}
                  animate={{
                    x: translateX,
                    scale,
                    rotateY,
                    opacity,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  style={{ zIndex, transformStyle: "preserve-3d" }}
                  className="absolute focus:outline-none group"
                >
                  <div
                    className={`relative rounded-full overflow-hidden transition-shadow duration-500 ${
                      isCenter
                        ? "h-60 w-60 sm:h-72 sm:w-72 ring-4 ring-amber-400 shadow-[0_25px_60px_-15px_rgba(217,119,6,0.45)]"
                        : "h-48 w-48 sm:h-56 sm:w-56 ring-2 ring-amber-200 shadow-lg hover:ring-amber-400"
                    }`}
                  >
                    <img
                      src={thali.image}
                      alt={thali.name}
                      width={320}
                      height={320}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </motion.button>
              );
            })}

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous Thali"
              className="absolute left-1 sm:left-3 z-30 rounded-full bg-white/95 border border-amber-200 p-2.5 text-stone-800 shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next Thali"
              className="absolute right-1 sm:right-3 z-30 rounded-full bg-white/95 border border-amber-200 p-2.5 text-stone-800 shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="mt-4 flex items-center gap-2">
            {THALI_PRODUCTS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setQty(1);
                }}
                aria-label={`Show ${t.name}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "w-8 bg-orange-500" : "w-2.5 bg-amber-300 hover:bg-amber-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* SIDE DETAILS PANEL */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeThali.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-amber-200 bg-white p-6 shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm border border-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  100% Pure Veg
                </span>
                <div className="flex items-center gap-3 text-xs text-stone-600 font-medium">
                  <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                    {activeThali.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-orange-500" />
                    {activeThali.prepTime}
                  </span>
                </div>
              </div>

              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
                {activeThali.name}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-700">
                {activeThali.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {activeThali.description}
              </p>

              {/* Included Items */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Includes:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeThali.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-amber-200 bg-amber-50/70 px-2.5 py-1 text-[11px] font-medium text-stone-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price + Quantity + Add to Cart */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-100 pt-4">
                <div>
                  <div className="text-[11px] text-stone-500 font-medium">Price</div>
                  <div className="font-display text-3xl font-extrabold text-stone-900">
                    {activeThali.priceStr}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50/60 px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="text-stone-700 hover:text-orange-600 transition"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[20px] text-center text-sm font-bold text-stone-900">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="text-stone-700 hover:text-orange-600 transition"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 active:scale-95 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition"
                  >
                    {addedToast ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* BOTTOM: 3 SMALL THALI PREVIEW CARDS */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {THALI_PRODUCTS.map((t, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setQty(1);
              }}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                isSelected
                  ? "border-orange-400 bg-white shadow-md"
                  : "border-amber-200/70 bg-white/70 hover:bg-white hover:border-amber-300"
              }`}
            >
              <img
                src={t.image}
                alt={t.name}
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 rounded-full object-cover shrink-0 border border-amber-200"
              />
              <div className="min-w-0 flex-1">
                <div className="truncate font-display text-sm font-bold text-stone-900">
                  {t.name}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-stone-600">
                  <span className="font-bold text-orange-600">{t.priceStr}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-0.5">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                    {t.rating}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  Utensils,
  X,
  Tag,
  Check,
  Flame,
  Clock,
  ChevronRight,
  SlidersHorizontal,
  MapPin,
  Star,
  Heart,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { FULL_MENU, MenuItem, getDishImage } from "@/data/fullMenu";
import { useMenuData, useOrderConfig } from "@/lib/menuStore";
import { useCart, CustomizationOptions } from "@/lib/cartStore";
import { CheckoutModal } from "@/components/CheckoutModal";
import { ThaliCarousel3D } from "@/components/ThaliCarousel3D";
import signatureImg from "@/assets/signature-dish.jpg";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import coffeeImg from "@/assets/coffee.jpg";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order Food Online — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Order delicious 100% Pure Veg food online for Delivery, Takeaway, or Dine-In from Classy Castle. Fast, fresh & royal.",
      },
      { property: "og:title", content: "Order Food Online — Classy Castle" },
      {
        property: "og:description",
        content: "Swiggy-fast pure-veg online ordering with live tracking.",
      },
    ],
  }),
  component: OrderOnlinePage,
});

const CATEGORIES = Object.keys(FULL_MENU);

const RECOMMENDED_ADDONS: MenuItem[] = [
  { name: "Cheese Garlic Naan", price: "₹140", category: "Breads", tag: "Bestseller" },
  { name: "Thick Cold Coffee", price: "₹160", category: "Coffee", tag: "Popular" },
  { name: "Hot Gulab Jamun With Ice Cream", price: "₹140", category: "Dessert" },
  { name: "Cheese Corn Balls", price: "₹250", category: "Starters", tag: "Kids Favorite" },
];

function OrderOnlinePage() {
  const navigate = useNavigate();
  const { items, totalCount, subtotal, addItem, updateQuantity, removeItem } = useCart();
  const [isMounted, setIsMounted] = useState(false);
  const menuData = useMenuData();
  const orderConfig = useOrderConfig();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "bestseller" | "price-asc" | "price-desc">("default");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Customization Modal State
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [customization, setCustomization] = useState<CustomizationOptions>({
    extraCheese: false,
    extraButter: false,
    extraPaneer: false,
    spiceLevel: "Medium",
    notes: "",
  });

  // Coupon Engine State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Calculate bill metrics
  const deliveryFee = 40;
  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon === "ROYAL100") return Math.min(subtotal, 100);
    if (appliedCoupon === "CLASSY10") return Math.round(subtotal * 0.1);
    if (appliedCoupon === "FIRSTORDER") return Math.round(subtotal * 0.15);
    return 0;
  }, [appliedCoupon, subtotal]);

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const gstAmount = Math.round(discountedSubtotal * 0.05);
  const grandTotal = discountedSubtotal + deliveryFee + gstAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const code = couponInput.trim().toUpperCase();
    if (code === "ROYAL100" || code === "CLASSY10" || code === "FIRSTORDER") {
      setAppliedCoupon(code);
      setCouponInput("");
    } else {
      setCouponError("Invalid coupon code. Try ROYAL100, CLASSY10 or FIRSTORDER.");
    }
  };

  const parsePrice = (priceStr: string): number => {
    const num = parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
    return isNaN(num) ? 150 : num;
  };

  const handleAddToCart = (dish: MenuItem) => {
    addItem({
      name: dish.name,
      priceNum: parsePrice(dish.price),
      priceStr: dish.price,
      category: dish.category,
      quantity: 1,
      tag: dish.tag,
    });
  };

  const handleAddCustomizedToCart = () => {
    if (!selectedDish) return;
    addItem({
      name: selectedDish.name,
      priceNum: parsePrice(selectedDish.price),
      priceStr: selectedDish.price,
      category: selectedDish.category,
      quantity: 1,
      customization: { ...customization },
      tag: selectedDish.tag,
    });
    setSelectedDish(null);
    setCustomization({
      extraCheese: false,
      extraButter: false,
      extraPaneer: false,
      spiceLevel: "Medium",
      notes: "",
    });
  };

  const filteredDishes = useMemo(() => {
    let list: MenuItem[] = [];
    if (!searchQuery.trim()) {
      list = [...(menuData[activeCategory] || [])];
    } else {
      const q = searchQuery.toLowerCase();
      Object.values(menuData).forEach((catList) => {
        catList.forEach((dish) => {
          if (
            dish.name.toLowerCase().includes(q) ||
            dish.category.toLowerCase().includes(q) ||
            (dish.desc && dish.desc.toLowerCase().includes(q))
          ) {
            list.push(dish);
          }
        });
      });
    }

    if (sortBy === "bestseller") {
      list = list.filter((d) => d.tag?.toLowerCase().includes("bestseller") || d.tag?.toLowerCase().includes("popular"));
    } else if (sortBy === "price-asc") {
      list.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    return list;
  }, [activeCategory, searchQuery, menuData, sortBy]);

  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* 1. Header & Delivery Location Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-300/40 pb-6">
            <div>
              <div className="flex items-center gap-2 text-amber-600 text-xs tracking-widest uppercase mb-1 font-bold">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>{orderConfig.greeting}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-stone-900 font-extrabold drop-shadow-sm">
                {orderConfig.headline}
              </h1>
            </div>

            {/* Delivery Location & Live Restaurant Status Bar */}
            <div className="bg-white/95 p-4 rounded-2xl flex flex-wrap items-center gap-4 border border-amber-200 shadow-md text-stone-800">
              <div className="flex items-center gap-2 text-xs">
                <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
                <div>
                  <span className="text-stone-500 font-medium">Delivering to </span>
                  <strong className="text-amber-700 font-bold text-sm">{orderConfig.deliveryLocation}</strong>
                </div>
              </div>
              <span className="h-4 w-[1px] bg-amber-200 hidden sm:inline-block" />
              <div className="flex items-center gap-2 text-xs">
                <span className={`h-2.5 w-2.5 rounded-full ${orderConfig.isOpen ? "bg-emerald-500" : "bg-red-500"}`} />
                <span className={orderConfig.isOpen ? "text-emerald-700 font-bold" : "text-red-600 font-bold"}>
                  {orderConfig.isOpen ? "Open Now" : "Closed"}
                </span>
                <span className="text-stone-500 font-medium">· {orderConfig.deliveryTime}</span>
              </div>
            </div>
          </div>

          {/* 2.5 Interactive 3D Indian Thali Carousel */}
          {!searchQuery && <ThaliCarousel3D />}

          {/* 3. Quick Search & Trust Badges Strip */}
          <div className="mt-8 space-y-4">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500" />
              <input
                suppressHydrationWarning
                type="text"
                placeholder="Search Paneer, Pizza, Dosa, Cold Coffee, Thali..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-amber-200 bg-white pl-12 pr-14 py-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none shadow-md font-medium"
              />
              {searchQuery && (
                <button
                  suppressHydrationWarning
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-1 text-xs font-extrabold text-stone-950 bg-amber-400 rounded-lg hover:bg-amber-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Trust Badges Strip */}
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
              {[
                { icon: <Clock className="h-4 w-4 text-amber-400" />, text: "Delivery in 30 Min" },
                { icon: <Sparkles className="h-4 w-4 text-emerald-400" />, text: "100% Pure Veg" },
                { icon: <Star className="h-4 w-4 text-amber-400 fill-amber-400" />, text: "4.9 Customer Rating" },
                { icon: <Utensils className="h-4 w-4 text-amber-400" />, text: "Freshly Prepared" },
                { icon: <Flame className="h-4 w-4 text-orange-400" />, text: "Hot & Fresh Guaranteed" },
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs text-stone-700 font-bold shrink-0 shadow-sm"
                >
                  {badge.icon}
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Craving Category Rail with Icons */}
          <div className="mt-12 py-3 border-b border-amber-200/60">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="font-display text-2xl sm:text-3xl text-stone-900 font-extrabold">
                {!searchQuery ? "🤤 Craving Something Delicious?" : "Search Results"}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "default", label: "All" },
                    { id: "bestseller", label: "Bestsellers" },
                    { id: "price-asc", label: "Price: Low to High" },
                    { id: "price-desc", label: "Price: High to Low" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSortBy(f.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      sortBy === f.id
                        ? "bg-orange-500 text-white shadow-sm"
                        : "bg-white border border-amber-200 text-stone-700 hover:border-amber-400"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
                {(searchQuery || sortBy !== "default") && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSortBy("default");
                    }}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold text-orange-600 hover:bg-orange-50"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            {!searchQuery && (
              <div className="w-full overflow-x-auto no-scrollbar py-2 px-0.5">
                <div className="flex items-center gap-2.5 min-w-max pb-1">
                  {CATEGORIES.map((c) => {
                    const isActive = activeCategory === c;
                    const firstDish = menuData[c]?.[0];
                    return (
                      <button
                        suppressHydrationWarning
                        key={c}
                        type="button"
                        onClick={() => setActiveCategory(c)}
                        className={`group shrink-0 w-36 rounded-2xl border p-2.5 text-center transition-all duration-300 ${
                          isActive
                            ? "border-[#D99018] bg-[#D99018] text-white shadow-md"
                            : "border-[#F0DDBE] bg-[#FFFCF6] text-[#28170F] hover:border-[#D99018]"
                        }`}
                      >
                        <div className="h-20 w-full overflow-hidden rounded-xl bg-[#FFF8ED]">
                          {firstDish && (
                            <img
                              src={getDishImage(firstDish)}
                              alt={c}
                              width={140}
                              height={80}
                              loading="lazy"
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                        </div>
                        <div className="mt-2 text-xs font-bold leading-tight line-clamp-2">
                          {c}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Menu Items Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish, i) => {
              const inCartItem = items.find((it) => it.name === dish.name);
              const qty = inCartItem ? inCartItem.quantity : 0;

              return (
                <motion.article
                  key={dish.name + i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.4 }}
                  className="bg-[#FFFCF6] group relative overflow-hidden rounded-2xl flex flex-col justify-between border border-[#F0DDBE] hover:border-[#D99018] hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg text-[#28170F]"
                >
                  <div>
                    {/* Dish Food Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-[#FFF8ED]">
                      <img
                        src={getDishImage(dish)}
                        alt={dish.name}
                        width={400}
                        height={300}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />

                      {/* Floating Tag Badge */}
                      {dish.tag && (
                        <span className="absolute top-3 left-3 shrink-0 rounded-full bg-[#D99018] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
                          {dish.tag}
                        </span>
                      )}

                      {/* Favourite Heart */}
                      <button
                        type="button"
                        onClick={() => setFavorites((prev) => ({ ...prev, [dish.name]: !prev[dish.name] }))}
                        aria-label={`Favorite ${dish.name}`}
                        className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-[#321A0D] shadow hover:scale-110 transition"
                      >
                        <Heart className={`h-4 w-4 ${favorites[dish.name] ? "fill-red-500 text-red-500" : ""}`} />
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm border border-emerald-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                          </span>
                          Pure Veg
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#28170F]/60">
                          <Clock className="h-3 w-3 text-[#D99018]" />
                          15–20 min
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl leading-snug text-[#28170F] font-bold group-hover:text-[#D99018] transition-colors">
                        {dish.name}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#28170F]/70 line-clamp-2">
                        {dish.desc || "Freshly prepared 100% pure veg delicacy."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#F0DDBE] p-4 bg-[#FFF8ED]/70">
                    <div className="font-display text-xl text-[#321A0D] font-extrabold">{dish.price}</div>

                    <div className="flex items-center gap-2">
                      <button
                        suppressHydrationWarning
                        onClick={() => setSelectedDish(dish)}
                        className="rounded-lg border border-[#F0DDBE] bg-white p-2 text-[#D99018] hover:bg-[#FFF8ED] transition"
                        title="Customize Dish"
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                      </button>

                      {isMounted && qty > 0 ? (
                        <div className="flex items-center gap-2.5 bg-[#D99018] text-white rounded-full px-3 py-1.5 font-bold text-xs shadow-sm">
                          <button
                            suppressHydrationWarning
                            onClick={() => updateQuantity(inCartItem!.id, -1)}
                            className="hover:scale-125 transition"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[16px] text-center font-extrabold">{qty}</span>
                          <button
                            suppressHydrationWarning
                            onClick={() => updateQuantity(inCartItem!.id, 1)}
                            className="hover:scale-125 transition"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          suppressHydrationWarning
                          onClick={() => handleAddToCart(dish)}
                          className="bg-[#D99018] hover:bg-[#b87710] text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

        </div>

        {/* Floating Cart Button (Mobile & Desktop) */}
        {isMounted && totalCount > 0 && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-6 inset-x-6 z-40 max-w-xl mx-auto"
          >
            <button
              suppressHydrationWarning
              onClick={() => setIsCartOpen(true)}
              className="btn-gold w-full py-4 px-6 rounded-2xl flex items-center justify-between shadow-[0_10px_35px_-8px_var(--gold)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-onyx text-gold font-bold text-xs">
                  {totalCount}
                </div>
                <div className="text-left">
                  <div className="text-xs uppercase tracking-wider text-onyx/70 font-semibold">
                    View Shopping Cart
                  </div>
                  <div className="text-sm font-bold text-onyx">₹{subtotal} + Taxes</div>
                </div>
              </div>

              <div className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-onyx">
                <span>Checkout</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </button>
          </motion.div>
        )}

        {/* Slide-over Glass Cart Drawer */}
        <AnimatePresence>
          {isCartOpen && (
            <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="w-full max-w-md bg-onyx border-l border-gold/25 h-full p-6 flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5 text-gold" />
                      <h2 className="font-display text-2xl text-ivory">
                        Your Food Cart ({totalCount})
                      </h2>
                    </div>
                    <button
                      suppressHydrationWarning
                      onClick={() => setIsCartOpen(false)}
                      className="rounded-full p-2 text-ivory/60 hover:text-gold transition"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Cart Item List */}
                  <div className="mt-6 space-y-4">
                    {items.map((it) => (
                      <div
                        key={it.id}
                        className="rounded-xl border border-gold/15 bg-onyx/50 p-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={getDishImage({ ...it, price: it.priceStr })}
                            alt={it.name}
                            className="h-12 w-12 rounded-lg object-cover shrink-0 border border-gold/20"
                          />
                          <div>
                            <h4 className="text-sm font-medium text-ivory">{it.name}</h4>
                            <span className="text-xs text-gold font-display">{it.priceStr}</span>
                            {it.customization && (
                              <div className="text-[10px] text-ivory/50 mt-0.5 space-x-1">
                                {it.customization.extraCheese && <span>+Extra Cheese</span>}
                                {it.customization.extraPaneer && <span>+Extra Paneer</span>}
                                {it.customization.spiceLevel && (
                                  <span>• {it.customization.spiceLevel}</span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 border border-gold/30 rounded-lg px-2 py-1 text-gold text-xs">
                          <button suppressHydrationWarning onClick={() => updateQuantity(it.id, -1)}>
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-bold">{it.quantity}</span>
                          <button suppressHydrationWarning onClick={() => updateQuantity(it.id, 1)}>
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Engine Input */}
                  <div className="mt-6 pt-4 border-t border-gold/15">
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gold/60" />
                        <input
                          type="text"
                          placeholder="Coupon (ROYAL100, CLASSY10)"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          className="w-full rounded-xl border border-gold/25 bg-onyx/70 pl-9 pr-3 py-2 text-xs text-ivory uppercase placeholder:normal-case placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                        />
                      </div>
                      <button suppressHydrationWarning type="submit" className="btn-gold px-3 text-xs">
                        Apply
                      </button>
                    </form>
                    {appliedCoupon && (
                      <div className="mt-2 text-xs text-emerald-400 flex items-center justify-between">
                        <span>Coupon &apos;{appliedCoupon}&apos; Applied!</span>
                        <button
                          suppressHydrationWarning
                          onClick={() => setAppliedCoupon(null)}
                          className="text-ivory/50 underline text-[10px]"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                    {couponError && <div className="mt-2 text-xs text-rose-400">{couponError}</div>}
                  </div>

                  {/* Bill Breakdown */}
                  <div className="mt-6 space-y-2 rounded-2xl border border-gold/20 bg-onyx/40 p-4 text-xs text-ivory/70">
                    <div className="flex justify-between">
                      <span>Item Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Coupon Discount</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (5%)</span>
                      <span>₹{gstAmount}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gold/15 text-sm font-bold text-ivory">
                      <span>Grand Total</span>
                      <span className="text-gold-shine">₹{grandTotal}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/20">
                  <button
                    suppressHydrationWarning
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="btn-gold w-full py-4 text-sm font-bold flex items-center justify-center gap-2"
                  >
                    Proceed to Payment & Checkout
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Dish Customization Modal */}
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-md glass-panel rounded-3xl p-6 relative space-y-5"
            >
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <h3 className="font-display text-xl text-ivory">Customize {selectedDish.name}</h3>
                <button
                  suppressHydrationWarning
                  onClick={() => setSelectedDish(null)}
                  className="text-ivory/60 hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Extra Addons */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                  Extra Add-ons
                </label>
                <div className="mt-2 space-y-2">
                  <label className="flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs">
                    <span className="text-ivory">Extra Cheese (+₹40)</span>
                    <input
                      type="checkbox"
                      checked={customization.extraCheese}
                      onChange={(e) =>
                        setCustomization({ ...customization, extraCheese: e.target.checked })
                      }
                      className="accent-gold h-4 w-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs">
                    <span className="text-ivory">Extra Paneer (+₹50)</span>
                    <input
                      type="checkbox"
                      checked={customization.extraPaneer}
                      onChange={(e) =>
                        setCustomization({ ...customization, extraPaneer: e.target.checked })
                      }
                      className="accent-gold h-4 w-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs">
                    <span className="text-ivory">Extra Butter (+₹25)</span>
                    <input
                      type="checkbox"
                      checked={customization.extraButter}
                      onChange={(e) =>
                        setCustomization({ ...customization, extraButter: e.target.checked })
                      }
                      className="accent-gold h-4 w-4"
                    />
                  </label>
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                  Spice Level
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["Mild", "Medium", "Extra Spicy"] as const).map((level) => (
                    <button
                      suppressHydrationWarning
                      key={level}
                      type="button"
                      onClick={() => setCustomization({ ...customization, spiceLevel: level })}
                      className={
                        "py-2 rounded-xl border text-xs font-medium transition " +
                        (customization.spiceLevel === level
                          ? "bg-gold text-onyx border-gold"
                          : "bg-onyx/50 border-gold/20 text-ivory/70 hover:border-gold/40")
                      }
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cooking Notes */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                  Cooking Instructions
                </label>
                <input
                  type="text"
                  placeholder="e.g. Less oil, make crisp..."
                  value={customization.notes}
                  onChange={(e) => setCustomization({ ...customization, notes: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-3.5 py-2 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                />
              </div>

              <button
                suppressHydrationWarning
                onClick={handleAddCustomizedToCart}
                className="btn-gold w-full py-3.5 text-xs font-bold"
              >
                Add Customized Item to Cart
              </button>
            </motion.div>
          </div>
        )}

        {/* Checkout Modal Integration */}
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          couponCode={appliedCoupon || ""}
          discountAmount={discountAmount}
          deliveryFee={deliveryFee}
          gstAmount={gstAmount}
          grandTotal={grandTotal}
          onOrderSuccess={(orderId) => {
            setIsCheckoutOpen(false);
            navigate({ to: `/order-tracking/$orderId`, params: { orderId } });
          }}
        />
      </main>
    </PageTransition>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import {
  Search,
  ChefHat,
  Leaf,
  Flame,
  ShieldCheck,
  Clock,
  Heart,
  Plus,
  Minus,
  X,
} from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { MenuItem, getDishImage } from "@/data/fullMenu";
import { useMenuData } from "@/lib/menuStore";
import { useCart } from "@/lib/cartStore";
import thaliPunjabiImg from "@/assets/thali-punjabi.webp";
import thaliMaharashtrianImg from "@/assets/thali-maharashtrian.webp";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Full Pure-Veg Menu — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Explore the complete Classy Castle menu — South Indian, Pav Bhaji, Punjabi Curries, Chinese, Thalis, Chaat, Pizzas, Mocktails, and Desserts. 100% Pure Veg.",
      },
      { property: "og:title", content: "Full Pure-Veg Menu — Classy Castle" },
      {
        property: "og:description",
        content: "Complete 250+ pure veg dishes menu across all categories.",
      },
    ],
  }),
  component: MenuPage,
});

function parsePrice(priceStr: string): number {
  const num = parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
  return isNaN(num) ? 150 : num;
}

function MenuPage() {
  const menuData = useMenuData();
  const categories = useMemo(() => Object.keys(menuData), [menuData]);
  const [activeCategory, setActiveCategory] = useState(categories[0] || "Snacks & Breakfast");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const { items, addItem, updateQuantity } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredDishes = useMemo(() => {
    if (!searchQuery.trim()) {
      return menuData[activeCategory] || [];
    }
    const q = searchQuery.toLowerCase();
    const results: MenuItem[] = [];
    Object.values(menuData).forEach((list) => {
      list.forEach((dish) => {
        if (
          dish.name.toLowerCase().includes(q) ||
          dish.category.toLowerCase().includes(q) ||
          (dish.desc && dish.desc.toLowerCase().includes(q))
        ) {
          results.push(dish);
        }
      });
    });
    return results;
  }, [activeCategory, searchQuery, menuData]);

  const toggleFavorite = (name: string) => {
    setFavorites((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleAddToCart = (dish: MenuItem) => {
    addItem({
      name: dish.name,
      priceNum: parsePrice(dish.price),
      priceStr: dish.price,
      category: dish.category || activeCategory,
      quantity: 1,
    });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#FFF8ED] text-[#28170F] pb-32">

        <main className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
          {/* HERO BANNER */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-3xl bg-[#321A0D] p-6 sm:p-10 md:p-12 text-white shadow-xl"
          >
            <div className="grid gap-8 md:grid-cols-12 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D99018]/40 bg-[#D99018]/15 px-3.5 py-1 text-xs font-semibold text-[#F5C16C]">
                  <ChefHat className="h-4 w-4" />
                  <span>100% Pure Vegetarian Kitchen</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#FFF8ED]">
                  Classy Castle Menu
                </h1>
                <p className="max-w-lg text-sm sm:text-base text-[#FFF8ED]/80">
                  Treat yourself to our exquisite pure-veg cuisine, crafted fresh with authentic
                  spices and royal hospitality.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium text-[#FFF8ED]/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Leaf className="h-4 w-4 text-emerald-400" />
                    100% Pure Veg
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Flame className="h-4 w-4 text-[#D99018]" />
                    Freshly Prepared
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#D99018]" />
                    Hygienic & Safe
                  </span>
                </div>
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end">
                <div className="relative h-56 w-56 sm:h-72 sm:w-72 rounded-full overflow-hidden ring-4 ring-[#D99018]/60 shadow-2xl">
                  <img
                    src={thaliPunjabiImg}
                    alt="Classy Castle Special Indian Thali"
                    width={320}
                    height={320}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* SEARCH BAR & TIMINGS */}
          <section className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D99018]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for Misal Pav, Dosa, Pizza..."
                className="w-full rounded-full border border-[#F0DDBE] bg-[#FFFCF6] pl-11 pr-10 py-3.5 text-sm text-[#28170F] placeholder:text-[#28170F]/45 focus:border-[#D99018] focus:outline-none shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#28170F]/50 hover:text-[#321A0D]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#28170F]/80 font-medium">
              <div className="flex items-center gap-1.5 rounded-full border border-[#F0DDBE] bg-[#FFFCF6] px-3.5 py-2">
                <Clock className="h-3.5 w-3.5 text-[#D99018]" />
                <span>
                  <strong className="text-[#321A0D]">Snacks:</strong> 8 AM – 1 PM & 4 PM – 9 PM
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-[#F0DDBE] bg-[#FFFCF6] px-3.5 py-2">
                <Clock className="h-3.5 w-3.5 text-[#D99018]" />
                <span>
                  <strong className="text-[#321A0D]">Dining:</strong> 11 AM – 11:30 PM
                </span>
              </div>
            </div>
          </section>

          {/* EXPLORE CATEGORIES */}
          {!searchQuery && (
            <section className="mt-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#321A0D] mb-4">
                Explore Categories
              </h2>
              <div className="flex gap-3.5 overflow-x-auto pb-3 no-scrollbar">
                {categories.map((cat) => {
                  const firstDish = menuData[cat]?.[0];
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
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
                            alt={cat}
                            width={140}
                            height={80}
                            loading="lazy"
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                      </div>
                      <div className="mt-2 text-xs font-bold leading-tight line-clamp-2">
                        {cat}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* OUR BESTSELLERS / MENU GRID */}
          <section className="mt-10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#321A0D]">
                {searchQuery ? `Search Results (${filteredDishes.length})` : activeCategory}
              </h2>
            </div>

            {filteredDishes.length === 0 ? (
              <div className="rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-10 text-center">
                <p className="text-sm text-[#28170F]/70">No dishes found matching "{searchQuery}".</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-3 rounded-full bg-[#D99018] px-5 py-2 text-xs font-bold text-white"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDishes.map((dish, i) => {
                  const inCart = items.find((it) => it.name === dish.name);
                  const qty = inCart ? inCart.quantity : 0;
                  const isFav = !!favorites[dish.name];

                  return (
                    <motion.article
                      key={`${dish.name}-${i}`}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.25) }}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                    >
                      <div>
                        <div className="relative h-48 w-full overflow-hidden bg-[#FFF8ED]">
                          <img
                            src={getDishImage(dish)}
                            alt={dish.name}
                            width={400}
                            height={300}
                            loading="lazy"
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {dish.tag && (
                            <span className="absolute top-3 left-3 rounded-full bg-[#D99018] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
                              {dish.tag}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleFavorite(dish.name)}
                            aria-label={`Favorite ${dish.name}`}
                            className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-[#321A0D] shadow hover:scale-110 transition"
                          >
                            <Heart
                              className={`h-4 w-4 ${isFav ? "fill-red-500 text-red-500" : ""}`}
                            />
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

                          <h3 className="mt-2 font-display text-xl font-bold text-[#28170F]">
                            {dish.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#28170F]/70 line-clamp-2">
                            {dish.desc || "Freshly prepared 100% pure veg delicacy."}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F0DDBE] bg-[#FFF8ED]/70 px-5 py-3.5">
                        <div className="font-display text-xl font-extrabold text-[#321A0D]">
                          {dish.price}
                        </div>

                        {isMounted && qty > 0 ? (
                          <div className="flex items-center gap-2.5 rounded-full bg-[#D99018] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                            <button
                              type="button"
                              onClick={() => updateQuantity(inCart!.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[16px] text-center">{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(inCart!.id, 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAddToCart(dish)}
                            className="flex items-center gap-1.5 rounded-full bg-[#D99018] hover:bg-[#b87710] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </section>

          {/* CHEF'S SPECIAL THALI PROMO BANNER */}
          <section className="mt-14 overflow-hidden rounded-3xl border border-[#F0DDBE] bg-gradient-to-r from-[#FFFCF6] via-[#FFF8ED] to-[#F7E6C8] p-6 sm:p-10 shadow-md">
            <div className="grid gap-8 md:grid-cols-12 items-center">
              <div className="md:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D99018]">
                  <ChefHat className="h-4 w-4" />
                  <span>Chef's Recommendation</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#321A0D]">
                  Chef's Special Thali
                </h2>
                <p className="max-w-lg text-sm text-[#28170F]/75 leading-relaxed">
                  A complete, indulgent pure-veg meal with authentic flavours — crafted fresh for
                  lunch and dinner.
                </p>
                <div className="pt-2">
                  <Link
                    to="/order"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition"
                  >
                    Explore Thalis
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end">
                <div className="h-48 w-48 sm:h-56 sm:w-56 rounded-full overflow-hidden ring-4 ring-[#D99018]/50 shadow-xl">
                  <img
                    src={thaliMaharashtrianImg}
                    alt="Chef's Special Thali"
                    width={240}
                    height={240}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </PageTransition>
  );
}

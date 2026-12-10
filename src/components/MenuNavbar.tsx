import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Home,
  UtensilsCrossed,
  Calendar,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/lib/cartStore";

const NAV_LINKS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/order", label: "Order", icon: ShoppingBag },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/reserve", label: "Reserve", icon: Calendar },
  { to: "/contact", label: "Visit", icon: MapPin },
] as const;

export function MenuNavbar() {
  const navigate = useNavigate();
  const { totalCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [sparkleBurst, setSparkleBurst] = useState(false);
  const prevCountRef = useRef(totalCount);

  useEffect(() => {
    setIsMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Occasional subtle logo sparkle (every ~9s)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setSparkleBurst(true);
      setTimeout(() => setSparkleBurst(false), 900);
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  // Brief cart bounce when cart count changes
  useEffect(() => {
    if (!isMounted) {
      prevCountRef.current = totalCount;
      return;
    }
    if (totalCount !== prevCountRef.current) {
      prevCountRef.current = totalCount;
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 420);
      return () => clearTimeout(t);
    }
  }, [totalCount, isMounted]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[#F0DDBE] bg-[#FFF8ED]/95 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        {/* LEFT: Logo & Subtitle + Occasional Sparkle */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#321A0D] text-[#D99018] font-display text-lg font-bold shadow-sm group-hover:scale-105 transition-transform duration-300">
            C
            <motion.span
              aria-hidden
              animate={
                sparkleBurst
                  ? { opacity: [0, 1, 0], scale: [0.6, 1.15, 0.7], rotate: [0, 20, 40] }
                  : { opacity: 0.45, scale: 0.85, rotate: 0 }
              }
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-1 -right-1 text-[#D99018]"
            >
              <Sparkles className="h-3 w-3 fill-[#D99018]" />
            </motion.span>
          </div>
          <div>
            <div className="font-display text-lg sm:text-xl font-bold leading-none text-[#321A0D]">
              Classy Castle
            </div>
            <div className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#D99018] font-semibold">
              Restaurant & Café
            </div>
          </div>
        </Link>

        {/* CENTER: Desktop & Tablet Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
              activeProps={{
                className:
                  "group relative flex items-center gap-1.5 rounded-full px-4 py-2 bg-[#D99018] text-white scale-[1.03] shadow-[0_4px_18px_rgba(217,144,24,0.42)] transition-all duration-300",
              }}
              inactiveProps={{
                className:
                  "group relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[#321A0D]/80 hover:text-[#D99018] hover:bg-[#FFFCF6] transition-colors duration-300",
              }}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isActive ? "" : "group-hover:-translate-y-0.5"
                    }`}
                  />
                  <span>{label}</span>
                  {!isActive && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute bottom-1 left-3 right-3 h-[2px] origin-left scale-x-0 rounded-full bg-[#D99018] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  )}
                </>
              )}
            </Link>
          ))}
        </nav>

        {/* RIGHT: Cart with Bounce + Badge Pop & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={() => navigate({ to: "/order" })}
            aria-label="Open Cart"
            animate={cartBounce ? { y: [0, -4, 0], scale: [1, 1.07, 1] } : { y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="group relative flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFFCF6] px-4 py-2 text-xs font-bold text-[#321A0D] hover:border-[#D99018] transition-colors duration-300 shadow-sm"
          >
            <ShoppingBag className="h-4 w-4 text-[#D99018] group-hover:-translate-y-0.5 group-hover:scale-105 transition-transform duration-200" />
            <span className="hidden sm:inline">Cart</span>
            <AnimatePresence mode="popLayout">
              {isMounted && totalCount > 0 && (
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D99018] px-1.5 text-[11px] font-extrabold text-white"
                >
                  {totalCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu Navigation"
            className="md:hidden rounded-full border border-[#F0DDBE] bg-[#FFFCF6] p-2 text-[#321A0D] hover:border-[#D99018] transition"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 flex flex-wrap gap-2">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
              onClick={() => setMobileOpen(false)}
              activeProps={{
                className:
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#D99018] text-white shadow-sm",
              }}
              inactiveProps={{
                className:
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#FFFCF6] border border-[#F0DDBE] text-[#321A0D]",
              }}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

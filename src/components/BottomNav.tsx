import { Link } from "@tanstack/react-router";
import {
  Home,
  UtensilsCrossed,
  MapPin,
  Calendar,
  ShoppingBag,
} from "lucide-react";

const primary = [
  { to: "/", label: "Home", icon: Home },
  { to: "/order", label: "Order", icon: ShoppingBag },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/reserve", label: "Reserve", icon: Calendar },
  { to: "/contact", label: "Visit", icon: MapPin },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-3">
        <div className="rounded-full border border-gold/30 bg-white/95 shadow-[0_20px_60px_-25px_rgba(60,40,20,0.22)] px-2 py-2 flex items-center gap-1">
          {primary.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
              activeProps={{
                className:
                  "relative rounded-full px-3 py-2 text-onyx bg-gradient-to-br from-gold-soft via-gold to-gold-deep shadow-[0_10px_30px_-8px_var(--gold)]",
              }}
              inactiveProps={{
                className:
                  "relative rounded-full px-3 py-2 text-ivory/70 transition-colors hover:text-gold",
              }}
            >
              <span className="relative flex items-center gap-2">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                <span className="hidden sm:inline text-[10px] tracking-[0.28em] uppercase font-medium">
                  {label}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </nav>
  );
}

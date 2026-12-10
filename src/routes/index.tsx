import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronRight, Sparkles, Clock, Flame, UtensilsCrossed, Heart } from "lucide-react";
import heroImg from "@/assets/hero-interior.jpg";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import signatureImg from "@/assets/signature-dish.jpg";
import storefront from "@/assets/storefront.asset.json";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { MenuShowcase } from "@/components/MenuShowcase";
import { ServicesShowcase3D } from "@/components/ServicesShowcase3D";
import { ThaliOrbitAnimation } from "@/components/ThaliOrbitAnimation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Classy Castle — Every Visit Begins a Beautiful Memory" },
      {
        name: "description",
        content:
          "Step into Classy Castle: a cinematic pure veg restaurant, café and celebration destination. Reserve your table today.",
      },
      { property: "og:title", content: "Classy Castle — Every Visit Begins a Beautiful Memory" },
      {
        property: "og:description",
        content: "A luxury pure-veg dining, café and party destination. Reserve today.",
      },
    ],
  }),
  component: HomePage,
});

const todayHighlights = [
  { emoji: "🎉", text: "Birthday hall available tonight" },
  { emoji: "🍕", text: "Chef's signature wood-fired pizza" },
  { emoji: "☕", text: "Today's brew — Kashmiri saffron latte" },
  { emoji: "🎂", text: "Celebration package · 20% off" },
  { emoji: "🌿", text: "Fresh seasonal thali" },
  { emoji: "🔥", text: "Trending — Cheese burst manchurian" },
];

function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <PageTransition>
      <main className="relative overflow-hidden pb-32">
        {/* HERO */}
        <section ref={heroRef} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
          <motion.div style={{ scale, y }} className="absolute inset-0">
            <video
              src={"/video/WhatsApp Video 2026-07-18 at 12.08.59 AM.mp4"}
              poster={heroImg}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover translate-z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/85" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.6)_100%)]" />
          </motion.div>
          <ParticleField count={50} />

          <motion.div
            style={{ opacity }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="eyebrow mb-6"
            >
              ✦ Since forever · Pure Veg · Fine Dining ✦
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.2, 0.9, 0.2, 1] }}
              className="font-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] max-w-6xl text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
            >
              Every visit begins a
              <span className="block italic text-gold-shine mt-2">beautiful memory</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-8 max-w-xl text-white/80 text-base md:text-lg drop-shadow"
            >
              Classy Castle Restaurant & Café — a cinematic sanctuary for dinner, coffee and
              celebrations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/order" className="btn-gold">
                Order Food Online <ChevronRight className="h-4 w-4" />
              </Link>
              <Link to="/reserve" className="btn-ghost-gold">
                Reserve Table
              </Link>
              <Link to="/menu" className="btn-ghost-gold">
                Explore Menu
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="mt-12 md:mt-16 text-xs tracking-[0.4em] text-white/70 uppercase flex flex-col items-center gap-3"
            >
              <span className="h-8 w-[1px] bg-gold/50 animate-pulse" />
              Scroll to enter
            </motion.div>
          </motion.div>
        </section>

        {/* 3 THALI CIRCULAR ORBIT */}
        <ThaliOrbitAnimation />

        {/* TODAY STRIP */}
        <section className="relative border-y border-gold/20 bg-onyx/60 py-6 overflow-hidden">
          <div
            className="flex gap-12 animate-[spin-slow_60s_linear_infinite] whitespace-nowrap will-change-transform"
            style={{ animation: "none" }}
          >
            <div className="flex gap-16 whitespace-nowrap animate-marquee">
              {[...todayHighlights, ...todayHighlights].map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm tracking-widest uppercase text-ivory/70"
                >
                  <span className="text-xl">{h.emoji}</span>
                  <span>{h.text}</span>
                  <span className="text-gold ml-8">✦</span>
                </div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            .animate-marquee { animation: marquee 40s linear infinite; }
          `}</style>
        </section>

        {/* THE MENU SHOWCASE STORYTELLING SECTION */}
        <MenuShowcase />

        {/* 3D SERVICES SHOWCASE */}
        <ServicesShowcase3D />

        {/* GALLERY TEASE */}
        <section className="relative mx-auto max-w-7xl px-6 py-24">
          <SectionHeading eyebrow="Inside the Castle" title="Moments from our tables" />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/video/unnamed (12).webp",
              "/video/unnamed (14).webp",
              "/video/unnamed (19).webp",
              "/video/unnamed (20).webp",
            ].map((url, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl glass-panel"
              >
                <img
                  src={url}
                  alt="Classy Castle moment"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/20 to-transparent opacity-70 group-hover:opacity-30 transition-opacity" />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D99018] bg-[#FFFCF6] px-7 py-3 text-xs font-bold uppercase tracking-widest text-[#321A0D] hover:bg-[#D99018] hover:text-white transition-colors shadow-sm"
            >
              Enter the gallery
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-[#F0DDBE] bg-gradient-to-br from-[#FFFDF9] via-[#FFF8ED] to-[#F7E6C8] p-10 sm:p-14 md:p-20 shadow-xl"
          >
            {/* Soft pulsing golden radial glow */}
            <motion.div
              aria-hidden
              animate={{ opacity: [0.35, 0.6, 0.35], scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D99018]/20 blur-[80px]"
            />

            {/* Subtle corner decorative food-themed motifs */}
            <UtensilsCrossed
              aria-hidden
              className="pointer-events-none absolute -top-4 -left-4 h-28 w-28 text-[#D99018]/[0.07] -rotate-12"
            />
            <UtensilsCrossed
              aria-hidden
              className="pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 text-[#D99018]/[0.07] rotate-12"
            />

            <div className="relative z-10">
              <div className="eyebrow mb-4 text-[#D99018] font-bold">Reserve Your Evening</div>

              <div className="inline-flex items-center justify-center gap-3">
                <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-[#321A0D]">
                  Your table is <span className="italic text-[#D99018]">waiting</span>.
                </h2>
                <motion.span
                  aria-hidden
                  animate={{ rotate: [0, 12, -8, 0], y: [0, -3, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="text-[#D99018] shrink-0"
                >
                  <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 fill-[#D99018]/30" />
                </motion.span>
              </div>

              <p className="mt-5 text-[#28170F]/75 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                Choose your seat, tell us the occasion, and let us craft the rest.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/reserve"
                  className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D99018] via-[#E5A32E] to-[#D99018] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_10px_28px_-8px_rgba(217,144,24,0.6)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Book a Table</span>
                  <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-[#321A0D] bg-[#321A0D] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFF8ED] hover:border-[#D99018] hover:-translate-y-0.5 transition-all duration-300 shadow-md"
                >
                  <span>Visit Us</span>
                  <ChevronRight className="h-4 w-4 text-[#D99018] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Trust Information Strip */}
              <div className="mt-10 border-t border-[#D99018]/25 pt-7 grid gap-4 sm:grid-cols-3 text-left max-w-2xl mx-auto">
                <div className="flex items-center justify-center sm:justify-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#D99018] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#321A0D]">Open Daily</div>
                    <div className="text-[11px] text-[#28170F]/70">11 AM – 11:30 PM</div>
                  </div>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5">
                  <Flame className="h-4 w-4 text-[#D99018] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#321A0D]">Freshly Prepared</div>
                    <div className="text-[11px] text-[#28170F]/70">Made with care</div>
                  </div>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5">
                  <Heart className="h-4 w-4 text-[#D99018] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#321A0D]">Guest Experience</div>
                    <div className="text-[11px] text-[#28170F]/70">Warm hospitality</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </PageTransition>
  );
}

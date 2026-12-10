import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Leaf, Flame, ShieldCheck } from "lucide-react";
import maharashtrianImg from "@/assets/thali-maharashtrian.webp";
import southIndianImg from "@/assets/thali-south-indian.webp";
import punjabiImg from "@/assets/thali-punjabi.webp";

const THALIS = [
  { src: maharashtrianImg, alt: "Maharashtrian Special Thali" },
  { src: southIndianImg, alt: "South Indian Special Thali" },
  { src: punjabiImg, alt: "Royal Deluxe Veg Thali" },
];

export function ThaliOrbitAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let angle = 0; // degrees, clockwise
    let rafId = 0;
    let lastTime = performance.now();

    const updatePositions = (deg: number) => {
      const width = containerRef.current?.clientWidth || 800;
      const radiusX = width < 640 ? 115 : width < 1024 ? 195 : 265;
      const radiusY = width < 640 ? 75 : width < 1024 ? 120 : 155;

      THALIS.forEach((_, i) => {
        const el = plateRefs.current[i];
        if (!el) return;

        const rad = ((deg + i * 120) * Math.PI) / 180;
        const floatY = Math.sin(rad * 2) * 4;
        const x = Math.cos(rad) * radiusX;
        const y = Math.sin(rad) * radiusY + floatY;

        // Depth factor: -1 (back/top) to +1 (front/bottom)
        const depth = Math.sin(rad);
        const scale = 0.85 + depth * 0.15; // 0.70 at back -> 0.85 at side -> 1.00 at front
        const opacity = 0.85 + depth * 0.15; // 0.70 at back -> 1.00 at front
        const zIndex = Math.round((depth + 1) * 10) + 5;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      });
    };

    updatePositions(0);
    if (prefersReduced) return;

    const tick = (now: number) => {
      if (!document.hidden) {
        const dt = Math.min(now - lastTime, 50);
        // 360 deg in 18 seconds = 20 deg/sec = 0.02 deg/ms
        angle = (angle + dt * 0.02) % 360;
        updatePositions(angle);
      }
      lastTime = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      aria-label="Signature Indian Thalis"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FFFDF9] to-[#FAF6F0] pt-10 pb-10 sm:pt-14 sm:pb-12 flex flex-col items-center justify-center"
    >
      {/* Soft golden ambient glow behind the thalis */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[320px] w-[320px] sm:h-[460px] sm:w-[460px] rounded-full bg-amber-300/20 blur-[90px]" />
      </div>

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mb-4 text-center px-4"
      >
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#321A0D]">
          Our Special <span className="italic text-[#D99018]">Thalis</span>
        </h2>
      </motion.div>

      <div
        ref={containerRef}
        className="relative h-[400px] sm:h-[520px] md:h-[600px] w-full max-w-6xl flex items-center justify-center"
      >
        {/* Two subtle golden circular orbital rings */}
        <div className="pointer-events-none absolute h-[155px] w-[235px] sm:h-[245px] sm:w-[395px] md:h-[315px] md:w-[535px] rounded-full border border-amber-400/40 shadow-[0_0_50px_rgba(245,158,11,0.12)]" />
        <div className="pointer-events-none absolute h-[195px] w-[285px] sm:h-[305px] sm:w-[475px] md:h-[385px] md:w-[635px] rounded-full border border-amber-300/25" />

        {THALIS.map((thali, i) => (
          <div
            key={thali.alt}
            ref={(el) => {
              plateRefs.current[i] = el;
            }}
            className="absolute will-change-transform rounded-full overflow-hidden h-40 w-40 sm:h-64 sm:w-64 md:h-72 md:w-72 ring-2 ring-amber-400/70 shadow-[0_24px_55px_-12px_rgba(120,75,20,0.38),0_0_30px_rgba(245,158,11,0.22)]"
          >
            <img
              src={thali.src}
              alt={thali.alt}
              width={288}
              height={288}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Compact Customer Trust Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mt-6 w-full max-w-4xl px-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-amber-200/70 pt-6 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <Leaf className="h-4 w-4 text-emerald-600 shrink-0" strokeWidth={2} />
            <div>
              <div className="text-xs font-bold text-stone-900">100% Pure Veg</div>
              <div className="text-[11px] text-stone-500">Pure vegetarian food</div>
            </div>
          </div>

          <span className="hidden sm:inline-block h-6 w-[1px] bg-amber-200/80" />

          <div className="flex items-center gap-2.5">
            <Flame className="h-4 w-4 text-amber-600 shrink-0" strokeWidth={2} />
            <div>
              <div className="text-xs font-bold text-stone-900">Freshly Prepared</div>
              <div className="text-[11px] text-stone-500">Food prepared fresh</div>
            </div>
          </div>

          <span className="hidden sm:inline-block h-6 w-[1px] bg-amber-200/80" />

          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-amber-600 shrink-0" strokeWidth={2} />
            <div>
              <div className="text-xs font-bold text-stone-900">Secure Payment</div>
              <div className="text-[11px] text-stone-500">Safe checkout experience</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

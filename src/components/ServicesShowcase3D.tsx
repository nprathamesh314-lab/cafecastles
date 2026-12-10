import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";

// 6 services — one per cube face. Images exactly match the service name.
const services = [
  {
    id: "birthday",
    face: "Front",
    title: "Birthday Celebrations",
    subtitle: "Make it unforgettable",
    img: "/video/unnamed (56).webp",
    icon: "🎉",
    desc: "From intimate family dinners to grand birthday bashes, our dedicated event spaces create the perfect backdrop. Custom cakes, balloon decor, and memories that last forever.",
    capacity: "Up to 50 guests",
    cta: "/reserve",
  },
  {
    id: "dining",
    face: "Right",
    title: "Fine Dining",
    subtitle: "Culinary excellence",
    img: "/video/unnamed (5).webp",
    icon: "🍽️",
    desc: "Experience pure vegetarian culinary mastery in an atmosphere of refined elegance. Our signature dishes are crafted with passion and served with impeccable hospitality.",
    capacity: "Reservations required",
    cta: "/reserve",
  },
  {
    id: "cafe",
    face: "Back",
    title: "Premium Cafe",
    subtitle: "Artisan brews and bites",
    img: "/video/unnamed (26).webp",
    icon: "☕",
    desc: "Savour cold coffees, exotic faloodas, artisan desserts and freshly brewed teas in a relaxed environment perfect for catching up or unwinding after a meal.",
    capacity: "Walk-ins welcome",
    cta: "/order",
  },
  {
    id: "catering",
    face: "Left",
    title: "Catering Services",
    subtitle: "Castle at your venue",
    img: "/video/unnamed (29).webp",
    icon: "🍱",
    desc: "Bring the Classy Castle experience to your own venue. Our premium outdoor catering ensures your private events are as spectacular as dining in-house.",
    capacity: "100 - 1000 guests",
    cta: "/contact",
  },
  {
    id: "corporate",
    face: "Top",
    title: "Corporate Events",
    subtitle: "Elevate your meetings",
    img: "/video/unnamed (34).webp",
    icon: "🏢",
    desc: "Host impressive corporate events, board meetings to large seminars. We provide the perfect balance of professional amenities and luxury hospitality.",
    capacity: "Up to 200 guests",
    cta: "/contact",
  },
  {
    id: "private",
    face: "Bottom",
    title: "Private Parties",
    subtitle: "Your space, your rules",
    img: "/video/unnamed (8).webp",
    icon: "🎊",
    desc: "Book the entire restaurant for an exclusive private event. Whether it is an anniversary, a reunion or a social gathering, we handle everything end to end.",
    capacity: "Up to 150 guests",
    cta: "/reserve",
  },
];

export function ServicesShowcase3D() {
  const [dragging, setDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef({ x: -15, y: 0 });
  const draggingRef = useRef(false);

  const applyTransform = useCallback((withTransition = false) => {
    const el = cubeRef.current;
    if (!el) return;
    el.style.transition = withTransition ? "transform 0.5s ease-out" : "none";
    el.style.transform = `rotateX(${rotRef.current.x}deg) rotateY(${rotRef.current.y}deg)`;
  }, []);

  const syncActiveFace = useCallback((y: number) => {
    const norm = ((y % 360) + 360) % 360;
    let face = 0;
    if (norm >= 315 || norm < 45) face = 0;
    else if (norm >= 45 && norm < 135) face = 3;
    else if (norm >= 135 && norm < 225) face = 2;
    else if (norm >= 225 && norm < 315) face = 1;
    setActiveIndex((prev) => (prev === face ? prev : face));
  }, []);

  // Smooth 60fps auto-rotate via requestAnimationFrame without React re-renders
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      if (!draggingRef.current) {
        rotRef.current.y += dt * 0.008;
        applyTransform(false);
        syncActiveFace(rotRef.current.y);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform, syncActiveFace]);

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    setDragging(true);
    const startX = e.clientX;
    const startY = e.clientY;
    const startRotY = rotRef.current.y;
    const startRotX = rotRef.current.x;
    const onMove = (ev: PointerEvent) => {
      rotRef.current.y = startRotY + (ev.clientX - startX) * 0.45;
      rotRef.current.x = Math.max(-60, Math.min(30, startRotX - (ev.clientY - startY) * 0.3));
      applyTransform(false);
      syncActiveFace(rotRef.current.y);
    };
    const onUp = () => {
      draggingRef.current = false;
      setDragging(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const rotateTo = (index: number) => {
    const faceRotY = [0, -90, 180, 90, 0, 0];
    const faceRotX = [0, 0, 0, 0, -90, 90];
    rotRef.current.y = faceRotY[index];
    rotRef.current.x = faceRotX[index];
    applyTransform(true);
    setActiveIndex(index);
  };

  const size = 260;
  const half = size / 2;
  const transforms = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  const activeService = services[activeIndex];

  return (
    <section className="relative w-full overflow-hidden bg-[#FFF8ED] py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,144,24,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="eyebrow mb-4 text-[#D99018] font-bold">Our Services</div>
          <h2 className="font-display text-4xl md:text-6xl text-[#321A0D] font-bold">
            Curated <span className="italic text-[#D99018]">Experiences</span>
          </h2>
          <p className="mt-4 text-[#28170F]/75 max-w-xl mx-auto text-sm font-medium">
            Drag to spin the cube and explore each service
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Cube */}
          <div className="flex-shrink-0 flex flex-col items-center gap-8">
            <div
              ref={containerRef}
              className="touch-none select-none cursor-grab active:cursor-grabbing"
              style={{ perspective: "1400px" }}
              onPointerDown={handlePointerDown}
            >
              <div
                ref={cubeRef}
                className="relative will-change-transform"
                style={{
                  width: size,
                  height: size,
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${rotRef.current.x}deg) rotateY(${rotRef.current.y}deg)`,
                }}
              >
                {services.map((service, i) => (
                  <button
                    key={service.id}
                    onClick={() => !dragging && rotateTo(i)}
                    className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_0_60px_-10px_rgba(200,155,60,0.5)]"
                    style={{ transform: transforms[i], backfaceVisibility: "hidden" }}
                  >
                    <img
                      src={service.img}
                      alt={service.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                      <div className="text-[8px] tracking-[0.3em] uppercase text-gold/80 mb-0.5">
                        {service.icon} {service.face}
                      </div>
                      <div className="font-display text-sm text-white leading-tight">
                        {service.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11px] tracking-[0.35em] uppercase text-[#321A0D]/70 font-semibold">
              Drag the cube · Tap to zoom
            </p>

            <div className="flex items-center gap-2">
              {services.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => rotateTo(idx)}
                  title={s.title}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    activeIndex === idx ? "w-8 bg-[#D99018]" : "w-2 bg-[#D99018]/30 hover:bg-[#D99018]/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Active Service Detail Card */}
          <div className="flex-1 w-full max-w-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="bg-[#FFFCF6] rounded-3xl overflow-hidden border border-[#F0DDBE] shadow-lg"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={activeService.img}
                    alt={activeService.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-5">
                    <span className="text-3xl">{activeService.icon}</span>
                  </div>
                  <div className="absolute bottom-4 left-16">
                    <div className="text-[#F5C16C] text-[10px] tracking-widest uppercase font-bold mb-1">
                      {activeService.subtitle}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl text-white font-bold">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-[#28170F]/85 leading-relaxed text-sm mb-6">
                    {activeService.desc}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#F0DDBE] pt-5">
                    <div className="flex items-center gap-2 text-[#321A0D]/75 text-xs uppercase tracking-wider font-semibold">
                      <span>👥</span>
                      <span>{activeService.capacity}</span>
                    </div>
                    <Link
                      to={activeService.cta}
                      className="px-6 py-2.5 bg-[#D99018] text-white rounded-full text-xs uppercase tracking-widest font-bold hover:bg-[#b87710] transition-colors shadow-sm"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mini service thumbnails */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {services.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => rotateTo(idx)}
                  title={s.title}
                  className={`relative overflow-hidden rounded-xl border transition-all duration-300 aspect-video ${
                    activeIndex === idx
                      ? "border-gold shadow-[0_0_20px_-5px_rgba(200,155,60,0.6)]"
                      : "border-gold/15 hover:border-gold/40"
                  }`}
                >
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-1.5">
                    <div className="text-[10px] text-white leading-tight font-semibold truncate">
                      {s.icon} {s.title}
                    </div>
                  </div>
                  {activeIndex === idx && (
                    <div className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-gold" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

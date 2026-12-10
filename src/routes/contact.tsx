import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  Instagram,
  Facebook,
  MessageCircle,
  Clock,
  Mail,
  ExternalLink,
  Leaf,
  Flame,
  Users,
  Sparkles,
  X,
  ArrowRight,
  Car,
} from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import heroInteriorImg from "@/assets/hero-interior.jpg";
import eventsImg from "@/assets/events.jpg";
import coffeeImg from "@/assets/coffee.jpg";
import signatureImg from "@/assets/signature-dish.jpg";
import thaliPunjabiImg from "@/assets/thali-punjabi.webp";
import thaliSouthImg from "@/assets/thali-south-indian.webp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit Us — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Visit Classy Castle Restaurant & Café at Riverfront Rd, Thite Nagar, Kharadi, Pune. Directions, opening hours, and contact channels.",
      },
      { property: "og:title", content: "Visit Classy Castle" },
      { property: "og:description", content: "Directions, hours, and how to reach us." },
    ],
  }),
  component: ContactPage,
});

const PHONE_DISPLAY = "+91 73778 77873";
const PHONE_TEL = "tel:+917377877873";
const WHATSAPP_URL =
  "https://wa.me/917377877873?text=" +
  encodeURIComponent("Hello Classy Castle! I would like to inquire about dining / reservations.");
const INSTAGRAM_URL = "https://www.instagram.com/classycastle_resto?igsh=dm9kMjA3MXRueG12";
const FACEBOOK_URL = "https://www.facebook.com/61573145806597/";
const EMAIL_ADDRESS = "reservations@classycastle.in";
const MAPS_URL = "https://maps.app.goo.gl/ziREU4pP7fGwd3A37?g_st=aw";

const GALLERY_IMAGES = [
  { src: heroInteriorImg, title: "Royal Main Dining Hall" },
  { src: eventsImg, title: "Celebration & Event Space" },
  { src: coffeeImg, title: "The Castle Café & Brews" },
  { src: signatureImg, title: "Wood-Fired Signature Pizza" },
  { src: thaliPunjabiImg, title: "Premium Punjabi Veg Thali" },
  { src: thaliSouthImg, title: "South Indian Special Thali" },
];

function ContactPage() {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    // Open daily 8:00 AM (480) to 11:30 PM (1410)
    setIsOpenNow(minutes >= 480 && minutes <= 1410);
  }, []);

  const contactCards = [
    {
      icon: Phone,
      label: "Call Us",
      value: PHONE_DISPLAY,
      sub: "Tap to call directly",
      href: PHONE_TEL,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with Concierge",
      sub: "Instant message on WhatsApp",
      href: WHATSAPP_URL,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@classycastle_resto",
      sub: "Follow our latest dishes & events",
      href: INSTAGRAM_URL,
    },
    {
      icon: Mail,
      label: "Email",
      value: EMAIL_ADDRESS,
      sub: "Write to our hospitality team",
      href: `mailto:${EMAIL_ADDRESS}`,
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#FFF8ED] text-[#28170F] pt-24 pb-12">
        <main className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
          {/* 1. HERO SECTION */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-md"
          >
            <div className="grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D99018]">
                  <MapPin className="h-3.5 w-3.5" />
                  Kharadi, Pune
                </span>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#321A0D]">
                  Come Home to Classy Castle
                </h1>
                <p className="max-w-xl text-sm sm:text-base text-[#28170F]/75 leading-relaxed">
                  Great Food. Warm Hospitality. Memorable Moments. Visit our pure vegetarian
                  restaurant and café along Riverfront Road.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition hover:-translate-y-0.5"
                  >
                    <MapPin className="h-4 w-4" />
                    Get Directions
                  </a>
                  <a
                    href="#contact-channels"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] hover:border-[#D99018] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#321A0D] transition hover:-translate-y-0.5"
                  >
                    <Phone className="h-4 w-4 text-[#D99018]" />
                    Contact Us
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-[280px] overflow-hidden">
                <img
                  src={heroInteriorImg}
                  alt="Classy Castle Restaurant & Café Interior"
                  width={600}
                  height={420}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.section>

          {/* 2. LOCATION SECTION (2-COLUMN) */}
          <section className="grid gap-8 lg:grid-cols-12 items-center rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED]">
              <iframe
                title="Classy Castle Kharadi Pune Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.9300%2C18.5450%2C73.9550%2C18.5600&layer=mapnik&marker=18.5514%2C73.9410"
                className="h-72 sm:h-96 w-full"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D99018]">
                  Find Us
                </span>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#321A0D]">
                  Location & Directions
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#28170F]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D99018] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#321A0D]">Full Address</div>
                    <div>Riverfront Rd, Thite Nagar, Kharadi, Pune, Maharashtra</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="h-5 w-5 text-[#D99018] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#321A0D]">Parking & Access</div>
                    <div>Valet parking available right at the entrance. Easy access from Kharadi Bypass.</div>
                  </div>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition"
              >
                <MapPin className="h-4 w-4" />
                Get Directions on Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          {/* 3. CONTACT CARDS */}
          <section id="contact-channels" className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D99018]">
                Get In Touch
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]">
                Reach Our Hospitality Desk
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {contactCards.map((c, idx) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="group rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 shadow-sm hover:border-[#D99018] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF8ED] border border-[#F0DDBE] text-[#D99018] group-hover:bg-[#D99018] group-hover:text-white transition-colors">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-xs font-bold uppercase tracking-wider text-[#D99018]">
                    {c.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-[#321A0D] break-words">
                    {c.value}
                  </div>
                  <div className="mt-1 text-xs text-[#28170F]/65">{c.sub}</div>
                </motion.a>
              ))}
            </div>
          </section>

          {/* 4. RESTAURANT TIMINGS */}
          <section className="rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-10 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0DDBE] pb-6">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF8ED] border border-[#F0DDBE] text-[#D99018]"
                >
                  <Clock className="h-6 w-6" />
                </motion.div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D99018]">
                    Opening Hours
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#321A0D]">
                    Restaurant & Café Timings
                  </h2>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-2 text-xs font-bold">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isOpenNow ? "bg-emerald-500" : "bg-red-500"
                  }`}
                />
                <span className={isOpenNow ? "text-emerald-700" : "text-red-700"}>
                  {isOpenNow ? "Open Now · 7 Days a Week" : "Currently Closed"}
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D99018]">
                  Snacks & Breakfast
                </div>
                <div className="mt-2 font-display text-lg font-bold text-[#321A0D]">
                  8:00 AM – 1:00 PM
                </div>
                <div className="text-sm font-semibold text-[#321A0D]/80">
                  & 4:00 PM – 9:00 PM
                </div>
              </div>

              <div className="rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D99018]">
                  Lunch & Dinner Dining
                </div>
                <div className="mt-2 font-display text-lg font-bold text-[#321A0D]">
                  11:00 AM – 11:30 PM
                </div>
                <div className="text-xs text-[#28170F]/70 mt-1">
                  Lunch 12 PM – 4 PM · Dinner 6 PM – 11:30 PM
                </div>
              </div>

              <div className="rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D99018]">
                  Café, Beverages & Desserts
                </div>
                <div className="mt-2 font-display text-lg font-bold text-[#321A0D]">
                  8:00 AM – 11:30 PM
                </div>
                <div className="text-xs text-[#28170F]/70 mt-1">
                  Open all day · 7 days a week
                </div>
              </div>
            </div>
          </section>

          {/* 5. RESTAURANT GALLERY WITH LIGHTBOX */}
          <section className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D99018]">
                Visual Tour
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]">
                Inside Classy Castle
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_IMAGES.map((img) => (
                <button
                  key={img.title}
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  className="group overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] text-left shadow-sm hover:border-[#D99018] transition"
                >
                  <div className="h-56 w-full overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.title}
                      width={420}
                      height={280}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 text-xs font-bold text-[#321A0D]">{img.title}</div>
                </button>
              ))}
            </div>
          </section>

          {/* 6. WHY VISIT CLASSY CASTLE */}
          <section className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D99018]">
                Our Promise
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]">
                Why Visit Classy Castle?
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Leaf,
                  title: "100% Pure Vegetarian",
                  desc: "Dedicated pure-veg kitchen crafting authentic flavours with strict hygiene.",
                },
                {
                  icon: Flame,
                  title: "Freshly Prepared Food",
                  desc: "Cooked to order with aromatic spices, farm-fresh produce, and real butter.",
                },
                {
                  icon: Users,
                  title: "Family-Friendly Dining",
                  desc: "Spacious seating ideal for family dinners, birthdays, and celebrations.",
                },
                {
                  icon: Sparkles,
                  title: "Warm Hospitality",
                  desc: "Attentive table service and a welcoming castle ambiance every day.",
                },
              ].map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 shadow-sm"
                >
                  <feat.icon className="h-7 w-7 text-[#D99018]" />
                  <h3 className="mt-4 font-display text-xl font-bold text-[#321A0D]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#28170F]/70">{feat.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. CUSTOMER CALL TO ACTION */}
          <section className="rounded-3xl bg-[#321A0D] p-8 sm:p-12 text-center text-[#FFF8ED] shadow-xl">
            <h2 className="font-display text-3xl sm:text-5xl font-bold">
              Your Table is Waiting!
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm text-[#FFF8ED]/80">
              Join us for breakfast, lunch, artisan coffee, or a royal family dinner in Kharadi.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition"
              >
                Reserve a Table
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/order"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0DDBE]/40 bg-white/10 hover:bg-white/20 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFF8ED] transition"
              >
                Order Food
              </Link>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full border border-[#F0DDBE]/40 bg-white/10 hover:bg-white/20 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFF8ED] transition"
              >
                Contact Us
              </a>
            </div>
          </section>

          {/* 8. FOOTER */}
          <footer className="border-t border-[#F0DDBE] pt-10 pb-6 text-xs text-[#28170F]/75">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="font-display text-xl font-bold text-[#321A0D]">Classy Castle</div>
                <div className="text-[10px] uppercase tracking-widest text-[#D99018] font-semibold">
                  Restaurant & Café
                </div>
                <p className="mt-3 leading-relaxed">
                  100% Pure Vegetarian fine dining, café, and family celebration destination.
                </p>
              </div>

              <div>
                <div className="font-bold uppercase tracking-wider text-[#321A0D] mb-2">
                  Address & Hours
                </div>
                <p>Riverfront Rd, Thite Nagar, Kharadi, Pune</p>
                <p className="mt-1">Daily: 8:00 AM – 11:30 PM</p>
              </div>

              <div>
                <div className="font-bold uppercase tracking-wider text-[#321A0D] mb-2">
                  Contact
                </div>
                <p>
                  <a href={PHONE_TEL} className="hover:text-[#D99018]">
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p className="mt-1">
                  <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-[#D99018]">
                    {EMAIL_ADDRESS}
                  </a>
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="hover:text-[#D99018]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="hover:text-[#D99018]"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div>
                <div className="font-bold uppercase tracking-wider text-[#321A0D] mb-2">
                  Navigation
                </div>
                <div className="flex flex-col gap-1.5">
                  <Link to="/" className="hover:text-[#D99018]">
                    Home
                  </Link>
                  <Link to="/order" className="hover:text-[#D99018]">
                    Order Food
                  </Link>
                  <Link to="/menu" className="hover:text-[#D99018]">
                    Menu
                  </Link>
                  <Link to="/reserve" className="hover:text-[#D99018]">
                    Reserve a Table
                  </Link>
                </div>
              </div>
            </div>
          </footer>
        </main>

        {/* GALLERY LIGHTBOX */}
        <AnimatePresence>
          {lightboxImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImg(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            >
              <motion.div
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.94 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full overflow-hidden rounded-3xl bg-[#FFFCF6] border border-[#F0DDBE] shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  aria-label="Close Lightbox"
                  className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-[#321A0D] shadow hover:bg-[#D99018] hover:text-white transition"
                >
                  <X className="h-5 w-5" />
                </button>
                <img
                  src={lightboxImg.src}
                  alt={lightboxImg.title}
                  className="max-h-[75vh] w-full object-cover"
                />
                <div className="p-4 text-center font-display text-lg font-bold text-[#321A0D]">
                  {lightboxImg.title}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}

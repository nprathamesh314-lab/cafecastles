import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import confetti from "canvas-confetti";
import {
  Check,
  Users,
  Calendar,
  Clock,
  Phone,
  Mail,
  MessageSquare,
  Sparkles,
  MapPin,
  Plus,
  Minus,
  Edit3,
  ChevronDown,
  ShieldCheck,
  Leaf,
  UtensilsCrossed,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { supabase } from "@/integrations/supabase/client";
import heroInteriorImg from "@/assets/hero-interior.jpg";
import eventsImg from "@/assets/events.jpg";
import coffeeImg from "@/assets/coffee.jpg";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Reserve a Table — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Book your dining experience at Classy Castle, Kharadi, Pune. Pure veg fine dining, celebrations, and café.",
      },
      { property: "og:title", content: "Reserve a Table — Classy Castle" },
      {
        property: "og:description",
        content: "Make every occasion special at Classy Castle.",
      },
    ],
  }),
  component: ReservePage,
});

const RESTAURANT_PHONE = "+91 73778 77873";
const RESTAURANT_WHATSAPP = "917377877873";
const RESTAURANT_EMAIL = "reservations@classycastle.in";
const MAPS_URL = "https://maps.app.goo.gl/ziREU4pP7fGwd3A37?g_st=aw";

const TIME_SLOTS = [
  { label: "11:30 AM", value: "11:30", hour: 11, minute: 30 },
  { label: "12:30 PM", value: "12:30", hour: 12, minute: 30 },
  { label: "01:30 PM", value: "13:30", hour: 13, minute: 30 },
  { label: "02:30 PM", value: "14:30", hour: 14, minute: 30 },
  { label: "05:30 PM", value: "17:30", hour: 17, minute: 30 },
  { label: "06:30 PM", value: "18:30", hour: 18, minute: 30 },
  { label: "07:30 PM", value: "19:30", hour: 19, minute: 30 },
  { label: "08:30 PM", value: "20:30", hour: 20, minute: 30 },
  { label: "09:30 PM", value: "21:30", hour: 21, minute: 30 },
  { label: "10:30 PM", value: "22:30", hour: 22, minute: 30 },
];

const OCCASIONS = ["Family Dinner", "Birthday", "Anniversary", "Business Meeting", "Other"];

const FAQS = [
  {
    q: "Do I need to pay an advance deposit to reserve a table?",
    a: "No advance payment is required for regular dining reservations. For large group celebrations of 10+ guests, our team may call to confirm your setup.",
  },
  {
    q: "How long is my table held after the reserved time?",
    a: "We hold reserved tables for up to 15 minutes past your booking time. Please call us if you are running late.",
  },
  {
    q: "Is the entire kitchen 100% pure vegetarian?",
    a: "Yes, Classy Castle serves 100% pure vegetarian cuisine prepared in a dedicated pure-veg kitchen.",
  },
  {
    q: "Can I request birthday or anniversary table decorations?",
    a: "Yes! Select your occasion in the form and mention your preferences in Special Requests—our team will coordinate with you.",
  },
];

function ReservePage() {
  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [step, setStep] = useState<"form" | "summary" | "confirmed">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [reservationId, setReservationId] = useState("");
  const [dbRecordId, setDbRecordId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cancelled, setCancelled] = useState(false);

  const [guestCount, setGuestCount] = useState(2);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: todayStr,
    time: "19:30",
    occasion: "Family Dinner",
    specialRequest: "",
  });

  // Disable past time slots when booking for today
  const isSlotDisabled = (hour: number, minute: number) => {
    if (form.date > todayStr) return false;
    if (form.date < todayStr) return true;
    const now = new Date();
    const slotTime = new Date();
    slotTime.setHours(hour, minute, 0, 0);
    return slotTime.getTime() <= now.getTime() + 15 * 60 * 1000;
  };

  // Auto-select first available slot if current slot becomes disabled
  useEffect(() => {
    const current = TIME_SLOTS.find((s) => s.value === form.time);
    if (!current || isSlotDisabled(current.hour, current.minute)) {
      const nextAvailable = TIME_SLOTS.find((s) => !isSlotDisabled(s.hour, s.minute));
      if (nextAvailable) {
        setForm((prev) => ({ ...prev, time: nextAvailable.value }));
      }
    }
  }, [form.date]);

  const validateForm = (): string | null => {
    if (form.name.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return "Please enter a valid email address.";
    }
    if (!form.date || form.date < todayStr) {
      return "Please select today or a future date.";
    }
    const slot = TIME_SLOTS.find((s) => s.value === form.time);
    if (!slot || isSlotDisabled(slot.hour, slot.minute)) {
      return "Please select an available dining time slot.";
    }
    return null;
  };

  const handleReviewSummary = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateForm();
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg("");
    setStep("summary");
  };

  const selectedSlotLabel = TIME_SLOTS.find((s) => s.value === form.time)?.label || form.time;

  const getWhatsAppUrl = (resId: string) => {
    const text =
      `🏰 *TABLE RESERVATION (${resId}) - CLASSY CASTLE*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📞 *Phone:* +91 ${form.phone}\n` +
      `📧 *Email:* ${form.email || "N/A"}\n` +
      `👥 *Guests:* ${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}\n` +
      `📅 *Date:* ${form.date}\n` +
      `⏰ *Time:* ${selectedSlotLabel}\n` +
      `🎉 *Occasion:* ${form.occasion}\n` +
      (form.specialRequest ? `📝 *Special Request:* ${form.specialRequest}\n` : "");
    return `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(text)}`;
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    setErrorMsg("");
    const fullPhone = `+91 ${form.phone.replace(/\D/g, "")}`;
    const guestsLabel = `${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}`;
    const newResId = `CC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    try {
      // Check for duplicate booking for same phone, date & time
      const { data: existing } = await supabase
        .from("reservations" as never)
        .select("id")
        .eq("phone", fullPhone)
        .eq("booking_date", form.date)
        .eq("booking_time", form.time)
        .limit(1);

      if (Array.isArray(existing) && existing.length > 0) {
        setErrorMsg("A reservation with this mobile number already exists for this date and time.");
        setIsSubmitting(false);
        return;
      }

      const { data: inserted, error: insertError } = await supabase
        .from("reservations" as never)
        .insert([
          {
            name: form.name.trim(),
            phone: fullPhone,
            email: form.email.trim(),
            guests: guestsLabel,
            booking_date: form.date,
            booking_time: form.time,
            occasion: form.occasion,
            special_request: form.specialRequest.trim(),
            notification_email: RESTAURANT_EMAIL,
            status: "Confirmed",
          } as never,
        ])
        .select("id")
        .single();

      if (insertError) {
        setErrorMsg("Could not confirm your reservation right now. Please try again or call us.");
        setIsSubmitting(false);
        return;
      }

      if (inserted && typeof inserted === "object" && "id" in inserted) {
        setDbRecordId(String((inserted as { id: string }).id));
      }

      // Trigger Edge Function email dispatch in background
      await supabase.functions
        .invoke("send-booking-email", {
          body: {
            ...form,
            phone: fullPhone,
            guests: guestsLabel,
            reservationId: newResId,
            targetEmail: RESTAURANT_EMAIL,
          },
        })
        .catch(() => {});

      setReservationId(newResId);
      setCancelled(false);
      setStep("confirmed");
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.4 },
        colors: ["#D99018", "#F0DDBE", "#321A0D"],
      });
    } catch {
      setErrorMsg("Network error while confirming reservation. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelReservation = async () => {
    if (!dbRecordId) return;
    await supabase
      .from("reservations" as never)
      .update({ status: "Cancelled" } as never)
      .eq("id", dbRecordId);
    setCancelled(true);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#FFF8ED] text-[#28170F] pt-24 pb-20">
        <main className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
          {/* 1. HERO SECTION */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-md"
          >
            <div className="grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D99018]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Royal Table Reservation</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#321A0D]">
                  Book Your Dining Experience
                </h1>
                <p className="max-w-xl text-sm sm:text-base text-[#28170F]/75 leading-relaxed">
                  Make every occasion special at Classy Castle. Enjoy pure vegetarian fine dining,
                  warm hospitality, and memorable evenings in Kharadi, Pune.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-[#321A0D]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#D99018]" />
                    Open Daily: 11:00 AM – 11:30 PM
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#D99018]" />
                    Riverfront Rd, Thite Nagar, Kharadi
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-[280px] overflow-hidden">
                <img
                  src={heroInteriorImg}
                  alt="Classy Castle Luxury Dining Interior"
                  width={600}
                  height={420}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.section>

          {/* 2. RESERVATION BOOKING FLOW */}
          <section className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Info Card */}
            <div className="lg:col-span-4 space-y-4 rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#321A0D]">
                Reservation Details
              </h2>
              <p className="text-xs text-[#28170F]/70 leading-relaxed">
                Reserve online in seconds. Receive instant confirmation and share details directly
                with our team via WhatsApp or email.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-3.5">
                  <Phone className="h-4 w-4 text-[#D99018] mt-0.5 shrink-0" />
                  <div className="text-xs">
                    <div className="font-bold text-[#321A0D]">Concierge Desk</div>
                    <a href={`tel:${RESTAURANT_PHONE}`} className="text-[#D99018] hover:underline">
                      {RESTAURANT_PHONE}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-3.5">
                  <Mail className="h-4 w-4 text-[#D99018] mt-0.5 shrink-0" />
                  <div className="text-xs">
                    <div className="font-bold text-[#321A0D]">Reservation Email</div>
                    <span className="text-[#28170F]/75">{RESTAURANT_EMAIL}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-3.5">
                  <Clock className="h-4 w-4 text-[#D99018] mt-0.5 shrink-0" />
                  <div className="text-xs">
                    <div className="font-bold text-[#321A0D]">Dining Hours</div>
                    <span className="text-[#28170F]/75">11:00 AM – 11:30 PM (Mon–Sun)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Card */}
            <div className="lg:col-span-8 rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm">
              <AnimatePresence mode="wait">
                {step === "form" && (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleReviewSummary}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-[#F0DDBE] pb-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#D99018]">
                          Step 1 of 2
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#321A0D]">
                          Fill Your Booking Details
                        </h2>
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700 font-medium">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:border-[#D99018] focus:outline-none"
                        />
                      </div>

                      {/* Indian +91 Phone */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                          Mobile Number *
                        </label>
                        <div className="mt-1.5 flex items-center rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] focus-within:border-[#D99018]">
                          <span className="border-r border-[#F0DDBE] px-3 py-3 text-sm font-bold text-[#321A0D]">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            placeholder="9876543210"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })
                            }
                            className="w-full bg-transparent px-3 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:border-[#D99018] focus:outline-none"
                        />
                      </div>

                      {/* Guests +/- Controls */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                          Number of Guests *
                        </label>
                        <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-2">
                          <button
                            type="button"
                            onClick={() => setGuestCount((g) => Math.max(1, g - 1))}
                            aria-label="Decrease guests"
                            className="rounded-lg bg-white border border-[#F0DDBE] p-2 text-[#321A0D] hover:border-[#D99018] transition"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <div className="flex items-center gap-2 text-sm font-bold text-[#321A0D]">
                            <Users className="h-4 w-4 text-[#D99018]" />
                            <span>
                              {guestCount} {guestCount === 1 ? "Guest" : "Guests"}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setGuestCount((g) => Math.min(20, g + 1))}
                            aria-label="Increase guests"
                            className="rounded-lg bg-white border border-[#F0DDBE] p-2 text-[#321A0D] hover:border-[#D99018] transition"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Date Picker */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                          Select Date *
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            type="date"
                            required
                            min={todayStr}
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            className="w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] focus:border-[#D99018] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Occasion */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                          Occasion
                        </label>
                        <select
                          value={form.occasion}
                          onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] focus:border-[#D99018] focus:outline-none"
                        >
                          {OCCASIONS.map((occ) => (
                            <option key={occ} value={occ}>
                              {occ}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                        Select Available Time Slot *
                      </label>
                      <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const disabled = isSlotDisabled(slot.hour, slot.minute);
                          const selected = form.time === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              disabled={disabled}
                              onClick={() => setForm({ ...form, time: slot.value })}
                              className={`rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                                disabled
                                  ? "border border-[#F0DDBE]/60 bg-stone-100 text-stone-400 cursor-not-allowed line-through"
                                  : selected
                                    ? "bg-[#D99018] text-white shadow-sm"
                                    : "border border-[#F0DDBE] bg-[#FFF8ED] text-[#321A0D] hover:border-[#D99018]"
                              }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#321A0D]">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Window seat, Jain food preference, birthday cake arrangement..."
                        value={form.specialRequest}
                        onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-3 text-sm text-[#28170F] placeholder:text-[#28170F]/40 focus:border-[#D99018] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#D99018] hover:bg-[#b87710] py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition"
                    >
                      Review Reservation Summary
                    </button>
                  </motion.form>
                )}

                {step === "summary" && (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-[#F0DDBE] pb-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#D99018]">
                          Step 2 of 2
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#321A0D]">
                          Reservation Summary
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep("form")}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F0DDBE] bg-[#FFF8ED] px-4 py-2 text-xs font-bold text-[#321A0D] hover:border-[#D99018]"
                      >
                        <Edit3 className="h-3.5 w-3.5 text-[#D99018]" />
                        Edit Booking
                      </button>
                    </div>

                    {errorMsg && (
                      <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700 font-medium">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2 rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] p-5 text-sm">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-[#28170F]/60">
                          Guest Name
                        </div>
                        <div className="font-bold text-[#321A0D]">{form.name}</div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-[#28170F]/60">
                          Mobile Number
                        </div>
                        <div className="font-bold text-[#321A0D]">+91 {form.phone}</div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-[#28170F]/60">
                          Date & Time
                        </div>
                        <div className="font-bold text-[#321A0D]">
                          {form.date} · {selectedSlotLabel}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-[#28170F]/60">
                          Party Size & Occasion
                        </div>
                        <div className="font-bold text-[#321A0D]">
                          {guestCount} {guestCount === 1 ? "Guest" : "Guests"} · {form.occasion}
                        </div>
                      </div>
                      {form.specialRequest && (
                        <div className="sm:col-span-2">
                          <div className="text-[11px] uppercase tracking-wider text-[#28170F]/60">
                            Special Requests
                          </div>
                          <div className="text-[#321A0D]">{form.specialRequest}</div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setStep("form")}
                        className="flex-1 rounded-full border border-[#F0DDBE] bg-white py-3.5 text-xs font-bold uppercase tracking-wider text-[#321A0D] hover:border-[#D99018]"
                      >
                        Edit Booking
                      </button>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleConfirmBooking}
                        className="flex-[2] rounded-full bg-[#D99018] hover:bg-[#b87710] py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition disabled:opacity-60"
                      >
                        {isSubmitting ? "Confirming..." : "Confirm Table Reservation"}
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "confirmed" && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-6 text-center space-y-5"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-8 w-8" />
                    </div>
                    <div>
                      <span className="rounded-full bg-[#FFF8ED] border border-[#F0DDBE] px-3 py-1 text-xs font-mono font-bold text-[#D99018]">
                        Reservation ID: {reservationId}
                      </span>
                      <h2 className="mt-3 font-display text-3xl font-bold text-[#321A0D]">
                        {cancelled ? "Reservation Cancelled" : "Your Table is Confirmed!"}
                      </h2>
                      <p className="mt-2 text-sm text-[#28170F]/75">
                        {cancelled
                          ? "Your reservation has been cancelled."
                          : `We look forward to hosting ${form.name} (${guestCount} ${
                              guestCount === 1 ? "Guest" : "Guests"
                            }) on ${form.date} at ${selectedSlotLabel}.`}
                      </p>
                    </div>

                    {!cancelled && (
                      <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <a
                          href={getWhatsAppUrl(reservationId)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow"
                        >
                          <MessageSquare className="h-4 w-4" />
                          Send on WhatsApp
                        </a>
                        {dbRecordId && (
                          <button
                            type="button"
                            onClick={handleCancelReservation}
                            className="rounded-full border border-red-300 bg-red-50 px-5 py-3 text-xs font-bold text-red-700 hover:bg-red-100"
                          >
                            Cancel Reservation
                          </button>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setStep("form");
                        setCancelled(false);
                      }}
                      className="text-xs font-semibold text-[#D99018] hover:underline"
                    >
                      Make another reservation
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* 3. WHY DINE WITH US */}
          <section className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D99018]">
                The Classy Castle Promise
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#321A0D]">
                Why Dine With Us?
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  icon: Leaf,
                  title: "100% Pure Vegetarian",
                  desc: "Dedicated pure-veg kitchen crafting authentic Indian, South Indian, and Continental dishes.",
                },
                {
                  icon: UtensilsCrossed,
                  title: "Freshly Prepared",
                  desc: "Every dish is cooked to order using handpicked spices, fresh paneer, and seasonal produce.",
                },
                {
                  icon: ShieldCheck,
                  title: "Warm Hospitality",
                  desc: "Comfortable family seating, celebration arrangements, and attentive table service.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 shadow-sm"
                >
                  <item.icon className="h-7 w-7 text-[#D99018]" />
                  <h3 className="mt-4 font-display text-xl font-bold text-[#321A0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#28170F]/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. RESTAURANT INTERIOR GALLERY */}
          <section className="space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#321A0D] text-center">
              Inside Classy Castle
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { src: heroInteriorImg, alt: "Main Dining Hall" },
                { src: eventsImg, alt: "Celebrations & Private Dining" },
                { src: coffeeImg, alt: "The Castle Café" },
              ].map((img) => (
                <div
                  key={img.alt}
                  className="overflow-hidden rounded-2xl border border-[#F0DDBE] bg-[#FFFCF6] shadow-sm"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={420}
                    height={280}
                    loading="lazy"
                    className="h-56 w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-3 text-center text-xs font-bold text-[#321A0D]">{img.alt}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. LOCATION, FAQ & POLICY */}
          <section className="grid gap-8 lg:grid-cols-2 items-start">
            {/* Location & Directions */}
            <div className="rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#321A0D]">
                Location & Directions
              </h2>
              <p className="text-sm text-[#28170F]/75">
                Riverfront Rd, Thite Nagar, Kharadi, Pune — Valet parking available.
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D99018] hover:bg-[#b87710] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow transition"
              >
                <MapPin className="h-4 w-4" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="pt-4 border-t border-[#F0DDBE]">
                <h3 className="font-display text-lg font-bold text-[#321A0D]">
                  Reservation & Cancellation Policy
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[#28170F]/75 list-disc pl-4">
                  <li>Tables are held for 15 minutes past your reserved slot.</li>
                  <li>No cancellation fee applies; please cancel or inform us at least 1 hour prior.</li>
                  <li>For parties of 10+, please call {RESTAURANT_PHONE} to confirm custom seating.</li>
                </ul>
              </div>
            </div>

            {/* FAQ */}
            <div className="rounded-3xl border border-[#F0DDBE] bg-[#FFFCF6] p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#321A0D]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-2.5">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-2xl border border-[#F0DDBE] bg-[#FFF8ED] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between p-4 text-left text-xs font-bold text-[#321A0D]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#D99018] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs text-[#28170F]/75 leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>
    </PageTransition>
  );
}

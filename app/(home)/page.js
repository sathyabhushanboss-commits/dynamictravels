"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gem,
  Gift,
  Headphones,
  IndianRupee,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchForm from "@/components/SearchForm";
import { Reveal, Stagger, StaggerItem, ParallaxImage, Parallax, CountUp } from "@/components/Motion";
import { WhatsAppIcon, WHATSAPP_EVENT } from "@/components/FloatingContact";
import { SITE, telLink, waLink } from "@/lib/site";
import { getCustomer, getRecentBookings } from "@/lib/cookies";
import { formatINR } from "@/lib/pricing";
import { prefillBooking } from "@/lib/booking-prefill";
import EmailLink, { DEFAULT_EMAIL_SUBJECT } from "@/components/EmailLink";

/* =========================================================
   IMAGES — optimized WebP copies of the original photos
   (public/images/web/*.webp, ~95% smaller than the PNGs)
========================================================= */

// next/image source for a /images/web photo: Next serves AVIF/WebP at the
// width each screen actually needs, so phones no longer get 1600px files.
const webSrc = (name) => `/images/web/${name}.webp`;

const HERO_SLIDES = [
  { name: "1", place: "Force Urbania" },
  { name: "2", place: "Vidhana Soudha, Bengaluru" },
  { name: "3", place: "Weekend resort getaways" },
  { name: "4", place: "Coastal Karnataka" },
  { name: "5", place: "Premium arrivals" },
];


/* =========================================================
   CONTENT
========================================================= */

const SERVICES = [
  { icon: Plane, title: "Airport Transfers", text: "On-time pickups & drops to Kempegowda International Airport with flight tracking.", trip: "airport", tag: "24/7" },
  { icon: Building2, title: "Local City Rides", text: "4, 8 & 12-hour packages for meetings, shopping and Bengaluru sightseeing.", trip: "local", tag: "Hourly" },
  { icon: Mountain, title: "Outstation Trips", text: "Round trips to Mysore, Coorg, Ooty, Chikmagalur and all of South India.", trip: "outstation", tag: "Popular" },
  { icon: Users, title: "Group & Bus Travel", text: "Tempo Travellers, Urbania, 21–50 seater buses for tours and pilgrimages.", href: "/group-booking", tag: "Groups" },
  { icon: Briefcase, title: "Corporate Travel", text: "Employee transport, client pickups and event logistics with GST invoices.", href: "/contact", tag: "B2B" },
  { icon: Gem, title: "Weddings & Events", text: "Decorated premium cars and guest shuttles that arrive in style.", href: "/contact", tag: "Premium" },
];

const FLEET = [
  // `from` is the advertised starting price; null means "Get quote".
  { name: "Sedan", seats: 4, img: "sedan11", tag: "Swift Dzire · Etios", from: 2200 },
  { name: "Innova Crysta", seats: 7, img: "crysta11", tag: "Premium MPV", from: 3000 },
  { name: "Innova Hycross", seats: 7, img: "hybrid11", tag: "Hybrid comfort", from: 3500 },
  { name: "Toyota Fortuner", seats: 7, img: "fortuner11", tag: "Premium SUV", from: 5500 },
  { name: "Force Urbania", seats: 17, img: "urbania11", tag: "9 – 17 seater luxury", from: 9000 },
  { name: "Toyota Commuter", seats: 13, img: "commuter11", tag: "HiAce · 13 seater AC", from: 11000 },
  { name: "Tempo Traveller", seats: 12, img: "tt11", tag: "12 seater · AC ₹9,000 · Non-AC ₹8,600", from: 8600 },
  { name: "Mini Bus", seats: 21, img: "mini11", tag: "21 seater · on enquiry", from: null },
];

const WHY = [
  { icon: ShieldCheck, title: "ISO 9001:2015 Certified", text: "Audited quality systems for car rental services." },
  { icon: BadgeCheck, title: "Verified, Uniformed Drivers", text: "Experienced chauffeurs who know every route." },
  { icon: IndianRupee, title: "Transparent Fares", text: "Live price before you book. GST shown. No surprises." },
  { icon: Headphones, title: "24/7 Human Support", text: "Call or WhatsApp us any time — a real person answers." },
  { icon: Sparkles, title: "Spotless Vehicles", text: "Sanitised, well-maintained cars inspected before every trip." },
  { icon: CalendarCheck, title: "Flexible Payment", text: "Pay after the ride, pay 25% advance, or pay in full online." },
];

const STEPS = [
  { icon: Route, title: "Enter your trip", text: "Choose trip type, pickup, drop and date. Distance is calculated automatically." },
  { icon: Car, title: "Pick your vehicle", text: "Compare sedans, SUVs, Urbania and Tempo Travellers with live fares." },
  { icon: CalendarCheck, title: "Confirm & pay your way", text: "Pay later, 25% advance or full — instant confirmation on WhatsApp." },
  { icon: Star, title: "Enjoy the ride", text: "Driver details shared before pickup. Sit back — we handle the road." },
];

const DESTINATIONS = [
  // img → /public/images/destinations/<img>.webp (photo credits: /image-credits)
  { name: "Mysore", km: "145 km", img: "mysore", text: "Palace, Chamundi Hills & Brindavan Gardens" },
  { name: "Bengaluru City Tour", km: "Local", img: "bengaluru", text: "Vidhana Soudha, Lalbagh, Cubbon Park & more" },
  { name: "Coorg & Chikmagalur", km: "250 km", img: "coorg", text: "Coffee estates, waterfalls and misty hills" },
  { name: "Gokarna & Coastal Karnataka", km: "480 km", img: "gokarna", text: "Beaches, temples and sunset drives" },
];

const MOMENTS = [
  { img: "2dd", w: 1600, h: 1200, alt: "Dynamic Travels team at a travel expo" },
  { img: "1dt", w: 1600, h: 2133, alt: "Dynamic Travels stall at Karnataka Tourism expo" },
  { img: "1dd", w: 1280, h: 960, alt: "Dynamic Travels team at the Dubai travel pavilion" },
  { img: "3dd", w: 1402, h: 1122, alt: "Dynamic Travels receiving an industry award" },
  { img: "2dt", w: 1200, h: 1600, alt: "Dynamic Travels at Karnataka tourism stall" },
  { img: "4dt", w: 1200, h: 1600, alt: "Dynamic Travels founders at a tourism event" },
];

const FAQS = [
  { q: "How do I book a cab with Dynamic Travels?", a: "Use the booking form on this page — choose your trip type, enter pickup and drop, pick a date and select a vehicle. You can also call or WhatsApp us 24/7 and we'll book it for you." },
  { q: "Do you provide Bangalore airport taxi service at night?", a: "Yes. Airport pickups and drops to Kempegowda International Airport run 24 hours a day, 7 days a week, including early-morning and late-night flights." },
  { q: "Which vehicles can I rent?", a: "Sedans (Swift Dzire, Etios), Innova Crysta, Innova Hycross, Toyota Fortuner, Force Urbania (9–17 seater), Toyota Commuter (13 seater), 12-seater Tempo Travellers, 21-seater mini buses and 50-seater coaches." },
  { q: "How is the fare calculated?", a: "Fares are based on distance and trip type — per-km rates for airport and outstation trips, fixed hourly packages for local rentals — plus 5% GST. Tolls, state permits and parking are extra as applicable. You see the full fare before you confirm." },
  { q: "Can I pay after the ride?", a: "Yes. Choose 'Pay after ride' and settle with the driver by cash or UPI. You can also lock your booking with a 25% advance or pay 100% online through Razorpay." },
  { q: "Do you arrange outstation and multi-day tours?", a: "Absolutely. We run round trips and multi-day tours from Bengaluru to Mysore, Coorg, Ooty, Wayanad, Chikmagalur, Hampi, Goa, Kerala, Tirupati and across South India." },
];

/* =========================================================
  HERO — simple image slider
========================================================= */

function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = HERO_SLIDES[slide];

  return (
    <section className="bg-white">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eef2f4]">
        <Image
          key={current.name}
          src={webSrc(current.name)}
          fill
          sizes="100vw"
          quality={70}
          alt={`Dynamic Travels — ${current.place}`}
          // Only the first banner is the LCP image; later slides load normally.
          priority={slide === 0}
          className="object-contain"
        />
      </div>

      <div className="flex flex-col items-center gap-4 px-4 py-5 sm:py-6">
        <h1 className="sr-only">Force Urbania, Innova Crysta &amp; Innova Hycross rental with driver in Bengaluru — Dynamic Travels</h1>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#book"
            className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-bold text-white shadow-brand transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Book Your Ride <ArrowRight size={19} />
          </a>
          <a
            href={waLink()}
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new Event(WHATSAPP_EVENT));
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-white transition hover:bg-[#1ebe5a]"
          >
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp
          </a>
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-full bg-sky px-6 py-4 text-base font-bold text-white transition hover:bg-sky-deep"
          >
            <Phone size={18} /> Call
          </a>
        </div>

        <div className="flex gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Show ${s.place}`}
              aria-current={i === slide ? "true" : undefined}
              className={`h-2.5 w-2.5 rounded-full ${i === slide ? "bg-brand" : "bg-ink/25 hover:bg-ink/45"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   BOOKING WIDGET (overlaps hero)
========================================================= */

function BookingInner() {
  const params = useSearchParams();
  const tripKey = params.get("tripType") || "default";
  const [customer, setCustomer] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    setCustomer(getCustomer());
    setRecent(getRecentBookings());
  }, []);

  return (
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-light">Instant booking</p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {customer?.name ? `Welcome back, ${customer.name.split(" ")[0]}! 👋` : "Where are you headed?"}
          </h2>
        </div>
        {recent[0] && (
          <Link
            href="/account"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white"
          >
            <CalendarCheck size={14} className="text-sky-light" /> Last booking {recent[0].id}
          </Link>
        )}
      </div>
      <SearchForm key={tripKey} />
    </div>
  );
}

function BookingSection() {
  return (
    <section id="book" className="relative z-20 mx-auto mt-8 max-w-6xl scroll-mt-28 px-4 sm:px-6 lg:px-8">
      <Reveal y={50}>
        <Suspense fallback={<div className="h-80 rounded-[28px] bg-white/80" />}>
          <BookingInner />
        </Suspense>
      </Reveal>
    </section>
  );
}

/* =========================================================
   TRUST STRIP + STATS
========================================================= */

function TrustStrip() {
  // "Gift box" vehicle banner: an orange box wrapped with sky-blue ribbons,
  // a bow tag on top, and two rows of vehicle photo cards scrolling in
  // opposite directions. Hover pauses the motion.
  const rowA = [
    { name: "Sedan", img: "sedan11", seats: 4 },
    { name: "Innova Crysta", img: "crysta11", seats: 7 },
    { name: "Innova Hycross", img: "hybrid11", seats: 7 },
    { name: "Toyota Fortuner", img: "fortuner11", seats: 7 },
    { name: "Force Urbania", img: "urbania11", seats: 17 },
    { name: "Toyota Commuter", img: "commuter11", seats: 13 },
    { name: "Tempo Traveller", img: "tt11", seats: 12 },
    { name: "Mini Bus", img: "mini11", seats: 21 },
  ];
  const rowB = [
    { name: "Urbania Luxury", img: "urbania12", seats: 10 },
    { name: "Tempo Traveller", img: "tt12", seats: 12 },
    { name: "Crysta Premium", img: "crysta12", seats: 7 },
    { name: "Hycross Hybrid", img: "hybrid12", seats: 7 },
    { name: "Fortuner", img: "fortuner12", seats: 7 },
    { name: "Sedan Comfort", img: "sedan12", seats: 4 },
    { name: "Coach & Bus", img: "mini12", seats: 50 },
  ];
  const perks = ["Pay after ride", "Live fares + GST", "24/7 support", "Verified drivers"];

  const Card = ({ v }) => (
    <Link
      href="/fleet"
      className="group/card relative block h-40 w-60 shrink-0 overflow-hidden rounded-3xl bg-white shadow-lift ring-4 ring-white/40 transition duration-300 hover:-translate-y-1 hover:ring-white sm:h-48 sm:w-72"
    >
      <Image
        src={webSrc(v.img)}
        fill
        sizes="(min-width: 640px) 288px, 240px"
        alt={`${v.name} on rent in Bengaluru`}
        className="object-cover transition duration-700 group-hover/card:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-ink">
        <Users size={12} className="text-sky-deep" /> {v.seats}
      </span>
      <p className="absolute inset-x-0 bottom-0 p-4 font-display text-lg font-extrabold text-white">{v.name}</p>
    </Link>
  );

  return (
    <section className="relative mt-20 px-3 sm:px-6">
      <Reveal y={40}>
        <div className="relative mx-auto max-w-[96rem] rounded-[40px] bg-brand-gradient px-0 pb-10 pt-16 shadow-brand sm:pt-20">
          {/* Ribbons */}
          <div className="pointer-events-none absolute inset-y-0 left-[18%] w-10 bg-gradient-to-b from-sky-light via-sky to-sky-deep opacity-90 shadow-[0_0_0_3px_rgba(255,255,255,0.35)] sm:w-14" />
          <div className="pointer-events-none absolute inset-x-0 top-[52%] h-10 -translate-y-1/2 bg-gradient-to-r from-sky-deep via-sky to-sky-light opacity-90 shadow-[0_0_0_3px_rgba(255,255,255,0.35)] sm:h-12" />
          <div className="dot-grid pointer-events-none absolute inset-0 rounded-[40px]" />

          {/* Bow tag */}
          <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="flex items-center gap-3 rounded-full border-4 border-cream bg-ink py-2.5 pl-2.5 pr-6 shadow-lift">
              <span className="flex h-11 w-11 animate-wiggle items-center justify-center rounded-full bg-sky text-white">
                <Gift size={22} />
              </span>
              <span className="whitespace-nowrap font-display text-sm font-extrabold text-white sm:text-base">
                Your ride, <span className="text-brand-light">wrapped &amp; ready</span>
              </span>
            </div>
          </div>

          {/* Headline */}
          <div className="relative z-10 mx-auto mb-8 max-w-4xl px-5 text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white drop-shadow sm:text-5xl">
              8 vehicle types. One tap to book.
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {perks.map((p) => (
                <span key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-ink shadow-soft sm:text-sm">
                  <CheckCircle2 size={14} className="text-brand" /> {p}
                </span>
              ))}
            </div>
          </div>

          {/* Scrolling photo rows */}
          <div className="relative z-10 space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <div className="flex w-max animate-marquee-slow gap-5 pr-5 hover:[animation-play-state:paused]">
              {[...rowA, ...rowA].map((v, i) => (
                <Card key={`a${i}`} v={v} />
              ))}
            </div>
            <div className="flex w-max animate-marquee-reverse gap-5 pr-5 hover:[animation-play-state:paused]">
              {[...rowB, ...rowB].map((v, i) => (
                <Card key={`b${i}`} v={v} />
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-9 flex flex-wrap justify-center gap-3 px-5">
            <a href="#book" className="btn-shine inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-bold text-white shadow-lift hover:bg-ink/90">
              Unwrap your fare <ArrowRight size={18} />
            </a>
            <Link href="/fleet" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-brand-dark shadow-lift hover:bg-cream">
              See all vehicles
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: 24, suffix: "/7", label: "Booking & support" },
    { value: 8, suffix: "+", label: "Vehicle categories" },
    { value: 100, suffix: "+", label: "Bengaluru areas served" },
    { value: 30, suffix: "+", label: "South India destinations" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label}>
            <div className="group rounded-3xl border border-cream-line bg-white p-6 text-center shadow-soft transition hover:-translate-y-1 hover:border-brand/40 sm:p-8">
              <p className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} className="bg-gradient-to-br from-brand to-sky-deep bg-clip-text text-transparent" />
              </p>
              <p className="mt-2 text-sm font-semibold text-ink-mute">{s.label}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* =========================================================
   SECTION HEADING
========================================================= */

function Heading({ eyebrow, title, accent, text, center = false, light = false, accentClass = "text-gradient" }) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${light ? "text-brand-light" : "text-brand"}`}>
        <span className="h-px w-8 bg-current" /> {eyebrow}
      </p>
      <h2 className={`mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl ${light ? "text-white" : "text-ink"}`}>
        {title} {accent && <span className={accentClass}>{accent}</span>}
      </h2>
      {text && <p className={`mt-4 text-base leading-8 sm:text-lg ${light ? "text-white/70" : "text-ink-soft"}`}>{text}</p>}
    </Reveal>
  );
}

/* =========================================================
   SERVICES
========================================================= */

function Services() {
  const router = useRouter();

  function go(service) {
    if (service.trip) {
      // Prefill the form in place — no ?tripType= in the URL.
      prefillBooking({ tripType: service.trip });
    } else {
      router.push(service.href);
    }
  }

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-soft blur-3xl" />
      <div className="absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-brand-50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Heading
          eyebrow="Our services"
          title="One partner for"
          accent="every journey."
          text="From a quick airport drop to a 50-seater pilgrimage tour — book it in minutes and travel with a team that has done it thousands of times."
        />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <StaggerItem key={s.title}>
              <button
                type="button"
                onClick={() => go(s)}
                className="group relative h-full w-full overflow-hidden rounded-[28px] border border-cream-line bg-cream p-7 text-left transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-ink hover:shadow-lift"
              >
                <span className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-brand transition group-hover:bg-brand group-hover:text-white">
                  {s.tag}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand shadow-soft transition duration-300 group-hover:rotate-[-6deg] group-hover:bg-brand group-hover:text-white">
                  <s.icon size={26} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink transition group-hover:text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-soft transition group-hover:text-white/70">{s.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-deep transition group-hover:text-sky-light">
                  {s.trip ? "Get instant fare" : "Learn more"}
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </span>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* =========================================================
   FLEET SHOWCASE — swipeable on mobile
========================================================= */

function FleetShowcase() {
  const scroller = useRef(null);

  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * 360, behavior: "smooth" });

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="The fleet" title="Choose your" accent="perfect ride." text="Clean, comfortable and chauffeur-driven — from 4-seater sedans to 50-seater coaches." />
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous vehicles" className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-ink hover:text-white">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => scrollBy(1)} aria-label="Next vehicles" className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-brand transition hover:bg-brand-dark">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-6 sm:scroll-px-8 sm:px-8 lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] lg:scroll-px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]"
      >
        {FLEET.map((f, i) => (
          <motion.article
            key={f.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.6 }}
            className="group w-[82vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-[28px] bg-white shadow-soft transition hover:shadow-lift sm:w-[340px]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-cream-deep">
              {f.img ? (
                <Image src={webSrc(f.img)} fill sizes="(min-width: 640px) 340px, 82vw" alt={`${f.name} rental in Bengaluru — Dynamic Travels`} className="object-cover transition duration-700 group-hover:scale-110" />
              ) : (
                <div className="flex h-full items-center justify-center text-sm font-semibold uppercase tracking-[0.18em] text-ink-mute">Photos coming soon</div>
              )}
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink">
                <Users size={13} className="text-sky-deep" /> {f.seats} seats
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{f.name}</h3>
                  <p className="mt-1 text-sm text-ink-mute">{f.tag}</p>
                </div>
                <div className="text-right">
                  {f.from ? (
                    <>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-ink-mute">From</p>
                      <p className="font-display text-xl font-extrabold text-brand">{formatINR(f.from)}</p>
                    </>
                  ) : (
                    <span className="rounded-full bg-sky-soft px-3 py-1 text-[11px] font-bold text-sky-deep">Get quote</span>
                  )}
                </div>
              </div>
              <Link href="/fleet" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-bold text-white transition group-hover:bg-brand">
                View &amp; Book <ArrowRight size={16} />
              </Link>
            </div>
          </motion.article>
        ))}
        <Link href="/fleet" className="flex w-[60vw] max-w-[260px] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-[28px] border-2 border-dashed border-brand/40 bg-white/60 p-6 text-center font-display text-lg font-bold text-brand transition hover:bg-white">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white"><ArrowRight /></span>
          See the full fleet
        </Link>
      </div>
    </section>
  );
}

/* =========================================================
   PARALLAX BANNER
========================================================= */

function ParallaxBanner() {
  return (
    <ParallaxImage src="/images/web/4.webp" srcSet="/images/web/4-sm.webp 800w, /images/web/4.webp 1600w" sizes="100vw" alt="Dynamic Travels Urbania at sunset by the coast" strength={16} overlay="bg-gradient-to-r from-ink/75 via-ink/30 to-transparent" className="min-h-[70vh]">
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-light">Weekend plans?</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Every road trip, <span className="text-gradient-sky">beautifully handled.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/90">Coastal drives, hill escapes and temple trails — we handle the road.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/destinations" className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-bold text-white shadow-brand hover:bg-brand-dark">
              Explore Destinations <ArrowRight size={18} />
            </Link>
            <Link href="/group-booking" className="glass inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold text-white hover:bg-white/20">
              Plan a Group Trip
            </Link>
          </div>
        </Reveal>
      </div>
    </ParallaxImage>
  );
}

/* =========================================================
   WHY CHOOSE US — parallax image collage
========================================================= */

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative h-[460px] sm:h-[560px]">
          <Parallax speed={0.18} className="absolute left-0 top-0 h-[78%] w-[72%]">
            <Image src={webSrc("2")} fill sizes="(min-width:1024px) 40vw, 72vw" alt="Dynamic Travels Innova at Vidhana Soudha" className="rounded-[32px] object-cover shadow-lift" />
          </Parallax>
          <Parallax speed={-0.22} className="absolute bottom-0 right-0 h-[56%] w-[55%]">
            <Image src={webSrc("crysta12")} fill sizes="(min-width:1024px) 30vw, 55vw" alt="Innova Crysta interior comfort" className="rounded-[32px] border-[6px] border-white object-cover shadow-lift" />
          </Parallax>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: "spring" }}
            className="absolute left-4 bottom-10 z-10 flex items-center gap-3 rounded-3xl bg-brand p-5 text-white shadow-brand sm:left-8"
          >
            <ShieldCheck size={34} />
            <div>
              <p className="font-display text-lg font-extrabold leading-tight">ISO 9001:2015</p>
              <p className="text-xs text-white/85">Certified car rental service</p>
            </div>
          </motion.div>
        </div>

        <div>
          <Heading eyebrow="Why Dynamic Travels" title="Premium service," accent="honest pricing." text="We built Dynamic Travels around one idea: travel should feel effortless. That means vetted drivers, spotless cars and a fare you know before you book." />
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            {WHY.map((w) => (
              <StaggerItem key={w.title}>
                <div className="flex h-full gap-4 rounded-3xl border border-cream-line bg-cream/60 p-5 transition hover:border-sky/40 hover:bg-sky-soft/60">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-sky-deep shadow-soft">
                    <w.icon size={21} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-ink">{w.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">{w.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   HOW IT WORKS
========================================================= */

function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-sky-gradient py-20 text-white sm:py-28">
      <div className="dot-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Heading light center eyebrow="How it works" title="Booked in" accent="four easy steps." accentClass="text-ink" />
        <Stagger className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent lg:block" />
          {STEPS.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="relative h-full rounded-[28px] border border-white/20 bg-white/10 p-7 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/15">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-brand shadow-lift">
                  <s.icon size={32} />
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand font-display text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/80">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 text-center">
          <a href="#book" className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-sky-deep shadow-lift hover:bg-cream">
            Start booking <ArrowRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   DESTINATIONS PREVIEW
========================================================= */

function DestinationsPreview() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Popular from Bengaluru" title="Where will you" accent="go next?" />
          <Reveal>
            <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 font-bold text-ink hover:bg-ink hover:text-white">
              All 30+ destinations <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((d, i) => (
            <StaggerItem key={d.name} className={i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}>
              <button
                type="button"
                onClick={() => prefillBooking({ tripType: "outstation", drop: d.name.split(" ")[0] })}
                aria-label={`Book a trip to ${d.name}`}
                className={`group relative block h-full w-full overflow-hidden rounded-[28px] text-left shadow-soft ${i === 0 ? "min-h-[340px] lg:min-h-[520px]" : "min-h-[250px]"}`}
              >
                <Image src={`/images/destinations/${d.img}.webp`} fill sizes={i === 0 || i === 3 ? "(min-width:1024px) 50vw, (min-width:768px) 50vw, 100vw" : "(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw"} alt={`${d.name} trip from Bengaluru`} className="object-cover transition duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                    <MapPin size={12} /> {d.km}
                  </span>
                  <h3 className={`mt-3 font-display font-extrabold text-white ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{d.name}</h3>
                  <p className="mt-1 truncate text-sm text-white/85">{d.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sky-light opacity-0 transition group-hover:opacity-100">
                    Book this trip <ArrowRight size={15} />
                  </span>
                </div>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* =========================================================
   MOMENTS + CERTIFICATE
========================================================= */

function Moments() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="hero-glow absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Heading light eyebrow="On the road & at the expo" title="A team you can" accent="actually meet." text="We represent Bengaluru travel at tourism expos across India and abroad — and the same people answer your call at 2 AM." />
          <div className="mt-10 columns-2 gap-4 sm:columns-3">
            {MOMENTS.map((m, i) => (
              <motion.div
                key={m.img}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="mb-4 break-inside-avoid overflow-hidden rounded-3xl"
              >
                <Image src={webSrc(m.img)} width={m.w} height={m.h} sizes="(min-width: 1024px) 300px, 50vw" alt={m.alt} className="h-auto w-full object-cover transition duration-700 hover:scale-105" />
              </motion.div>
            ))}
          </div>
        </div>

        <Reveal x={40} y={0} className="lg:pt-24">
          <div className="sticky top-28 rounded-[32px] bg-white p-4 text-ink shadow-lift">
            <Image src={webSrc("dynamic-travels-certificate")} width={1100} height={1557} sizes="(min-width: 1024px) 420px, 90vw" alt="Dynamic Travels ISO 9001:2015 certificate for car rental service" className="h-auto w-full rounded-3xl" />
            <div className="flex items-center gap-3 p-4">
              <BadgeCheck className="text-brand" size={28} />
              <div>
                <p className="font-display text-lg font-bold">ISO 9001:2015 Certified</p>
                <p className="text-sm text-ink-mute">Quality Management System — Car Rental Service</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   FAQ (+ FAQPage structured data for Google rich results)
========================================================= */

function FaqSection() {
  const [open, setOpen] = useState(0);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="bg-white py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Heading eyebrow="FAQ" title="Questions," accent="answered." text="Still unsure? Our travel desk is a call or WhatsApp away, day and night." />
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <a href={telLink} className="inline-flex items-center gap-2 rounded-full bg-sky px-6 py-3 font-bold text-white hover:bg-sky-deep">
              <Phone size={17} /> {SITE.phoneDisplay}
            </a>
            <a href={waLink("Hello Dynamic Travels, I have a question about a booking.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </Reveal>
        </div>
        <Stagger className="space-y-3" gap={0.06}>
          {FAQS.map((f, i) => (
            <StaggerItem key={f.q}>
              <div className={`overflow-hidden rounded-3xl border transition ${open === i ? "border-brand/40 bg-brand-50/60" : "border-cream-line bg-cream/40"}`}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6">
                  <span className="font-display text-base font-bold text-ink sm:text-lg">{f.q}</span>
                  <ChevronDown size={20} className={`shrink-0 text-brand transition duration-300 ${open === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <p className="px-5 pb-6 text-[15px] leading-7 text-ink-soft sm:px-6">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* =========================================================
   SEO CONTENT — keyword-rich, genuinely useful copy
========================================================= */

function SeoContent() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Cab, Tempo Traveller &amp; Bus Rental in Bengaluru — Dynamic Travels
          </h2>
          <div className="mt-6 grid gap-6 text-[15px] leading-8 text-ink-soft md:grid-cols-2">
            <p>
              Dynamic Travels is an <strong className="text-ink">ISO 9001:2015 certified travel company in Bengaluru</strong> offering
              reliable <strong className="text-ink"><button type="button" onClick={() => prefillBooking({ tripType: "airport" })} className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">airport taxi service to Kempegowda International Airport</button></strong>, <button type="button" onClick={() => prefillBooking({ tripType: "local" })} className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">local cab rentals by the hour</button>{' '}
              and <strong className="text-ink"><button type="button" onClick={() => prefillBooking({ tripType: "outstation" })} className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">outstation cabs from Bangalore</button></strong> to{' '}
              <Link href="/blog/bangalore-to-mysore-road-trip-guide" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Mysore</Link>, <Link href="/blog/coorg-travel-guide-from-bangalore" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Coorg</Link>,{' '}
              <Link href="/blog/bangalore-to-ooty-road-trip-via-bandipur" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Ooty</Link>, <Link href="/blog/chikmagalur-coffee-trail-guide" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Chikmagalur</Link>,{' '}
              <Link href="/blog/wayanad-travel-guide-from-bangalore" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Wayanad</Link>, <Link href="/blog/hampi-travel-guide-ruins-and-boulders" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Hampi</Link>,
              Goa, Tirupati and across Karnataka, Kerala and Tamil Nadu — see all <Link href="/destinations" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">destinations from Bengaluru</Link>. Every booking shows a transparent fare with GST before you confirm.
            </p>
            <p>
              Need more seats? Rent an <strong className="text-ink"><Link href="/fleet#innova-crysta" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Innova Crysta</Link></strong> or <strong className="text-ink"><Link href="/fleet#innova-hycross" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Innova Hycross</Link></strong> for
              family trips, a <strong className="text-ink"><Link href="/fleet#urbania" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Force Urbania</Link></strong> or <strong className="text-ink"><Link href="/fleet#tempo-traveller" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">Tempo Traveller on rent in Bangalore</Link></strong> for
              12–20 people, or a <strong className="text-ink"><Link href="/fleet#bus" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">mini bus and 50-seater coach</Link></strong> for weddings, school trips, pilgrimages and{' '}
              <Link href="/group-booking" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">corporate and group events</Link>.
              Our chauffeurs are verified and experienced, and our desk is open 24/7 on call and WhatsApp.
            </p>
            <p className="md:col-span-2">
              Our office is in Hebbal Kempapura, so North Bengaluru is home ground: book a{' '}
              <Link href="/taxi-service-in-hebbal" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">taxi service in Hebbal</Link> for city trips, an{' '}
              <Link href="/airport-taxi-from-hebbal" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">airport taxi from Hebbal</Link> at a fixed fare, or plan a trip with our{' '}
              <Link href="/tours-and-travels-in-hebbal" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">tours and travels team in Hebbal</Link>. We also cover{' '}
              <Link href="/areas-we-serve" className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark">areas across Bengaluru</Link>.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   FINAL CTA
========================================================= */

function FinalCta() {
  return (
    <section className="px-4 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-brand-gradient p-8 text-white shadow-brand sm:p-14">
          <div className="dot-grid absolute inset-0" />
          <Image src={webSrc("urbania12")} width={1600} height={900} sizes="(min-width: 1024px) 576px, 1px" alt="Force Urbania luxury van from Dynamic Travels" className="pointer-events-none absolute -bottom-6 -right-10 hidden h-auto w-[46%] max-w-xl drop-shadow-2xl lg:block" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Ready when you are</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">Your ride is one tap away.</h2>
            <p className="mt-4 text-lg leading-8 text-white/85">Book online in a minute, or talk to our travel desk — we reply in minutes, 24 hours a day.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <a href="#book" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-white hover:bg-ink/90">
                <CalendarCheck size={18} /> Book Online
              </a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#128C4B] hover:bg-cream">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
              <a href={telLink} className="inline-flex items-center justify-center gap-2 rounded-full bg-sky px-7 py-4 font-bold text-white hover:bg-sky-deep">
                <Phone size={18} /> Call Now
              </a>
              <EmailLink subject={DEFAULT_EMAIL_SUBJECT} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/60 px-7 py-4 font-bold text-white hover:bg-white/10">
                <Mail size={18} /> Email
              </EmailLink>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/80">
              <Clock size={15} /> {SITE.hours}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function Home() {
  // The first hero banner is preloaded by next/image (priority) in <Hero />.
  return (
    <main className="min-h-screen overflow-x-hidden bg-cream">
      <Header />
      <Hero />
      <BookingSection />
      <TrustStrip />
      <Stats />
      <Services />
      <FleetShowcase />
      <ParallaxBanner />
      <WhyUs />
      <HowItWorks />
      <DestinationsPreview />
      <Moments />
      <FaqSection />
      <SeoContent />
      <FinalCta />
      <Footer />
    </main>
  );
}

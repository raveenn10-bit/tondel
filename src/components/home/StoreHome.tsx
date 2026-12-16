"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, ChevronLeft, ChevronRight, CreditCard, Headset, ShieldCheck, ThumbsUp, Truck } from "lucide-react";
import { brands } from "@/data/brands";
import { SectionTitle } from "@/components/home/ProductSection";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const slides = [
  { image: "/images/banners/tondel-mobile-campaign.webp", eyebrow: "Smartphones & Wearables", title: "Your next mobile upgrade", si: "ඔබේ ඊළඟ ස්මාර්ට් ෆෝන් එක මෙතැනින්", text: "Apple, Xiaomi, Samsung & Infinix with genuine warranty.", href: "/category/smartphones", cta: "Shop Now", dark: true },
  { image: "/images/hero/tondel-tech-center.webp", eyebrow: "Laptops & Audio", title: "Built for work and play", si: "වැඩට සහ විනෝදයට හොඳම තාක්ෂණය", text: "Notebooks, headphones and creator tech in one place.", href: "/category/laptops", cta: "Buy Now", dark: true },
  { image: "/images/banners/tondel-retail-hero.webp", eyebrow: "Smart Choices, Smarter Living", title: "Genuine tech, islandwide", si: "මුළු ලංකාවටම ඩිලිවරි", text: "Fast delivery across Sri Lanka with cash on delivery.", href: "/shop", cta: "Shop Now", dark: false },
  { image: "/images/hero/tondel-home-center.webp", eyebrow: "Home Appliances", title: "Upgrade your everyday", si: "ඔබේ නිවසට ස්මාර්ට් උපකරණ", text: "Air fryers, blenders, kettles and more for modern homes.", href: "/category/home-appliances", cta: "Shop Now", dark: true },
];

const DURATION = 7000;

export function HeroArea() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => { if (!document.hidden) go(i + 1); }, DURATION);
    return () => window.clearTimeout(id);
  }, [i, paused]);
  const s = slides[i];

  return (
    <section
      className="cine relative isolate h-[min(78svh,640px)] overflow-hidden bg-black sm:h-[560px] lg:h-[640px]"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => { if (touchX === null) return; const d = e.changedTouches[0].clientX - touchX; if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); setTouchX(null); }}
    >
      {slides.map((sl, idx) => (
        <div key={sl.title} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${idx === i ? "opacity-100" : "opacity-0"}`} aria-hidden={idx !== i}>
          <div className={`absolute inset-0 ${idx === i ? "cine-kb" : ""}`}>
            <Image src={sl.image} alt="" fill priority={idx === 0} className="object-cover object-[70%_center] sm:object-right" sizes="100vw" />
          </div>
        </div>
      ))}

      {/* cinematic grade */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_20%,rgba(0,0,0,.55)_75%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent sm:bg-gradient-to-r sm:from-black/90 sm:via-black/45 sm:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/80 to-transparent sm:h-14" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
      <div className="cine-grain pointer-events-none absolute inset-0 opacity-[.07] mix-blend-overlay" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#8e1f3e]/40 blur-[90px]" />

      {/* copy */}
      <div className="relative mx-auto flex h-full max-w-[1384px] flex-col justify-end px-5 pb-20 sm:justify-center sm:px-10 sm:pb-0">
        <div key={i} className="max-w-[560px] text-white">
          <p className="cine-in flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.35em] text-rose-200 sm:text-xs" style={{ animationDelay: ".15s" }}><span className="h-px w-8 bg-rose-300" />{s.eyebrow}</p>
          <h1 className="cine-in mt-3 text-[34px] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]" style={{ animationDelay: ".35s" }}>{s.title}</h1>
          <p className="cine-in mt-2 text-base font-semibold text-rose-200 sm:text-xl" style={{ animationDelay: ".55s" }}>{s.si}</p>
          <p className="cine-in mt-3 max-w-md text-[13px] leading-6 text-white/75 sm:text-[15px]" style={{ animationDelay: ".7s" }}>{s.text}</p>
          <div className="cine-in mt-6 flex items-center gap-3" style={{ animationDelay: ".9s" }}>
            <Link href={s.href} className="group relative overflow-hidden rounded-full bg-[#8e1f3e] px-7 py-3 text-[13px] font-bold uppercase tracking-wide text-white shadow-[0_10px_30px_-8px_rgba(142,31,62,.9)]"><span className="relative z-10">{s.cta}</span><span className="absolute inset-0 -translate-x-full bg-white/20 transition duration-500 group-hover:translate-x-0" /></Link>
            <Link href="/offers" className="rounded-full border border-white/40 px-6 py-3 text-[13px] font-semibold text-white backdrop-blur-sm hover:bg-white/10">View Offers</Link>
          </div>
        </div>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-5 mx-auto flex max-w-[1384px] items-center gap-4 px-5 sm:bottom-8 sm:px-10">
        <span className="text-[12px] font-semibold tabular-nums text-white/80">{String(i + 1).padStart(2, "0")}<span className="text-white/40"> / {String(slides.length).padStart(2, "0")}</span></span>
        <div className="flex flex-1 gap-1.5 sm:max-w-xs">
          {slides.map((_, idx) => (
            <button key={idx} aria-label={`Slide ${idx + 1}`} onClick={() => go(idx)} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              <span className={`block h-full bg-white ${idx < i ? "w-full" : idx === i ? (paused ? "w-1/2" : "cine-bar") : "w-0"}`} style={idx === i && !paused ? { animationDuration: `${DURATION}ms` } : undefined} />
            </button>
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button aria-label="Previous slide" onClick={() => go(i - 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white backdrop-blur-sm hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
          <button aria-label="Next slide" onClick={() => go(i + 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white backdrop-blur-sm hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>

      <style>{`
        @keyframes cineKb{from{transform:scale(1.02) translate3d(0,0,0)}to{transform:scale(1.14) translate3d(-2%,-1%,0)}}
        @keyframes cineIn{from{opacity:0;transform:translateY(22px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
        @keyframes cineBar{from{width:0}to{width:100%}}
        .cine-kb{animation:cineKb 9s ease-out forwards}
        .cine-in{opacity:0;animation:cineIn .9s cubic-bezier(.2,.7,.2,1) forwards}
        .cine-bar{animation:cineBar linear forwards}
        .cine-grain{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        @media (prefers-reduced-motion: reduce){.cine *{animation:none!important;opacity:1!important}}
      `}</style>
    </section>
  );
}

const trust = [
  [Truck, "Fast Islandwide Delivery", "දින 1–3 ඇතුළත දිවයින පුරා ඩිලිවරි"],
  [ThumbsUp, "Customer Satisfaction", "WhatsApp හරහා ඉක්මන් සහාය"],
  [CreditCard, "Secure Payments", "Cash on delivery සහ බැංකු ගෙවීම්"],
  [Award, "Best Quality", "100% ඔරිජිනල් භාණ්ඩ"],
  [ShieldCheck, "Warranty", "වගකීම් සහතිකය සහිතව"],
] as const;

export function TrustBadges() {
  return (
    <section className="px-3 py-4 sm:px-7 sm:py-6">
      <div className="mx-auto max-w-[1384px] rounded-xl border border-slate-200 bg-white">
        <div className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-5">
          {trust.map(([Icon, t, d]) => <div key={t} className="flex w-1/2 shrink-0 snap-start items-center gap-3 px-4 py-4 md:w-auto md:border-r md:border-slate-100 md:last:border-0"><Icon className="h-9 w-9 shrink-0 text-[#8e1f3e]" strokeWidth={1.4} /><div><b className="block text-[13px] font-semibold leading-4 text-slate-900">{t}</b><span className="mt-0.5 block text-[11px] text-slate-500">{d}</span></div></div>)}
        </div>
      </div>
    </section>
  );
}

const tiles = [
  ["Smartphones", "/category/smartphones", "/images/categories/smartphones.webp", "ස්මාර්ට් ෆෝන්"],
  ["Laptops", "/category/laptops", "/images/catalogue/laptops-computers.webp", "ලැප්ටොප්"],
  ["Smart Watches", "/category/smart-watches", "/images/categories/smart-watches.webp", "ස්මාර්ට් ඔරලෝසු"],
  ["Earbuds & Headphones", "/category/audio", "/images/categories/audio.webp", "ඉයර්බඩ්ස් / හෙඩ්ෆෝන්"],
  ["Bluetooth Speakers", "/category/speakers", "/images/categories/speakers.webp", "බ්ලූටූත් ස්පීකර්"],
  ["Chargers & Cables", "/category/chargers-cables", "/images/categories/chargers-cables.webp", "චාජර් සහ කේබල්"],
  ["Computer Accessories", "/category/computer-accessories", "/images/categories/computer-accessories.webp", "පරිගණක උපාංග"],
  ["Home Appliances", "/category/home-appliances", "/images/categories/home-appliances.webp", "ගෘහ උපකරණ"],
  ["Tablets & Wearables", "/catalogue#tablets-wearables", "/images/catalogue/tablets-wearables.webp", "ටැබ්ලට් සහ වෙයාරබල්ස්"],
  ["DJI Drones & Creator", "/catalogue#dji-drones", "/images/catalogue/dji-creator.webp", "ඩ්‍රෝන් සහ ක්‍රියේටර්"],
  ["Action Cameras", "/catalogue#action-cameras", "/images/catalogue/action-cameras.webp", "ඇක්ෂන් කැමරා"],
  ["CCTV & Security", "/catalogue#cctv-security", "/images/catalogue/cctv-security.webp", "CCTV ආරක්ෂක පද්ධති"],
  ["Printers & Scanners", "/catalogue#printers-scanners", "/images/catalogue/printers-scanners.webp", "ප්‍රින්ටර් සහ ස්කෑනර්"],
  ["Networking", "/catalogue#networking", "/images/catalogue/networking.webp", "නෙට්වර්කිං"],
  ["Power & Backup", "/catalogue#power-products", "/images/catalogue/power-products.webp", "බැටරි සහ බලශක්ති"],
  ["Special Offers", "/offers", "/images/categories/offers.webp", "විශේෂ දීමනා"],
] as const;

export function TrendingCategories() {
  return (
    <section className="px-3 py-7 sm:px-7 sm:py-10">
      <div className="mx-auto max-w-[1384px]">
        <SectionTitle title="Top Trending Categories" />
        <div className="scrollbar-none -mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-8 lg:gap-5 lg:overflow-visible">
          {tiles.map(([name, href, img, si]) => (
            <Link key={name} href={href} className="group flex w-[38%] shrink-0 snap-start flex-col items-center text-center sm:w-[22%] lg:w-auto">
              <span className="relative block aspect-square w-full overflow-hidden rounded-full bg-[#f1f1f3] ring-1 ring-slate-100 transition group-hover:ring-2 group-hover:ring-[#8e1f3e]"><Image src={img} alt="" fill className="object-cover transition duration-500 group-hover:scale-110" sizes="(max-width:640px) 40vw, 160px" /></span>
              <span className="mt-2.5 line-clamp-2 text-[13px] font-semibold leading-4 text-slate-800 group-hover:text-[#8e1f3e]">{name}</span>
              <span className="mt-0.5 text-[11px] leading-4 text-slate-500">{si}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const promos = [
  ["/images/banners/tondel-audio-campaign.webp", "Sound that moves you", "ඔබව සොලවන හඬ", "/category/audio"],
  ["/images/banners/tondel-appliance-campaign.webp", "Smart home appliances", "ස්මාර්ට් ගෘහ උපකරණ", "/category/home-appliances"],
  ["/images/banners/tondel-ai-electronics.webp", "Everything tech", "සියලුම ඉලෙක්ට්‍රොනික භාණ්ඩ", "/shop"],
] as const;

export function PromoBanner({ index }: { index: 0 | 1 | 2 }) {
  const [src, en, si, href] = promos[index];
  return (
    <section className="px-3 py-4 sm:px-7 sm:py-6">
      <Link href={href} className="group relative mx-auto block aspect-[16/9] max-w-[1384px] overflow-hidden rounded-2xl sm:aspect-[3.2/1]">
        <Image src={src} alt={en} fill className="object-cover object-right transition duration-[1200ms] group-hover:scale-105" sizes="(max-width:1440px) 100vw, 1384px" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
        <div className="relative flex h-full max-w-[60%] flex-col justify-center p-5 text-white sm:p-12">
          <b className="text-xl font-extrabold leading-tight sm:text-4xl">{en}</b>
          <span className="mt-1 text-[13px] font-semibold text-rose-200 sm:text-lg">{si}</span>
          <span className="mt-4 w-fit rounded-full bg-[#8e1f3e] px-5 py-2 text-[11px] font-bold uppercase sm:text-sm">Shop Now</span>
        </div>
      </Link>
    </section>
  );
}

export function PromoCards() {
  const cards = [
    ["Mega Discounts", "මෙගා වට්ටම්", "/offers"],
    ["Below Rs.10,000", "රු. 10,000ට අඩු", "/shop"],
    ["Below Rs.50,000", "රු. 50,000ට අඩු", "/shop"],
    ["New Arrivals", "අලුත්ම භාණ්ඩ", "/shop"],
  ] as const;
  return (
    <section className="px-3 py-3 sm:px-7 sm:py-4">
      <div className="relative mx-auto aspect-[3/1] max-w-[1384px] overflow-hidden rounded-xl">
        <Image src="/images/banners/tondel-promo-categories.webp" alt="TONDEL promotions" fill className="object-cover" sizes="(max-width:1440px) 100vw, 1384px" />
        <div className="absolute inset-0 grid grid-cols-4">
          {cards.map(([en, si, href]) => (
            <Link key={en} href={href} className="flex flex-col items-center justify-end pb-[6%] text-center text-white transition hover:bg-white/10">
              <b className="rounded bg-black/45 px-1.5 text-[10px] font-extrabold leading-4 sm:px-3 sm:text-base sm:leading-6 lg:text-xl">{en}</b>
              <span className="mt-0.5 rounded bg-black/35 px-1.5 text-[9px] font-semibold leading-4 sm:text-sm">{si}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WideBanner({ src, alt, href, title, si, left }: { src: string; alt: string; href: string; title?: string; si?: string; left?: string }) {
  return (
    <section className="px-3 py-3 sm:px-7 sm:py-4">
      <Link href={href} className="group relative mx-auto block aspect-[3/1] max-w-[1384px] overflow-hidden rounded-xl">
        <Image src={src} alt={alt} fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width:1440px) 100vw, 1384px" />
        {title && <div className="absolute inset-y-0 left-0 flex w-[34%] flex-col justify-center pl-[4%] text-white"><span className="text-[9px] font-semibold uppercase tracking-[.15em] text-rose-200 sm:text-sm">{left}</span><b className="text-base font-extrabold leading-tight sm:text-3xl lg:text-4xl">{title}</b></div>}
        {si && <div className="absolute inset-y-0 right-0 flex w-[30%] flex-col items-end justify-center pr-[4%] text-right text-white"><b className="text-[11px] font-bold leading-snug sm:text-xl">{si}</b><span className="mt-1 rounded bg-[#8e1f3e] px-2 py-0.5 text-[9px] font-semibold uppercase sm:mt-3 sm:px-4 sm:py-2 sm:text-sm">Shop Now</span></div>}
      </Link>
    </section>
  );
}

const catBanners = [
  ["Earbuds", "/category/audio", "/images/banners/banner-earbuds.webp", "bg-sky-50", "වයර් රහිත ඉයර්බඩ්ස්"],
  ["Headphones", "/category/audio", "/images/banners/banner-headphones.webp", "bg-slate-900", "ප්‍රීමියම් හෙඩ්ෆෝන්"],
  ["Smart Watch", "/category/smart-watches", "/images/banners/banner-smartwatch.webp", "bg-violet-50", "ස්මාර්ට් ඔරලෝසු"],
  ["Chargers & Power", "/category/chargers-cables", "/images/banners/banner-power.webp", "bg-amber-50", "චාජර් සහ පවර් බැංකු"],
] as const;

export function CategoryBanners() {
  return (
    <section className="px-3 py-6 sm:px-7">
      <div className="mx-auto grid max-w-[1384px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {catBanners.map(([t, href, img, bg, si]) => {
          const dark = bg === "bg-slate-900";
          return (
            <Link key={t} href={href} className={`group relative flex aspect-[2.2/1] overflow-hidden rounded-xl sm:aspect-[4/3] ${bg}`}>
              <Image src={img} alt="" fill className="object-cover object-right transition duration-500 group-hover:scale-105" sizes="(max-width:1024px) 50vw, 340px" />
              <div className={`absolute inset-0 ${dark ? "bg-gradient-to-r from-black/70 to-transparent" : "bg-gradient-to-r from-white/85 via-white/40 to-transparent"}`} />
              <div className={`relative flex flex-col justify-end p-4 sm:p-5 ${dark ? "text-white" : "text-slate-900"}`}><b className="text-lg font-extrabold sm:text-xl">{t}</b><span className={`text-[12px] font-semibold ${dark ? "text-rose-200" : "text-[#8e1f3e]"}`}>{si}</span><span className="mt-1 mt-2 w-fit rounded-md bg-[#8e1f3e] px-3 py-1.5 text-[11px] font-semibold uppercase text-white">View More</span></div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function OurBrands() {
  return (
    <section className="px-3 py-8 sm:px-7 sm:py-10">
      <div className="mx-auto max-w-[1384px]">
        <SectionTitle title="Our Brands" />
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
          {brands.filter((b) => b.logo).map((b) => <Link key={b.slug} href={`/brand/${b.slug}`} className="grid h-[68px] place-items-center rounded-lg bg-[#f1f1f3] px-6 py-4 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-24" title={b.name}><Image src={b.logo as string} alt={b.name} width={120} height={48} className="max-h-9 w-auto object-contain" /></Link>)}
        </div>
      </div>
    </section>
  );
}

const why = [
  [Truck, "Islandwide Delivery", "ලංකාවේ ඕනෑම තැනකට ආරක්ෂිතව, ඉක්මනින් ඩිලිවරි."],
  [BadgeCheck, "Genuine Quality", "Invoice සහ serial number සමඟ ඔරිජිනල් භාණ්ඩ පමණයි."],
  [CreditCard, "Flexible Payments", "WhatsApp තහවුරු කිරීමෙන් පසු Cash on delivery හෝ බැංකු ගෙවීම්."],
  [ShieldCheck, "Warranty Backed", "සුදුසු භාණ්ඩ සඳහා වගකීම් සහතිකය."],
  [Headset, "Real Support", "මිලදී ගැනීමට පෙර සහ පසු WhatsApp හරහා සහාය."],
] as const;

export function WhyChoose() {
  return (
    <section className="px-3 py-8 sm:px-7">
      <div className="mx-auto max-w-[1384px] rounded-xl bg-[#4a1020] bg-[url(/images/textures/maroon.webp)] bg-cover bg-center p-6 sm:p-10">
        <h2 className="text-center text-xl font-extrabold text-white sm:text-2xl">Why Choose <span className="text-rose-300">TONDEL.LK</span></h2>
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {why.map(([Icon, t, d]) => <div key={t} className="text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white/10 text-rose-200 ring-1 ring-white/15"><Icon className="h-7 w-7" strokeWidth={1.5} /></span><b className="mt-3 block text-sm font-bold text-white">{t}</b><p className="mt-1 text-[12px] leading-5 text-rose-50/75">{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

const importSteps = [
  ["01", "Sourced in China", "චීනයේ කර්මාන්තශාලා වලින්"],
  ["02", "Quality checked", "ගුණාත්මකභාවය පරීක්ෂා කර"],
  ["03", "Shipped to Sri Lanka", "ශ්‍රී ලංකාවට නැව්ගත කර"],
  ["04", "Delivered islandwide", "ඔබේ ව්‍යාපාරයට ඩිලිවරි"],
] as const;

export function ChinaToSriLanka() {
  const wa = `https://wa.me/94761973186?text=${encodeURIComponent("Hello TONDEL.LK, I would like a wholesale quotation (China → Sri Lanka).")}`;
  return (
    <section className="px-3 py-8 sm:px-7 sm:py-10">
      <div className="mx-auto max-w-[1384px] overflow-hidden rounded-2xl bg-[#3d0c1a] bg-[url(/images/textures/maroon.webp)] bg-cover bg-center text-white">
        <div className="grid items-center gap-6 p-5 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.25em] text-rose-200 sm:text-xs">🇨🇳 China <span className="text-white">→</span> Sri Lanka 🇱🇰</p>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">Direct import &amp; wholesale supply</h2>
            <p className="mt-1 text-[15px] font-semibold text-rose-200 sm:text-lg">චීනයේ සිට ශ්‍රී ලංකාවට සෘජු ආනයනය</p>
            <p className="mt-3 max-w-xl text-[13px] leading-6 text-rose-50/80 sm:text-sm">Phones, laptops, accessories and electronics imported directly for retailers, dealers and businesses across Sri Lanka. Better prices on bulk orders.</p>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold sm:text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">Phones &amp; Laptops · MOQ 5</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">Accessories · MOQ 25</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">Other equipment · on request</span>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a href={wa} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white"><WhatsAppIcon className="h-5 w-5" /> Wholesale quote · 076 197 3186</a>
              <a href="/?mode=wholesale" className="flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-[#3d0c1a]">Visit Wholesale Store →</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {importSteps.map(([n, en, si]) => (
              <div key={n} className="rounded-xl bg-black/25 p-4 ring-1 ring-white/10 backdrop-blur-sm">
                <span className="text-2xl font-black text-rose-300/90">{n}</span>
                <b className="mt-1 block text-sm font-bold">{en}</b>
                <span className="text-[12px] text-rose-50/75">{si}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

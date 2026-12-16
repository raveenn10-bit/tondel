"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, ChevronLeft, ChevronRight, CreditCard, Headset, ShieldCheck, ThumbsUp, Truck } from "lucide-react";
import { storeNavCategories } from "@/data/store-nav";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { brands } from "@/data/brands";
import { SectionTitle } from "@/components/home/ProductSection";

const slides = [
  { image: "/images/banners/tondel-mobile-campaign.webp", eyebrow: "Smartphones & Wearables", title: "Your next mobile upgrade", text: "Apple, Xiaomi, Samsung & Infinix with genuine warranty.", href: "/category/smartphones", cta: "Shop Now", dark: true },
  { image: "/images/hero/tondel-tech-center.webp", eyebrow: "Laptops & Audio", title: "Built for work and play", text: "Notebooks, headphones and creator tech in one place.", href: "/category/laptops", cta: "Buy Now", dark: true },
  { image: "/images/banners/tondel-retail-hero.webp", eyebrow: "Smart Choices, Smarter Living", title: "Genuine tech, islandwide", text: "Fast delivery across Sri Lanka with cash on delivery.", href: "/shop", cta: "Shop Now", dark: false },
  { image: "/images/hero/tondel-home-center.webp", eyebrow: "Home Appliances", title: "Upgrade your everyday", text: "Air fryers, blenders, kettles and more for modern homes.", href: "/category/home-appliances", cta: "Shop Now", dark: true },
];

export function HeroArea() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => { if (!document.hidden) setI((s) => (s + 1) % slides.length); }, 5500);
    return () => window.clearInterval(id);
  }, []);
  return (
    <section className="px-3 pt-3 sm:px-7 lg:pt-0">
      <div className="mx-auto flex max-w-[1384px] gap-5">
        <aside className="hidden w-[260px] shrink-0 border border-t-0 border-slate-200 bg-white py-2 lg:block" aria-label="Categories">
          {storeNavCategories.map((c) => <Link key={c.label} href={c.href} className="flex items-center gap-3 px-5 py-[9px] text-[13px] text-slate-700 hover:bg-slate-50 hover:text-blue-700"><CategoryIcon name={c.icon} className="h-[18px] w-[18px] text-slate-500" />{c.label}</Link>)}
        </aside>
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-xl bg-slate-900 lg:mt-5" aria-roledescription="carousel">
          <div className="relative aspect-[16/9] sm:aspect-[2.35/1]">
            {slides.map((s, idx) => (
              <div key={s.title} className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={idx !== i}>
                <Image src={s.image} alt="" fill priority={idx === 0} className="object-cover object-right" sizes="(max-width:1024px) 100vw, 1100px" />
                <div className={`absolute inset-0 ${s.dark ? "bg-gradient-to-r from-black/75 via-black/35 to-transparent" : "bg-gradient-to-r from-white/90 via-white/50 to-transparent"}`} />
                <div className={`relative flex h-full max-w-[60%] flex-col justify-center p-5 sm:px-16 sm:py-10 ${s.dark ? "text-white" : "text-slate-900"}`}>
                  <span className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-400 sm:text-xs">{s.eyebrow}</span>
                  <h1 className="mt-2 text-xl font-extrabold leading-tight sm:text-4xl lg:text-[44px]">{s.title}</h1>
                  <p className={`mt-2 hidden text-sm sm:block ${s.dark ? "text-white/80" : "text-slate-600"}`}>{s.text}</p>
                  <Link href={s.href} tabIndex={idx === i ? 0 : -1} className="mt-4 w-fit rounded-full bg-blue-700 px-5 py-2 text-xs font-bold uppercase text-white hover:bg-blue-800 sm:mt-6 sm:px-7 sm:py-3 sm:text-sm">{s.cta}</Link>
                </div>
              </div>
            ))}
          </div>
          <button aria-label="Previous slide" onClick={() => setI((s) => (s + slides.length - 1) % slides.length)} className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-slate-800 hover:bg-white sm:grid"><ChevronLeft /></button>
          <button aria-label="Next slide" onClick={() => setI((s) => (s + 1) % slides.length)} className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-slate-800 hover:bg-white sm:grid"><ChevronRight /></button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">{slides.map((_, idx) => <button key={idx} aria-label={`Slide ${idx + 1}`} onClick={() => setI(idx)} className={`h-2.5 rounded-full transition-all ${idx === i ? "w-7 bg-[#8e1f3e]" : "w-2.5 bg-white/70"}`} />)}</div>
        </div>
      </div>
    </section>
  );
}

const trust = [
  [Truck, "Fast Islandwide Delivery", "Delivered within 1–3 working days"],
  [ThumbsUp, "Customer Satisfaction", "Friendly WhatsApp support"],
  [CreditCard, "Secure Payments", "Cash on delivery & bank transfer"],
  [Award, "Best Quality", "100% genuine products"],
  [ShieldCheck, "Warranty", "Seller / company warranty"],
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
  ["Smartphones", "/category/smartphones", "/images/categories/smartphones.webp"],
  ["Laptops", "/category/laptops", "/images/catalogue/laptops-computers.webp"],
  ["Smart Watches", "/category/smart-watches", "/images/categories/smart-watches.webp"],
  ["Earbuds & Headphones", "/category/audio", "/images/categories/audio.webp"],
  ["Bluetooth Speakers", "/category/speakers", "/images/categories/speakers.webp"],
  ["Chargers & Cables", "/category/chargers-cables", "/images/categories/chargers-cables.webp"],
  ["Computer Accessories", "/category/computer-accessories", "/images/categories/computer-accessories.webp"],
  ["Home Appliances", "/category/home-appliances", "/images/categories/home-appliances.webp"],
  ["Tablets & Wearables", "/catalogue#tablets-wearables", "/images/catalogue/tablets-wearables.webp"],
  ["DJI Drones & Creator", "/catalogue#dji-drones", "/images/catalogue/dji-creator.webp"],
  ["Action Cameras", "/catalogue#action-cameras", "/images/catalogue/action-cameras.webp"],
  ["CCTV & Security", "/catalogue#cctv-security", "/images/catalogue/cctv-security.webp"],
  ["Printers & Scanners", "/catalogue#printers-scanners", "/images/catalogue/printers-scanners.webp"],
  ["Networking", "/catalogue#networking", "/images/catalogue/networking.webp"],
  ["Power & Backup", "/catalogue#power-products", "/images/catalogue/power-products.webp"],
  ["Special Offers", "/offers", "/images/categories/offers.webp"],
] as const;

export function TrendingCategories() {
  return (
    <section className="px-3 py-7 sm:px-7 sm:py-10">
      <div className="mx-auto max-w-[1384px]">
        <SectionTitle title="Top Trending Categories" />
        <div className="scrollbar-none -mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-8 lg:gap-5 lg:overflow-visible">
          {tiles.map(([name, href, img]) => (
            <Link key={name} href={href} className="group flex w-[38%] shrink-0 snap-start flex-col items-center text-center sm:w-[22%] lg:w-auto">
              <span className="relative block aspect-square w-full overflow-hidden rounded-full bg-[#f1f1f3] ring-1 ring-slate-100 transition group-hover:ring-2 group-hover:ring-[#8e1f3e]"><Image src={img} alt="" fill className="object-cover transition duration-500 group-hover:scale-110" sizes="(max-width:640px) 40vw, 160px" /></span>
              <span className="mt-2.5 line-clamp-2 text-[13px] font-semibold leading-4 text-slate-800 group-hover:text-[#8e1f3e]">{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HeroPromos() {
  const items = [
    ["/images/banners/tondel-audio-campaign.webp", "Headphones and speakers", "/category/audio"],
    ["/images/banners/tondel-appliance-campaign.webp", "Home appliances", "/category/home-appliances"],
    ["/images/banners/tondel-ai-electronics.webp", "All electronics", "/shop"],
  ] as const;
  return (
    <section className="px-3 pt-3 sm:px-7 sm:pt-5">
      <div className="mx-auto grid max-w-[1384px] gap-3 md:grid-cols-3 md:gap-5">
        {items.map(([src, alt, href]) => <Link key={src} href={href} className="group relative block aspect-[16/8] overflow-hidden rounded-xl"><Image src={src} alt={alt} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(max-width:768px) 100vw, 33vw" /></Link>)}
      </div>
    </section>
  );
}

export function WideBanner({ src, alt, href }: { src: string; alt: string; href: string }) {
  return (
    <section className="px-3 py-3 sm:px-7 sm:py-4">
      <Link href={href} className="group relative mx-auto block aspect-[3/1] max-w-[1384px] overflow-hidden rounded-xl">
        <Image src={src} alt={alt} fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width:1440px) 100vw, 1384px" />
      </Link>
    </section>
  );
}

const catBanners = [
  ["Earbuds", "/category/audio", "/images/banners/banner-earbuds.webp", "bg-sky-50"],
  ["Headphones", "/category/audio", "/images/banners/banner-headphones.webp", "bg-slate-900"],
  ["Smart Watch", "/category/smart-watches", "/images/banners/banner-smartwatch.webp", "bg-violet-50"],
  ["Chargers & Power", "/category/chargers-cables", "/images/banners/banner-power.webp", "bg-amber-50"],
] as const;

export function CategoryBanners() {
  return (
    <section className="px-3 py-6 sm:px-7">
      <div className="mx-auto grid max-w-[1384px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {catBanners.map(([t, href, img, bg]) => {
          const dark = bg === "bg-slate-900";
          return (
            <Link key={t} href={href} className={`group relative flex aspect-[2.2/1] overflow-hidden rounded-xl sm:aspect-[4/3] ${bg}`}>
              <Image src={img} alt="" fill className="object-cover object-right transition duration-500 group-hover:scale-105" sizes="(max-width:1024px) 50vw, 340px" />
              <div className={`absolute inset-0 ${dark ? "bg-gradient-to-r from-black/70 to-transparent" : "bg-gradient-to-r from-white/85 via-white/40 to-transparent"}`} />
              <div className={`relative flex flex-col justify-end p-4 sm:p-5 ${dark ? "text-white" : "text-slate-900"}`}><b className="text-lg font-extrabold sm:text-xl">{t}</b><span className="mt-1 w-fit rounded-md bg-[#8e1f3e] px-3 py-1.5 text-[11px] font-semibold uppercase text-white">View More</span></div>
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
  [Truck, "Islandwide Delivery", "Safe, fast delivery to your doorstep anywhere in Sri Lanka."],
  [BadgeCheck, "Genuine Quality", "Only original products with invoice and serial verification."],
  [CreditCard, "Flexible Payments", "Cash on delivery or bank transfer after WhatsApp confirmation."],
  [ShieldCheck, "Warranty Backed", "Seller or company warranty on eligible products."],
  [Headset, "Real Support", "Talk to a real person on WhatsApp before and after you buy."],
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

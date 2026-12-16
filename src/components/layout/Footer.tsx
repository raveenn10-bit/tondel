"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Banknote, ChevronDown, Facebook, Instagram, Mail, MapPin, Phone, RotateCcw, Send, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site-config";

const columns = [
  { title: "Shop Phones & Tech", links: [["Smartphones", "/category/smartphones"], ["Apple iPhone", "/brand/apple"], ["Samsung Galaxy", "/brand/samsung"], ["Xiaomi / Redmi", "/brand/xiaomi-redmi"], ["Mobile Accessories", "/category/chargers-cables"], ["Smart Watches", "/category/smart-watches"], ["Earbuds & Headphones", "/category/audio"], ["Laptops", "/category/laptops"]] },
  { title: "Customer Care", links: [["My Account", "/?account=1"], ["Track My Order", `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello TONDEL.LK, I want to track my order.")}`], ["Shipping & Delivery", "/shipping"], ["Warranty & Returns", "/returns"], ["FAQs", "/faq"], ["Contact Us", "/contact"]] },
  { title: "TONDEL.LK", links: [["About Us", "/about"], ["Wholesale (China → Sri Lanka)", "/?mode=wholesale"], ["Today's Offers", "/offers"], ["Full Catalogue", "/catalogue"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]] },
];

const perks = [
  [Truck, "Islandwide Delivery", "දිවයින පුරා ඩිලිවරි"],
  [BadgeCheck, "Genuine + Warranty", "ඔරිජිනල් සහ වගකීම"],
  [Banknote, "Cash on Delivery", "භාණ්ඩය ලැබුණු පසු ගෙවන්න"],
  [RotateCcw, "Easy Returns", "පහසු ආපසු භාරදීම"],
] as const;

const paymentMethods = [
  ["Visa", "/images/payment-icons/visa.png"],
  ["Mastercard", "/images/payment-icons/mastercard.png"],
  ["American Express", "/images/payment-icons/amex.png"],
  ["LankaPay", "/images/payment-icons/lankapay.png"],
  ["Genie", "/images/payment-icons/genie.png"],
  ["FriMi", "/images/payment-icons/frimi.png"],
  ["eZ Cash", "/images/payment-icons/ezcash.png"],
  ["Bank QR payments", "/images/payment-icons/bank-qr.png"],
] as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [openCol, setOpenCol] = useState<string | null>(null);
  const tel = siteConfig.displayPhone.replace(/\s/g, "");
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello TONDEL.LK, please add me to your offers list: ${email.trim()}`)}`, "_blank", "noopener,noreferrer");
    setDone(true);
  };

  return (
    <footer className="mt-auto text-slate-300">
      <div className="bg-[#4a1020] bg-[url(/images/textures/maroon.webp)] bg-cover bg-center px-4 py-7 text-white sm:px-7">
        <div className="mx-auto flex max-w-[1384px] flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="text-lg font-bold sm:text-2xl">Need help choosing your next phone?</p>
            <p className="mt-1 text-sm text-rose-100/85">ෆෝන් එකක් තෝරගන්න උදව් ඕනෙද? අපිට WhatsApp කරන්න.</p>
          </div>
          <div className="flex w-full gap-2.5 sm:w-auto">
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-lg sm:flex-none"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            <a href={`tel:${tel}`} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#4a1020] shadow-lg sm:flex-none"><Phone className="h-4 w-4" /> Call Now</a>
          </div>
        </div>
      </div>

      <div className="border-b border-white/5 bg-[#16171b] px-3 py-5 sm:px-7">
        <div className="mx-auto grid max-w-[1384px] grid-cols-2 gap-3 md:grid-cols-4">
          {perks.map(([Icon, en, si]) => (
            <div key={en} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#8e1f3e]/25 text-rose-300"><Icon className="h-5 w-5" /></span>
              <span className="min-w-0"><b className="block text-[12px] font-semibold leading-4 text-white sm:text-sm">{en}</b><span className="text-[11px] leading-4 text-slate-400">{si}</span></span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#111214] px-4 pb-6 pt-8 sm:px-7 sm:pt-12">
        <div className="mx-auto grid max-w-[1384px] gap-8 lg:grid-cols-[1.25fr_2fr_1.2fr]">
          <div>
            <div className="relative h-12 w-44 rounded-lg bg-white"><Image src="/images/logo-horizontal.png" alt="TONDEL.LK" fill className="object-contain p-1.5" /></div>
            <p className="mt-4 text-[15px] font-semibold text-white">Got any Queries? Call Us!</p>
            <a href={`tel:${tel}`} className="mt-1 block text-[26px] font-bold tracking-tight text-white hover:text-rose-300">{siteConfig.displayPhone}</a>
            <p className="mt-1 text-xs text-slate-400">Wholesale: {siteConfig.secondaryPhone}</p>
            <div className="mt-5 grid grid-cols-4 gap-2 text-center text-[10px] text-slate-400">
              <a href={`tel:${tel}`} className="rounded-xl bg-white/5 py-3 hover:bg-white/10"><Phone className="mx-auto mb-1 h-5 w-5 text-rose-300" />Call</a>
              <a href={`https://wa.me/${siteConfig.whatsappNumber}`} className="rounded-xl bg-white/5 py-3 hover:bg-white/10"><WhatsAppIcon className="mx-auto mb-1 h-5 w-5 text-[#25D366]" />WhatsApp</a>
              <a href={`mailto:${siteConfig.email}`} className="rounded-xl bg-white/5 py-3 hover:bg-white/10"><Mail className="mx-auto mb-1 h-5 w-5 text-rose-300" />Email</a>
              <a href="https://maps.google.com/?q=Galle,Sri+Lanka" target="_blank" rel="noreferrer" className="rounded-xl bg-white/5 py-3 hover:bg-white/10"><MapPin className="mx-auto mb-1 h-5 w-5 text-rose-300" />Galle</a>
            </div>
            <div className="mt-4 flex gap-2">
              <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-[#1877F2]"><Facebook className="h-4 w-4" /></a>
              <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-[#E1306C]"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>

          <div className="grid gap-0 sm:grid-cols-3 sm:gap-6">
            {columns.map((c) => (
              <div key={c.title} className="border-b border-white/10 sm:border-0">
                <button type="button" onClick={() => setOpenCol(openCol === c.title ? null : c.title)} aria-expanded={openCol === c.title} className="flex w-full items-center justify-between py-3.5 text-left text-[15px] font-bold text-white sm:pointer-events-none sm:mb-3 sm:py-0">{c.title}<ChevronDown className={`h-4 w-4 transition sm:hidden ${openCol === c.title ? "rotate-180" : ""}`} /></button>
                <ul className={`space-y-2.5 pb-4 sm:block sm:pb-0 ${openCol === c.title ? "block" : "hidden"}`}>{c.links.map(([label, href]) => <li key={label}><Link href={href} className="text-[13px] text-slate-400 hover:text-white">{label}</Link></li>)}</ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-[15px] font-bold text-white">Get offers first</h3>
            <p className="mt-2 text-[13px] leading-6 text-slate-400">අලුත් ෆෝන්, දීමනා සහ වට්ටම් ගැන මුලින්ම දැනගන්න.</p>
            <form onSubmit={subscribe} className="relative mt-3">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="h-11 w-full rounded-full border border-white/15 bg-white/5 pl-4 pr-12 text-sm text-white outline-none placeholder:text-slate-500 focus:border-rose-400" />
              <button aria-label="Subscribe" className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-[#8e1f3e] text-white hover:bg-[#a3264a]"><Send className="h-4 w-4" /></button>
            </form>
            {done && <p className="mt-2 text-xs text-emerald-400">Thanks! Please send the WhatsApp message to confirm.</p>}
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">We accept</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{paymentMethods.map(([name, src]) => <span key={name} title={name} className="grid h-7 w-12 place-items-center rounded bg-white px-1"><Image src={src} alt={name} width={80} height={40} className="h-5 w-full object-contain" /></span>)}</div>
          </div>
        </div>
      </div>

      <div className="bg-[#0a0a0c] px-4 pb-24 pt-4 text-center text-[11px] text-slate-500 sm:px-7 md:pb-4">
        © {new Date().getFullYear()} TONDEL.LK — Smart Choices, Smarter Living · Galle, Sri Lanka
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { siteConfig } from "@/data/site-config";

const columns = [
  { title: "Popular Categories", links: [["Smartphones", "/category/smartphones"], ["Laptops", "/category/laptops"], ["Smart Watches", "/category/smart-watches"], ["Earbuds & Headphones", "/category/audio"], ["Chargers & Cables", "/category/chargers-cables"], ["Home Appliances", "/category/home-appliances"]] },
  { title: "Support", links: [["My Account", "/?account=1"], ["Order Tracking", `https://wa.me/${siteConfig.whatsappNumber}`], ["FAQs", "/faq"], ["Our Contacts", "/contact"], ["Shipping & Delivery", "/shipping"], ["Return Policy", "/returns"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]] },
];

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
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello TONDEL.LK, please add me to your offers list: ${email.trim()}`)}`, "_blank", "noopener,noreferrer");
    setDone(true);
  };
  return (
    <footer className="mt-auto bg-[#111214] text-slate-300">
      <div className="h-1 bg-gradient-to-r from-[#3d0c1a] via-[#8e1f3e] to-[#3d0c1a]" />
      <div className="mx-auto grid max-w-[1384px] gap-10 px-4 pb-10 pt-12 sm:px-7 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <div className="relative h-12 w-44 rounded bg-white p-1.5"><Image src="/images/logo-horizontal.png" alt="TONDEL.LK" fill className="object-contain p-1.5" /></div>
          <p className="mt-5 text-[15px] font-semibold text-white">Got any Queries? Call Us!</p>
          <a href={`tel:${siteConfig.displayPhone.replace(/\s/g, "")}`} className="mt-1 block text-[26px] font-bold tracking-tight text-white hover:text-rose-300">{siteConfig.displayPhone}</a>
          <ul className="mt-4 space-y-3 text-[13px]">
            <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" /><span>{siteConfig.displayPhone}<span className="block text-xs text-slate-500">Wholesale: {siteConfig.secondaryPhone}</span></span></li>
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />{siteConfig.address}</li>
            <li><a href={`https://wa.me/${siteConfig.whatsappNumber}`} className="flex gap-2.5 hover:text-white"><MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />WhatsApp Chat</a></li>
            <li><a href={`mailto:${siteConfig.email}`} className="flex gap-2.5 hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />{siteConfig.email}</a></li>
          </ul>
          <div className="mt-5 flex gap-2">
            <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-[#1877F2]"><Facebook className="h-4 w-4" /></a>
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-[#E1306C]"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-[15px] font-bold text-white">{c.title}</h3>
            <ul className="space-y-2.5">{c.links.map(([label, href]) => <li key={label}><Link href={href} className="text-[13px] hover:text-white">{label}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 text-[15px] font-bold text-white">Newsletter</h3>
          <p className="text-[13px] leading-6">Get the latest offers, new arrivals and deals from TONDEL.LK.</p>
          <form onSubmit={subscribe} className="relative mt-4">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="h-11 w-full rounded-full border border-white/15 bg-white/5 pl-4 pr-12 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500" />
            <button aria-label="Subscribe" className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-blue-700 text-white hover:bg-blue-600"><Send className="h-4 w-4" /></button>
          </form>
          {done && <p className="mt-2 text-xs text-emerald-400">Thanks! Please send the WhatsApp message to confirm.</p>}
        </div>
      </div>
      <div className="bg-[#3d0c1a] bg-[url(/images/textures/maroon.webp)] bg-cover bg-center px-4 pb-24 pt-5 sm:px-7 md:pb-5">
        <div className="mx-auto flex max-w-[1384px] flex-col items-center justify-between gap-4 text-[12px] text-rose-50/80 md:flex-row">
          <p>© {new Date().getFullYear()} TONDEL.LK — Smart Choices, Smarter Living. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-1.5">{paymentMethods.map(([name, src]) => <span key={name} title={name} className="grid h-7 w-12 place-items-center rounded bg-white px-1"><Image src={src} alt={name} width={80} height={40} className="h-5 w-full object-contain" /></span>)}</div>
        </div>
      </div>
    </footer>
  );
}

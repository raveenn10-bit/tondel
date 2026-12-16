"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Banknote, ChevronDown, Facebook, Headphones, Instagram, Mail, MapPin, Phone, RotateCcw, Send, Smartphone, Truck, Watch } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site-config";
import { brands } from "@/data/brands";

const columns = [
  { title: "Shop", links: [["Smartphones", "/category/smartphones"], ["Apple iPhone", "/brand/apple"], ["Samsung Galaxy", "/brand/samsung"], ["Xiaomi / Redmi", "/brand/xiaomi-redmi"], ["Mobile Accessories", "/category/chargers-cables"], ["Smart Watches", "/category/smart-watches"], ["Earbuds & Headphones", "/category/audio"], ["Laptops", "/category/laptops"]] },
  { title: "Help", links: [["My Account", "/?account=1"], ["Track My Order", `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello TONDEL.LK, I want to track my order.")}`], ["Shipping & Delivery", "/shipping"], ["Warranty & Returns", "/returns"], ["FAQs", "/faq"], ["Contact Us", "/contact"]] },
  { title: "Company", links: [["About Us", "/about"], ["Wholesale (China → Sri Lanka)", "/?mode=wholesale"], ["Today's Offers", "/offers"], ["Full Catalogue", "/catalogue"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]] },
];

const perks = [
  [Truck, "Islandwide Delivery", "දිවයින පුරා ඩිලිවරි"],
  [BadgeCheck, "Genuine + Warranty", "ඔරිජිනල් සහ වගකීම"],
  [Banknote, "Cash on Delivery", "ලැබුණු පසු ගෙවන්න"],
  [RotateCcw, "Easy Returns", "පහසු ආපසු භාරදීම"],
] as const;

const payments = ["visa", "mastercard", "amex", "lankapay", "genie", "frimi", "ezcash", "bank-qr"];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [openCol, setOpenCol] = useState<string | null>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = phoneRef.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const tel = siteConfig.displayPhone.replace(/\s/g, "");
  const wa = `https://wa.me/${siteConfig.whatsappNumber}`;
  const logos = brands.filter((b) => b.logo);
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    window.open(`${wa}?text=${encodeURIComponent(`Hello TONDEL.LK, please add me to your offers list: ${email.trim()}`)}`, "_blank", "noopener,noreferrer");
    setDone(true);
  };
  const contacts = [[Phone, "Call", `tel:${tel}`], [Mail, "Email", `mailto:${siteConfig.email}`], [MapPin, "Galle", "https://maps.google.com/?q=Galle,Sri+Lanka"], [Facebook, "Facebook", siteConfig.facebookUrl]] as const;

  return (
    <footer className="tf mt-auto overflow-hidden bg-[#111214] text-slate-300">
      <div className="border-y border-slate-200 bg-white py-4">
        <p className="mb-3 text-center text-[10px] font-bold uppercase tracking-[.3em] text-slate-400">Official brands we sell</p>
        <div className="tf-marquee flex w-max items-center gap-10">
          {[...logos, ...logos].map((b, i) => <span key={i} className="relative h-8 w-24 shrink-0 opacity-70 grayscale"><Image src={b.logo as string} alt={b.name} fill className="object-contain" sizes="96px" /></span>)}
        </div>
      </div>

      <svg className="block h-10 w-full bg-white sm:h-14" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path className="tf-wave" fill="#3d0c1a" d="M-60 40 C 240 80 480 0 720 40 C 960 80 1200 0 1500 40 L1500 80 L-60 80 Z" />
        <path fill="#111214" d="M0 55 C 240 85 480 25 720 55 C 960 85 1200 25 1440 55 L1440 80 L0 80 Z" />
      </svg>

      <div className="relative px-4 pb-6 pt-4 sm:px-7">
        <Smartphone className="tf-float pointer-events-none absolute left-[6%] top-10 h-10 w-10 text-white/5" />
        <Headphones className="tf-float pointer-events-none absolute right-[8%] top-24 h-12 w-12 text-white/5 [animation-delay:1.5s]" />
        <Watch className="tf-float pointer-events-none absolute bottom-32 left-[45%] h-9 w-9 text-white/5 [animation-delay:3s]" />

        <div className="relative mx-auto grid max-w-[1384px] items-center gap-8 lg:grid-cols-[340px_1fr]">
          <div ref={phoneRef} className={`mx-auto w-[250px] sm:w-[280px] ${inView ? "tf-in" : ""}`}>
            <div className="tf-phone relative rounded-[38px] border-[7px] border-[#2a2b30] bg-[#0b141a] p-3 shadow-[0_30px_60px_-15px_rgba(142,31,62,.55)]">
              <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-[#2a2b30]" />
              <div className="flex items-center gap-2 rounded-xl bg-[#202c33] p-2">
                <span className="relative h-8 w-8 overflow-hidden rounded-full bg-white"><Image src="/images/logo-emblem.png" alt="" fill className="object-contain p-1" sizes="32px" /></span>
                <div className="leading-tight"><b className="text-[12px] text-white">TONDEL.LK</b><span className="block text-[10px] text-emerald-400">● online</span></div>
              </div>
              <div className="space-y-2 px-1 py-3 text-[11px] leading-4">
                <p className="tf-msg ml-auto w-fit max-w-[80%] rounded-lg rounded-tr-none bg-[#005c4b] px-2.5 py-1.5 text-white">Hi! iPhone 15 stock තියෙනවද? 📱</p>
                <p className="tf-msg w-fit max-w-[85%] rounded-lg rounded-tl-none bg-[#202c33] px-2.5 py-1.5 text-white [animation-delay:1.2s]">ඔව් ✅ Genuine + warranty එක්ක තියෙනවා</p>
                <p className="tf-msg w-fit max-w-[85%] rounded-lg rounded-tl-none bg-[#202c33] px-2.5 py-1.5 text-white [animation-delay:2.2s]">🚚 Islandwide delivery · Cash on delivery</p>
                <p className="tf-msg ml-auto w-fit rounded-lg rounded-tr-none bg-[#005c4b] px-2.5 py-1.5 text-white [animation-delay:3.2s]">Super! Order කරනවා 🙌</p>
              </div>
              <a href={wa} target="_blank" rel="noreferrer" className="tf-pulse mt-1 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-[13px] font-bold text-white"><WhatsAppIcon className="h-4 w-4" /> Chat with us</a>
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="relative h-11 w-40 rounded-lg bg-white"><Image src="/images/logo-horizontal.png" alt="TONDEL.LK" fill className="object-contain p-1.5" /></div>
                <p className="mt-4 text-sm text-slate-400">Got any Queries? Call Us! · ඕනෑම ප්‍රශ්නයකට අමතන්න</p>
                <a href={`tel:${tel}`} className="tf-shine mt-1 inline-block bg-gradient-to-r from-white via-rose-300 to-white bg-[length:200%_100%] bg-clip-text text-[30px] font-extrabold tracking-tight text-transparent sm:text-[38px]">{siteConfig.displayPhone}</a>
                <p className="text-xs text-slate-500">Wholesale: {siteConfig.secondaryPhone}</p>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-[10px] text-slate-400 sm:w-[320px]">
                {contacts.map(([Icon, l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-2xl bg-white/5 py-3 ring-1 ring-white/5 transition hover:-translate-y-1 hover:bg-[#8e1f3e]/40"><Icon className="mx-auto mb-1 h-5 w-5 text-rose-300" />{l}</a>)}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-4">
              {perks.map(([Icon, en, si], i) => (
                <div key={en} className="tf-rise flex items-center gap-2.5 rounded-2xl bg-white/[.04] p-3 ring-1 ring-white/5" style={{ animationDelay: `${i * 0.12}s` }}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#8e1f3e]/30 text-rose-300"><Icon className="h-[18px] w-[18px]" /></span>
                  <span className="min-w-0"><b className="block text-[12px] font-semibold leading-4 text-white">{en}</b><span className="text-[10.5px] leading-4 text-slate-400">{si}</span></span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-x-6 sm:grid-cols-3">
              {columns.map((c) => (
                <div key={c.title} className="border-b border-white/10 sm:border-0">
                  <button type="button" onClick={() => setOpenCol(openCol === c.title ? null : c.title)} aria-expanded={openCol === c.title} className="flex w-full items-center justify-between py-3.5 text-left text-[15px] font-bold text-white sm:pointer-events-none sm:mb-3 sm:py-0">{c.title}<ChevronDown className={`h-4 w-4 transition sm:hidden ${openCol === c.title ? "rotate-180" : ""}`} /></button>
                  <ul className={`space-y-2.5 pb-4 sm:block sm:pb-0 ${openCol === c.title ? "block" : "hidden"}`}>{c.links.map(([label, href]) => <li key={label}><Link href={href} className="text-[13px] text-slate-400 transition hover:pl-1 hover:text-white">{label}</Link></li>)}</ul>
                </div>
              ))}
            </div>

            <form onSubmit={subscribe} className="mt-6 rounded-2xl bg-gradient-to-r from-[#3d0c1a] to-[#8e1f3e] p-4">
              <p className="text-sm font-bold text-white">Get phone deals first · දීමනා මුලින්ම දැනගන්න</p>
              <div className="relative mt-2.5">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="h-11 w-full rounded-full border-0 bg-white/95 pl-4 pr-12 text-sm text-slate-900 outline-none" />
                <button aria-label="Subscribe" className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-[#111214] text-white"><Send className="h-4 w-4" /></button>
              </div>
              {done && <p className="mt-2 text-xs text-emerald-300">Thanks! Please send the WhatsApp message to confirm.</p>}
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 bg-[#0a0a0c] px-4 pb-24 pt-4 sm:px-7 md:pb-4">
        <div className="mx-auto flex max-w-[1384px] flex-col items-center gap-3 md:flex-row md:justify-between">
          <div className="flex flex-wrap justify-center gap-1.5">{payments.map((p) => <span key={p} className="grid h-6 w-11 place-items-center rounded bg-white px-1"><Image src={`/images/payment-icons/${p}.png`} alt={p} width={70} height={36} className="h-4 w-full object-contain" /></span>)}</div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white"><Instagram className="h-4 w-4" /></a>
            © {new Date().getFullYear()} TONDEL.LK · Smart Choices, Smarter Living
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tfMarquee{to{transform:translateX(-50%)}}
        @keyframes tfWave{0%,100%{transform:translateX(0)}50%{transform:translateX(-40px)}}
        @keyframes tfFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-14px) rotate(6deg)}}
        @keyframes tfPhone{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes tfMsg{0%{opacity:0;transform:translateY(8px) scale(.96)}100%{opacity:1;transform:none}}
        @keyframes tfPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}70%{box-shadow:0 0 0 12px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}
        @keyframes tfShine{to{background-position:-200% 0}}
        @keyframes tfRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .tf-marquee{animation:tfMarquee 28s linear infinite}
        .tf-wave{animation:tfWave 6s ease-in-out infinite}
        .tf-float{animation:tfFloat 7s ease-in-out infinite}
        .tf-phone{animation:tfPhone 5s ease-in-out infinite}
        .tf-msg{opacity:0}.tf-in .tf-msg{animation:tfMsg .5s ease forwards}
        .tf-pulse{animation:tfPulse 2s infinite}
        .tf-shine{animation:tfShine 4s linear infinite}
        .tf-rise{animation:tfRise .6s ease both}
        @media (prefers-reduced-motion: reduce){.tf *{animation:none!important;opacity:1!important}}
      `}</style>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronRight, Heart, Menu, Phone, Search, ShoppingBasket, UserRound, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { storeMainLinks, storeNavCategories } from "@/data/store-nav";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { siteConfig } from "@/data/site-config";
import { formatPrice } from "@/lib/utils";

export function Navbar() {
  const router = useRouter();
  const { totalCount, subtotal, setIsCartDrawerOpen } = useCart();
  const { totalCount: wishlistCount } = useWishlist();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"menu" | "cats">("cats");
  const [exp, setExp] = useState<string | null>(null);
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) { router.push(`/search?q=${encodeURIComponent(query.trim())}`); setOpen(false); }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(15,23,42,.08)]">
      <div className="mx-auto relative flex h-[60px] max-w-[1440px] md:h-[78px] items-center gap-4 px-4 sm:px-7 lg:gap-8">
        <button onClick={() => setOpen(true)} className="-ml-1 grid h-10 w-10 place-items-center text-slate-800 lg:hidden" aria-label="Open menu"><Menu className="h-6 w-6" /></button>
        <Link href="/?mode=retail" className="relative h-10 w-32 shrink-0 max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2 sm:w-44 md:h-11"><Image src="/images/logo-horizontal.png" alt="TONDEL.LK" fill priority className="object-contain object-left" /></Link>
        <form onSubmit={submit} className="relative hidden flex-1 md:block">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for products" className="h-[46px] w-full rounded-full border-2 border-slate-200 bg-white pl-5 pr-14 text-sm text-slate-900 outline-none transition focus:border-blue-700" />
          <button aria-label="Search" className="absolute right-1 top-1 grid h-[38px] w-[38px] place-items-center rounded-full bg-blue-700 text-white hover:bg-blue-800"><Search className="h-[18px] w-[18px]" /></button>
        </form>
        <div className="ml-auto flex items-center gap-1 sm:gap-4">
          <a href="/?account=1" className="hidden items-center gap-2 text-[13px] font-semibold text-slate-800 hover:text-blue-700 lg:flex"><UserRound className="h-6 w-6" strokeWidth={1.5} /><span className="leading-4">Sign in<span className="block text-[11px] font-normal text-slate-500">Create an Account</span></span></a>
          <a href="/?account=1" aria-label="My account" className="grid h-10 w-10 place-items-center text-slate-800 md:hidden"><UserRound className="h-6 w-6" strokeWidth={1.5} /></a>
          <Link href="/wishlist" className="relative max-md:hidden grid h-10 w-10 place-items-center text-slate-800 hover:text-blue-700" aria-label="Wishlist"><Heart className="h-6 w-6" strokeWidth={1.5} /><b className="absolute right-0 top-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-blue-700 px-1 text-[10px] text-white">{wishlistCount}</b></Link>
          <button onClick={() => setIsCartDrawerOpen(true)} className="flex items-center gap-2.5 max-md:hidden text-left text-slate-800 hover:text-blue-700" aria-label="Open cart">
            <span className="relative grid h-10 w-10 place-items-center"><ShoppingBasket className="h-6 w-6" strokeWidth={1.5} /><b className="absolute right-0 top-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-blue-700 px-1 text-[10px] text-white">{totalCount}</b></span>
            <span className="hidden text-[11px] leading-4 text-slate-500 sm:block">{totalCount} items<b className="block text-[13px] font-bold text-slate-900">{formatPrice(subtotal || 0, "LKR")}</b></span>
          </button>
        </div>
      </div>

      <div className="bg-[#fbf1f3] text-white md:border-t md:border-slate-100 md:bg-blue-700">
        <div className="mx-auto hidden h-12 max-w-[1440px] items-center px-7 lg:flex">
          <div className="group relative h-full w-[260px] shrink-0">
            <button className="flex h-full w-full items-center gap-3 bg-blue-900 px-5 text-sm font-bold"><Menu className="h-5 w-5" /> All Categories <ChevronDown className="ml-auto h-4 w-4" /></button>
            <div className="invisible absolute left-0 top-full z-50 w-full border border-t-0 border-slate-200 bg-white py-2 text-slate-800 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
              {storeNavCategories.map((c) => (
                <div key={c.label} className="group/item relative">
                  <Link href={c.href} className="flex items-center gap-3 px-5 py-2.5 text-[13px] hover:bg-slate-50 hover:text-blue-700"><CategoryIcon name={c.icon} className="h-[18px] w-[18px] text-slate-500" />{c.label}{c.children && <ChevronRight className="ml-auto h-3.5 w-3.5" />}</Link>
                  {c.children && <div className="invisible absolute left-full top-0 w-56 border border-slate-200 bg-white py-2 opacity-0 shadow-xl transition group-hover/item:visible group-hover/item:opacity-100">{c.children.map((s) => <Link key={s.label} href={s.href} className="block px-5 py-2 text-[13px] hover:bg-slate-50 hover:text-blue-700">{s.label}</Link>)}</div>}
                </div>
              ))}
            </div>
          </div>
          <nav className="ml-7 flex items-center gap-7">{storeMainLinks.map(([label, href]) => <a key={label} href={href} className="text-[13px] font-semibold uppercase tracking-wide text-white/95 hover:text-white">{label}</a>)}</nav>
          <a href={`tel:${siteConfig.displayPhone.replace(/\s/g, "")}`} className="ml-auto flex items-center gap-2 text-[13px] font-semibold"><Phone className="h-4 w-4" /> Hotline: {siteConfig.displayPhone}</a>
        </div>
        <form onSubmit={submit} className="relative px-3 pb-3 pt-1 md:hidden">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for products" className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-900 outline-none focus:border-[#8e1f3e]" />
          <button aria-label="Search" className="absolute right-[18px] top-[10px] grid h-8 w-8 place-items-center rounded-full bg-[#8e1f3e] text-white"><Search className="h-4 w-4" /></button>
        </form>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-[300px] overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-4"><Image src="/images/logo-horizontal.png" alt="TONDEL.LK" width={130} height={36} className="h-9 w-auto" /><button onClick={() => setOpen(false)} aria-label="Close"><X /></button></div>
            <div className="grid grid-cols-2 border-b text-[13px] font-bold uppercase">
              <button onClick={() => setTab("cats")} className={`py-3 ${tab === "cats" ? "border-b-2 border-[#8e1f3e] text-[#8e1f3e]" : "text-slate-500"}`}>Categories</button>
              <button onClick={() => setTab("menu")} className={`py-3 ${tab === "menu" ? "border-b-2 border-[#8e1f3e] text-[#8e1f3e]" : "text-slate-500"}`}>Menu</button>
            </div>
            {tab === "menu"
              ? <nav>{storeMainLinks.map(([label, href]) => <a key={label} onClick={() => setOpen(false)} href={href} className="block border-b border-slate-100 px-5 py-3.5 text-sm font-semibold text-slate-800">{label}</a>)}<a href="/?account=1" className="block border-b border-slate-100 px-5 py-3.5 text-sm font-semibold text-slate-800">Login / Register</a></nav>
              : <nav>{storeNavCategories.map((c) => (
                  <div key={c.label} className="border-b border-slate-100">
                    <div className="flex items-stretch">
                      <Link onClick={() => setOpen(false)} href={c.href} className={`flex flex-1 items-center gap-3 px-5 py-3.5 text-sm ${exp === c.label ? "font-semibold text-[#8e1f3e]" : "text-slate-800"}`}><CategoryIcon name={c.icon} className="h-[18px] w-[18px] text-slate-500" />{c.label}</Link>
                      {c.children && <button aria-label={`Show ${c.label} sub categories`} aria-expanded={exp === c.label} onClick={() => setExp(exp === c.label ? null : c.label)} className={`grid w-12 place-items-center transition ${exp === c.label ? "bg-[#8e1f3e] text-white" : "bg-slate-50 text-slate-600"}`}><ChevronDown className={`h-4 w-4 transition-transform ${exp === c.label ? "rotate-180" : ""}`} /></button>}
                    </div>
                    {c.children && exp === c.label && <div className="bg-slate-50 py-1">{c.children.map((sc) => <Link key={sc.label} onClick={() => setOpen(false)} href={sc.href} className="block py-2.5 pl-14 pr-5 text-[13px] text-slate-600 hover:text-[#8e1f3e]">{sc.label}</Link>)}</div>}
                  </div>
                ))}</nav>}
          </aside>
        </div>
      )}
    </header>
  );
}

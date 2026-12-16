"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Eye, Heart, ShoppingBasket, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { generateProductWhatsAppUrl } from "@/lib/whatsapp";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export function ProductCard({ product, className = "" }: { product: Product; theme?: "dark" | "light"; index?: number; className?: string }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [added, setAdded] = useState(false);
  const discount = product.price && product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : null;
  const soldOut = product.availability === "Out of Stock";
  const hasVariants = product.variants.length > 1;
  const add = () => { addToCart(product.id, product.variants[0]?.id); setAdded(true); window.setTimeout(() => setAdded(false), 1400); };
  const wished = isInWishlist(product.id);

  return (
    <article className={`group relative flex h-full flex-col bg-white p-3 transition hover:z-10 hover:shadow-[0_0_14px_rgba(0,0,0,.12)] sm:p-4 ${className}`}>
      <div className="relative">
        <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden">
          <Image src={product.images[0] || "/images/products/placeholder.jpg"} alt={product.name} fill className="object-contain transition duration-500 group-hover:scale-105" sizes="(max-width: 640px) 45vw, 240px" />
        </Link>
        <div className="absolute left-0 top-0 flex flex-col gap-1">
          {discount && discount > 0 ? <span className="rounded-full bg-[#8e1f3e] px-2.5 py-1 text-[11px] font-bold text-white">-{discount}%</span> : null}
          {product.newArrival && <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white">New</span>}
          {soldOut && <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-white">Sold out</span>}
        </div>
        <div className="absolute right-0 top-0 flex flex-col gap-1.5 transition lg:translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
          <button onClick={() => toggleWishlist(product.id)} aria-label="Add to wishlist" title="Add to wishlist" className={`grid h-9 w-9 place-items-center rounded-full bg-white shadow-md transition hover:bg-blue-700 hover:text-white ${wished ? "text-rose-600" : "text-slate-700"}`}><Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} /></button>
          <Link href={`/product/${product.slug}`} aria-label="Quick view" title="Quick view" className="grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-blue-700 hover:text-white"><Eye className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-10 text-[14px] font-medium leading-5 text-slate-800 hover:text-blue-700">{product.name}</Link>
        <span className="mt-1 text-[12px] capitalize text-slate-400">{product.brand.replace("-", " / ")}</span>
        <div className="mt-1 flex gap-0.5 text-amber-400" aria-label="Rated 5.00 out of 5">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3 w-3 fill-current" />)}</div>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          {product.compareAtPrice && <del className="text-[13px] text-slate-400">{formatPrice(product.compareAtPrice, product.currency)}</del>}
          <ins className="text-[15px] font-bold text-blue-700 no-underline">{formatPrice(product.price, product.currency)}</ins>
        </div>
        {product.price ? <p className="mt-1 text-[11px] text-slate-500">Cash on delivery &amp; bank transfer available</p> : null}
        <div className="mt-auto flex gap-2 pt-3">
          {hasVariants
            ? <Link href={`/product/${product.slug}`} className="flex h-10 flex-1 items-center justify-center rounded-full bg-blue-700 text-[12px] font-bold uppercase text-white hover:bg-blue-800">Select options</Link>
            : <button disabled={soldOut} onClick={add} className={`flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-[12px] font-bold uppercase text-white transition disabled:bg-slate-300 ${added ? "bg-emerald-600" : "bg-blue-700 hover:bg-blue-800"}`}>{added ? <><Check className="h-4 w-4" /> Added</> : <><ShoppingBasket className="h-4 w-4" /> Add to basket</>}</button>}
          <a href={generateProductWhatsAppUrl(product, product.variants[0], 1)} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-white hover:bg-[#20bd5a]"><WhatsAppIcon className="h-5 w-5" /></a>
        </div>
      </div>
    </article>
  );
}

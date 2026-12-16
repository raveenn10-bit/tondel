"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Heart, ShoppingCart } from "lucide-react";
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
  const wished = isInWishlist(product.id);
  const add = () => { addToCart(product.id, product.variants[0]?.id); setAdded(true); window.setTimeout(() => setAdded(false), 1400); };
  const iconBtn = "grid h-8 w-8 place-items-center rounded-full bg-white/90 text-slate-600 transition hover:text-[#8e1f3e]";

  return (
    <article className={`group relative flex h-full flex-col rounded-xl bg-white p-2.5 transition hover:shadow-[0_6px_22px_rgba(0,0,0,.09)] sm:p-3.5 ${className}`}>
      <div className="relative">
        <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden rounded-lg">
          <Image src={product.images[0] || "/images/products/placeholder.jpg"} alt={product.name} fill className="object-contain transition duration-500 group-hover:scale-105" sizes="(max-width: 640px) 46vw, 240px" />
        </Link>
        <div className="absolute left-0 top-0 flex flex-col items-start gap-1">
          {discount && discount > 0 ? <span className="rounded-md bg-[#8e1f3e] px-2 py-0.5 text-[11px] font-semibold text-white">-{discount}%</span> : null}
          {product.newArrival && <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">New</span>}
          {soldOut && <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">Sold out</span>}
        </div>
        <div className="absolute right-0 top-0 flex flex-col gap-0.5">
          {hasVariants
            ? <Link href={`/product/${product.slug}`} aria-label="Select options" className={iconBtn}><ShoppingCart className="h-4 w-4" strokeWidth={1.7} /></Link>
            : <button onClick={add} disabled={soldOut} aria-label="Add to cart" className={`${iconBtn} ${added ? "!text-emerald-600" : ""}`}>{added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" strokeWidth={1.7} />}</button>}
          <button onClick={() => toggleWishlist(product.id)} aria-label="Add to wishlist" className={`${iconBtn} ${wished ? "!text-rose-600" : ""}`}><Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} strokeWidth={1.7} /></button>
        </div>
      </div>
      <div className="mt-2.5 flex flex-1 flex-col">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 text-[13px] font-semibold leading-[18px] text-slate-900 hover:text-[#8e1f3e] sm:text-[14px] sm:leading-5">{product.name}</Link>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
          {product.compareAtPrice && <del className="text-[11px] text-slate-400 sm:text-[12px]">{formatPrice(product.compareAtPrice, product.currency)}</del>}
          <ins className="text-[14px] font-semibold text-[#8e1f3e] no-underline sm:text-[15px]">{formatPrice(product.price, product.currency)}</ins>
        </div>
        <div className="mt-auto pt-2.5">
          <div className="rounded-lg bg-slate-100 px-2 py-1.5 text-center text-[10.5px] leading-4 text-slate-500 sm:text-[11px]">
            Cash on delivery available
            <a href={generateProductWhatsAppUrl(product, product.variants[0], 1)} target="_blank" rel="noreferrer" className="mt-0.5 flex items-center justify-center gap-1 font-semibold text-[#1aa851]"><WhatsAppIcon className="h-3.5 w-3.5" /> Order on WhatsApp</a>
          </div>
        </div>
      </div>
    </article>
  );
}

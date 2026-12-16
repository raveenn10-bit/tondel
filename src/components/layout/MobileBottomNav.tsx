"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronUp, Heart, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export function MobileBottomNav() {
  const { totalCount: cartCount, setIsCartDrawerOpen } = useCart();
  const { totalCount: wishCount } = useWishlist();
  const [top, setTop] = useState(false);
  useEffect(() => {
    const on = () => setTop(window.scrollY > 600);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const badge = (n: number) => <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#8e1f3e] px-1 text-[9px] font-bold text-white">{n}</span>;

  return (
    <>
      <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed bottom-[72px] right-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition md:bottom-6 md:right-24 ${top ? "opacity-100" : "pointer-events-none opacity-0"}`}><ChevronUp className="h-5 w-5" /></button>
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Quick links">
        <div className="mx-auto flex h-[56px] max-w-sm items-center justify-around">
          <Link href="/wishlist" className="flex flex-col items-center text-[11px] font-medium text-slate-700"><span className="relative"><Heart className="h-[22px] w-[22px]" strokeWidth={1.6} />{badge(wishCount)}</span>Wishlist</Link>
          <button onClick={() => setIsCartDrawerOpen(true)} aria-label="Open cart" className="flex flex-col items-center text-[11px] font-medium text-slate-700"><span className="relative"><ShoppingCart className="h-[22px] w-[22px]" strokeWidth={1.6} />{badge(cartCount)}</span>Cart</button>
        </div>
      </nav>
    </>
  );
}

import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { brands, getBrandBySlug } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ChevronRight, ShieldCheck, ShoppingBag } from "lucide-react";

interface BrandPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return brands.map((b) => ({
    slug: b.slug,
  }));
}

export function generateMetadata({ params }: BrandPageProps): Metadata {
  const brand = getBrandBySlug(params.slug);
  if (!brand) {
    return {
      title: "Brand Not Found",
    };
  }

  return {
    title: `${brand.name} Products | TONDEL Sri Lanka`,
    description: brand.description || `Explore genuine ${brand.name} devices and accessories in Sri Lanka with verified seller warranty.`,
  };
}

export default function BrandPage({ params }: BrandPageProps) {
  const brand = getBrandBySlug(params.slug);
  if (!brand) {
    notFound();
  }

  const brandProducts = getProductsByBrand(params.slug);

  return (
    <div className="min-h-screen bg-[#f5f5f7] px-3 py-6 sm:px-7 sm:py-10">
      <div className="mx-auto max-w-[1384px] space-y-6">
        <nav className="flex items-center gap-1.5 text-[12px] text-slate-500">
          <Link href="/" className="hover:text-[#8e1f3e]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop" className="hover:text-[#8e1f3e]">Brands</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-slate-800">{brand.name}</span>
        </nav>

        <div className="flex flex-col items-center gap-5 overflow-hidden rounded-2xl border-t-4 border-[#8e1f3e] bg-white p-6 text-center shadow-sm sm:flex-row sm:p-10 sm:text-left">
          <div className="relative grid h-28 w-44 shrink-0 place-items-center rounded-xl bg-[#f1f1f3] p-5">
            {brand.logo ? <Image src={brand.logo} alt={brand.name} fill className="object-contain p-5" sizes="176px" /> : <span className="text-3xl font-black text-[#8e1f3e]">{brand.name[0]}</span>}
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-emerald-600"><ShieldCheck className="h-4 w-4" /> Genuine products · ඔරිජිනල් භාණ්ඩ</span>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{brand.name}</h1>
            <p className="max-w-xl text-sm text-slate-600">{brand.description}</p>
            <p className="text-[13px] font-semibold text-[#8e1f3e]">{brand.name} භාණ්ඩ TONDEL.LK වෙතින් – දිවයින පුරා ඩිලිවරි</p>
          </div>
        </div>

        {brandProducts.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-12 text-center">
            <ShoppingBag className="h-10 w-10 text-[#8e1f3e]" />
            <h3 className="text-lg font-bold text-slate-900">Coming soon · ළඟදීම බලාපොරොත්තු වන්න</h3>
            <p className="text-sm text-slate-500">Ask us on WhatsApp for {brand.name} stock and prices.</p>
            <Link href="/shop" className="rounded-lg bg-[#8e1f3e] px-5 py-2.5 text-xs font-semibold uppercase text-white">Browse All Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {brandProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}

        <div className="rounded-2xl bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-center text-lg font-bold text-slate-900">Other Brands · අනෙකුත් බ්‍රෑන්ඩ්</h2>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-11">
            {brands.filter((b) => b.slug !== brand.slug && b.logo).map((b) => (
              <Link key={b.slug} href={`/brand/${b.slug}`} title={b.name} className="relative grid h-16 place-items-center rounded-lg bg-[#f1f1f3] opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image src={b.logo as string} alt={b.name} fill className="object-contain p-4" sizes="120px" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

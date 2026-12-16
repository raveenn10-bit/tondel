import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";

export function SectionTitle({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4 border-b border-slate-200">
      <h2 className="-mb-px border-b-2 border-[#8e1f3e] pb-3 text-lg font-bold text-slate-900 sm:text-[22px]">{title}</h2>
      {href && <Link href={href} className="flex items-center gap-1 pb-3 text-[13px] font-semibold text-slate-500 hover:text-blue-700">View All <ChevronRight className="h-4 w-4" /></Link>}
    </div>
  );
}

export function ProductSection({ title, viewAllLink, products, limit = 10, className = "" }: { title: string; subtitle?: string; badge?: string; viewAllLink?: string; products: Product[]; limit?: number; theme?: "dark" | "light"; columns?: 3 | 4; className?: string }) {
  if (!products.length) return null;
  return (
    <section className={`px-4 py-6 sm:px-7 ${className}`}>
      <div className="mx-auto max-w-[1384px]">
        <SectionTitle title={title} href={viewAllLink} />
        <div className="grid grid-cols-2 overflow-hidden rounded-md border-l border-t border-slate-200 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.slice(0, limit).map((product) => <ProductCard key={product.id} product={product} className="border-b border-r border-slate-200" />)}
        </div>
      </div>
    </section>
  );
}

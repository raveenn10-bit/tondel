import Link from "next/link";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";

export function SectionTitle({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-5 text-center sm:mb-7">
      <h2 className="text-[22px] font-bold tracking-tight text-slate-900 sm:text-[28px]">{title}</h2>
      <span className="mx-auto mt-2 block h-[3px] w-10 rounded-full bg-[#8e1f3e]" />
      {href && <Link href={href} className="mt-2 inline-block text-[12px] font-medium text-slate-500 hover:text-[#8e1f3e]">View all →</Link>}
    </div>
  );
}

export function ProductSection({ title, viewAllLink, products, limit = 10, framed = false, className = "" }: { title: string; subtitle?: string; badge?: string; viewAllLink?: string; products: Product[]; limit?: number; framed?: boolean; theme?: "dark" | "light"; columns?: 3 | 4; className?: string }) {
  if (!products.length) return null;
  return (
    <section className={`bg-[#f5f5f7] px-3 py-7 sm:px-7 sm:py-10 ${className}`}>
      <div className={`mx-auto max-w-[1384px] ${framed ? "rounded-2xl border-2 border-[#8e1f3e] bg-white/40 p-3 sm:p-6" : ""}`}>
        <SectionTitle title={title} href={viewAllLink} />
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products.slice(0, limit).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}

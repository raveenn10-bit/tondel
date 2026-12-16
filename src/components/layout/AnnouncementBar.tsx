import Link from "next/link";
import { MapPin, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export function AnnouncementBar() {
  return (
    <div className="border-b border-slate-200 bg-[#f3f4f6] text-[12px] text-slate-600">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7">
        <span className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-blue-700" /> Islandwide Delivery</span>
        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-1.5 md:flex"><MapPin className="h-3.5 w-3.5 text-blue-700" /> {siteConfig.city}, Sri Lanka</span>
          <Link href="/contact" className="flex items-center gap-1.5 hover:text-blue-700"><Phone className="h-3.5 w-3.5 text-blue-700" /> Contact Us: <b className="font-semibold text-slate-800">{siteConfig.displayPhone}</b></Link>
        </div>
      </div>
    </div>
  );
}

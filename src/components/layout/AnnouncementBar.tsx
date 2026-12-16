import Link from "next/link";
import { MapPin, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export function AnnouncementBar() {
  return (
    <div className="hidden md:block bg-[#4a1020] bg-[url(/images/textures/maroon.webp)] bg-cover bg-center text-[12px] text-rose-50/90">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7">
        <span className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-rose-300" /> Islandwide Delivery</span>
        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-1.5 md:flex"><MapPin className="h-3.5 w-3.5 text-rose-300" /> {siteConfig.city}, Sri Lanka</span>
          <Link href="/contact" className="flex items-center gap-1.5 hover:text-rose-300"><Phone className="h-3.5 w-3.5 text-rose-300" /> Contact Us: <b className="font-semibold text-white">{siteConfig.displayPhone}</b></Link>
        </div>
      </div>
    </div>
  );
}

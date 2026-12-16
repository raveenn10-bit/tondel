export type StoreNavCategory = { label: string; href: string; icon: string; children?: { label: string; href: string }[] };

export const storeNavCategories: StoreNavCategory[] = [
  { label: "Smartphones", href: "/category/smartphones", icon: "Smartphone", children: [{ label: "Apple iPhone", href: "/brand/apple" }, { label: "Xiaomi / Redmi", href: "/brand/xiaomi-redmi" }, { label: "Samsung", href: "/brand/samsung" }, { label: "Infinix", href: "/brand/infinix" }] },
  { label: "Laptops", href: "/category/laptops", icon: "Laptop" },
  { label: "Smart Watches & Wearables", href: "/category/smart-watches", icon: "Watch" },
  { label: "Earbuds & Headphones", href: "/category/audio", icon: "Headphones" },
  { label: "Bluetooth Speakers", href: "/category/speakers", icon: "Speaker" },
  { label: "Chargers & Cables", href: "/category/chargers-cables", icon: "Cable" },
  { label: "Computer Accessories", href: "/category/computer-accessories", icon: "Mouse" },
  { label: "Home Appliances", href: "/category/home-appliances", icon: "Refrigerator" },
  { label: "Cameras & Drones", href: "/catalogue#dji-drones", icon: "Camera" },
  { label: "CCTV & Security", href: "/catalogue#cctv-security", icon: "Cctv" },
  { label: "Printers & Scanners", href: "/catalogue#printers-scanners", icon: "Printer" },
  { label: "Special Offers", href: "/offers", icon: "BadgePercent" },
];

export const storeMainLinks: [string, string][] = [
  ["Home", "/?mode=retail"],
  ["Shop All", "/shop"],
  ["Today's Offers", "/offers"],
  ["Wholesale", "/?mode=wholesale"],
  ["After Sales Service", "/returns"],
  ["Our Contacts", "/contact"],
];

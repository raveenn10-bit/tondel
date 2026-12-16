export type StoreNavCategory = { label: string; href: string; icon: string; children?: { label: string; href: string }[] };

const q = (term: string) => `/search?q=${encodeURIComponent(term)}`;
const subs = (items: [string, string?][]) => items.map(([label, href]) => ({ label, href: href || q(label) }));

export const storeNavCategories: StoreNavCategory[] = [
  { label: "Smartphones", href: "/category/smartphones", icon: "Smartphone", children: subs([["Apple iPhone", "/brand/apple"], ["Samsung Galaxy", "/brand/samsung"], ["Xiaomi / Redmi", "/brand/xiaomi-redmi"], ["Infinix", "/brand/infinix"], ["Used Phones", "/?mode=retail#tondel-inquiry"]]) },
  { label: "Mobile Accessories", href: "/category/chargers-cables", icon: "Cable", children: subs([["Chargers"], ["Data Cables", q("cable")], ["Power Banks", q("power bank")], ["Phone Cases", q("case")], ["Tempered Glass", q("screen protector")], ["Car Accessories", q("car")]]) },
  { label: "Laptops", href: "/category/laptops", icon: "Laptop", children: subs([["MacBook", q("macbook")], ["HP", "/brand/hp"], ["Acer", "/brand/acer"], ["MSI Gaming", "/brand/msi"], ["Toshiba / Dynabook", "/brand/toshiba"]]) },
  { label: "Smart Watches & Wearables", href: "/category/smart-watches", icon: "Watch", children: subs([["Apple Watch", q("apple watch")], ["Smart Bands", q("band")], ["Calling Smartwatches", q("smartwatch")]]) },
  { label: "Earbuds & Headphones", href: "/category/audio", icon: "Headphones", children: subs([["True Wireless Earbuds", q("earbuds")], ["Over-Ear Headphones", q("headphones")], ["Neckbands", q("neckband")]]) },
  { label: "Bluetooth Speakers", href: "/category/speakers", icon: "Speaker", children: subs([["Party Speakers", q("party speaker")], ["Portable Speakers", q("speaker")]]) },
  { label: "Computer Accessories", href: "/category/computer-accessories", icon: "Mouse", children: subs([["Mouse", q("mouse")], ["Keyboards", q("keyboard")], ["Storage Devices", q("storage")], ["Networking", "/catalogue#networking"]]) },
  { label: "Home Appliances", href: "/category/home-appliances", icon: "Refrigerator", children: subs([["Air Fryers", q("air fryer")], ["Rice Cookers", q("rice cooker")], ["Blenders", q("blender")], ["Kettles", q("kettle")], ["Midea", "/brand/midea"]]) },
  { label: "Cameras & Drones", href: "/catalogue#dji-drones", icon: "Camera", children: subs([["DJI Drones", "/catalogue#dji-drones"], ["Action Cameras", "/catalogue#action-cameras"], ["Gimbals", q("gimbal")]]) },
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

import { StorefrontV2 } from "@/components/home/StorefrontV2";
import { ProductSection } from "@/components/home/ProductSection";
import { CategoryBanners, ChinaToSriLanka, HeroArea, PromoBanner, PromoCards, OurBrands, TrendingCategories, TrustBadges, WhyChoose, WideBanner } from "@/components/home/StoreHome";
import { getAllProducts, getFeaturedProducts, getNewArrivals, getProductsByCategory, getSpecialOffers, getTrendingProducts } from "@/data/products";

export default function HomePage() {
  const all = getAllProducts();
  const offers = getSpecialOffers();
  const hot = getTrendingProducts();
  const popular = getFeaturedProducts();
  const audio = [...getProductsByCategory("audio"), ...getProductsByCategory("speakers")];
  return (
    <StorefrontV2>
      <div className="min-h-screen bg-white pb-6">
        <HeroArea />
        <TrustBadges />
        <TrendingCategories />
        <WideBanner src="/images/banners/tondel-38-off-strip.webp" alt="TONDEL selected mobile, laptop and gadget deals up to 38 percent off" href="/offers" left="Your next device" title="Up to 38% OFF" si="තෝරාගත් භාණ්ඩවලට 38% දක්වා වට්ටම්" />
        <ProductSection title="The Best Offers" viewAllLink="/offers" products={offers.length ? offers : all.filter((p) => p.compareAtPrice)} />
        <PromoCards />
        <ProductSection title="New Arrivals" viewAllLink="/shop" products={getNewArrivals()} />
        <PromoBanner index={0} />
        <ProductSection framed title="Hot Deals of the Week" viewAllLink="/offers" products={hot.length ? hot : popular} />
        <CategoryBanners />
        <ChinaToSriLanka />
        <ProductSection title="Smartphones" viewAllLink="/category/smartphones" products={getProductsByCategory("smartphones")} />
        <PromoBanner index={2} />
        <ProductSection title="Laptops" viewAllLink="/category/laptops" products={getProductsByCategory("laptops")} />
        <OurBrands />
        <ProductSection title="Most Popular Products" viewAllLink="/shop" products={popular} />
        <PromoBanner index={1} />
        <ProductSection title="Earbuds, Headphones & Speakers" viewAllLink="/category/audio" products={audio} />
        <ProductSection title="Smart Watches & Wearables" viewAllLink="/category/smart-watches" products={getProductsByCategory("smart-watches")} />
        <ProductSection title="Home Appliances" viewAllLink="/category/home-appliances" products={getProductsByCategory("home-appliances")} />
        <WhyChoose />
      </div>
    </StorefrontV2>
  );
}

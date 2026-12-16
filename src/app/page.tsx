import { StorefrontV2 } from "@/components/home/StorefrontV2";
import { ProductSection } from "@/components/home/ProductSection";
import { CategoryBanners, HeroArea, HeroPromos, OurBrands, TrendingCategories, TrustBadges, WhyChoose, WideBanner } from "@/components/home/StoreHome";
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
        <HeroPromos />
        <TrustBadges />
        <TrendingCategories />
        <WideBanner src="/images/banners/tondel-38-off-strip.webp" alt="TONDEL selected mobile, laptop and gadget deals up to 38 percent off" href="/offers" />
        <ProductSection title="The Best Offers" viewAllLink="/offers" products={offers.length ? offers : all.filter((p) => p.compareAtPrice)} />
        <WideBanner src="/images/banners/tondel-promo-categories.webp" alt="TONDEL mega discounts, products below 10,000 rupees, products below 50,000 rupees and new arrivals" href="/shop" />
        <ProductSection title="New Arrivals" viewAllLink="/shop" products={getNewArrivals()} />
        <ProductSection framed title="Hot Deals of the Week" viewAllLink="/offers" products={hot.length ? hot : popular} />
        <CategoryBanners />
        <ProductSection title="Smartphones" viewAllLink="/category/smartphones" products={getProductsByCategory("smartphones")} />
        <ProductSection title="Laptops" viewAllLink="/category/laptops" products={getProductsByCategory("laptops")} />
        <OurBrands />
        <ProductSection title="Most Popular Products" viewAllLink="/shop" products={popular} />
        <ProductSection title="Earbuds, Headphones & Speakers" viewAllLink="/category/audio" products={audio} />
        <ProductSection title="Smart Watches & Wearables" viewAllLink="/category/smart-watches" products={getProductsByCategory("smart-watches")} />
        <ProductSection title="Home Appliances" viewAllLink="/category/home-appliances" products={getProductsByCategory("home-appliances")} />
        <WhyChoose />
      </div>
    </StorefrontV2>
  );
}

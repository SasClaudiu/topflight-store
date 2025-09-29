import { products } from "@/lib/data/products";
import { faqs } from "@/lib/data/faqs";
import BestSellersCarousel from "@/components/home/best-sellers-carousel";
import FAQSection from "@/components/home/faq-section";

export default function HomePage() {
  const bestSellers = products.filter((product) => product.isBestSeller);

  return (
    <div className="flex flex-col">
      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container px-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Welcome to TopFlight Store
            </h1>
            <p className="max-w-[600px] text-slate-500 md:text-lg">
              Discover our premium selection of electronics, wearables, and
              gaming gear. Shop the latest technology with confidence.
            </p>
          </div>
        </div>
      </section>

      <BestSellersCarousel products={bestSellers} />
      <FAQSection faqs={faqs} />
    </div>
  );
}

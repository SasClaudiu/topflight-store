import { Product } from "@/lib/types";
import ProductCard from "@/components/product/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";

type BestSellersCarouselProps = {
  products: Product[];
};

const BestSellersCarousel: React.FC<BestSellersCarouselProps> = ({
  products,
}) => {
  return (
    <section className="w-full py-8 md:py-12">
      <div className="container"></div>
      <div className="relative px-6">
        <h2 className="text-2xl font-bold tracking-tight mb-8 pl-3">
          Best Sellers
        </h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 md:-ml-6">
            {products.map((product, index) => (
              <CarouselItem
                key={product.id}
                className="pl-4 md:pl-6 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
              >
                <div className="p-3 pb-6">
                  <ProductCard product={product} priority={index < 2} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 md:left-4 h-12 w-12 rounded-full bg-white/80 border-none hover:bg-white/90 shadow-lg transition-all duration-200 cursor-pointer">
            <ChevronLeft className="h-6 w-6 text-slate-700" />
          </CarouselPrevious>
          <CarouselNext className="right-2 md:right-4 h-12 w-12 rounded-full bg-white/80 border-none hover:bg-white/90 shadow-lg transition-all duration-200 cursor-pointer">
            <ChevronRight className="h-6 w-6 text-slate-700" />
          </CarouselNext>
        </Carousel>
      </div>
    </section>
  );
};

export default BestSellersCarousel;

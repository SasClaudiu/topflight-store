"use client";

import { Product } from "@/lib/types";
import ProductCard from "./product-card";
import { Variants, motion } from "framer-motion";

type ProductsGridProps = {
  products: Product[];
};

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      ease: "easeOut",
      duration: 0.5,
    },
  },
};

const ProductsGrid: React.FC<ProductsGridProps> = ({ products }) => {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  );
};

export default ProductsGrid;

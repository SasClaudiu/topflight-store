"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Badge } from "@/components/ui/badge";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  priority = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const cart = useCart();
  const isInCart = cart.items.some((item) => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isInCart) {
      cart.addItem(product);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  const handleRemoveFromCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsRemoving(true);
    setTimeout(() => {
      cart.removeItem(product.id);
      setIsRemoving(false);
    }, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{ y: -5 }}
    >
      <Card
        className="group overflow-hidden rounded-3xl h-[32rem] flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] bg-white shadow-[0_2px_15px_-3px_rgb(0,0,0,0.07),0_10px_20px_-2px_rgb(0,0,0,0.04)]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link href={`/products/${product.id}`} className="flex-shrink-0">
          <CardContent className="p-0">
            <div className="relative h-56 overflow-hidden bg-gray-100">
              <motion.div
                initial={false}
                animate={{
                  scale: isHovered ? 1.05 : 1,
                }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority={priority}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>
              {product.isBestSeller && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="absolute left-4 top-4"
                >
                  <Badge
                    variant="secondary"
                    className="bg-yellow-500 text-white border-none"
                  >
                    Best Seller
                  </Badge>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Link>
        <CardFooter className="flex-1 flex flex-col p-6">
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="mb-2">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <Link
                  href={`/products/${product.id}`}
                  className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1"
                >
                  {product.name}
                </Link>
                <motion.span
                  className="text-lg font-bold whitespace-nowrap text-primary"
                  initial={false}
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  ${product.price.toFixed(2)}
                </motion.span>
              </div>
              <div className="min-h-0 flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {product.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <Badge variant="outline" className="text-xs">
                {product.category}
              </Badge>
            </div>
          </div>
          <div className="mt-6 h-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={isInCart ? "remove" : "add"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {isInCart ? (
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={handleRemoveFromCart}
                    disabled={isRemoving}
                  >
                    {isRemoving ? (
                      <motion.span
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="mr-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.span>
                    ) : (
                      <Trash2 className="mr-2 h-4 w-4" />
                    )}
                    Remove from Cart
                  </Button>
                ) : (
                  <Button
                    className="w-full"
                    onClick={handleAddToCart}
                    disabled={isAdded}
                  >
                    {isAdded ? (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 10,
                        }}
                      >
                        <Check className="mr-2 h-4 w-4" />
                      </motion.span>
                    ) : (
                      <ShoppingCart className="mr-2 h-4 w-4" />
                    )}
                    {isAdded ? "Added!" : "Add to Cart"}
                  </Button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProductCard;

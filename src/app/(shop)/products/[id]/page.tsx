"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import { products } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.id);
  const cart = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  if (!product) {
    notFound();
  }

  const isInCart = cart.items.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    if (!isInCart) {
      cart.addItem(product);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  const handleRemoveFromCart = () => {
    setIsRemoving(true);
    setTimeout(() => {
      cart.removeItem(product.id);
      setIsRemoving(false);
    }, 300);
  };

  return (
    <div className="container px-6 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          {product.isBestSeller && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute left-4 top-4"
            >
              <Badge variant="secondary">Best Seller</Badge>
            </motion.div>
          )}
        </Card>

        <div className="flex flex-col">
          <div className="flex-1">
            <div className="space-y-2 mb-6">
              <h1 className="text-3xl font-bold tracking-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">
                  ${product.price.toFixed(2)}
                </span>
                <Badge variant="outline">{product.category}</Badge>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="prose prose-gray max-w-none">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Key Features</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>High-quality build and materials</li>
                <li>Premium performance and reliability</li>
                <li>1-year manufacturer warranty</li>
                <li>Free shipping and returns</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={isInCart ? "remove" : "add"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {isInCart ? (
                  <Button
                    variant="destructive"
                    size="lg"
                    className="w-full"
                    onClick={handleRemoveFromCart}
                    disabled={isRemoving}
                  >
                    <motion.div
                      animate={isRemoving ? { rotate: 360 } : {}}
                      transition={{ duration: 0.3 }}
                      className="flex items-center"
                    >
                      <Trash2 className="mr-2 h-5 w-5" />
                      Remove from Cart
                    </motion.div>
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleAddToCart}
                    disabled={isAdded}
                  >
                    {isAdded ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center"
                      >
                        <Check className="mr-2 h-5 w-5" />
                        Added to Cart!
                      </motion.div>
                    ) : (
                      <motion.div
                        className="flex items-center"
                        whileHover={{ scale: 1.05 }}
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Add to Cart
                      </motion.div>
                    )}
                  </Button>
                )}
              </motion.div>
            </AnimatePresence>
            <p className="text-sm text-muted-foreground text-center">
              Free shipping on orders over $50
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

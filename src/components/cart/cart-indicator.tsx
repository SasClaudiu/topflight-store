"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, X } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { motion, AnimatePresence } from "framer-motion";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { toast } from "sonner";

export const CartIndicator: React.FC = () => {
  const { items, removeItem, getTotalPrice, getShippingCost } = useCart();
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const itemCount = items.length;
  const subtotal = getTotalPrice();
  const shipping = getShippingCost();
  const total = subtotal + shipping;

  const handleRemoveItem = async (itemId: string) => {
    setRemovingItemId(itemId);
    // Add a small delay for the animation
    await new Promise((resolve) => setTimeout(resolve, 300));
    removeItem(itemId);
    setRemovingItemId(null);
    toast.success("Item removed from cart");
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={`Shopping cart with ${itemCount} items`}
        >
          <ShoppingCart className="h-6 w-6 text-slate-700 transition-colors hover:text-primary" />
          <AnimatePresence>
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground"
              >
                {itemCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="grid gap-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium leading-none">Shopping Cart</h4>
            <span className="text-sm text-muted-foreground">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>
          <Separator />
          {items.length > 0 ? (
            <>
              <div className="max-h-[300px] overflow-auto space-y-2">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                        transition: { duration: 0.2 },
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        transition: { duration: 0.2 },
                      }}
                      className="flex items-center gap-3 py-2 group relative"
                    >
                      <div className="h-16 w-16 relative rounded overflow-hidden flex-shrink-0">
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-1">
                          {item.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <motion.button
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: removingItemId === item.id ? 1 : 0,
                          scale: removingItemId === item.id ? 1.1 : 1,
                        }}
                        whileHover={{ opacity: 1, scale: 1.1 }}
                        onClick={() => handleRemoveItem(item.id)}
                        disabled={removingItemId === item.id}
                        className="p-1 rounded-full hover:bg-destructive/10 text-destructive absolute right-0 top-1/2 -translate-y-1/2"
                      >
                        <X className="h-4 w-4" />
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Button
                asChild
                className="w-full"
                onClick={() => setIsOpen(false)}
              >
                <Link href="/cart">View Cart</Link>
              </Button>
            </>
          ) : (
            <div className="py-6 text-center">
              <p className="text-sm text-muted-foreground">
                Your cart is empty
              </p>
              <Button
                asChild
                variant="link"
                className="mt-2"
                onClick={() => setIsOpen(false)}
              >
                <Link href="/products">Start Shopping</Link>
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

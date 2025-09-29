"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ProductFiltersProps = {
  categories: string[];
  filters: {
    categories: string[];
    priceRange: [number, number];
    showBestSellers: boolean;
    sortBy: string;
    searchQuery: string;
  };
  minPrice: number;
  maxPrice: number;
  onCategoryToggle: (category: string) => void;
  onPriceRangeChange: (range: [number, number]) => void;
  onBestSellersToggle: (checked: boolean) => void;
  onClearFilters: () => void;
};

const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  filters,
  minPrice,
  maxPrice,
  onCategoryToggle,
  onPriceRangeChange,
  onBestSellersToggle,
  onClearFilters,
}) => {
  // Calculate active filter count
  const activeFilterCount = [
    filters.categories.length > 0,
    filters.priceRange[0] !== minPrice || filters.priceRange[1] !== maxPrice,
    filters.showBestSellers,
    filters.searchQuery.length > 0,
  ].filter(Boolean).length;

  return (
    <Card className="p-6 shadow-sm rounded-lg">
      <CardHeader className="p-0 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-2xl font-bold">Filters</CardTitle>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="rounded-full">
                {activeFilterCount}
              </Badge>
            )}
          </div>
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-8 px-2 text-muted-foreground hover:text-foreground"
            >
              Clear all
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0 space-y-8">
        {/* Category Filter */}
        <div>
          <Label className="text-base mb-3 block">Categories</Label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  variant={
                    filters.categories.includes(category)
                      ? "default"
                      : "outline"
                  }
                  size="sm"
                  onClick={() => onCategoryToggle(category)}
                  className="h-8"
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <Label htmlFor="price-range" className="text-base">
              Price Range
            </Label>
            <div className="flex items-center gap-2 text-sm">
              <input
                type="number"
                value={filters.priceRange[0]}
                onChange={(e) =>
                  onPriceRangeChange([
                    Number(e.target.value),
                    filters.priceRange[1],
                  ])
                }
                className="w-20 px-2 py-1 rounded-md border"
                min={minPrice}
                max={filters.priceRange[1]}
              />
              <span>to</span>
              <input
                type="number"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  onPriceRangeChange([
                    filters.priceRange[0],
                    Number(e.target.value),
                  ])
                }
                className="w-20 px-2 py-1 rounded-md border"
                min={filters.priceRange[0]}
                max={maxPrice}
              />
            </div>
          </div>
          <Slider
            id="price-range"
            min={minPrice}
            max={maxPrice}
            step={1}
            value={filters.priceRange}
            onValueChange={onPriceRangeChange}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>${minPrice.toFixed(2)}</span>
            <span>${maxPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Best Sellers Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="best-sellers" className="text-base">
            Show Best Sellers
          </Label>
          <Switch
            id="best-sellers"
            checked={filters.showBestSellers}
            onCheckedChange={onBestSellersToggle}
          />
        </div>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <div className="pt-4 border-t">
            <Label className="text-base mb-2 block">Active Filters</Label>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {filters.categories.map((category) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Badge variant="secondary" className="px-3 py-1">
                      <span className="mr-1">{category}</span>
                      <X
                        className="h-3 w-3 cursor-pointer inline-block"
                        onClick={() => onCategoryToggle(category)}
                      />
                    </Badge>
                  </motion.div>
                ))}
                {(filters.priceRange[0] !== minPrice ||
                  filters.priceRange[1] !== maxPrice) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Badge variant="secondary" className="px-3 py-1">
                      <span className="mr-1">
                        ${filters.priceRange[0]} - ${filters.priceRange[1]}
                      </span>
                      <X
                        className="h-3 w-3 cursor-pointer inline-block"
                        onClick={() => onPriceRangeChange([minPrice, maxPrice])}
                      />
                    </Badge>
                  </motion.div>
                )}
                {filters.showBestSellers && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Badge variant="secondary" className="px-3 py-1">
                      <span className="mr-1">Best Sellers</span>
                      <X
                        className="h-3 w-3 cursor-pointer inline-block"
                        onClick={() => onBestSellersToggle(false)}
                      />
                    </Badge>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductFilters;

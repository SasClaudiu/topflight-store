"use client";

import { useProductFilters } from "@/hooks/use-product-filters";
import ProductFilters from "@/components/product/product-filters";
import ProductsGrid from "@/components/product/products-grid";
import ProductSearch from "@/components/product/product-search";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SORT_OPTIONS } from "@/lib/constants";
import { motion } from "framer-motion";

export default function ProductsPage() {
  const {
    filteredProducts,
    uniqueCategories,
    filters,
    minPrice,
    maxPrice,
    handleSearchChange,
    handleCategoryToggle,
    handlePriceRangeChange,
    handleBestSellersToggle,
    handleSortChange,
    handleClearFilters,
  } = useProductFilters();

  return (
    <div className="container px-6 py-8 md:py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-4xl font-bold tracking-tight mb-8"
      >
        All Products
      </motion.h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <ProductSearch
            searchQuery={filters.searchQuery}
            onSearchChange={handleSearchChange}
          />
          <ProductFilters
            categories={uniqueCategories}
            filters={filters}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onCategoryToggle={handleCategoryToggle}
            onPriceRangeChange={handlePriceRangeChange}
            onBestSellersToggle={handleBestSellersToggle}
            onClearFilters={handleClearFilters}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="text-sm text-muted-foreground">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </div>
            <Select value={filters.sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SORT_OPTIONS.NAME_ASC}>
                  Name (A-Z)
                </SelectItem>
                <SelectItem value={SORT_OPTIONS.NAME_DESC}>
                  Name (Z-A)
                </SelectItem>
                <SelectItem value={SORT_OPTIONS.PRICE_ASC}>
                  Price (Low to High)
                </SelectItem>
                <SelectItem value={SORT_OPTIONS.PRICE_DESC}>
                  Price (High to Low)
                </SelectItem>
                <SelectItem value={SORT_OPTIONS.BESTSELLERS}>
                  Best Sellers
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <ProductsGrid products={filteredProducts} />
        </motion.div>
      </div>
    </div>
  );
}

import { useState, useMemo, useCallback } from "react";
import { Product } from "@/lib/types";
import { products as allProducts } from "@/lib/data/products";
import { SORT_OPTIONS } from "@/lib/constants";

type Filters = {
  searchQuery: string;
  categories: string[]; // Changed from single category to array
  priceRange: [number, number];
  showBestSellers: boolean;
  sortBy: string;
};

export const useProductFilters = () => {
  // Calculate initial price range
  const initialMinPrice = useMemo(
    () => Math.floor(Math.min(...allProducts.map((p) => p.price))),
    []
  );
  const initialMaxPrice = useMemo(
    () => Math.ceil(Math.max(...allProducts.map((p) => p.price))),
    []
  );

  const [filters, setFilters] = useState<Filters>({
    searchQuery: "",
    categories: [], // Empty array means all categories
    priceRange: [initialMinPrice, initialMaxPrice],
    showBestSellers: false,
    sortBy: SORT_OPTIONS.NAME_ASC,
  });

  // Get unique categories
  const uniqueCategories = useMemo(() => {
    const categorySet = new Set(allProducts.map((product) => product.category));
    return Array.from(categorySet).sort((a, b) => a.localeCompare(b));
  }, []);

  // Filter handlers
  const handleSearchChange = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const handleCategoryToggle = useCallback((category: string) => {
    setFilters((prev) => {
      const isSelected = prev.categories.includes(category);
      if (isSelected) {
        // Remove category if it's already selected
        return {
          ...prev,
          categories: prev.categories.filter((c) => c !== category),
        };
      } else {
        // Add category if it's not selected
        return {
          ...prev,
          categories: [...prev.categories, category],
        };
      }
    });
  }, []);

  const handlePriceRangeChange = useCallback((range: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: range }));
  }, []);

  const handleBestSellersToggle = useCallback((checked: boolean) => {
    setFilters((prev) => ({ ...prev, showBestSellers: checked }));
  }, []);

  const handleSortChange = useCallback((sortBy: string) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      searchQuery: "",
      categories: [],
      priceRange: [initialMinPrice, initialMaxPrice],
      showBestSellers: false,
      sortBy: SORT_OPTIONS.NAME_ASC,
    });
  }, [initialMinPrice, initialMaxPrice]);

  // Apply filters
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter((product) =>
        filters.categories.includes(product.category)
      );
    }

    // Price range filter
    filtered = filtered.filter(
      (product) =>
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1]
    );

    // Best sellers filter
    if (filters.showBestSellers) {
      filtered = filtered.filter((product) => product.isBestSeller);
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case SORT_OPTIONS.PRICE_ASC:
          return a.price - b.price;
        case SORT_OPTIONS.PRICE_DESC:
          return b.price - a.price;
        case SORT_OPTIONS.NAME_ASC:
          return a.name.localeCompare(b.name);
        case SORT_OPTIONS.NAME_DESC:
          return b.name.localeCompare(a.name);
        case SORT_OPTIONS.BESTSELLERS:
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [filters]);

  return {
    filteredProducts,
    uniqueCategories,
    filters,
    minPrice: initialMinPrice,
    maxPrice: initialMaxPrice,
    handleSearchChange,
    handleCategoryToggle,
    handlePriceRangeChange,
    handleBestSellersToggle,
    handleSortChange,
    handleClearFilters,
  };
};

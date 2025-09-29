"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ProductSearchProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

const ProductSearch: React.FC<ProductSearchProps> = ({
  searchQuery,
  onSearchChange,
}) => {
  const [inputValue, setInputValue] = useState(searchQuery);
  const debouncedSearchQuery = useDebounce(inputValue, 500); // Debounce for 500ms

  useEffect(() => {
    onSearchChange(debouncedSearchQuery);
  }, [debouncedSearchQuery, onSearchChange]);

  return (
    <Card className="p-6 shadow-sm rounded-lg mb-8">
      <CardHeader className="p-0 mb-6">
        <CardTitle className="text-2xl font-bold">Search Products</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name or description..."
            className="pl-10"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductSearch;

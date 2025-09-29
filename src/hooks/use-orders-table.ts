import { useState } from "react";
import { isWithinInterval, parseISO } from "date-fns";
import { Order } from "@/lib/types";
import { products } from "@/lib/data/products";

export type SortField =
  | "id"
  | "customerName"
  | "status"
  | "totalAmount"
  | "createdAt";

export type SortOrder = "asc" | "desc";

export type DateRange = {
  from: Date | undefined;
  to: Date | undefined;
};

const ITEMS_PER_PAGE = 5;

type UseOrdersTableProps = {
  orders: Order[];
};

export const useOrdersTable = ({ orders = [] }: UseOrdersTableProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortOrder>("desc");
  const [dateRange, setDateRange] = useState<DateRange>({
    from: undefined,
    to: undefined,
  });

  // Filter orders based on search query, status, and date range
  const filteredOrders = orders.filter((order) => {
    // Check if any product in the order matches the search query
    const orderProducts = order.products.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product;
    });

    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      orderProducts.some(
        (product) =>
          product &&
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;

    const matchesDateRange =
      !dateRange.from ||
      !dateRange.to ||
      isWithinInterval(parseISO(order.createdAt), {
        start: dateRange.from,
        end: dateRange.to,
      });

    return matchesSearch && matchesStatus && matchesDateRange;
  });

  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    const multiplier = sortDirection === "asc" ? 1 : -1;

    switch (sortBy) {
      case "createdAt":
        return (
          (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) *
          multiplier
        );
      case "totalAmount":
        return (b.totalAmount - a.totalAmount) * multiplier;
      case "customerName":
        return a.customerName.localeCompare(b.customerName) * multiplier;
      case "status":
        return a.status.localeCompare(b.status) * multiplier;
      case "id":
        return a.id.localeCompare(b.id) * multiplier;
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedOrders.length / ITEMS_PER_PAGE);
  const paginatedOrders = sortedOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handleDateRangeChange = (range: DateRange | undefined) => {
    if (range) {
      setDateRange(range);
      setCurrentPage(1);
    }
  };

  const handleSortChange = (field: SortField) => {
    if (sortBy === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortDirection("asc");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    // State
    searchQuery,
    statusFilter,
    dateRange,
    sortBy,
    sortDirection,
    currentPage,

    // Computed values
    paginatedOrders,
    totalPages,

    // Actions
    handleSearchChange,
    handleStatusFilterChange,
    handleDateRangeChange,
    handleSortChange,
    handlePageChange,
  };
};

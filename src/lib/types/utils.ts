import { ORDER_STATUS, SORT_OPTIONS } from "@/lib/constants";

export type ValueOf<T> = T[keyof T];

export type OrderStatusType = ValueOf<typeof ORDER_STATUS>;
export type SortOptionType = ValueOf<typeof SORT_OPTIONS>;

export type DateRange = {
  from: Date | undefined;
  to: Date | undefined;
};

export type PaginationState = {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
};

export type SortState = {
  field: string;
  order: "asc" | "desc";
};

export type FilterState = {
  category?: string;
  priceRange?: [number, number];
  showBestSellers?: boolean;
  searchQuery?: string;
  dateRange?: DateRange;
  status?: OrderStatusType;
};

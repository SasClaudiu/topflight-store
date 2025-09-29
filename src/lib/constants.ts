export const SITE_CONFIG = {
  name: "TopFlight Store",
  description: "Your premium e-commerce destination",
} as const;

export const PAGINATION = {
  ITEMS_PER_PAGE: 5,
} as const;

export const ORDER_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
} as const;

export type OrderStatus = keyof typeof ORDER_STATUS;

export const SORT_OPTIONS = {
  PRICE_ASC: "price-asc",
  PRICE_DESC: "price-desc",
  NAME_ASC: "name-asc",
  NAME_DESC: "name-desc",
  BESTSELLERS: "bestsellers",
} as const;

export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDERS: "/orders",
} as const;

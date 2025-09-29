import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Order } from "@/lib/types";

// Sample orders for initial state
const initialOrders: Order[] = [
  {
    id: "ord_1",
    customerId: "cus_1",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    products: [
      { productId: "1", quantity: 1 },
      { productId: "2", quantity: 1 },
    ],
    status: "delivered",
    totalAmount: 499.98,
    shippingAddress: {
      street: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94105",
      country: "USA",
    },
    createdAt: "2025-09-15T10:00:00Z",
    updatedAt: "2025-09-16T15:30:00Z",
  },
  {
    id: "ord_2",
    customerId: "cus_2",
    customerName: "Jane Smith",
    customerEmail: "jane@example.com",
    products: [{ productId: "3", quantity: 1 }],
    status: "processing",
    totalAmount: 1299.99,
    shippingAddress: {
      street: "456 Market St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    createdAt: "2025-09-14T09:00:00Z",
    updatedAt: "2025-09-14T09:00:00Z",
  },
  {
    id: "ord_3",
    customerId: "cus_3",
    customerName: "Alice Johnson",
    customerEmail: "alice@example.com",
    products: [
      { productId: "4", quantity: 1 },
      { productId: "5", quantity: 1 },
    ],
    status: "pending",
    totalAmount: 779.98,
    shippingAddress: {
      street: "789 Oak Rd",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90001",
      country: "USA",
    },
    createdAt: "2025-09-13T14:00:00Z",
    updatedAt: "2025-09-13T14:00:00Z",
  },
  {
    id: "ord_4",
    customerId: "cus_4",
    customerName: "Bob Wilson",
    customerEmail: "bob@example.com",
    products: [
      { productId: "6", quantity: 1 },
      { productId: "7", quantity: 1 },
      { productId: "8", quantity: 1 },
    ],
    status: "shipped",
    totalAmount: 429.97,
    shippingAddress: {
      street: "321 Pine Ave",
      city: "Chicago",
      state: "IL",
      zipCode: "60601",
      country: "USA",
    },
    createdAt: "2025-09-12T11:30:00Z",
    updatedAt: "2025-09-13T08:15:00Z",
  },
  {
    id: "ord_5",
    customerId: "cus_5",
    customerName: "Carol Davis",
    customerEmail: "carol@example.com",
    products: [{ productId: "9", quantity: 1 }],
    status: "delivered",
    totalAmount: 229.99,
    shippingAddress: {
      street: "654 Elm St",
      city: "Miami",
      state: "FL",
      zipCode: "33101",
      country: "USA",
    },
    createdAt: "2025-09-11T16:45:00Z",
    updatedAt: "2025-09-12T14:20:00Z",
  },
  {
    id: "ord_6",
    customerId: "cus_6",
    customerName: "David Brown",
    customerEmail: "david@example.com",
    products: [
      { productId: "10", quantity: 1 },
      { productId: "11", quantity: 1 },
    ],
    status: "cancelled",
    totalAmount: 749.98,
    shippingAddress: {
      street: "987 Cedar Blvd",
      city: "Seattle",
      state: "WA",
      zipCode: "98101",
      country: "USA",
    },
    createdAt: "2025-09-10T13:20:00Z",
    updatedAt: "2025-09-11T09:30:00Z",
  },
  {
    id: "ord_7",
    customerId: "cus_7",
    customerName: "Emma Garcia",
    customerEmail: "emma@example.com",
    products: [
      { productId: "12", quantity: 1 },
      { productId: "13", quantity: 1 },
    ],
    status: "processing",
    totalAmount: 969.98,
    shippingAddress: {
      street: "147 Birch Ln",
      city: "Austin",
      state: "TX",
      zipCode: "73301",
      country: "USA",
    },
    createdAt: "2025-09-09T08:15:00Z",
    updatedAt: "2025-09-09T08:15:00Z",
  },
  {
    id: "ord_8",
    customerId: "cus_8",
    customerName: "Frank Miller",
    customerEmail: "frank@example.com",
    products: [{ productId: "14", quantity: 1 }],
    status: "pending",
    totalAmount: 299.99,
    shippingAddress: {
      street: "258 Maple Dr",
      city: "Denver",
      state: "CO",
      zipCode: "80201",
      country: "USA",
    },
    createdAt: "2025-09-08T15:30:00Z",
    updatedAt: "2025-09-08T15:30:00Z",
  },
  {
    id: "ord_9",
    customerId: "cus_9",
    customerName: "Grace Lee",
    customerEmail: "grace@example.com",
    products: [
      { productId: "15", quantity: 1 },
      { productId: "16", quantity: 1 },
      { productId: "17", quantity: 2 },
    ],
    status: "shipped",
    totalAmount: 369.97,
    shippingAddress: {
      street: "369 Spruce St",
      city: "Portland",
      state: "OR",
      zipCode: "97201",
      country: "USA",
    },
    createdAt: "2025-09-07T12:00:00Z",
    updatedAt: "2025-09-08T10:45:00Z",
  },
  {
    id: "ord_10",
    customerId: "cus_10",
    customerName: "Henry Taylor",
    customerEmail: "henry@example.com",
    products: [{ productId: "18", quantity: 1 }],
    status: "delivered",
    totalAmount: 119.99,
    shippingAddress: {
      street: "741 Ash Ave",
      city: "Phoenix",
      state: "AZ",
      zipCode: "85001",
      country: "USA",
    },
    createdAt: "2025-09-06T09:45:00Z",
    updatedAt: "2025-09-07T16:30:00Z",
  },
  {
    id: "ord_11",
    customerId: "cus_11",
    customerName: "Ivy Chen",
    customerEmail: "ivy@example.com",
    products: [
      { productId: "19", quantity: 1 },
      { productId: "20", quantity: 1 },
    ],
    status: "processing",
    totalAmount: 79.98,
    shippingAddress: {
      street: "852 Willow Way",
      city: "Boston",
      state: "MA",
      zipCode: "02101",
      country: "USA",
    },
    createdAt: "2025-09-05T14:20:00Z",
    updatedAt: "2025-09-05T14:20:00Z",
  },
  {
    id: "ord_12",
    customerId: "cus_12",
    customerName: "Jack Anderson",
    customerEmail: "jack@example.com",
    products: [{ productId: "1", quantity: 1 }],
    status: "pending",
    totalAmount: 299.99,
    shippingAddress: {
      street: "963 Poplar Pl",
      city: "Nashville",
      state: "TN",
      zipCode: "37201",
      country: "USA",
    },
    createdAt: "2025-09-04T11:10:00Z",
    updatedAt: "2025-09-04T11:10:00Z",
  },
];

interface OrderStore {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
}

export const useOrders = create<OrderStore>()(
  persist(
    (set) => ({
      orders: initialOrders,
      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  status,
                  updatedAt: new Date().toISOString(),
                }
              : order
          ),
        })),
    }),
    {
      name: "orders-storage", // unique name for localStorage key
    }
  )
);

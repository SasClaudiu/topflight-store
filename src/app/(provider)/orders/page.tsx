"use client";

import React, { useState } from "react";
import Link from "next/link";
import { format, formatDistanceToNow } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  CalendarIcon,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";
import { useOrders } from "@/hooks/use-orders";
import { useOrdersTable, DateRange } from "@/hooks/use-orders-table";
import OrderStats from "@/components/orders/order-stats";
import OrderBulkActions from "@/components/orders/order-bulk-actions";
import { Order } from "@/lib/types";
import { products } from "@/lib/data/products";

type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

const OrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [selectedOrders, setSelectedOrders] = useState<Order[]>([]);
  const {
    searchQuery,
    statusFilter,
    dateRange,
    sortBy,
    sortDirection,
    currentPage,
    paginatedOrders,
    totalPages,
    handleSearchChange,
    handleStatusFilterChange,
    handleDateRangeChange,
    handleSortChange,
    handlePageChange,
  } = useOrdersTable({ orders });

  const handleSelectOrder = (order: Order, checked: boolean) => {
    if (checked) {
      setSelectedOrders((prev) => [...prev, order]);
    } else {
      setSelectedOrders((prev) => prev.filter((o) => o.id !== order.id));
    }
  };

  const handleSelectAllOrders = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(paginatedOrders);
    } else {
      setSelectedOrders([]);
    }
  };

  const handleBulkStatusUpdate = (
    orderIds: string[],
    newStatus: OrderStatus
  ) => {
    orderIds.forEach((id) => updateOrderStatus(id, newStatus));
  };

  const getStatusVariant = (
    status: OrderStatus
  ): "outline" | "secondary" | "default" | "success" | "destructive" => {
    switch (status) {
      case "pending":
        return "outline";
      case "processing":
        return "secondary";
      case "shipped":
        return "default";
      case "delivered":
        return "success";
      case "cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getSortIcon = (field: string) => {
    if (sortBy === field) {
      return sortDirection === "asc" ? (
        <ArrowUp className="ml-2 h-4 w-4" />
      ) : (
        <ArrowDown className="ml-2 h-4 w-4" />
      );
    }
    return <ArrowUpDown className="ml-2 h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div className="container px-6 py-8 md:py-12">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Orders</h1>

      {/* Order Statistics */}
      <div className="mb-8">
        <OrderStats orders={orders} />
      </div>

      {/* Bulk Actions */}
      <OrderBulkActions
        selectedOrders={selectedOrders}
        onUpdateStatus={handleBulkStatusUpdate}
        onClearSelection={() => setSelectedOrders([])}
      />

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Input
          placeholder="Search by ID, customer, or product..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="max-w-sm"
        />
        <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-[280px] justify-start text-left font-normal",
                !dateRange.from && !dateRange.to && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "LLL dd, y")} -{" "}
                    {format(dateRange.to, "LLL dd, y")}
                  </>
                ) : (
                  format(dateRange.from, "LLL dd, y")
                )
              ) : (
                <span>Pick a date range</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange.from}
              selected={dateRange}
              onSelect={(range) => {
                if (range) {
                  handleDateRangeChange(range as DateRange);
                }
              }}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="rounded-md border bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[30px]">
                <Checkbox
                  checked={
                    paginatedOrders.length > 0 &&
                    paginatedOrders.every((order) =>
                      selectedOrders.some((o) => o.id === order.id)
                    )
                  }
                  onCheckedChange={(checked) =>
                    handleSelectAllOrders(checked === true)
                  }
                />
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSortChange("id")}
                  className="px-0 hover:bg-transparent"
                >
                  Order ID
                  {getSortIcon("id")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSortChange("customerName")}
                  className="px-0 hover:bg-transparent"
                >
                  Customer
                  {getSortIcon("customerName")}
                </Button>
              </TableHead>
              <TableHead>Products</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSortChange("status")}
                  className="px-0 hover:bg-transparent"
                >
                  Status
                  {getSortIcon("status")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSortChange("totalAmount")}
                  className="px-0 hover:bg-transparent"
                >
                  Total
                  {getSortIcon("totalAmount")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSortChange("createdAt")}
                  className="px-0 hover:bg-transparent"
                >
                  Date
                  {getSortIcon("createdAt")}
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedOrders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground py-10"
                >
                  No orders found matching your criteria.
                </TableCell>
              </TableRow>
            ) : (
              paginatedOrders.map((order) => {
                const orderProducts = order.products
                  .map((item) => products.find((p) => p.id === item.productId))
                  .filter(Boolean);

                return (
                  <TableRow key={order.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedOrders.some((o) => o.id === order.id)}
                        onCheckedChange={(checked) =>
                          handleSelectOrder(order, checked === true)
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/orders/${order.id}`}
                        className="font-medium hover:underline"
                      >
                        {order.id}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{order.customerName}</div>
                      <div className="text-sm text-muted-foreground">
                        {order.customerEmail}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {orderProducts.map(
                          (product, index) =>
                            product && (
                              <p
                                key={product.id}
                                className="text-sm text-muted-foreground"
                              >
                                {product.name}
                                {index < orderProducts.length - 1 && ","}
                              </p>
                            )
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
                    <TableCell>
                      {formatDistanceToNow(new Date(order.createdAt), {
                        addSuffix: true,
                      })}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" /> Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;

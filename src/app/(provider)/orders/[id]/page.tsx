"use client";

import { useOrders } from "@/hooks/use-orders";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { formatDistanceToNow, format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { products } from "@/lib/data/products";
import Image from "next/image";

type OrderDetailsPageProps = {
  params: {
    id: string;
  };
};

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  const { orders, updateOrderStatus } = useOrders();
  const router = useRouter();

  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    return (
      <div className="container px-6 py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          Order Not Found
        </h2>
        <Button onClick={() => router.back()}>Go Back</Button>
      </div>
    );
  }

  // Get product details for each ordered item
  const orderProducts = order.products.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      ...item,
      product,
    };
  });

  const handleStatusChange = (status: string) => {
    updateOrderStatus(order.id, status as any);
  };

  return (
    <div className="container px-6 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Order Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card>
            <CardHeader>
              <CardTitle>Order Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Order Status</h3>
                <Select value={order.status} onValueChange={handleStatusChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <h3 className="font-medium mb-2">Order ID</h3>
                <p className="text-sm text-muted-foreground">{order.id}</p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Order Dates</h3>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Created: {format(new Date(order.createdAt), "PPP")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Last Updated: {format(new Date(order.updatedAt), "PPP")}
                  </p>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-2">Customer Information</h3>
                <div className="space-y-1">
                  <p className="text-sm font-medium">{order.customerName}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.customerEmail}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Customer ID: {order.customerId}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-2">Shipping Address</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>{order.shippingAddress.street}</p>
                  <p>
                    {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                    {order.shippingAddress.zipCode}
                  </p>
                  <p>{order.shippingAddress.country}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {orderProducts.map(({ product, quantity }) =>
                  product ? (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-4"
                    >
                      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-center">
                        <h4 className="font-medium">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Quantity: {quantity}
                        </p>
                        <p className="text-sm font-medium">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <div
                      key={`missing-${quantity}`}
                      className="text-sm text-muted-foreground"
                    >
                      Product not found (ID: {quantity})
                    </div>
                  )
                )}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${order.totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>$0.00</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Amount</span>
                    <span>${order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

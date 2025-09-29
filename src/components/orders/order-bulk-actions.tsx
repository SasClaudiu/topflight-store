"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ORDER_STATUS } from "@/lib/constants";
import { Order } from "@/lib/types";
import { ChevronDown, Download, Trash2 } from "lucide-react";
import { toast } from "sonner";

type OrderBulkActionsProps = {
  selectedOrders: Order[];
  onUpdateStatus: (orderIds: string[], status: Order["status"]) => void;
  onClearSelection: () => void;
};

const OrderBulkActions: React.FC<OrderBulkActionsProps> = ({
  selectedOrders,
  onUpdateStatus,
  onClearSelection,
}) => {
  const handleStatusUpdate = (status: Order["status"]) => {
    onUpdateStatus(
      selectedOrders.map((order) => order.id),
      status
    );
    toast.success(`Updated ${selectedOrders.length} orders to ${status}`);
    onClearSelection();
  };

  const handleExport = () => {
    // Create CSV content
    const headers = [
      "Order ID",
      "Customer Name",
      "Customer Email",
      "Status",
      "Total Amount",
      "Created At",
    ];

    const rows = selectedOrders.map((order) => [
      order.id,
      order.customerName,
      order.customerEmail,
      order.status,
      order.totalAmount.toFixed(2),
      new Date(order.createdAt).toLocaleString(),
    ]);

    const csvContent =
      headers.join(",") + "\n" + rows.map((row) => row.join(",")).join("\n");

    // Create and download the file
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "orders.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success(`Exported ${selectedOrders.length} orders`);
    onClearSelection();
  };

  if (selectedOrders.length === 0) return null;

  return (
    <div className="flex items-center gap-2 mb-4 p-4 bg-muted/50 rounded-lg">
      <span className="text-sm text-muted-foreground">
        {selectedOrders.length} orders selected
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            Bulk Actions
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>Update Status</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {Object.values(ORDER_STATUS).map((status) => (
            <DropdownMenuItem
              key={status}
              onClick={() => handleStatusUpdate(status)}
            >
              Set to {status}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={onClearSelection}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear Selection
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default OrderBulkActions;

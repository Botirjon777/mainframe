import { useMutation } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";
import { QueryClient } from "@tanstack/react-query";
import { Order } from "@/types/orders";

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "canceled", label: "Canceled" },
];

interface OrderDetailsDialogProps {
  order: Order;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  queryClient: QueryClient;
}

export function OrderDetailsDialog({
  order,
  isOpen,
  setIsOpen,
  queryClient,
}: OrderDetailsDialogProps) {
  const updateStatusMutation = useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: string }) =>
      apiClient.updateOrderStatus(orderId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      toast.success("Order status updated successfully");
      setIsOpen(false);
    },
    onError: (error) => {
      toast.error("Failed to update order status");
      console.error("Update status error:", error);
    },
  });

  const handleStatusUpdate = (newStatus: string) => {
    updateStatusMutation.mutate({ orderId: order._id, status: newStatus });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Order Details - #{order._id.slice(-8).toUpperCase()}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Customer Information</h4>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Name:</span>{" "}
                  {order.customerInfo.name}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {order.customerInfo.email}
                </p>
                <p>
                  <span className="font-medium">Phone:</span>{" "}
                  {order.customerInfo.phone}
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Shipping Address</h4>
              <div className="text-sm text-muted-foreground">
                <p>{order.customerInfo.address.street}</p>
                <p>
                  {order.customerInfo.address.city},{" "}
                  {order.customerInfo.address.state}{" "}
                  {order.customerInfo.address.zipCode}
                </p>
                <p>{order.customerInfo.address.country}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="font-semibold mb-3">Cable Configuration</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p>
                  <span className="font-medium">Type:</span> {order.cableModel}
                </p>
                <p>
                  <span className="font-medium">Length:</span>{" "}
                  {order.cableLength}
                </p>
                <p>
                  <span className="font-medium">Wire Count:</span>{" "}
                  {order.wireCount}
                </p>
              </div>
              <div>
                <p>
                  <span className="font-medium">Comb Type:</span>{" "}
                  {order.combType}
                </p>
                <p>
                  <span className="font-medium">Comb Quantity:</span>{" "}
                  {order.combQuantity}
                </p>
                <p>
                  <span className="font-medium">Connector:</span>{" "}
                  {order.connectorType}
                </p>
              </div>
            </div>
          </div>

          {order.wireColors && order.wireColors.length > 0 && (
            <div>
              <h4 className="font-semibold mb-3">Wire Colors</h4>
              <div className="flex gap-2 flex-wrap">
                {order.wireColors.map((wire, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-muted p-2 rounded"
                  >
                    <div
                      className="w-4 h-4 rounded-full border border-border"
                      style={{ backgroundColor: wire.colorHex }}
                    />
                    <span className="text-xs">Wire {wire.wireIndex + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator />

          <div className="flex justify-between items-center">
            <div>
              <Label htmlFor="status-update">Update Status:</Label>
              <Select
                value={order.status}
                onValueChange={handleStatusUpdate}
                disabled={updateStatusMutation.isPending}
              >
                <SelectTrigger className="w-40 mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="text-2xl font-bold">
                ${order.totalPrice.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

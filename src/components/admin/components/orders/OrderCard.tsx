import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, DollarSign, MapPin, Eye, Tag } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { QueryClient } from "@tanstack/react-query";
import { OrderDetailsDialog } from "./OrderDetailsDialog";
import { Order } from "@/types/orders";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  paid: "bg-blue-100 text-blue-800 border-blue-200",
  processing: "bg-purple-100 text-purple-800 border-purple-200",
  shipped: "bg-green-100 text-green-800 border-green-200",
  delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  canceled: "bg-red-100 text-red-800 border-red-200",
};

interface OrderCardProps {
  order: Order;
  queryClient: QueryClient;
}

export function OrderCard({ order, queryClient }: OrderCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-4">
            <div>
              <h3 className="font-semibold text-lg">
                Order #{order._id.slice(-8).toUpperCase()}
              </h3>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(
                    new Date(order.createdAt),
                    "MMM dd, yyyy 'at' h:mm a"
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {order.customerInfo.name}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />$
                  {order.totalPrice.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`${statusColors[order.status]} border`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDialogOpen(true)}
            >
              <Eye className="h-4 w-4 mr-1" />
              View Details
            </Button>
            <OrderDetailsDialog
              order={order}
              isOpen={isDialogOpen}
              setIsOpen={setIsDialogOpen}
              queryClient={queryClient}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium">Cable:</span> {order.cableModel} (
            {order.cableLength})
          </div>
          <div>
            <span className="font-medium">Configuration:</span>{" "}
            {order.wireCount} wires, {order.combType} comb
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {order.customerInfo.address.city},{" "}
            {order.customerInfo.address.state}
          </div>
        </div>

        {order.couponInfo && (
          <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-green-600" />
                <span className="text-green-700 font-medium">
                  Coupon: {order.couponInfo.code}
                </span>
              </div>
              <span className="text-green-600">
                {order.couponInfo.discountType === "percent"
                  ? `${order.couponInfo.discountValue}% off`
                  : `$${order.couponInfo.discountValue} off`}{" "}
                (-${order.couponInfo.discountAmount?.toFixed(2) || "0.00"})
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

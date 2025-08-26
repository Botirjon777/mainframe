"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Package, Calendar, DollarSign, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Order {
  _id: string;
  cableType: string;
  cableLength: string;
  cableModel: string;
  wireCount: number;
  wireColors: Array<{
    wireIndex: number;
    colorName: string;
    colorHex: string;
  }>;
  combType: string;
  combQuantity: number;
  connectorType: string;
  totalPrice: number;
  status: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
  };
  createdAt: string;
  updatedAt: string;
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-blue-100 text-blue-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-green-100 text-green-800",
  delivered: "bg-emerald-100 text-emerald-800",
  canceled: "bg-red-100 text-red-800",
};

export default function Orders() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const {
    data: orders = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["my-orders"],
    queryFn: () => apiClient.getMyOrders(),
    select: (response) => response.data,
    enabled: !!user,
  });

  useEffect(() => {
    if (!user) {
      navigate("/auth");
    }
  }, [user, navigate]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading your orders...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          Failed to load orders. Please try again.
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-muted-foreground">
            Track your custom cable orders
          </p>
        </div>

        {orders.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Package className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">No orders yet</h2>
              <p className="text-muted-foreground mb-6">
                Start configuring your custom cables
              </p>
              <Button onClick={() => navigate("/configurator-v2")}>
                Start Configuring
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order: Order) => (
              <Card key={order._id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Order #{order._id.slice(-8).toUpperCase()}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {format(new Date(order.createdAt), "MMM dd, yyyy")}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />$
                          {order.totalPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>
                    <Badge
                      className={`${
                        statusColors[order.status as keyof typeof statusColors]
                      } border-0`}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">
                        Cable Configuration
                      </h4>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="text-muted-foreground">Type:</span>{" "}
                          {order.cableModel}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Length:</span>{" "}
                          {order.cableLength}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Wires:</span>{" "}
                          {order.wireCount}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Comb:</span>{" "}
                          {order.combType} ({order.combQuantity}x)
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Shipping Address</h4>
                      <div className="text-sm text-muted-foreground">
                        <p>{order.customerInfo.name}</p>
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

                  {order.wireColors && order.wireColors.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Wire Colors</h4>
                      <div className="flex gap-2 flex-wrap">
                        {order.wireColors.map((wire, index) => (
                          <div key={index} className="flex items-center gap-1">
                            <div
                              className="w-4 h-4 rounded-full border border-border"
                              style={{ backgroundColor: wire.colorHex }}
                            />
                            <span className="text-xs text-muted-foreground">
                              Wire {wire.wireIndex + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Last updated:{" "}
                      {format(
                        new Date(order.updatedAt),
                        "MMM dd, yyyy 'at' h:mm a"
                      )}
                    </div>
                    <div className="text-lg font-semibold">
                      Total: ${order.totalPrice.toFixed(2)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

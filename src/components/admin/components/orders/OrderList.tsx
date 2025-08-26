"use client";

import { useState } from "react";
import { QueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Package, RefreshCw } from "lucide-react";
import { OrderCard } from "./OrderCard";
import { PaginationControls } from "./PaginationControls";
import { Order } from "@/types/orders";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "canceled", label: "Canceled" },
];

interface OrderListProps {
  orders: Order[];
  pagination?: {
    page: number;
    pages: number;
    total: number;
  };
  isLoading: boolean;
  error: unknown;
  page: number;
  statusFilter: string;
  setPage: (page: number) => void;
  setStatusFilter: (status: string) => void;
  queryClient: QueryClient;
}

export function OrderList({
  orders,
  pagination,
  isLoading,
  error,
  page,
  statusFilter,
  setPage,
  setStatusFilter,
  queryClient,
}: OrderListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">Loading orders...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Failed to load orders. Please try again.</p>
        <Button
          variant="outline"
          onClick={() =>
            queryClient.invalidateQueries({ queryKey: ["admin-orders"] })
          }
          className="mt-4"
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Orders Management</h2>
          <p className="text-muted-foreground">
            Manage customer orders and update their status
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="status-filter">Filter by Status:</Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All statuses" />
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
        </div>
      </div>

      {orders.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Package className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No orders found</h3>
            <p className="text-muted-foreground">
              {statusFilter !== "all"
                ? `No orders with status "${statusFilter}"`
                : "No orders have been placed yet"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4">
            {orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                queryClient={queryClient}
              />
            ))}
          </div>
          {pagination && pagination.pages > 1 && (
            <PaginationControls
              page={page}
              pagination={pagination}
              setPage={setPage}
            />
          )}
        </>
      )}
    </div>
  );
}

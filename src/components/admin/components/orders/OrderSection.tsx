"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { OrderList } from "./OrderList";

export default function OrdersSection() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const queryClient = useQueryClient();

  const {
    data: ordersData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["admin-orders", page, statusFilter],
    queryFn: () =>
      apiClient.getAllOrders({
        page,
        limit: 10,
        status: statusFilter === "all" ? undefined : statusFilter,
      }),
  });

  return (
    <OrderList
      orders={ordersData?.data || []}
      pagination={ordersData?.pagination}
      isLoading={isLoading}
      error={error}
      page={page}
      statusFilter={statusFilter}
      setPage={setPage}
      setStatusFilter={setStatusFilter}
      queryClient={queryClient}
    />
  );
}

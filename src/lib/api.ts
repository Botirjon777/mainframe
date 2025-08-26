"use client";

import { ApplyCouponResponse } from "@/types/product";

const API_BASE_URL = "http://192.168.0.41:5000/api";

class ApiClient {
  private baseURL: string;
  private token: string | null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem("token");
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem("token", token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem("token");
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const error = await response
          .json()
          .catch(() => ({ message: response.statusText }));
        throw new Error(error.message || `HTTP ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  // Auth endpoints
  async register(userData: {
    name: string;
    email: string;
    password: string;
    role?: string;
  }) {
    return this.request<{ token: string; user: any }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: { email: string; password: string }) {
    return this.request<{ token: string; user: any }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  async me() {
    return this.request<any>("/auth/me");
  }

  // Colors endpoints
  async getColors(params?: { category?: string; active?: boolean }) {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.append("category", params.category);
    if (params?.active !== undefined)
      searchParams.append("active", params.active.toString());

    const query = searchParams.toString();
    return this.request<{ success: boolean; data: any[] }>(
      `/colors${query ? `?${query}` : ""}`
    );
  }

  async createColor(colorData: any) {
    return this.request<{ success: boolean; data: any }>("/colors", {
      method: "POST",
      body: JSON.stringify(colorData),
    });
  }

  async updateColor(id: string, colorData: any) {
    return this.request<{ success: boolean; data: any }>(`/colors/${id}`, {
      method: "PUT",
      body: JSON.stringify(colorData),
    });
  }

  async deleteColor(id: string) {
    return this.request<{ success: boolean; message: string }>(
      `/colors/${id}`,
      {
        method: "DELETE",
      }
    );
  }

  // Products endpoints
  async getCombs(params?: { active?: boolean }) {
    const searchParams = new URLSearchParams();
    if (params?.active !== undefined)
      searchParams.append("active", params.active.toString());

    const query = searchParams.toString();
    return this.request<{ status: string; data: { combs: any[] } }>(
      `/products/combs${query ? `?${query}` : ""}`
    );
  }

  async getConnectors(params?: { active?: boolean; type?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.active !== undefined)
      searchParams.append("active", params.active.toString());
    if (params?.type) searchParams.append("type", params.type);

    const query = searchParams.toString();
    return this.request<{ status: string; data: { connectors: any[] } }>(
      `/products/connectors${query ? `?${query}` : ""}`
    );
  }

  async getCables(params?: { active?: boolean; length?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.active !== undefined)
      searchParams.append("active", params.active.toString());
    if (params?.length) searchParams.append("length", params.length);

    const query = searchParams.toString();
    return this.request<{ status: string; data: { cables: any[] } }>(
      `/products/cables${query ? `?${query}` : ""}`
    );
  }

  async getProductBySlug(category: string, slug: string) {
    return this.request<{ status: string; data: any }>(
      `/products/${category}/${slug}`
    );
  }

  async getCableBySlug(slug: string) {
    const response = await this.request<{
      status: string;
      data: { cable: any };
    }>(`/products/cables/slug/${slug}`);

    return response.data.cable; // unwrap so frontend receives just the cable object
  }

  async getCombBySlug(slug: string) {
    const response = await this.request<{
      status: string;
      data: { comb: any };
    }>(`/products/combs/slug/${slug}`);

    return response.data.comb; // unwrap so frontend receives just the cable object
  }

  async getConnectorBySlug(slug: string) {
    const response = await this.request<{
      status: string;
      data: { connector: any };
    }>(`/products/connectors/slug/${slug}`);

    return response.data.connector; // unwrap so frontend receives just the cable object
  }

  // Admin product management
  async createComb(combData: any) {
    return this.request<{ status: string; data: { comb: any } }>(
      "/products/combs",
      {
        method: "POST",
        body: JSON.stringify(combData),
      }
    );
  }

  async updateComb(id: string, combData: any) {
    return this.request<{ status: string; data: { comb: any } }>(
      `/products/combs/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(combData),
      }
    );
  }

  async createConnector(connectorData: any) {
    return this.request<{ status: string; data: { connector: any } }>(
      "/products/connectors",
      {
        method: "POST",
        body: JSON.stringify(connectorData),
      }
    );
  }

  async updateConnector(id: string, connectorData: any) {
    return this.request<{ status: string; data: { connector: any } }>(
      `/products/connectors/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(connectorData),
      }
    );
  }

  async createCable(cableData: any) {
    return this.request<{ status: string; data: { cable: any } }>(
      "/products/cables",
      {
        method: "POST",
        body: JSON.stringify(cableData),
      }
    );
  }

  async updateCable(id: string, cableData: any) {
    return this.request<{ status: string; data: { cable: any } }>(
      `/products/cables/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(cableData),
      }
    );
  }

  async getPrebuilts(params?: { active?: boolean; length?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.active !== undefined)
      searchParams.append("active", params.active.toString());
    if (params?.length) searchParams.append("length", params.length);

    const query = searchParams.toString();
    return this.request<{ status: string; data: { prebuilts: any[] } }>(
      `/products/prebuilts${query ? `?${query}` : ""}`
    );
  }

  async createPrebuilt(prebuiltData: any) {
    return this.request<{ status: string; data: { cable: any } }>(
      "/products/prebuilts",
      {
        method: "POST",
        body: JSON.stringify(prebuiltData),
      }
    );
  }

  async updatePrebuilt(id: string, prebuiltData: any) {
    return this.request<{ status: string; data: { cable: any } }>(
      `/products/prebuilts/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(prebuiltData),
      }
    );
  }

  // Orders endpoints
  async createOrder(orderData: any) {
    return this.request<{ success: boolean; data: any }>("/orders", {
      method: "POST",
      body: JSON.stringify(orderData),
    });
  }

  async getMyOrders() {
    return this.request<{ success: boolean; data: any[] }>("/orders/mine");
  }

  async getAllOrders(params?: {
    page?: number;
    limit?: number;
    status?: string;
  }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append("page", params.page.toString());
    if (params?.limit) searchParams.append("limit", params.limit.toString());
    if (params?.status) searchParams.append("status", params.status);

    const query = searchParams.toString();
    return this.request<{ success: boolean; data: any[]; pagination: any }>(
      `/orders${query ? `?${query}` : ""}`
    );
  }

  async updateOrderStatus(id: string, status: string) {
    return this.request<{ success: boolean; data: any }>(
      `/orders/${id}/status`,
      {
        method: "PUT",
        body: JSON.stringify({ status }),
      }
    );
  }

  // Coupons endpoints
  async applyCoupon(
    code: string,
    cartTotal: number
  ): Promise<ApplyCouponResponse> {
    return this.request<ApplyCouponResponse>("/coupons/apply", {
      method: "POST",
      body: JSON.stringify({ code, cartTotal }),
    });
  }

  async createCoupon(couponData: any) {
    return this.request<{ success: boolean; data: any }>("/coupons", {
      method: "POST",
      body: JSON.stringify(couponData),
    });
  }

  async getCoupons() {
    return this.request<{ success: boolean; data: any[] }>("/coupons");
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

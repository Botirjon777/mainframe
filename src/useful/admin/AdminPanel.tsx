import ProductsSection from "@/components/admin/components/products/ProductsSection";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import OrdersSection from "@/components/admin/components/orders/OrderSection";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth", { replace: true });
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        {/* Navigation (fills available space) */}
        <nav className="flex flex-col gap-3 flex-1">
          <button
            className={`text-left p-2 rounded ${
              activeTab === "products" ? "bg-gray-700" : "hover:bg-gray-800"
            }`}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>
          <button
            className={`text-left p-2 rounded ${
              activeTab === "orders" ? "bg-gray-700" : "hover:bg-gray-800"
            }`}
            onClick={() => setActiveTab("orders")}
          >
            Orders
          </button>
        </nav>

        {/* Logout button pinned to bottom */}
        <button
          className="text-left p-2 rounded hover:bg-red-600 transition"
          onClick={handleLogout}
        >
          Log Out
        </button>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
        {activeTab === "products" && <ProductsSection />}
        {activeTab === "orders" && <OrdersSection />}
      </main>
    </div>
  );
}

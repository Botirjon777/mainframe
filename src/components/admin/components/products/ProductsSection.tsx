"use client";
import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { apiClient } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type {
  Cable,
  Comb,
  Connector,
  Color,
  Prebuilt,
  Coupon,
} from "@/types/product";
import CablesCard from "./cards/CablesCard";
import CombsCard from "./cards/CombsCard";
import ConnectorsCard from "./cards/ConnectorsCard";
import ColorsCard from "./cards/ColorsCard";
import PrebuiltCard from "./cards/PrebuiltCard";
import ProductModal from "./ProductModal";
import { CouponsCard } from "./cards/CouponsCard";

type Category =
  | "cables"
  | "combs"
  | "connectors"
  | "colors"
  | "prebuilts"
  | "coupons";

interface QueryData {
  data: {
    cables?: Cable[];
    combs?: Comb[];
    connectors?: Connector[];
    colors?: Color[];
    prebuilts?: Prebuilt[];
    coupons?: Coupon[];
  };
}

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("cables");
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Reset editingItem when category changes
  useEffect(() => {
    setEditingItem(null);
  }, [activeCategory]);

  // Debug editingItem changes
  useEffect(() => {}, [editingItem]);

  // Fetch products depending on active category
  const { data, isLoading, refetch } = useQuery<QueryData>({
    queryKey: ["products", activeCategory],
    queryFn: async () => {
      if (activeCategory === "cables") {
        const res = await apiClient.getCables();
        return { data: { cables: res.data.cables } };
      }
      if (activeCategory === "combs") {
        const res = await apiClient.getCombs();
        return { data: { combs: res.data.combs } };
      }
      if (activeCategory === "connectors") {
        const res = await apiClient.getConnectors();
        return { data: { connectors: res.data.connectors } };
      }
      if (activeCategory === "colors") {
        const res = await apiClient.getColors();
        console.log(res.data);
        return { data: { colors: res.data } };
      }
      if (activeCategory === "coupons") {
        const res = await apiClient.getCoupons();
        // console.log(res);
        return { data: { coupons: res.data } };
      }
      const res = await apiClient.getPrebuilts();
      return { data: { prebuilts: res.data.prebuilts } };
    },
  });

  const products =
    activeCategory === "cables"
      ? data?.data?.cables
      : activeCategory === "combs"
      ? data?.data?.combs
      : activeCategory === "connectors"
      ? data?.data?.connectors
      : activeCategory === "coupons"
      ? data?.data?.coupons
      : activeCategory === "colors"
      ? data?.data?.colors
      : data?.data?.prebuilts;

  // Initialize editingItem based on category
  const handleAddNew = () => {
    console.log("Add New clicked for category:", activeCategory);
    if (activeCategory === "prebuilts") {
      setEditingItem({
        name: "",
        cable: {},
        comb: {},
        connector: {},
        price: 0,
        inStock: 0,
        image: "",
        active: true,
      });
    } else {
      setEditingItem({});
    }
  };

  return (
    <div className="flex h-full">
      {/* Sidebar with categories */}
      <aside className="w-48 border-r border-gray-200 p-4 bg-white">
        <nav className="flex flex-col gap-3">
          {[
            "cables",
            "combs",
            "connectors",
            "colors",
            "prebuilts",
            "coupons",
          ].map((cat) => (
            <button
              key={cat}
              className={`text-left p-2 rounded capitalize ${
                activeCategory === cat
                  ? "bg-gray-800 text-white"
                  : "hover:bg-gray-100"
              }`}
              onClick={() => setActiveCategory(cat as Category)}
            >
              {cat}
            </button>
          ))}
        </nav>
      </aside>

      {/* Products content */}
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold capitalize">
            {activeCategory}
          </h1>
          <Button onClick={handleAddNew}>
            <Plus className="w-4 h-4 mr-2" /> Add New
          </Button>
        </div>

        {isLoading && <p>Loading...</p>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products?.length ? (
            products.map((item) =>
              activeCategory === "cables" ? (
                <CablesCard
                  key={item._id}
                  item={item}
                  onEdit={(item) => {
                    setEditingItem(item);
                  }}
                />
              ) : activeCategory === "combs" ? (
                <CombsCard
                  key={item._id}
                  item={item}
                  onEdit={(item) => {
                    setEditingItem(item);
                  }}
                />
              ) : activeCategory === "connectors" ? (
                <ConnectorsCard
                  key={item._id}
                  item={item}
                  onEdit={(item) => {
                    setEditingItem(item);
                  }}
                />
              ) : activeCategory === "colors" ? (
                <ColorsCard
                  key={item._id}
                  item={item}
                  onEdit={(item) => {
                    setEditingItem(item);
                  }}
                />
              ) : activeCategory === "prebuilts" ? (
                <PrebuiltCard
                  key={item._id}
                  item={item}
                  onEdit={(item) => {
                    setEditingItem(item);
                  }}
                />
              ) : (
                <CouponsCard
                  key={item._id}
                  item={item}
                  onEdit={(item) => {
                    setEditingItem(item);
                  }}
                />
              )
            )
          ) : (
            <p className="text-center col-span-full text-gray-500">
              Nothing found. Add new items.
            </p>
          )}
        </div>
      </main>

      {/* Edit / Add Modal */}
      <ProductModal
        open={!!editingItem}
        onClose={() => {
          setEditingItem(null);
        }}
        category={activeCategory}
        item={editingItem}
        setItem={setEditingItem}
        onSubmit={async () => {
          try {
            const transformedItem = {
              ...editingItem,
              ...(activeCategory === "prebuilts" && {
                cable: editingItem.cable?._id || null,
                comb: editingItem.comb?._id || null,
                connector: editingItem.connector?._id || null,
              }),
            };
            console.log("Submitting item:", transformedItem);
            if (activeCategory === "cables") {
              if (editingItem._id) {
                await apiClient.updateCable(editingItem._id, transformedItem);
              } else {
                await apiClient.createCable(transformedItem);
              }
            } else if (activeCategory === "combs") {
              if (editingItem._id) {
                await apiClient.updateComb(editingItem._id, transformedItem);
              } else {
                await apiClient.createComb(transformedItem);
              }
            } else if (activeCategory === "connectors") {
              if (editingItem._id) {
                await apiClient.updateConnector(
                  editingItem._id,
                  transformedItem
                );
              } else {
                await apiClient.createConnector(transformedItem);
              }
            } else if (activeCategory === "colors") {
              if (editingItem._id) {
                await apiClient.updateColor(editingItem._id, transformedItem);
              } else {
                await apiClient.createColor(transformedItem);
              }
            } else if (activeCategory === "coupons") {
              if (editingItem._id) {
                // (optional: implement updateCoupon later)
              } else {
                await apiClient.createCoupon(transformedItem);
              }
            } else if (activeCategory === "prebuilts") {
              if (editingItem._id) {
                await apiClient.updatePrebuilt(
                  editingItem._id,
                  transformedItem
                );
              } else {
                await apiClient.createPrebuilt(transformedItem);
              }
            }
            setEditingItem(null);
            refetch(); // Refresh list after save
          } catch (error) {
            console.error("Failed to save product:", error);
          }
        }}
      />
    </div>
  );
}

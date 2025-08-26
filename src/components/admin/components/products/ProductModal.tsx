import { FC, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fieldsConfig } from "./fieldsConfig";
import type { Cable, Comb, Connector } from "@/types/product";

type Category =
  | "cables"
  | "combs"
  | "connectors"
  | "colors"
  | "prebuilts"
  | "coupons";

interface ProductModalProps {
  open: boolean;
  onClose: () => void;
  category: Category;
  item: any;
  setItem: (item: any) => void;
  onSubmit: () => void;
}

const ProductModal: FC<ProductModalProps> = ({
  open,
  onClose,
  category,
  item,
  setItem,
  onSubmit,
}) => {
  // Fetch cables, combs, and connectors for prebuilt products
  const { data: cablesData } = useQuery({
    queryKey: ["cables"],
    queryFn: () => apiClient.getCables(),
    enabled: category === "prebuilts",
  });
  const { data: combsData } = useQuery({
    queryKey: ["combs"],
    queryFn: () => apiClient.getCombs(),
    enabled: category === "prebuilts",
  });
  const { data: connectorsData } = useQuery({
    queryKey: ["connectors"],
    queryFn: () => apiClient.getConnectors(),
    enabled: category === "prebuilts",
  });

  const cables = cablesData?.data.cables || [];
  const combs = combsData?.data.combs || [];
  const connectors = connectorsData?.data.connectors || [];

  // Calculate price for prebuilt products
  useEffect(() => {
    if (category === "prebuilts") {
      let totalPrice = 0;
      if (item?.cable?._id) {
        const selectedCable = cables.find(
          (c: Cable) => c._id === item.cable._id
        );
        totalPrice +=
          selectedCable?.price || selectedCable?.options?.[0]?.price || 0;
      }
      if (item?.comb?._id) {
        const selectedComb = combs.find((c: Comb) => c._id === item.comb._id);
        totalPrice += selectedComb?.price || 0;
      }
      if (item?.connector?._id) {
        const selectedConnector = connectors.find(
          (c: Connector) => c._id === item.connector._id
        );
        totalPrice += selectedConnector?.price || 0;
      }
      setItem({ ...item, price: totalPrice });
    }
  }, [
    item?.cable,
    item?.comb,
    item?.connector,
    cables,
    combs,
    connectors,
    category,
    setItem,
  ]);

  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{item._id ? "Edit Item" : "Add New Item"}</DialogTitle>
        </DialogHeader>

        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          {/* Standard fields */}
          {fieldsConfig[category]?.map((field) => {
            if (
              category === "cables" &&
              ["type", "wireCounts", "price"].includes(field.name)
            ) {
              return null; // Handled separately for cables
            }
            if (
              category === "prebuilts" &&
              ["cable", "comb", "connector"].includes(field.name)
            ) {
              return null; // Handled separately for prebuilts
            }
            if (field.type === "text" || field.type === "number") {
              return (
                <div key={field.name}>
                  <label className="block font-semibold mb-1">
                    {field.name.charAt(0).toUpperCase() + field.name.slice(1)}
                  </label>
                  <Input
                    type={field.type}
                    placeholder={
                      field.name.charAt(0).toUpperCase() + field.name.slice(1)
                    }
                    value={item[field.name] || ""}
                    onChange={(e) =>
                      setItem({
                        ...item,
                        [field.name]:
                          field.type === "number"
                            ? parseFloat(e.target.value) || 0
                            : e.target.value,
                      })
                    }
                  />
                </div>
              );
            }
            // ✅ Select field
            if (field.type === "select") {
              return (
                <div key={field.name}>
                  <label className="block font-semibold mb-1">
                    {field.name.charAt(0).toUpperCase() + field.name.slice(1)}
                  </label>
                  <Select
                    value={item[field.name] || ""}
                    onValueChange={(value) =>
                      setItem({ ...item, [field.name]: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${field.name}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              );
            }

            // ✅ Boolean field
            if (field.type === "boolean") {
              return (
                <div
                  key={field.name}
                  className="flex items-center justify-between"
                >
                  <label>{field.name}</label>
                  <Switch
                    checked={item[field.name] ?? false}
                    onCheckedChange={(checked) =>
                      setItem({ ...item, [field.name]: checked })
                    }
                  />
                </div>
              );
            }

            // ✅ Date field
            if (["startDate", "endDate"].includes(field.name)) {
              return (
                <div key={field.name}>
                  <label className="block font-semibold mb-1">
                    {field.name.charAt(0).toUpperCase() + field.name.slice(1)}
                  </label>
                  <Input
                    type="date"
                    value={item[field.name]?.split("T")[0] || ""}
                    onChange={(e) =>
                      setItem({ ...item, [field.name]: e.target.value })
                    }
                  />
                </div>
              );
            }
            return (
              <div key={field.name}>
                <label className="block font-semibold mb-1">
                  {field.name.charAt(0).toUpperCase() + field.name.slice(1)}
                </label>
                <Input
                  type={field.type}
                  placeholder={field.name}
                  value={item[field.name] || ""}
                  onChange={(e) =>
                    setItem({
                      ...item,
                      [field.name]:
                        field.type === "number"
                          ? parseFloat(e.target.value) || 0
                          : e.target.value,
                    })
                  }
                />
              </div>
            );
          })}

          {/* Special case for Cables */}
          {category === "cables" && (
            <div className="flex flex-col gap-4">
              {/* Cable Type Dropdown */}
              <div>
                <label className="block font-semibold mb-1">Cable Type</label>
                <select
                  className="border rounded p-2 w-full"
                  value={item.type || "full"}
                  onChange={(e) => setItem({ ...item, type: e.target.value })}
                >
                  <option value="full">Full Length</option>
                  <option value="extension">Extension</option>
                </select>
              </div>

              {/* Wire Counts Dropdown */}
              <div>
                <label className="block font-semibold mb-1">Wire Counts</label>
                <select
                  className="border rounded p-2 w-full"
                  value={item.wireCounts || 2}
                  onChange={(e) =>
                    setItem({ ...item, wireCounts: parseInt(e.target.value) })
                  }
                >
                  {[...Array(11)].map((_, i) => {
                    const value = i + 2;
                    return (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* If Extension → show only price */}
              {item.type === "extension" && (
                <div>
                  <label className="block font-semibold mb-1">Price ($)</label>
                  <Input
                    type="number"
                    value={item.price || ""}
                    onChange={(e) =>
                      setItem({ ...item, price: parseFloat(e.target.value) })
                    }
                  />
                </div>
              )}

              {/* If Full Length → show options */}
              {item.type === "full" && (
                <div className="flex flex-col gap-3">
                  <label className="font-semibold">
                    Length & Price Options
                  </label>
                  {(item.options || []).map((opt: any, idx: number) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <Input
                        type="number"
                        placeholder="Length (mm)"
                        value={opt.length}
                        onChange={(e) => {
                          const newOptions = [...item.options];
                          newOptions[idx].length =
                            parseInt(e.target.value) || 0;
                          setItem({ ...item, options: newOptions });
                        }}
                      />
                      <Input
                        type="number"
                        placeholder="Price ($)"
                        value={opt.price}
                        onChange={(e) => {
                          const newOptions = [...item.options];
                          newOptions[idx].price =
                            parseFloat(e.target.value) || 0;
                          setItem({ ...item, options: newOptions });
                        }}
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => {
                          const newOptions = item.options.filter(
                            (_: any, i: number) => i !== idx
                          );
                          setItem({ ...item, options: newOptions });
                        }}
                      >
                        ✕
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      setItem({
                        ...item,
                        options: [
                          ...(item.options || []),
                          { length: 0, price: 0 },
                        ],
                      })
                    }
                  >
                    + Add Option
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Special case for Prebuilts */}
          {category === "prebuilts" && (
            <div className="flex flex-col gap-4">
              {/* Cable Selection */}
              <div>
                <label className="block font-semibold mb-1">Cable</label>
                <Select
                  value={item.cable?._id || ""}
                  onValueChange={(value) => {
                    const selectedCable =
                      cables.find((c: Cable) => c._id === value) || {};
                    setItem({ ...item, cable: selectedCable });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a cable" />
                  </SelectTrigger>
                  <SelectContent>
                    {cables.map((cable: Cable) => (
                      <SelectItem key={cable._id} value={cable._id}>
                        {cable.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Comb Selection */}
              <div>
                <label className="block font-semibold mb-1">Comb</label>
                <Select
                  value={item.comb?._id || ""}
                  onValueChange={(value) => {
                    const selectedComb =
                      combs.find((c: Comb) => c._id === value) || {};
                    setItem({ ...item, comb: selectedComb });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a comb" />
                  </SelectTrigger>
                  <SelectContent>
                    {combs.map((comb: Comb) => (
                      <SelectItem key={comb._id} value={comb._id}>
                        {comb.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Connector Selection */}
              <div>
                <label className="block font-semibold mb-1">Connector</label>
                <Select
                  value={item.connector?._id || ""}
                  onValueChange={(value) => {
                    const selectedConnector =
                      connectors.find((c: Connector) => c._id === value) || {};
                    setItem({ ...item, connector: selectedConnector });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a connector" />
                  </SelectTrigger>
                  <SelectContent>
                    {connectors.map((connector: Connector) => (
                      <SelectItem key={connector._id} value={connector._id}>
                        {connector.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* In Stock */}
          {category !== "colors" && (
            <div>
              <label className="block font-semibold mb-1">In Stock</label>
              <Input
                type="number"
                value={item.inStock || 0}
                onChange={(e) =>
                  setItem({ ...item, inStock: parseInt(e.target.value) || 0 })
                }
              />
            </div>
          )}

          {/* Active */}
          <div className="flex items-center justify-between">
            <label>Active</label>
            <Switch
              checked={item.active ?? true}
              onCheckedChange={(checked) =>
                setItem({ ...item, active: checked })
              }
            />
          </div>

          <Button type="submit">{item._id ? "Save Changes" : "Create"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;

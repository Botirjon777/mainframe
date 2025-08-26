type Category = "cables" | "combs" | "connectors" | "colors" | "prebuilts" | "coupons";

export const fieldsConfig: Record<
  Category,
  { name: string; type: string; options?: string[] }[]
> = {
  cables: [
    { name: "modelName", type: "text" },
    { name: "name", type: "text" },
    { name: "type", type: "select", options: ["full", "extension"] }, // 🔹 new
    { name: "wireCounts", type: "number" },
    { name: "fixedLength", type: "number" }, // only for extension cables
    { name: "image", type: "text" },
  ],
  combs: [
    { name: "name", type: "text" },
    { name: "modelName", type: "text" },
    { name: "price", type: "number" },
    { name: "type", type: "text" },
    { name: "color", type: "text" },
    { name: "quantity", type: "number" },
    { name: "image", type: "text" },
  ],
  connectors: [
    { name: "name", type: "text" },
    { name: "modelName", type: "text" },
    { name: "price", type: "number" },
    { name: "type", type: "select", options: ["inside", "outside"] }, // 🔹 fixed
    { name: "color", type: "text" },
    { name: "image", type: "text" },
    { name: "quantity", type: "number" },
  ],
  colors: [
    { name: "name", type: "text" },
    { name: "hex", type: "text" },
    { name: "pattern", type: "text" },
    {
      name: "category",
      type: "select",
      options: ["wire", "comb", "connector", "general"], // 🔹 fixed
    },
  ],
  prebuilts: [
    { name: "name", type: "text" },
    { name: "cable", type: "select" }, // Will be populated dynamically
    { name: "comb", type: "select" },
    { name: "connector", type: "select" },
    { name: "price", type: "number" },
    { name: "inStock", type: "number" },
    { name: "image", type: "text" },
    { name: "active", type: "boolean" },
  ],
  coupons: [
    { name: "code", type: "text" },
    { name: "discountType", type: "select", options: ["percent", "fixed"] },
    { name: "discountValue", type: "number" },
    { name: "minPrice", type: "number" },
    { name: "usageLimit", type: "number" },
    { name: "perUserLimit", type: "number" },
    { name: "startDate", type: "text" }, // will use date input in UI
    { name: "endDate", type: "text" },   // will use date input in UI
    { name: "active", type: "boolean" },
  ],
};

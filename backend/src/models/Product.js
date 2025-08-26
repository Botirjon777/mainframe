import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    images: [{ type: String }],
    inStock: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
    // optionally store configuration presets, etc.
    meta: { type: Object, default: {} },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);

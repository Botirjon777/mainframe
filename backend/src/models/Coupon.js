// models/Coupon.js
import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
    },
    discountType: {
      type: String,
      enum: ["percent", "fixed"], // percent or fixed amount
      required: true,
    },
    discountValue: {
      type: Number,
      required: true,
    },
    minPrice: {
      type: Number,
      default: 0, // min order price for coupon to work
    },
    maxUsage: {
      type: Number,
      default: 10, // total number of uses allowed
    },
    usedCount: {
      type: Number,
      default: 0, // how many times used overall
    },
    perUserLimit: {
      type: Number,
      default: 2, // max usage per email/user
    },
    validFrom: {
      type: Date,
      required: true,
    },
    validUntil: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // Track usage per user
    usedBy: [
      {
        email: { type: String },
        count: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Coupon", couponSchema);

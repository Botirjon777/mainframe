import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cableType: {
      type: String,
      required: true,
      enum: ["extension", "full-length"],
    },
    cableLength: {
      type: String,
      required: true,
    },
    cableModel: {
      type: String,
      required: true,
    },
    wireCount: {
      type: Number,
      required: true,
    },
    wireColors: [{
      wireIndex: Number,
      colorId: String,
      colorName: String,
      colorHex: String,
    }],
    combType: {
      type: String,
      required: true,
    },
    combQuantity: {
      type: Number,
      required: true,
    },
    combColorId: {
      type: String,
      required: true,
    },
    combColorName: {
      type: String,
      required: true,
    },
    connectorType: {
      type: String,
      required: true,
    },
    connectorColorId: {
      type: String,
      required: true,
    },
    connectorColorName: {
      type: String,
      required: true,
    },
    psuOption: {
      type: String,
      default: null,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["pending", "paid", "processing", "shipped", "delivered", "canceled"],
      default: "pending",
    },
    customerInfo: {
      name: String,
      email: String,
      phone: String,
      address: {
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String,
      },
    },
    paymentInfo: {
      method: String,
      transactionId: String,
      paidAt: Date,
    },
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
// models/products/mainProduct.model.js
import mongoose from "mongoose";

const mainProductSchema = new mongoose.Schema(
  {
    cable: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cable",
      required: true,
    },
    connectors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Connector" }],
    combs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comb" }],
  },
  { timestamps: true }
);

// Virtual field to calculate final price
mainProductSchema.virtual("finalPrice").get(function () {
  if (
    !this.populated("cable") &&
    !this.populated("connectors") &&
    !this.populated("combs")
  ) {
    return null; // must populate first to calculate
  }

  let total = 0;
  if (this.cable?.price) total += this.cable.price;
  if (this.connectors?.length)
    total += this.connectors.reduce((sum, c) => sum + (c.price || 0), 0);
  if (this.combs?.length)
    total += this.combs.reduce((sum, c) => sum + (c.price || 0), 0);

  return total;
});

export const MainProduct = mongoose.model("MainProduct", mainProductSchema);

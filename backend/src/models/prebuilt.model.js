import mongoose from "mongoose";

const PrebuiltSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    cable: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cable",
      required: true,
    },
    comb: { type: mongoose.Schema.Types.ObjectId, ref: "Comb", required: true },
    connector: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Connector",
      required: true,
    },
    price: { type: Number, required: true },
    inStock: { type: Number, required: true, default: 0 },
    image: { type: String },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Prebuilt", PrebuiltSchema);

import mongoose from "mongoose";

const colorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    hex: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          return /^#[0-9A-F]{6}$/i.test(v);
        },
        message: 'Hex color must be in format #RRGGBB'
      }
    },
    pattern: {
      type: String,
      default: null,
    },
    active: {
      type: Boolean,
      default: true,
    },
    category: {
      type: String,
      enum: ["wire", "comb", "connector", "general"],
      default: "general",
    },
  },
  { timestamps: true }
);

export const Color = mongoose.model("Color", colorSchema);
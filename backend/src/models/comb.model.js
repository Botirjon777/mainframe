import mongoose from "mongoose";
import slugify from "slugify";

const combSchema = new mongoose.Schema({
  modelName: {
    type: String,
    required: [true, "A cable must have a model name"],
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: [true, "A comb must have a name"],
    trim: true,
    maxlength: [
      100,
      "A comb name must have less than or equal to 100 characters",
    ],
    minlength: [2, "A comb name must have more than or equal to 2 characters"],
  },
  slug: {
    type: String,
    unique: true,
  },
  type: {
    type: String,
    required: [true, "A comb must have a type"],
    enum: {
      values: ["stealth", "overkill", "clickwerk"],
      message: "Type must be either: stealth, overkill, or clickwerk",
    },
  },
  quantity: {
    type: Number,
    required: [true, "A comb must have a quantity"],
    min: [0, "Quantity must be at least 0"],
  },
  price: {
    type: Number,
    required: [true, "A comb must have a price"],
    min: [0, "Price must be at least 0"],
  },
  color: {
    type: String,
    required: [true, "A comb must have a color"],
    trim: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
  inStock: {
    type: Number,
    default: 0,
    min: [0, "Stock must be at least 0"],
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    select: false,
  },
});

// Pre-save middleware to generate slug from name
combSchema.pre("save", function (next) {
  if (this.isModified("name") || this.isNew) {
    this.slug = slugify(this.name, { lower: true });
  }
  next();
});

const Comb = mongoose.model("Comb", combSchema);

export default Comb;

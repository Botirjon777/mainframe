import mongoose from "mongoose";
import slugify from "slugify";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "A product must have a name"],
    trim: true,
    maxlength: [
      100,
      "A product name must have less than or equal to 100 characters",
    ],
    minlength: [
      2,
      "A product name must have more than or equal to 2 characters",
    ],
  },
  slug: {
    type: String,
    unique: true,
  },
  price: {
    type: Number,
    required: [true, "A product must have a price"],
    min: [0, "Price must be at least 0"],
  },
  cable: {
    type: mongoose.Schema.ObjectId,
    ref: "Cable",
    required: [true, "A product must have a cable"],
  },
  comb: {
    type: mongoose.Schema.ObjectId,
    ref: "Comb",
    required: [true, "A product must have a comb"],
  },
  connector: {
    type: mongoose.Schema.ObjectId,
    ref: "Connector",
    required: [true, "A product must have a connector"],
  },
  psu: {
    type: String,
    trim: true,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    select: false,
  },
});

// Pre-save middleware to generate slug from name
productSchema.pre("save", function (next) {
  if (this.isModified("name") || this.isNew) {
    this.slug = slugify(this.name, { lower: true });
  }
  next();
});

// Populate referenced documents when querying
productSchema.pre(/^find/, function (next) {
  this.populate({
    path: "cable",
    select: "name slug price length wireCounts",
  })
    .populate({
      path: "comb",
      select: "name slug type quantity price color",
    })
    .populate({
      path: "connector",
      select: "name slug price type color quantity",
    });
  next();
});

const Product = mongoose.model("Product", productSchema);

export default Product;

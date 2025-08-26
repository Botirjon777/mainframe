import mongoose from "mongoose";
import slugify from "slugify";

const cableSchema = new mongoose.Schema({
  modelName: {
    type: String,
    required: [true, "A cable must have a model name"],
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: [true, "A cable must have a name"],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  type: {
    type: String,
    enum: ["full", "extension"],
    required: [true, "A cable must have a type (full or extension)"],
  },
  wireCounts: {
    type: Number,
    required: [true, "A cable must have wire counts"],
  },
  // Only for full length cables
  options: [
    {
      length: {
        type: Number, // in mm or inches
        required: function () {
          return this.type === "full";
        },
      },
      price: {
        type: Number,
        required: function () {
          return this.type === "full";
        },
        min: [0, "Price must be at least 0"],
      },
    },
  ],
  // Only for extension cables
  extensionLength: {
    type: Number,
    default: 280,
    required: function () {
      return this.type === "extension";
    },
  },
  price: {
    type: Number,
    required: function () {
      return this.type === "extension";
    },
    min: [0, "Price must be at least 0"],
  },
  image: String,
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

cableSchema.pre("save", function (next) {
  if (this.isModified("name") || this.isNew) {
    this.slug = slugify(this.name, { lower: true });
  }
  next();
});

const Cable = mongoose.model("Cable", cableSchema);
export default Cable;

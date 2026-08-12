const mongoose = require("mongoose");

const batterySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    voltage: {
      type: Number,
      required: true,
    },
    technology: {
      type: String,
      enum: ["Lithium", "Gel", "AGM", "Lead Acid"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    warranty: {
      type: Number,
      default: 2,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Battery", batterySchema);
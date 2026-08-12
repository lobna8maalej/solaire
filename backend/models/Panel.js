const mongoose = require("mongoose");

const panelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    power: {
      type: Number,
      required: true,
    },
    technology: {
      type: String,
      enum: ["Monocrystalline", "Polycrystalline", "Thin Film"],
      required: true,
    },
    efficiency: {
      type: Number,
    },
    dimensions: {
      type: String,
    },
    weight: {
      type: Number,
    },
    warranty: {
      type: Number,
      default: 25,
    },
    price: {
      type: Number,
      required: true,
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

module.exports = mongoose.model("Panel", panelSchema);
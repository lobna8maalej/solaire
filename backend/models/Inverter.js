const mongoose = require("mongoose");

const inverterSchema = new mongoose.Schema(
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
    type: {
      type: String,
      enum: ["String", "Micro", "Hybrid", "Off-Grid"],
      required: true,
    },
    efficiency: {
      type: Number,
    },
    inputVoltage: {
      type: Number,
    },
    outputVoltage: {
      type: Number,
    },
    warranty: {
      type: Number,
      default: 5,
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

module.exports = mongoose.model("Inverter", inverterSchema);
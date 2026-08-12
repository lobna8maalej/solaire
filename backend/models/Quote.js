const mongoose = require("mongoose");

const quoteSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    serviceType: {
      type: String,
      enum: ["Residential", "Commercial", "Industrial"],
      required: true,
    },
    estimatedConsumption: {
      type: Number,
      required: true,
    },
    budget: {
      type: Number,
    },
    message: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Quote", quoteSchema);
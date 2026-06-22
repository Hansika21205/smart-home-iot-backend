const mongoose = require("mongoose");

const emergencyAlertSchema = new mongoose.Schema(
  {
    house_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "House",
      required: true,
    },

    device_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: true,
    },

    alert_type: {
      type: String,
      required: true,
    },

    current_value: {
      type: Number,
      default: null,
    },

    threshold_value: {
      type: Number,
      default: null,
    },

    message: {
      type: String,
      required: true,
    },

    severity: {
      type: String,
      enum: ["low", "high", "critical"],
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "resolved"],
      default: "active",
    },

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "EmergencyAlert",
  emergencyAlertSchema
);
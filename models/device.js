const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema(
  {
    house_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "House",
      required: true,
    },

    device_name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["light", "fan", "thermostat", "door_lock"],
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    model_number: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["online", "offline"],
      default: "offline",
    },

    last_seen: {
      type: Date,
      default: null,
    },

    current_state: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Device", deviceSchema);
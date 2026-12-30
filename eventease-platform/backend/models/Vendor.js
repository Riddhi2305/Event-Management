const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    businessName: { type: String, required: true, trim: true },
    services: [{ type: mongoose.Schema.Types.ObjectId, ref: "Service" }],
    availability: [{ type: String, default: [] }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", vendorSchema);

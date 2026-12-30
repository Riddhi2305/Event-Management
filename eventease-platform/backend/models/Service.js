const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    images: [{ type: String, default: [] }],
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true }
  },
  { timestamps: true }
);

serviceSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("Service", serviceSchema);

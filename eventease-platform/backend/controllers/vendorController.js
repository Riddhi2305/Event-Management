const Vendor = require("../models/Vendor");
const Service = require("../models/Service");

const getVendorProfile = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ userId: req.user.id }).populate("services");
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const createOrUpdateVendor = async (req, res) => {
  const { businessName, availability } = req.body;
  try {
    let vendor = await Vendor.findOne({ userId: req.user.id });
    if (!vendor) {
      vendor = await Vendor.create({ userId: req.user.id, businessName, availability: availability || [] });
    } else {
      if (businessName) vendor.businessName = businessName;
      if (availability) vendor.availability = availability;
      await vendor.save();
    }
    res.status(200).json(vendor);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getVendorServices = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ userId: req.user.id });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    const services = await Service.find({ vendorId: vendor._id }).sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getVendorProfile, createOrUpdateVendor, getVendorServices };

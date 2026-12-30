const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Vendor = require("../models/Vendor");

const createBooking = async (req, res) => {
  try {
    const { serviceId, eventDate } = req.body;
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: "Service not found" });
    const booking = await Booking.create({
      userId: req.user.id,
      serviceId,
      eventDate,
      totalAmount: service.price
    });
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id).populate("serviceId");
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (req.user.role === "vendor") {
      const vendor = await Vendor.findOne({ userId: req.user.id });
      if (!vendor || String(booking.serviceId.vendorId) !== String(vendor._id)) {
        return res.status(403).json({ message: "Forbidden" });
      }
    }
    booking.status = status;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getUserBookings = async (req, res) => {
  try {
    const list = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getVendorBookings = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ userId: req.user.id });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    const servicesOfVendor = await Service.find({ vendorId: vendor._id }).select("_id");
    const ids = servicesOfVendor.map((s) => s._id);
    const list = await Booking.find({ serviceId: { $in: ids } }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { createBooking, updateBookingStatus, getUserBookings, getVendorBookings };

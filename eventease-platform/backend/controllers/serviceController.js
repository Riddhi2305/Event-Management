const { validationResult } = require("express-validator");
const Service = require("../models/Service");
const Vendor = require("../models/Vendor");
const path = require("path");

const createService = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    let vendorId = req.body.vendorId;
    if (req.user.role === "vendor") {
      const vendor = await Vendor.findOne({ userId: req.user.id });
      if (!vendor) return res.status(400).json({ message: "Vendor profile required" });
      vendorId = vendor._id;
    }
    const files = req.files || [];
    const images = files.map((f) => `/uploads/${path.basename(f.path)}`);
    const service = await Service.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      images,
      vendorId
    });
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getServices = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, q } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };
    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Service.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Service.countDocuments(filter)
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit) || 1) });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getServiceById = async (req, res) => {
  try {
    const s = await Service.findById(req.params.id);
    if (!s) return res.status(404).json({ message: "Service not found" });
    res.json(s);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const updateService = async (req, res) => {
  try {
    const s = await Service.findById(req.params.id);
    if (!s) return res.status(404).json({ message: "Service not found" });
    if (req.user.role === "vendor") {
      const vendor = await Vendor.findOne({ userId: req.user.id });
      if (!vendor || String(s.vendorId) !== String(vendor._id)) {
        return res.status(403).json({ message: "Forbidden" });
      }
    }
    const files = req.files || [];
    const images = files.map((f) => `/uploads/${path.basename(f.path)}`);
    if (req.body.title) s.title = req.body.title;
    if (req.body.description) s.description = req.body.description;
    if (req.body.category) s.category = req.body.category;
    if (req.body.price !== undefined) s.price = req.body.price;
    if (images.length) s.images = s.images.concat(images);
    await s.save();
    res.json(s);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteService = async (req, res) => {
  try {
    const s = await Service.findById(req.params.id);
    if (!s) return res.status(404).json({ message: "Service not found" });
    if (req.user.role === "vendor") {
      const vendor = await Vendor.findOne({ userId: req.user.id });
      if (!vendor || String(s.vendorId) !== String(vendor._id)) {
        return res.status(403).json({ message: "Forbidden" });
      }
    }
    await s.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { createService, getServices, getServiceById, updateService, deleteService };

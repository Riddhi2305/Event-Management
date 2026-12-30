const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");
const Vendor = require("../models/Vendor");
const Service = require("../models/Service");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");
const Notification = require("../models/Notification");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const run = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    const existingAdmin = await User.findOne({ email: "admin@gmail.com" });
    const existingVendorUser = await User.findOne({ email: "vendor@gmail.com" });
    const existingUser = await User.findOne({ email: "user@gmail.com" });

    const admin =
      existingAdmin ||
      (await User.create({
        name: "Admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin"
      }));

    const vendorUser =
      existingVendorUser ||
      (await User.create({
        name: "Vendor",
        email: "vendor@gmail.com",
        password: "vendor123",
        role: "vendor"
      }));

    let vendor = await Vendor.findOne({ userId: vendorUser._id });
    if (!vendor) {
      vendor = await Vendor.create({ userId: vendorUser._id, businessName: "Vendor Co", availability: [] });
    }

    const user =
      existingUser ||
      (await User.create({
        name: "User",
        email: "user@gmail.com",
        password: "user123",
        role: "user"
      }));

    let service = await Service.findOne({ vendorId: vendor._id, title: "Sample Photography" });
    if (!service) {
      service = await Service.create({
        title: "Sample Photography",
        description: "Wedding package",
        category: "photo",
        price: 5000,
        images: [],
        vendorId: vendor._id
      });
    }

    let booking = await Booking.findOne({ userId: user._id, serviceId: service._id });
    if (!booking) {
      booking = await Booking.create({
        userId: user._id,
        serviceId: service._id,
        eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        totalAmount: service.price,
        status: "Pending"
      });
    }

    let payment = await Payment.findOne({ bookingId: booking._id });
    if (!payment) {
      payment = await Payment.create({
        bookingId: booking._id,
        amount: booking.totalAmount,
        paymentStatus: "paid",
        provider: "mock",
        transactionId: `txn_${Date.now()}`
      });
    }

    await Notification.create({
      userId: user._id,
      message: "Your booking has been created",
      readStatus: false
    });

    const counts = {
      users: await User.countDocuments(),
      vendors: await Vendor.countDocuments(),
      services: await Service.countDocuments(),
      bookings: await Booking.countDocuments(),
      payments: await Payment.countDocuments(),
      notifications: await Notification.countDocuments()
    };

    console.log("Seed complete:", counts);
    console.log("Admin login -> admin@gmail.com / admin123");
    console.log("Vendor login -> vendor@gmail.com / vendor123");
    console.log("User login -> user@gmail.com / user123");
    process.exit(0);
  } catch (e) {
    console.error("Seed error", e);
    process.exit(1);
  }
};

run();

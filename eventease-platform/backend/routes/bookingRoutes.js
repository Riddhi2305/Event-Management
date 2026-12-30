const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { createBooking, updateBookingStatus, getUserBookings, getVendorBookings } = require("../controllers/bookingController");

const router = express.Router();

router.post("/", auth, role("user", "admin"), createBooking);
router.get("/me", auth, role("user", "admin"), getUserBookings);
router.get("/vendor/me", auth, role("vendor", "admin"), getVendorBookings);
router.patch("/:id/status", auth, role("vendor", "admin"), updateBookingStatus);

module.exports = router;

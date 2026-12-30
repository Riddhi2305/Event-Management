const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { createPayment, getPaymentByBooking } = require("../controllers/paymentController");

const router = express.Router();

router.post("/", auth, role("user", "admin"), createPayment);
router.get("/booking/:bookingId", auth, getPaymentByBooking);

module.exports = router;

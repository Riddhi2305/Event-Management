const Payment = require("../models/Payment");
const Booking = require("../models/Booking");

const createPayment = async (req, res) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    const payment = await Payment.create({
      bookingId,
      amount: booking.totalAmount,
      paymentStatus: "paid",
      provider: "mock",
      transactionId: `txn_${Date.now()}`
    });
    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getPaymentByBooking = async (req, res) => {
  try {
    const payment = await Payment.findOne({ bookingId: req.params.bookingId });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { createPayment, getPaymentByBooking };

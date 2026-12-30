const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { getVendorProfile, createOrUpdateVendor, getVendorServices } = require("../controllers/vendorController");

const router = express.Router();

router.get("/me", auth, role("vendor", "admin"), getVendorProfile);
router.post("/me", auth, role("vendor", "admin"), createOrUpdateVendor);
router.put("/me", auth, role("vendor", "admin"), createOrUpdateVendor);
router.get("/services", auth, role("vendor", "admin"), getVendorServices);

module.exports = router;

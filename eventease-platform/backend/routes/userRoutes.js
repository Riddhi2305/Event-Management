const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { listUsers, getProfile, updateProfile, getNotifications, markNotificationRead } = require("../controllers/userController");

const router = express.Router();

router.get("/", auth, role("admin"), listUsers);
router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);
router.get("/notifications", auth, getNotifications);
router.patch("/notifications/:id/read", auth, markNotificationRead);

module.exports = router;

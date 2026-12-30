const express = require("express");
const { body } = require("express-validator");
const multer = require("multer");
const path = require("path");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { createService, getServices, getServiceById, updateService, deleteService } = require("../controllers/serviceController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  }
});

const upload = multer({ storage });

router.get("/", getServices);
router.get("/:id", getServiceById);

router.post(
  "/",
  auth,
  role("vendor", "admin"),
  upload.array("images", 5),
  [body("title").notEmpty(), body("description").notEmpty(), body("category").notEmpty(), body("price").isNumeric()],
  createService
);

router.put("/:id", auth, role("vendor", "admin"), upload.array("images", 5), updateService);
router.delete("/:id", auth, role("vendor", "admin"), deleteService);

module.exports = router;

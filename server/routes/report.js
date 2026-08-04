const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const adminOnly = require("../middleware/adminOnly");
const reportController = require("../controllers/reportController");

router.get("/", auth, adminOnly, reportController.getReport);

module.exports = router;
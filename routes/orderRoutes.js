const express = require("express");
const router = express.Router();
const { addOrderItems, getMyOrders } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, addOrderItems);
router.get("/my", protect, getMyOrders);

module.exports = router;

const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => res.json({ ok: true }));

// เพิ่มหมวด API ใหม่ที่นี่ บรรทัดเดียวต่อหมวด เช่น router.use("/items", require("./items"));
router.use("/auth", require("./auth"));

module.exports = router;

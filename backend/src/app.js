require("dotenv").config();
const express = require("express");
const cors = require("cors");

if (!process.env.JWT_SECRET) throw new Error("ต้องตั้ง JWT_SECRET ในไฟล์ .env หรือ environment ของ Render");

const app = express();
app.set("trust proxy", 1); // อยู่หลัง proxy ของ Render ให้เห็น IP จริง (ใช้กับ rate limit)

// ใช้ Bearer token ไม่ใช้ cookie จึงเปิดให้ทุก origin ได้ (แอปนักเรียนรันได้ทั้งเบราว์เซอร์และ Capacitor)
// ถ้าต้องจำกัด ให้ตั้ง CORS_ORIGINS=url1,url2
const origins = (process.env.CORS_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
app.use(cors({ origin: origins.length ? origins : true }));
app.use(express.json({ limit: "100kb" }));
app.use("/api", require("./routes"));

app.use("/api", (req, res) => res.status(404).json({ error: "ไม่พบ API นี้" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status && err.status < 500 ? err.message : "เกิดข้อผิดพลาดที่เซิร์ฟเวอร์" });
});

module.exports = app;

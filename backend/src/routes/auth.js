const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { users } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// กันเดารหัสผ่าน: ผิดเกิน 10 ครั้งต่อ 15 นาที (นับเฉพาะครั้งที่ล้มเหลว) ต่อ IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "ลองผิดหลายครั้งเกินไป กรุณารอ 15 นาทีแล้วลองใหม่" },
});

const publicUser = u => ({ username: u.studentId, studentId: u.studentId, name: u.name });

// POST /api/auth/login  { username, password } -> { token, user }   (username = รหัสนักเรียน)
router.post("/login", loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
    return res.status(400).json({ error: "ต้องส่ง username และ password" });
  }
  const u = await (await users()).findOne({ studentId: username.trim() });
  // ข้อความเดียวกันทั้งกรณีไม่พบผู้ใช้และรหัสผิด เพื่อไม่บอกว่ามีรหัสนี้ในระบบหรือไม่
  if (!u || !bcrypt.compareSync(password, u.passwordHash)) {
    return res.status(401).json({ error: "รหัสนักเรียนหรือรหัสผ่านไม่ถูกต้อง" });
  }
  const token = jwt.sign({ sub: u.studentId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "8h",
  });
  res.json({ token, user: publicUser(u) });
});

// GET /api/auth/me  (ต้องแนบ Bearer token)
router.get("/me", requireAuth, async (req, res) => {
  const u = await (await users()).findOne({ studentId: req.user.studentId });
  if (!u) return res.status(401).json({ error: "ไม่พบผู้ใช้" });
  res.json({ user: publicUser(u) });
});

// POST /api/auth/change-password  { oldPassword, newPassword }
router.post("/change-password", requireAuth, async (req, res) => {
  const { oldPassword, newPassword } = req.body || {};
  if (typeof oldPassword !== "string" || typeof newPassword !== "string") {
    return res.status(400).json({ error: "ต้องส่ง oldPassword และ newPassword" });
  }
  if (newPassword.length < 6) return res.status(400).json({ error: "รหัสผ่านใหม่ต้องยาวอย่างน้อย 6 ตัวอักษร" });
  const col = await users();
  const u = await col.findOne({ studentId: req.user.studentId });
  if (!u || !bcrypt.compareSync(oldPassword, u.passwordHash)) {
    return res.status(401).json({ error: "รหัสผ่านเดิมไม่ถูกต้อง" });
  }
  await col.updateOne({ studentId: u.studentId }, { $set: { passwordHash: bcrypt.hashSync(newPassword, 10), passwordChanged: true } });
  res.json({ ok: true });
});

module.exports = router;

const jwt = require("jsonwebtoken");

// ตรวจ header  Authorization: Bearer <token>  แล้วใส่ข้อมูลผู้ใช้ไว้ที่ req.user
function requireAuth(req, res, next) {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || "");
  if (!m) return res.status(401).json({ error: "ต้องเข้าสู่ระบบก่อน" });
  try {
    const p = jwt.verify(m[1], process.env.JWT_SECRET);
    req.user = { studentId: p.sub };
    next();
  } catch {
    res.status(401).json({ error: "token ไม่ถูกต้องหรือหมดอายุ" });
  }
}

module.exports = { requireAuth };

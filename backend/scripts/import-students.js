// นำเข้ารายชื่อนักเรียนจากไฟล์ CSV เข้า MongoDB
// ใช้:  node scripts/import-students.js data/students.csv
// ไฟล์ CSV: บรรทัดแรกเป็นหัวคอลัมน์ มีคอลัมน์ "รหัส" (หรือ studentId) และ "ชื่อ" (หรือ name)
// รหัสผ่านเริ่มต้น = รหัสนักเรียน  คนที่เปลี่ยนรหัสผ่านเองแล้วจะไม่ถูกเขียนทับ
require("dotenv").config();
const fs = require("fs");
const bcrypt = require("bcryptjs");
const { users, closeDb } = require("../src/db");

function parseCsv(text) {
  const rows = [];
  for (const line of text.replace(/^﻿/, "").split(/\r?\n/)) {
    if (!line.trim()) continue;
    const cells = []; let cur = "", q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === "," && !q) { cells.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    cells.push(cur.trim()); rows.push(cells);
  }
  return rows;
}

(async () => {
  const file = process.argv[2];
  if (!file) { console.error("ใช้: node scripts/import-students.js ไฟล์.csv"); process.exit(1); }
  const [head, ...body] = parseCsv(fs.readFileSync(file, "utf8"));
  const iId = head.findIndex(h => ["รหัส", "รหัสนักเรียน", "studentId", "id"].includes(h));
  const iName = head.findIndex(h => ["ชื่อ", "ชื่อ-สกุล", "name"].includes(h));
  if (iId < 0 || iName < 0) { console.error('ไม่พบคอลัมน์ "รหัส" และ "ชื่อ" ในบรรทัดแรก'); process.exit(1); }

  const col = await users();
  let added = 0, updated = 0;
  for (const r of body) {
    const studentId = (r[iId] || "").trim(), name = (r[iName] || "").trim();
    if (!studentId) continue;
    const found = await col.findOne({ studentId });
    if (found) { await col.updateOne({ studentId }, { $set: { name } }); updated++; }
    else {
      await col.insertOne({ studentId, name, passwordHash: bcrypt.hashSync(studentId, 10), passwordChanged: false, createdAt: new Date() });
      added++;
    }
  }
  console.log(`นำเข้าเรียบร้อย เพิ่มใหม่ ${added} คน อัปเดตชื่อ ${updated} คน`);
  await closeDb();
})().catch(e => { console.error(e.message); process.exit(1); });

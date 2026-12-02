// นำเข้ารายชื่อนักเรียนเข้า MongoDB
// ใช้:  node scripts/import-students.js ไฟล์.xls|.xlsx|.csv [--dry]
//   .xls/.xlsx  = รายงานรายชื่อของวิทยาลัย (studentNameReport) หาแถวหัว "รหัสประจำตัว" และ "ชื่อ - นามสกุล" ให้เอง
//   .csv        = บรรทัดแรกเป็นหัวคอลัมน์ "รหัส" และ "ชื่อ"
//   --dry       = แสดงจำนวนที่จะนำเข้า ไม่เขียนลงฐานข้อมูล
// รหัสผ่านเริ่มต้น = รหัสนักเรียน  คนที่เปลี่ยนรหัสผ่านเองแล้วจะไม่ถูกเขียนทับ
require("dotenv").config({ quiet: true });
const fs = require("fs");
const path = require("path");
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
  const [head, ...body] = rows;
  const iId = head.findIndex(h => ["รหัส", "รหัสนักเรียน", "studentId", "id"].includes(h));
  const iName = head.findIndex(h => ["ชื่อ", "ชื่อ-สกุล", "name"].includes(h));
  if (iId < 0 || iName < 0) throw new Error('ไม่พบคอลัมน์ "รหัส" และ "ชื่อ" ในบรรทัดแรก');
  return body.map(r => ({ studentId: (r[iId] || "").trim(), name: (r[iName] || "").trim() }));
}

function parseExcel(file) {
  const X = require("xlsx");
  const wb = X.readFile(file);
  const out = [];
  for (const sn of wb.SheetNames) {
    const rows = X.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "" }).map(r => r.map(c => String(c).trim()));
    const h = rows.findIndex(r => r.some(c => c.includes("รหัสประจำตัว")));
    if (h < 0) continue;
    const iId = rows[h].findIndex(c => c.includes("รหัสประจำตัว"));
    const iName = rows[h].findIndex(c => c.includes("ชื่อ"));
    for (const r of rows.slice(h + 1)) {
      if (/^\d{6,}$/.test(r[iId] || "") && r[iName]) out.push({ studentId: r[iId], name: r[iName].replace(/\s+/g, " ") });
    }
  }
  return out;
}

(async () => {
  const file = process.argv[2], dry = process.argv.includes("--dry");
  if (!file) { console.error("ใช้: node scripts/import-students.js ไฟล์.xls|.csv [--dry]"); process.exit(1); }
  const ext = path.extname(file).toLowerCase();
  const list = (ext === ".csv" ? parseCsv(fs.readFileSync(file, "utf8")) : parseExcel(file)).filter(s => s.studentId);
  if (!list.length) { console.error("ไม่พบรายชื่อนักเรียนในไฟล์"); process.exit(1); }
  const dup = list.length - new Set(list.map(s => s.studentId)).size;
  if (dry) { console.log(`พบนักเรียน ${list.length} คน${dup ? ` (รหัสซ้ำ ${dup})` : ""} (--dry ไม่ได้เขียนฐานข้อมูล)`); return; }

  const col = await users();
  let added = 0, updated = 0;
  for (const { studentId, name } of list) {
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

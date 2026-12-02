# Backend แอป Ionic (Express + MongoDB Atlas + JWT)

## API (สำหรับนักเรียน)
ฐาน URL: `https://<ชื่อบริการ>.onrender.com/api` (ครูจะแจ้งที่อยู่จริง)

| Method | Path | ใช้ทำอะไร |
|---|---|---|
| GET | /health | ตรวจว่าเซิร์ฟเวอร์ทำงาน |
| POST | /auth/login | body `{username, password}` (username = รหัสนักเรียน, รหัสผ่านเริ่มต้น = รหัสนักเรียน) ได้ `{token, user}` |
| GET | /auth/me | แนบ `Authorization: Bearer <token>` ได้ข้อมูลผู้ใช้ |
| POST | /auth/change-password | body `{oldPassword, newPassword}` (ยาว 6 ตัวขึ้นไป) ต้องแนบ token |

ผิดเกิน 10 ครั้งใน 15 นาที จะถูกบล็อกชั่วคราว (429) เซิร์ฟเวอร์ฟรีจะหลับเมื่อไม่มีคนใช้ การเรียกครั้งแรกอาจช้า 30-60 วินาที

### ตัวอย่างเรียกจาก Ionic React
```ts
const API = 'https://<ชื่อบริการ>.onrender.com/api';

async function login(username: string, password: string) {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  localStorage.setItem('token', data.token);
  return data.user;
}

async function me() {
  const res = await fetch(`${API}/auth/me`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });
  return res.json();
}
```

## ครู: รันในเครื่อง
1. `cp .env.example .env` แล้วใส่ `MONGODB_URI` และ `JWT_SECRET`
2. `npm install`
3. `npm run import -- data/students.csv` (นำเข้ารายชื่อ)
4. `npm run dev` เปิดที่ http://localhost:3000/api

ไฟล์ CSV: บรรทัดแรกเป็นหัวคอลัมน์ `รหัส,ชื่อ` แล้วตามด้วยนักเรียนคนละบรรทัด
ไฟล์รายชื่ออยู่ใน `.gitignore` จะไม่ขึ้น GitHub

## ครู: เปิดออนไลน์ (ทำเองบนเว็บ)
1. **MongoDB Atlas**: สร้างคลัสเตอร์ฟรี (M0) > Database Access: สร้างผู้ใช้ DB พร้อมรหัสผ่าน > Network Access: เพิ่ม `0.0.0.0/0` > Connect > Drivers คัดลอก connection string (ใส่รหัสผ่านแทน `<password>`)
2. **GitHub**: สร้าง repo ว่างแบบ Private แล้วส่ง URL ให้ Claude push
3. **Render**: New > Blueprint (อ่าน `backend/render.yaml`) หรือ New > Web Service ผูก repo, Root Directory `backend`, Build `npm install`, Start `npm start` แล้วตั้ง Environment: `MONGODB_URI`, `JWT_SECRET`
4. นำเข้ารายชื่อจากเครื่องครู (ตั้ง `MONGODB_URI` เดียวกันใน `.env` ของเครื่อง) ด้วย `npm run import`
5. ทดสอบ `https://<ชื่อ>.onrender.com/api/health`

## เพิ่ม API หมวดใหม่
สร้าง `src/routes/ชื่อหมวด.js` (ใช้ `express.Router()`) แล้วเพิ่ม `router.use("/ชื่อหมวด", require("./ชื่อหมวด"));` ใน `src/routes/index.js`
ถ้าต้องล็อกอินก่อน ใส่ `requireAuth` จาก `src/middleware/auth.js`

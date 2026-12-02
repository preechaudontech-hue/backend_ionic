const { MongoClient } = require("mongodb");

let clientPromise;

// เชื่อมต่อครั้งเดียวแล้วใช้ซ้ำ  ต้องตั้ง MONGODB_URI (ห้ามใส่ในโค้ด)
async function getDb() {
  if (!process.env.MONGODB_URI) throw new Error("ต้องตั้ง MONGODB_URI ในไฟล์ .env หรือ environment ของ Render");
  if (!clientPromise) {
    clientPromise = new MongoClient(process.env.MONGODB_URI).connect().catch(e => { clientPromise = null; throw e; });
  }
  return (await clientPromise).db(process.env.MONGODB_DB || "ionic_app");
}

// คอลเลกชันผู้ใช้: { studentId, name, passwordHash, createdAt }
async function users() {
  const col = (await getDb()).collection("users");
  await col.createIndex({ studentId: 1 }, { unique: true });
  return col;
}

async function closeDb() {
  if (clientPromise) { (await clientPromise).close(); clientPromise = null; }
}

module.exports = { getDb, users, closeDb };

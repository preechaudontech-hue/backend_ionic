// สร้าง ใบงาน_Login_API.html จากโค้ดใน app_steps_login (โค้ดชุดสุดท้ายผ่าน build และทดสอบกับ API จริงใน login_app/ แล้ว)
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const fab = fs.readFileSync(path.join(__dirname, "make_fab.js"), "utf8");
const tpl = "C:/cluade_project/แผนการสอน2569/31901-2013_การพัฒนาไฮบริดแอปพลิเคชัน";
const oldHtml = fs.readFileSync(path.join(tpl, "web", "ฝึกแอปแรก_IonicReact.html"), "utf8");
let head = oldHtml.slice(0, oldHtml.indexOf("</style>"));
head = head.replace(/<title>[^<]*<\/title>/, "<title>ใบงาน Ionic Login API</title>");
head += `.screen .tb{position:absolute;top:0;left:0;right:0;background:#f8f8f8;border-bottom:1px solid #ccc;padding:8px;font-size:14px;font-weight:600}
.lgf{position:absolute;left:14px;right:14px;top:56px;display:flex;flex-direction:column;gap:10px;text-align:left}
.lgf .f{border:1px solid #999;border-radius:6px;padding:8px 10px;font-size:13px;color:#555;background:#fff}
.lgf .e{color:#c5000f;font-size:12px;margin:0}.lgf .ok{font-size:13px;margin:0}
.lgf button,.hm button{background:#3880ff;color:#fff;border:0;border-radius:6px;padding:10px;font-size:14px;font-family:inherit;cursor:pointer}
.hm{position:absolute;left:14px;right:14px;top:56px;text-align:left;display:flex;flex-direction:column;gap:8px}
.hm[hidden]{display:none}
.hm h4{margin:0;font-size:17px}.hm button{background:#92949c;align-self:flex-start;padding:8px 14px}
</style>\n\n`;
const rd = f => fs.readFileSync(path.join(root, "app_steps_login", f), "utf8").replace(/\n$/, "");
const CODE = { s1: rd("s1_Login.tsx"), s1css: rd("s1_Login.css"), s2auth: rd("s2_auth.ts"), s2: rd("s2_Login.tsx"),
  s3auth: rd("s3_auth.ts"), s3: rd("s3_Login.tsx"), s3home: rd("s3_Home.tsx"),
  app1: `import Login from './pages/Login';

// ... ส่วนอื่นของไฟล์เหมือนเดิม ...

<Route path="/home" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/" element={<Navigate to="/login" replace />} />`,
  app3: `import Login from './pages/Login';
import { getToken } from './services/auth';

// ... ส่วนอื่นของไฟล์เหมือนเดิม ...

<Route path="/home" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/" element={<Navigate to={getToken() ? "/home" : "/login"} replace />} />` };
// ตรวจว่าโค้ด App.tsx ที่แสดงในใบงานตรงกับไฟล์จริง
const appReal = fs.readFileSync(path.join(root, "login_app", "src", "App.tsx"), "utf8");
CODE.app3.split("\n").filter(l => l.trim() && !l.startsWith("//")).forEach(l => { if (!appReal.includes(l.trim())) throw new Error("App.tsx ไม่ตรง: " + l); });
for (const [k, f] of [["s3auth", "services/auth.ts"], ["s3", "pages/Login.tsx"], ["s3home", "pages/Home.tsx"]])
  if (CODE[k] !== fs.readFileSync(path.join(root, "login_app", "src", f), "utf8").replace(/\n$/, "")) throw new Error("โค้ดขั้นสุดท้ายไม่ตรงกับ login_app: " + f);

const ln = (code, s) => { const i = code.split("\n").findIndex(l => l.includes(s)); if (i < 0) throw new Error("ไม่พบ: " + s); return i + 1; };
const ex = (code, pairs) => { const o = {}; pairs.forEach(([s, t]) => o[ln(code, s)] = t); return o; };

const EX = {
 app1: ex(CODE.app1, [["import Login", "เรียกหน้า Login ที่เราสร้างในไฟล์ pages/Login.tsx"], ["path=\"/login\"", "เพิ่มเส้นทาง /login ให้เปิดหน้า Login"], ["path=\"/\"", "เมื่อเปิดแอปที่ / ให้ส่งไปหน้า /login (Navigate)"]]),
 s1: ex(CODE.s1, [
  ["import { useState }", "<b>useState</b> เก็บข้อความที่พิมพ์ในช่อง"],
  ["IonInput,", "<b>IonInput</b> ช่องกรอกข้อความของ Ionic ส่วน IonButton คือปุ่ม"],
  ["import './Login.css'", "เรียกไฟล์ CSS ของหน้านี้"],
  ["const [username", "ตัวแปรเก็บรหัสนักเรียนที่พิมพ์ ค่าเริ่มต้นเป็นข้อความว่าง"],
  ["const [password", "ตัวแปรเก็บรหัสผ่านที่พิมพ์"],
  ["const handleSubmit", "ฟังก์ชันที่ทำงานเมื่อกดปุ่มเข้าสู่ระบบ"],
  ["e.preventDefault", "กันไม่ให้ฟอร์มรีโหลดหน้าเว็บ (ค่าเริ่มต้นของฟอร์ม HTML)"],
  ["console.log", "ขั้นนี้ยังไม่เรียก API แค่แสดงค่าที่พิมพ์ใน Console (กด F12) เพื่อตรวจว่าช่องทำงาน"],
  ["<form", "<b>form</b> ครอบช่องกรอก ทำให้กด Enter เพื่อส่งได้ onSubmit เรียก handleSubmit"],
  ["label=\"รหัสนักเรียน\"", "<b>label</b> ข้อความกำกับช่อง <b>fill=\"outline\"</b> ใส่กรอบ"],
  ["value={username}", "แสดงค่าจากตัวแปร username ในช่อง"],
  ["onIonInput", "ทุกครั้งที่พิมพ์ อัปเดตตัวแปรด้วย setUsername (<b>e.detail.value</b> คือข้อความในช่อง)"],
  ["type=\"password\"", "ซ่อนตัวอักษรเป็นจุด"],
  ["<IonButton", "<b>type=\"submit\"</b> กดแล้วส่งฟอร์ม <b>expand=\"block\"</b> ปุ่มเต็มความกว้าง"]]),
 s1css: ex(CODE.s1css, [[".login-box", "จัดฟอร์มกึ่งกลาง กว้างไม่เกิน 360px เรียงช่องแนวตั้งห่างกัน 16px"], [".login-error", "สีแดงสำหรับข้อความผิดพลาด (ใช้ในขั้นที่ 2)"]]),
 s2auth: ex(CODE.s2auth, [
  ["export const API", "ที่อยู่ของ API ที่ครูเปิดไว้ แยกเป็นค่าคงที่ จะได้แก้ที่เดียว"],
  ["export interface User", "บอก TypeScript ว่าข้อมูลผู้ใช้มีรหัสนักเรียนและชื่อ"],
  ["export async function login", "ฟังก์ชันเรียก API login <b>async</b> คือรอผลจากเครือข่ายได้"],
  ["await fetch", "<b>fetch</b> ส่งคำขอไปที่ /auth/login <b>await</b> รอจนเซิร์ฟเวอร์ตอบ"],
  ["method: 'POST'", "ใช้วิธี POST เพราะส่งรหัสผ่าน"],
  ["Content-Type", "บอกเซิร์ฟเวอร์ว่าข้อมูลที่ส่งเป็น JSON"],
  ["JSON.stringify", "แปลง {username, password} เป็นข้อความ JSON"],
  ["await res.json", "อ่านผลลัพธ์ที่เซิร์ฟเวอร์ตอบกลับ"],
  ["!res.ok", "ถ้าไม่สำเร็จ (เช่น 401 รหัสผิด) โยน error พร้อมข้อความจากเซิร์ฟเวอร์"],
  ["return data", "ถ้าสำเร็จ คืน token และข้อมูลผู้ใช้"]]),
 s2: ex(CODE.s2, [
  ["import { login, User }", "นำฟังก์ชัน login และชนิด User จากไฟล์ services/auth.ts มาใช้"],
  ["const [error", "เก็บข้อความผิดพลาดที่จะแสดงสีแดง"],
  ["const [loading", "บอกว่ากำลังรอเซิร์ฟเวอร์อยู่ไหม ใช้ปิดปุ่มกันกดซ้ำ"],
  ["const [user", "เก็บข้อมูลผู้ใช้เมื่อ login สำเร็จ"],
  ["setLoading(true)", "เริ่มรอ ปุ่มจะถูกปิดและเปลี่ยนข้อความ"],
  ["try {", "<b>try / catch</b> ลองทำ ถ้ามี error ให้ไปที่ catch"],
  ["await login(", "เรียก API แล้วรอผล ถ้ารหัสผิด จะโยน error ไป catch"],
  ["setUser(data.user)", "สำเร็จ เก็บข้อมูลผู้ใช้ไว้แสดง"],
  ["} catch", "แสดงข้อความ error ที่เซิร์ฟเวอร์ส่งมา เช่น รหัสนักเรียนหรือรหัสผ่านไม่ถูกต้อง"],
  ["} finally", "ไม่ว่าสำเร็จหรือไม่ ต้องหยุดสถานะ loading"],
  ["{error &&", "แสดงข้อความสีแดงเมื่อมี error (ถ้า error เป็นข้อความว่างจะไม่แสดง)"],
  ["{user &&", "แสดงคำต้อนรับเมื่อมีข้อมูลผู้ใช้"],
  ["disabled={loading}", "ปิดปุ่มระหว่างรอ ข้อความบนปุ่มเปลี่ยนตาม loading"]]),
 s3auth: ex(CODE.s3auth, [
  ["async function request", "รวมโค้ด fetch ที่ซ้ำกันไว้ที่เดียว ใช้ได้ทั้ง login และ getMe"],
  ["Promise<T>", "<b>&lt;T&gt;</b> ให้ผู้เรียกบอกชนิดข้อมูลที่จะได้กลับมา"],
  ["export function login", "login ใช้ request แล้ว ไม่ต้องเขียน fetch ซ้ำ"],
  ["export const saveToken", "เก็บ token ไว้ใน localStorage ของเบราว์เซอร์ ปิดแอปแล้วเปิดใหม่ยังอยู่"],
  ["export const getToken", "อ่าน token ที่เก็บไว้ (ไม่มีจะได้ null)"],
  ["export const clearToken", "ลบ token ใช้ตอนออกจากระบบ"],
  ["export async function getMe", "ถามเซิร์ฟเวอร์ว่า token นี้เป็นใคร"],
  ["Authorization", "แนบ token ใน header รูปแบบ <b>Bearer token</b> เซิร์ฟเวอร์ใช้ตรวจว่าล็อกอินแล้ว"]]),
 s3: ex(CODE.s3, [
  ["useNavigate }", "<b>useNavigate</b> ใช้สั่งเปลี่ยนหน้า"],
  ["import { login, saveToken }", "เพิ่ม saveToken ใช้เก็บ token หลัง login"],
  ["const navigate", "สร้างตัวสั่งเปลี่ยนหน้า"],
  ["const { token }", "รับ token จาก API"],
  ["saveToken(token)", "เก็บ token ไว้ใช้ต่อ"],
  ["navigate('/home'", "ไปหน้า Home <b>replace</b> ไม่ให้กดย้อนกลับมาหน้า login ได้"]]),
 s3home: ex(CODE.s3home, [
  ["import { clearToken, getMe, User }", "ฟังก์ชันจาก services/auth.ts ที่หน้านี้ใช้"],
  ["const [user", "เก็บข้อมูลผู้ใช้ เริ่มเป็น null (ยังไม่รู้)"],
  ["useEffect(", "<b>useEffect</b> รันโค้ดเมื่อหน้าแสดงขึ้นมา (ครั้งเดียว) เหมาะกับการโหลดข้อมูล"],
  ["getMe()", "ถาม API ว่าผู้ใช้คือใคร แล้วเก็บด้วย setUser"],
  [".catch(", "ถ้า token ไม่ถูกต้องหรือหมดอายุ ลบ token แล้วส่งกลับไปหน้า login"],
  ["const logout", "ออกจากระบบ ลบ token แล้วกลับหน้า login"],
  ["user ? user.name", "ถ้ายังโหลดไม่เสร็จ แสดง ... ก่อน"],
  ["user?.studentId", "<b>?.</b> อ่านค่าได้อย่างปลอดภัยแม้ user ยังเป็น null"],
  ["onClick={logout}", "กดปุ่มแล้วออกจากระบบ"]]),
 app3: ex(CODE.app3, [["import { getToken }", "ฟังก์ชันอ่าน token"], ["path=\"/login\"", "เส้นทางหน้า login"], ["getToken() ?", "เปิดแอปที่ / ถ้ามี token แล้วไปหน้า Home ถ้าไม่มีไปหน้า login"]]),
};

// เอา logic ของสคริปต์ใบงาน FAB (แม่แบบหน้า) มาใช้ซ้ำ: ตัดช่วง generic ของแม่แบบ แล้วแก้ mock
const bodyT = fs.readFileSync(path.join(tpl, "_source", "practice_react_body.html"), "utf8");
let g = bodyT.slice(bodyT.indexOf("var KEY="));
g = g.replace("ws-first-app-31901-2013-react", "ws-login-api-31901-2013");
g = g.replace(/var mock='';[\s\S]*?var qs=/, () => `var mock='';
  var FORM='<div class="tb">เข้าสู่ระบบ</div><div class="lgf"><div class="f">รหัสนักเรียน</div><div class="f">รหัสผ่าน &#8226;&#8226;&#8226;&#8226;&#8226;&#8226;</div>';
  if(st.mock==='form')mock='<div class="screen" style="background:#fff">'+FORM+'<button type="button">เข้าสู่ระบบ</button></div></div>';
  if(st.mock==='api')mock='<div class="screen" style="background:#fff"><div class="lg">'+FORM+'<p class="e" hidden>รหัสนักเรียนหรือรหัสผ่านไม่ถูกต้อง</p><p class="ok" hidden>ยินดีต้อนรับ นักเรียน ตัวอย่าง</p><button type="button" class="go">เข้าสู่ระบบ</button></div></div></div>';
  if(st.mock==='full')mock='<div class="screen" style="background:#fff"><div class="lg">'+FORM+'<button type="button" class="go">เข้าสู่ระบบ</button></div></div><div class="hm" hidden><div class="tb" style="position:static;margin:-0px -0px 0">หน้าหลัก</div><h4>สวัสดี นักเรียน ตัวอย่าง</h4><span>รหัสนักเรียน: 6831xxxxx</span><button type="button" class="out">ออกจากระบบ</button></div></div>';
  var ctrl='';
  var qs=`);
g = g.replace(/\+\(st\.mock!=='two'\?'<div><h3>ลองใส่ชื่อ[\s\S]*?:''\)/, () => "");
g = g.replace("var inp=sec.querySelector('.name');", () => `var go=sec.querySelector('.go'),hm=sec.querySelector('.hm'),lg=sec.querySelector('.lg');
  if(go){var n=0;go.onclick=function(){
    if(sec.querySelector('.ok')){var e=sec.querySelector('.e'),o=sec.querySelector('.ok');n++;e.hidden=(n%2===0);o.hidden=(n%2!==0)}
    else{lg.hidden=true;hm.hidden=false}};
    var out=sec.querySelector('.out');if(out)out.onclick=function(){hm.hidden=true;lg.hidden=false}}
  var inp=sec.querySelector('.name');`);
if (g.includes("st.mock==='two'") || !g.includes("var go=")) throw new Error("patch แม่แบบไม่สำเร็จ");

const STEPS = `var STEPS=[
{id:1,tag:'ขั้นที่ 1',title:'สร้างหน้า Login (ยังไม่เรียก API)',
 goal:'สร้างโปรเจกต์ใหม่ และทำหน้าเข้าสู่ระบบที่มีช่องรหัสนักเรียน ช่องรหัสผ่าน และปุ่ม',
 todo:['สร้างโปรเจกต์ใหม่: ionic start login_app blank --type=react แล้ว cd login_app และ ionic serve','สร้างไฟล์ src/pages/Login.tsx และ src/pages/Login.css วางโค้ดตามที่ให้','แก้ src/App.tsx เพิ่ม import และ Route ตามที่ให้ แล้วเปิด http://localhost:ตัวเลข/login','พิมพ์ในช่องแล้วกดปุ่ม เปิด Console (F12) ต้องเห็นข้อความที่พิมพ์'],
 mock:'form',files:[{name:'src/pages/Login.tsx',code:CODE.s1,ex:EX.s1},{name:'src/pages/Login.css',code:CODE.s1css,ex:EX.s1css},{name:'src/App.tsx (แก้เฉพาะส่วนที่ให้)',code:CODE.app1,ex:EX.app1}],
 qs:[
  {q:'ทำไมต้องเรียก e.preventDefault() ใน handleSubmit',o:['กันไม่ให้ฟอร์มรีโหลดหน้าเว็บเมื่อกดส่ง','ทำให้รหัสผ่านถูกซ่อน','ทำให้ปุ่มกดไม่ได้'],a:0,why:'ฟอร์ม HTML ปกติจะรีโหลดหน้าเมื่อส่ง ในแอป React เราต้องการควบคุมเองจึงกันไว้'},
  {q:'ข้อความที่พิมพ์ในช่องรหัสนักเรียนถูกเก็บไว้ที่ใด',o:['ตัวแปร username ที่สร้างด้วย useState','ไฟล์ Login.css','ในปุ่ม IonButton'],a:0,why:'onIonInput เรียก setUsername ทุกครั้งที่พิมพ์ ค่าจึงอยู่ใน username'}]},

{id:2,tag:'ขั้นที่ 2',title:'เรียก API login และแสดงผล',
 goal:'ส่งรหัสนักเรียนและรหัสผ่านไปที่ API ของครู แสดงข้อความ error เมื่อรหัสผิด และคำต้อนรับเมื่อสำเร็จ',
 todo:['สร้างโฟลเดอร์ src/services แล้วสร้างไฟล์ auth.ts วางโค้ดขั้นที่ 2','แก้ src/pages/Login.tsx เป็นโค้ดขั้นที่ 2','ลองกรอกรหัสนักเรียนของตัวเอง และรหัสผ่านเริ่มต้น (คือรหัสนักเรียนเดียวกัน) ต้องเห็นคำต้อนรับพร้อมชื่อ','ลองกรอกรหัสผ่านผิด ต้องเห็นข้อความสีแดง','ครั้งแรกอาจรอ 30-60 วินาที เพราะเซิร์ฟเวอร์ฟรีหลับอยู่ ปุ่มจะขึ้น กำลังเข้าสู่ระบบ...'],
 mock:'api',files:[{name:'src/services/auth.ts',code:CODE.s2auth,ex:EX.s2auth},{name:'src/pages/Login.tsx',code:CODE.s2,ex:EX.s2}],
 qs:[
  {q:'ถ้าเซิร์ฟเวอร์ตอบ 401 (รหัสผิด) โค้ดใน login() ทำอย่างไร',o:['โยน error แล้ว catch ใน Login.tsx แสดงข้อความสีแดง','แสดงคำต้อนรับ','ไม่ทำอะไร'],a:0,why:'res.ok เป็น false จึงโยน Error ด้วยข้อความจากเซิร์ฟเวอร์ ไปถูกจับที่ catch'},
  {q:'ทำไมต้องมี setLoading(false) ใน finally',o:['ให้ปุ่มกลับมากดได้ทั้งกรณีสำเร็จและล้มเหลว','เพื่อลบรหัสผ่าน','เพื่อเร่งความเร็ว'],a:0,why:'finally ทำงานเสมอ ไม่ว่าจะสำเร็จหรือ error จึงไม่ทำให้ปุ่มค้างถูกปิด'}]},

{id:3,tag:'ขั้นที่ 3',title:'เก็บ token ไปหน้า Home และออกจากระบบ',
 goal:'หลัง login สำเร็จให้เก็บ token ไปหน้า Home ที่แสดงชื่อ มีปุ่มออกจากระบบ และเปิดแอปใหม่ยังจำได้',
 todo:['แก้ src/services/auth.ts เป็นโค้ดขั้นที่ 3','แก้ src/pages/Login.tsx เป็นโค้ดขั้นที่ 3','แก้ src/pages/Home.tsx เป็นโค้ดขั้นที่ 3','แก้ src/App.tsx ตามที่ให้','ทดสอบ: login แล้วต้องไปหน้า Home เห็นชื่อ กด F5 รีโหลดยังอยู่หน้า Home กดออกจากระบบกลับหน้า login'],
 mock:'full',files:[{name:'src/services/auth.ts',code:CODE.s3auth,ex:EX.s3auth},{name:'src/pages/Login.tsx',code:CODE.s3,ex:EX.s3},{name:'src/pages/Home.tsx',code:CODE.s3home,ex:EX.s3home},{name:'src/App.tsx (แก้เฉพาะส่วนที่ให้)',code:CODE.app3,ex:EX.app3}],
 qs:[
  {q:'token ที่ได้จาก API ใช้ทำอะไร',o:['แนบใน header Authorization เพื่อบอกเซิร์ฟเวอร์ว่าเราล็อกอินแล้ว','เป็นรหัสผ่านใหม่','เป็นชื่อของผู้ใช้'],a:0,why:'getMe ส่ง Authorization: Bearer token เซิร์ฟเวอร์ตรวจ token แล้วบอกว่าเป็นใคร'},
  {q:'ถ้า token หมดอายุ แล้วเปิดหน้า Home จะเกิดอะไรขึ้น',o:['getMe ล้มเหลว ลบ token แล้วกลับหน้า login','แอปค้าง','ยังเข้าได้ตามปกติ'],a:0,why:'เซิร์ฟเวอร์ตอบ 401 ทำให้ .catch ทำงาน ลบ token แล้ว navigate ไป /login'}]}
];

`;

const body = `<main>
  <div class="top">
    <h1>ใบงาน Ionic: Login ด้วย API</h1>
    <p class="mu">วิชา 31901-2013 · 3 ขั้น: สร้างหน้า Login, เรียก API ของครู, เก็บ token ไปหน้า Home ดูภาพที่ควรเห็น อ่านโค้ดทีละบรรทัด แล้วตอบคำถามตรวจความเข้าใจ</p>
    <div class="bar" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin="0" aria-valuemax="100"><i id="prog"></i></div>
    <p class="mu" id="progtxt"></p>
  </div>

  <section class="card" id="prep">
    <span class="tag">เตรียมก่อนเริ่ม</span>
    <h2>API ที่จะใช้ และบัญชีของนักเรียน</h2>
    <ul class="todo">
      <li>ที่อยู่ API: <code>https://ionic-backend-8z2l.onrender.com/api</code></li>
      <li>เข้าสู่ระบบ: <code>POST /auth/login</code> ส่ง <code>{ "username": "...", "password": "..." }</code> ได้ <code>{ token, user }</code></li>
      <li>ดูข้อมูลผู้ใช้: <code>GET /auth/me</code> แนบ header <code>Authorization: Bearer token</code></li>
      <li><b>username คือรหัสนักเรียนของตัวเอง</b> และรหัสผ่านเริ่มต้นคือรหัสนักเรียนเดียวกัน</li>
      <li>ใช้โปรเจกต์ใหม่หรือโปรเจกต์เดิมจากใบงาน Ionic ก่อนหน้าก็ได้ (ต้องติดตั้ง Node.js, VS Code และ <code>npm install -g @ionic/cli</code> แล้ว)</li>
      <li>ใส่รหัสผิดติดกันเกิน 10 ครั้งใน 15 นาที ระบบจะบล็อกชั่วคราว</li>
    </ul>
    <p class="mu">เซิร์ฟเวอร์ฟรีจะหลับเมื่อไม่มีคนใช้ การกด login ครั้งแรกอาจรอ 30-60 วินาที ไม่ต้องกดซ้ำ ถ้าขึ้นข้อความผิดพลาดที่ไม่เข้าใจ ให้ถ่ายภาพหน้าจอแล้วแจ้งครู</p>
  </section>

  <div id="steps" style="display:contents"></div>

  <section class="card">
    <span class="tag">สิ่งที่ส่ง</span>
    <h2>ส่งงานวันนี้</h2>
    <p>1) ภาพหน้าจอหน้าหลักที่แสดงชื่อของคุณหลัง login &nbsp; 2) ภาพหน้าจอข้อความสีแดงเมื่อใส่รหัสผ่านผิด &nbsp; 3) ไฟล์ <code>auth.ts</code> <code>Login.tsx</code> <code>Home.tsx</code> ส่งตามช่องทางที่ครูกำหนด</p>
  </section>
</main>

<script>
var CODE=${JSON.stringify(CODE)};
var EX=${JSON.stringify(EX)};
`;
const out = body + STEPS + g;
fs.writeFileSync(path.join(root, "ใบงาน_Login_API.html"), head + out);
const script = out.slice(out.indexOf("<script>") + 8, out.lastIndexOf("</script>"));
new Function(script); console.log("ok, script syntax valid");

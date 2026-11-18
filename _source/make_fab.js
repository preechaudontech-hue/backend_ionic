// สร้าง ใบงาน_FAB_Counter.html จากโค้ดใน app_steps (โค้ดชุดสุดท้ายผ่าน build ใน counter/ แล้ว)
// ใช้โครงและสคริปต์ของ ฝึกแอปแรก_IonicReact.html (วิชา 31901-2013) เป็นแม่แบบ อ่านอย่างเดียว
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const tpl = "C:/cluade_project/แผนการสอน2569/31901-2013_การพัฒนาไฮบริดแอปพลิเคชัน";
const oldHtml = fs.readFileSync(path.join(tpl, "web", "ฝึกแอปแรก_IonicReact.html"), "utf8");
let head = oldHtml.slice(0, oldHtml.indexOf("</style>"));
head = head.replace(/<title>[^<]*<\/title>/, "<title>ใบงาน Ionic React: ปุ่มลอย FAB เพิ่ม ลด เคลียร์ค่า</title>");
head += `.fabm{position:absolute;right:14px;bottom:14px;display:flex;flex-direction:column-reverse;align-items:center;gap:8px}
.fabm button{width:44px;height:44px;border-radius:50%;border:0;color:#fff;font-size:22px;font-weight:700;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.3)}
.fabm .main{background:#3880ff;width:52px;height:52px}.fabm .sub{display:none;flex-direction:column-reverse;gap:8px}.fabm.open .sub{display:flex}
.cnt{font-size:72px;font-weight:700}
.screen .tb{position:absolute;top:0;left:0;right:0;background:#f8f8f8;border-bottom:1px solid #ccc;padding:8px;font-size:14px;font-weight:600}
</style>\n\n`;
const rd = f => fs.readFileSync(path.join(root, "app_steps", f), "utf8").replace(/\n$/, "");
const CODE = { s1: rd("step1_Home.tsx"), s2: rd("step2_Home.tsx"), s2box: rd("step2_CounterBox.tsx"), s2css: rd("step2_CounterBox.css"),
  s3: rd("step3_Home.tsx"), s3fab: rd("step3_FabCounter.tsx"), s3css: rd("step3_FabCounter.css") };
// หาเลขบรรทัดจากข้อความ เพื่อผูกคำอธิบายให้ตรงบรรทัดจริง
const ln = (code, s) => { const i = code.split("\n").findIndex(l => l.includes(s)); if (i < 0) throw new Error("ไม่พบ: " + s); return i + 1; };
const ex = (code, pairs) => { const o = {}; pairs.forEach(([s, t]) => o[ln(code, s)] = t); return o; };

const EX = {
 s1: ex(CODE.s1, [
  ["import { useState }", "<b>useState</b> เครื่องมือเก็บ \"ข้อมูลที่เปลี่ยนได้\" ของหน้าจอ ต้อง import จาก react"],
  ["import { IonContent", "หยิบคอมโพเนนต์ของ Ionic มาใช้: IonPage คือหน้า, IonHeader/IonToolbar/IonTitle คือแถบหัวเรื่อง, IonContent คือพื้นที่เนื้อหา"],
  ["const [count]", "สร้างตัวแปร <b>count</b> ค่าเริ่มต้น 0 (ขั้นที่ 3 จะเพิ่ม setCount เพื่อเปลี่ยนค่า)"],
  ["<IonTitle>", "ข้อความบนแถบหัวเรื่อง เปลี่ยนเป็นชื่ออื่นได้"],
  ["<div style", "กล่องจัดเนื้อหากึ่งกลางด้วย Flexbox (justifyContent และ alignItems เป็น center)"],
  ["<h1 style", "<b>{count}</b> วงเล็บปีกกาแทรกค่าตัวแปรลงบนหน้าจอ fontSize 72 ทำให้ตัวเลขใหญ่"],
  ["export default", "ส่งออก Home ให้ App.tsx เรียกใช้ ห้ามลบบรรทัดนี้"]]),
 s2: ex(CODE.s2, [
  ["import CounterBox", "เรียกคอมโพเนนต์ที่แยกไว้ในไฟล์ <b>components/CounterBox.tsx</b> เข้ามา (path ขึ้นต้นด้วย ../ คือถอยออกจากโฟลเดอร์ pages)"],
  ["<CounterBox", "ใช้คอมโพเนนต์เหมือนแท็ก ส่งค่า count ไปให้ทาง <b>value</b> (เรียกว่า props) หน้า Home ไม่ต้องรู้ว่าตัวเลขแสดงอย่างไร"]]),
 s2box: ex(CODE.s2box, [
  ["import './CounterBox.css'", "เรียกไฟล์ CSS ของคอมโพเนนต์นี้ ถ้าลืมบรรทัดนี้ สไตล์จะไม่มีผล"],
  ["interface CounterBoxProps", "<b>interface</b> บอกว่าคอมโพเนนต์นี้รับค่าอะไรบ้าง รับ <b>value</b> ชนิดตัวเลข"],
  ["React.FC<CounterBoxProps>", "รับ props แล้วแกะค่า <b>{ value }</b> ออกมาใช้ได้ทันที"],
  ["className=\"center\"", "ใช้ <b>className</b> (ไม่ใช่ class) อ้างถึงสไตล์ในไฟล์ CSS"],
  ["{value}", "แสดงค่าที่รับมาจากหน้า Home"],
  ["export default", "ต้อง export เพื่อให้ไฟล์อื่น import ได้"]]),
 s2css: ex(CODE.s2css, [[".center", "จัดเนื้อหากึ่งกลางหน้าจอ"], [".count", "ขนาดและความหนาของตัวเลข"]]),
 s3: ex(CODE.s3, [
  ["const [count, setCount]", "ตอนนี้มี <b>setCount</b> ฟังก์ชันสำหรับเปลี่ยนค่า count หน้าจอจะอัปเดตเองเมื่อเรียกใช้"],
  ["<FabCounter", "ใช้คอมโพเนนต์ปุ่มลอยที่แยกไว้ในไฟล์ใหม่ ส่งฟังก์ชัน 3 ตัวผ่าน props"],
  ["onAdd=", "กดปุ่มบวก: <b>setCount(count + 1)</b> เพิ่มค่าทีละ 1"],
  ["onSub=", "กดปุ่มลบ: <b>setCount(count - 1)</b> ลดค่าทีละ 1"],
  ["onClear=", "กดปุ่มเคลียร์: <b>setCount(0)</b> ตั้งค่ากลับเป็น 0"]]),
 s3fab: ex(CODE.s3fab, [
  ["import { IonFab", "<b>IonFab</b> ตัวยึดตำแหน่งปุ่มลอย, <b>IonFabButton</b> ตัวปุ่มกลม, <b>IonFabList</b> รายการปุ่มที่กางออกเมื่อกดปุ่มหลัก, <b>IonIcon</b> แสดงไอคอน"],
  ["import { add", "ไอคอนจากแพ็กเกจ ionicons: add (บวก), remove (ลบ), refresh (เคลียร์), apps (ปุ่มหลัก)"],
  ["onAdd: () => void", "props ทั้ง 3 เป็นฟังก์ชันที่ไม่รับค่าและไม่คืนค่า (<b>() =&gt; void</b>) หน้า Home เป็นคนส่งเข้ามา"],
  ["({ onAdd, onSub, onClear })", "แกะ props ออกมาเป็นตัวแปร 3 ตัว"],
  ["<IonFab ", "<b>slot=\"fixed\"</b> ให้ปุ่มลอยอยู่กับที่ไม่เลื่อนตามเนื้อหา <b>vertical=\"bottom\" horizontal=\"end\"</b> วางมุมล่างขวา"],
  ["<IonFabButton>", "ปุ่มหลัก กดแล้วปุ่มย่อยกางออก"],
  ["<IonFabList", "<b>side=\"top\"</b> ปุ่มย่อยกางขึ้นด้านบน"],
  ["onClick={onAdd}", "ปุ่มเขียว กดแล้วเรียก onAdd (เพิ่มค่า)"],
  ["onClick={onSub}", "ปุ่มเหลือง กดแล้วเรียก onSub (ลดค่า)"],
  ["onClick={onClear}", "ปุ่มแดง กดแล้วเรียก onClear (เคลียร์ค่า)"]]),
 s3css: ex(CODE.s3css, [["ion-fab-button", "เลือกทุกปุ่ม FAB ให้มีเงา (ตัวแปร CSS ของ Ionic ชื่อ --box-shadow)"]]),
};

const bodyT = fs.readFileSync(path.join(tpl, "_source", "practice_react_body.html"), "utf8");
let g = bodyT.slice(bodyT.indexOf("var KEY="));
const before = g;
g = g.replace("ws-first-app-31901-2013-react", "ws-fab-counter-31901-2013");
g = g.replace(/var mock='';[\s\S]*?var qs=/, () => `var mock='';
  if(st.mock==='cnt')mock='<div class="screen" style="background:#fff"><div class="tb">ตัวนับ</div><div class="cnt">0</div></div>';
  if(st.mock==='fab')mock='<div class="screen" style="background:#fff"><div class="tb">ตัวนับ</div><div class="cnt fv">0</div><div class="fabm"><button class="main" type="button" aria-label="เปิดปุ่ม">&#9776;</button><div class="sub"><button class="a" type="button" style="background:#2dd36f" aria-label="เพิ่ม">+</button><button class="s" type="button" style="background:#ffc409" aria-label="ลด">&minus;</button><button class="c" type="button" style="background:#eb445a" aria-label="เคลียร์">&#8635;</button></div></div></div>';
  var ctrl='';
  var qs=`);
g = g.replace(/\+\(st\.mock!=='two'\?'<div><h3>ลองใส่ชื่อ[\s\S]*?:''\)/, () => "");
g = g.replace("var inp=sec.querySelector('.name');", () => `var fm=sec.querySelector('.fabm');
  if(fm){var v=0,fv=sec.querySelector('.fv');function sh(){fv.textContent=v}
    fm.querySelector('.main').onclick=function(){fm.classList.toggle('open')};
    fm.querySelector('.a').onclick=function(){v++;sh()};fm.querySelector('.s').onclick=function(){v--;sh()};fm.querySelector('.c').onclick=function(){v=0;sh()}}
  var inp=sec.querySelector('.name');`);
if (g.includes("st.mock==='two'") || g.includes("st.mock==='hello'") || !g.includes("var fm=")) throw new Error("patch แม่แบบไม่สำเร็จ");

const STEPS = `var STEPS=[
{id:1,tag:'ขั้นที่ 1',title:'Start Ionic: สร้างโปรเจกต์และแสดงตัวเลข',
 goal:'สร้างโปรเจกต์ Ionic React ใหม่ รันดูผลบนเบราว์เซอร์ และแสดงตัวเลข 0 กลางหน้าจอ',
 todo:['ทำตามกรอบ "เตรียมก่อนเริ่ม" ด้านบนจนเห็นหน้า Blank บนเบราว์เซอร์','เปิดไฟล์ src/pages/Home.tsx ลบโค้ดเดิมทั้งหมด (Ctrl+A) แล้ววางโค้ดขั้นที่ 1','บันทึก (Ctrl+S) ดูที่เบราว์เซอร์ ต้องเห็นเลข 0 กลางหน้าจอ'],
 mock:'cnt',files:[{name:'src/pages/Home.tsx',code:CODE.s1,ex:EX.s1}],
 qs:[
  {q:'คำสั่งใดใช้สร้างโปรเจกต์ Ionic React ใหม่',o:['ionic start counter blank --type=react','npm install counter','ionic serve counter'],a:0,why:'ionic start ตามด้วยชื่อโปรเจกต์ แม่แบบ (blank) และ --type=react เพื่อเลือกใช้ React'},
  {q:'คำสั่งใดใช้เปิดดูแอปบนเบราว์เซอร์ (ต้องรันในโฟลเดอร์โปรเจกต์)',o:['ionic serve','ionic start','npm uninstall'],a:0,why:'ionic serve เปิดเซิร์ฟเวอร์ทดสอบ และรีโหลดหน้าให้เองเมื่อบันทึกไฟล์'}]},

{id:2,tag:'ขั้นที่ 2',title:'แยกไฟล์: คอมโพเนนต์และไฟล์ CSS',
 goal:'แยกส่วนแสดงตัวเลขออกเป็นคอมโพเนนต์ CounterBox พร้อมไฟล์ CSS ของมันเอง แล้วเรียกกลับมาใช้ในหน้า Home',
 todo:['สร้างโฟลเดอร์ src/components แล้วสร้างไฟล์ CounterBox.tsx และ CounterBox.css วางโค้ดตามที่ให้','แก้ src/pages/Home.tsx ให้เป็นโค้ดขั้นที่ 2','บันทึกทุกไฟล์ ผลบนหน้าจอต้องเหมือนขั้นที่ 1 (เลข 0 กลางจอ) เพราะเป็นการจัดไฟล์ใหม่เท่านั้น'],
 mock:'cnt',files:[{name:'src/pages/Home.tsx',code:CODE.s2,ex:EX.s2},{name:'src/components/CounterBox.tsx',code:CODE.s2box,ex:EX.s2box},{name:'src/components/CounterBox.css',code:CODE.s2css,ex:EX.s2css}],
 qs:[
  {q:"ถ้าลืมบรรทัด import './CounterBox.css' ใน CounterBox.tsx จะเกิดอะไรขึ้น",o:['แอปพัง ใช้ไม่ได้','สไตล์ใน CounterBox.css ไม่มีผล ตัวเลขไม่อยู่กลางจอ','ไม่มีอะไรเปลี่ยน'],a:1,why:'ไฟล์ CSS ต้องถูกเรียกเข้ามาด้วย import จึงมีผล'},
  {q:'ข้อดีของการแยกคอมโพเนนต์เป็นไฟล์ของตัวเองคือข้อใด',o:['Home.tsx สั้นลง และนำคอมโพเนนต์ไปใช้ซ้ำในหน้าอื่นได้','แอปทำงานเร็วขึ้นสองเท่า','ไม่ต้องเขียน import'],a:0,why:'แยกหน้าที่ชัดเจน อ่านและแก้ง่าย ใช้ซ้ำได้'}]},

{id:3,tag:'ขั้นที่ 3',title:'ปุ่มลอย FAB: เพิ่มค่า ลดค่า และเคลียร์ค่า',
 goal:'เพิ่มปุ่มลอยมุมล่างขวา กดแล้วกางปุ่ม + (เพิ่ม) − (ลด) และ รีเซ็ต (เคลียร์เป็น 0)',
 todo:['สร้างไฟล์ src/components/FabCounter.tsx และ FabCounter.css วางโค้ดตามที่ให้','แก้ src/pages/Home.tsx เป็นโค้ดขั้นที่ 3 (เพิ่ม setCount และเรียก FabCounter)','บันทึกทุกไฟล์ กดปุ่มกลมมุมล่างขวา แล้วลองกดบวก ลบ เคลียร์','ลองกดปุ่มลบหลาย ๆ ครั้งจนค่าติดลบ แล้วสังเกตผล'],
 mock:'fab',files:[{name:'src/pages/Home.tsx',code:CODE.s3,ex:EX.s3},{name:'src/components/FabCounter.tsx',code:CODE.s3fab,ex:EX.s3fab},{name:'src/components/FabCounter.css',code:CODE.s3css,ex:EX.s3css}],
 qs:[
  {q:'ปุ่มเคลียร์ค่าเรียก setCount ด้วยค่าใด',o:['setCount(0)','setCount(count)','setCount(1)'],a:0,why:'ตั้งค่ากลับเป็น 0'},
  {q:'FabCounter บอกหน้า Home ว่าปุ่มถูกกดได้อย่างไร',o:['เรียกฟังก์ชันที่ได้รับทาง props (onAdd onSub onClear)','แก้ตัวแปร count โดยตรง','ใช้ class แทน className'],a:0,why:'ข้อมูล count อยู่ที่ Home คอมโพเนนต์ลูกจึงเรียกฟังก์ชันที่แม่ส่งมา'}]}
];

`;

const body = `<main>
  <div class="top">
    <h1>ใบงาน Ionic React: ปุ่มลอย FAB เพิ่ม ลด เคลียร์ค่า</h1>
    <p class="mu">วิชา 31901-2013 · 3 ขั้น: เริ่มโปรเจกต์ Ionic, แยกไฟล์, ทำปุ่มลอย ดูภาพที่ควรเห็น อ่านโค้ดทีละบรรทัด แล้วตอบคำถามตรวจความเข้าใจ</p>
    <div class="bar" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin="0" aria-valuemax="100"><i id="prog"></i></div>
    <p class="mu" id="progtxt"></p>
  </div>

  <section class="card" id="prep">
    <span class="tag">เตรียมก่อนเริ่ม</span>
    <h2>ติดตั้งและสร้างโปรเจกต์ Ionic</h2>
    <ol class="todo">
      <li>ติดตั้ง <b>Node.js</b> (รุ่น LTS) และ <b>Visual Studio Code</b> เปิดเทอร์มินัลใน VS Code พิมพ์ <code>node --version</code> ต้องขึ้นเลขเวอร์ชัน</li>
      <li>ติดตั้งเครื่องมือ Ionic: <code>npm install -g @ionic/cli</code></li>
      <li>สร้างโปรเจกต์: <code>ionic start counter blank --type=react</code> (ถ้าถามให้สร้างบัญชี Ionic ให้ตอบ No)</li>
      <li>เข้าโฟลเดอร์: <code>cd counter</code> แล้วรัน <code>ionic serve</code></li>
      <li>เปิดที่อยู่ที่ขึ้นในเทอร์มินัลด้วย Chrome กด F12 แล้วเลือกโหมดจำลองอุปกรณ์ให้เห็นเป็นขนาดมือถือ</li>
      <li>ไฟล์ที่จะแก้อยู่ใน <code>src/</code> บันทึกด้วย Ctrl+S เบราว์เซอร์จะรีโหลดเอง</li>
    </ol>
    <p class="mu">ห้ามปิดเทอร์มินัลที่รัน ionic serve ถ้าต้องพิมพ์คำสั่งอื่นให้เปิดเทอร์มินัลใหม่ ถ้าขึ้นข้อความผิดพลาดสีแดง ให้ถ่ายภาพหน้าจอแล้วแจ้งครู</p>
  </section>

  <div id="steps" style="display:contents"></div>

  <section class="card">
    <span class="tag">สิ่งที่ส่ง</span>
    <h2>ส่งงานวันนี้</h2>
    <p>1) ภาพหน้าจอเบราว์เซอร์ (โหมดจำลองมือถือ) ขณะกางปุ่มลอยและตัวเลขไม่เป็น 0 &nbsp; 2) ภาพโครงสร้างโฟลเดอร์ <code>src</code> ที่เห็นไฟล์ในโฟลเดอร์ components &nbsp; 3) ไฟล์ <code>Home.tsx</code> <code>FabCounter.tsx</code> <code>CounterBox.tsx</code> ส่งตามช่องทางที่ครูกำหนด</p>
  </section>
</main>

<script>
var CODE=${JSON.stringify(CODE)};
var EX=${JSON.stringify(EX)};
`;
const out = body + STEPS + g;
fs.writeFileSync(path.join(root, "ใบงาน_FAB_Counter.html"), head + out);
const script = out.slice(out.indexOf("<script>") + 8, out.lastIndexOf("</script>"));
new Function(script); console.log("ok, script syntax valid");

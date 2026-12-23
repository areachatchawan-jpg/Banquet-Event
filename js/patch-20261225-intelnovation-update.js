/* =============================================================
   One-time patch (Queensland) — ใบ 25/12 อินเทลโนเวชั่น · 25 ธ.ค. 2569
   - BEO UPDATE 17/12: 95 ท่าน · กลางวัน Mum's Bistro · เบรค · ห้อง DD2 แต่งตัว · เมนูกลางวัน + ค่ำ → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261225_intelnovation_update";
  const ID = "q20261225_intelnovation";
  const MENUS_NEW = {
 "บุฟเฟ่ต์กลางวัน Intelnovation (25 ธ.ค. 69 · Mum's Bistro)": [
  {
   "g": "รายการอาหารกลางวัน 25 ธ.ค. 2569 — Intelnovation 95 ท่าน",
   "fixed": [
    "ซุป: กระเพาะปลา",
    "Starter: ยำหมูยอไข่ดาว · ลาบหมู / ไก่ · ข้าวตังหน้าตั้ง",
    "สลัดคลุก: สลัดผลไม้ · สลัดมันฝรั่ง",
    "สลัดบาร์ + น้ำสลัด",
    "ซุ้มน้ำพริก: น้ำพริกลงเรือ · น้ำพริกปลาป่น",
    "ข้าวสวย",
    "เมนูผัด: ผัดพริกขิงไก่กรอบ (ตีกรอบไว้) · ผัดผักสี่สหาย · เปรี้ยวหวานไก่ปั้นก้อนทอด",
    "เมนูแกง: ต้มแซ่บซี่โครงหมูอ่อน",
    "ทอด/อบ: ไก่ทอดจิ้มแจ่ว · หมูปั้นก้อนทอด",
    "ซุ้มส้มตำ",
    "ซุ้มขนมจีน: น้ำยากะทิ · ชาวน้ำ · แกงเขียวหวานลูกชิ้นปลากราย",
    "ข้าวผัดหยางโจว",
    "ผัดไทยกุ้งสด",
    "ซุ้มก๋วยเตี๋ยว: บะหมี่ปู หมูแดง",
    "หมูย่างจิ้มแจ่ว · พิซซ่า และเฟรนช์ฟราย",
    "ซุ้มญี่ปุ่น: ข้าวห่อ 4 ชนิด · บะหมี่เย็น-เทมปุระ · ไข่หวาน · ปูอัด",
    "ของหวาน: เค้กต่าง ๆ · ผลไม้ตามฤดูกาล · ขนมไทยชิ้น · ไอศกรีม หรือ ขนมน้ำแข็งใส · บัวลอยเผือก"
   ]
  }
 ],
 "บุฟเฟ่ต์ค่ำ Intelnovation (25 ธ.ค. 69 · DD1)": [
  {
   "g": "BUFFET MENU 25 December 2026 — มื้อค่ำ 95 ท่าน (รวม Soft Drink)",
   "fixed": [
    "Bread corner: ขนมปังต่าง ๆ",
    "ซุป: ต้มแซ่บซี่โครงหมู · ซุปเห็ดทรัฟเฟิล + ครัวซองต์",
    "Appetizer: มันฝรั่งทอด · หอยจ๊อ · เกี๊ยวกรอบไส้หมู · ปอเปี๊ยะทอด · ลาบไก่ · ยำวุ้นเส้นใส่หมูยอ · พิซซ่า 2 หน้า · กุ้งค็อกเทล + ซอส",
    "Salad bar + มิกซ์สลัด 2 รายการ + น้ำสลัด 6 ชนิด",
    "Hot dish: ข้าวผัด · บะหมี่ฮกเกี้ยน",
    "Pasta: ผัดมักกะโรนีกุ้ง · สปาเก็ตตี้ ซอสคาโบนาร่า / โบโลเนส · ขนมปังเนยกระเทียม",
    "Cutting: Meat loaf wellington · หมูอบย่าง · พายปลา · ผักสามสี · มันอบชีส · ซอสแอปเปิ้ล / ทาร์ทาร์",
    "Demon: ก๋วยเตี๋ยวชาบูน้ำตกเนื้อ · ก๋วยเตี๋ยวต้มแซ่บหมู",
    "Japanese: บะหมี่เย็น-เทมปุระ · ปูอัด / ไข่หวาน / ปลาดิบ (จานรวม) · มากิ 4 ชนิด · นิกิริ 4 ชนิด · ซุปเต้าเจี้ยว · ข้าวแกงกะหรี่ทงคัตสึ",
    "ของหวาน: เค้กต่าง ๆ · ผลไม้ตามฤดูกาล · ขนมไทยชิ้น · หม้อร้อน: บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี · ไอศกรีม · ขนมน้ำแข็งใส"
   ]
  }
 ]
};
  const NEW = {
 "doc": "Final",
 "status": "ยืนยันแล้ว",
 "email": "",
 "onsite": "",
 "diet": "",
 "miles": {},
 "taxId": "",
 "address": "",
 "unit": "ท่าน",
 "dep": {
  "amt": 0,
  "when": "ชำระเป็นเงินสด หรือบัตรเครดิตหลังเสร็จสิ้นงาน"
 },
 "event": "PORNTIP",
 "hotel": "QL",
 "no": "25/12",
 "kind": "งานเลี้ยงบริษัท",
 "title": "Meeting + Party บริษัท อินเทลโนเวชั่น (Intelnovation Group)",
 "company": "บริษัท อินเทลโนเวชั่น จำกัด (Intelnovation Group)",
 "contact": "คุณเมย์",
 "phone": "095-3962632",
 "created": "2026-12-17",
 "updAt": "17 ธ.ค. 2569 (UPDATE FUNCTION · ฉบับมีเมนู)",
 "guarantee": 95,
 "setup": 105,
 "style": "Classroom / Round",
 "mode": "meal",
 "price": 1500,
 "days": [
  {
   "d": "2026-12-25",
   "time": "08.00 – 16.30 น.",
   "room": "Diamond Dome 1 ชั้น 22",
   "set": "Classroom 110 ที่นั่ง · 95 ท่าน set up 105 · ห้อง DD2 สำหรับแต่งตัว",
   "menu": "ไม่มีอาหาร",
   "note": "09.30 ว่างเช้า: แซนวิชแฮมชีส · บราวนี่ · 14.45 ว่างบ่าย: ซอสเซสโรล · แยมโรลมะนาว"
  },
  {
   "d": "2026-12-25",
   "time": "12.00 – 13.00 น.",
   "room": "Mum's Bistro ชั้น 20",
   "set": "Lunch 95 ท่าน set up 105",
   "menu": "บุฟเฟ่ต์กลางวัน Intelnovation (25 ธ.ค. 69 · Mum's Bistro)",
   "note": "11.30 อาหารกลางวันพร้อมเสิร์ฟ (ตามแนบ)"
  },
  {
   "d": "2026-12-25",
   "time": "18.30 – 22.30 น.",
   "room": "Diamond Dome 1 ชั้น 22",
   "set": "โต๊ะกลม 11 โต๊ะ ๆ ละ 10 ท่าน (VIP 1 โต๊ะ) · 95 ท่าน set up 105",
   "menu": "บุฟเฟ่ต์ค่ำ Intelnovation (25 ธ.ค. 69 · DD1)",
   "note": "18.00 บุฟเฟ่ต์มื้อเย็นพร้อมทาน (ตามแนบ) รวม Soft Drink · ไลน์อาหารในห้อง (เซตไว้ได้เลย) · VIP 1 ชุดจากครัว · คาราโอเกะ"
  }
 ],
 "rev": [
  {
   "n": "อาหารว่างเช้า",
   "price": 125,
   "qty": 95,
   "times": 1
  },
  {
   "n": "อาหารกลางวัน",
   "price": 500,
   "qty": 95,
   "times": 1
  },
  {
   "n": "อาหารว่างบ่าย",
   "price": 125,
   "qty": 95,
   "times": 1
  },
  {
   "n": "Buffet Dinner รวม Soft Drink",
   "price": 750,
   "qty": 95,
   "times": 1
  }
 ],
 "prog": [
  [
   "08:00",
   "เริ่มประชุม"
  ],
  [
   "09:30",
   "อาหารว่างเช้า"
  ],
  [
   "11:30",
   "กลางวัน Mum's Bistro ชั้น 20"
  ],
  [
   "14:45",
   "อาหารว่างบ่าย"
  ],
  [
   "16:30",
   "จบประชุม"
  ],
  [
   "18:30",
   "งานเลี้ยง · บุฟเฟ่ต์ค่ำ (ครัวพร้อม 18.00)"
  ],
  [
   "22:30",
   "ปิดงาน"
  ]
 ],
 "depts": [
  {
   "n": "Artist / Backdrop / ป้าย",
   "who": "คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์",
   "t": [
    "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
    "ข้อความเวทีงานประชุม (จอ LED): โลโก้ Intelnovation Group · ** ข้อความแจ้งตาม ** · วันศุกร์ที่ 25 ธันวาคม 2568 · โรงแรมควีนสแลนด์",
    "ซุ้มถ่ายรูปบล็อกไม้ 6 บล็อก / จอ LED: โลโก้ · ** ข้อความแจ้งตาม ** · 25 DECEMBER 2026 · Queensland Hotel",
    "Remark: เพิ่มข้อความที่ซุ้มถ่ายรูป 1 จุด ธีม แดง-เขียว-ขาว (ปรับข้อความให้สวยงาม)",
    "ป้ายต้อนรับ: WELCOME · โลโก้ · ** ข้อความแจ้งตาม ** · Friday 25th December 2026 · Meeting 08.00–16.30 Hrs. · Party 18.30–22.30 Hrs. · At Diamond Dome 1, 22nd Floor",
    "รบกวน PR จัดทำป้ายบอกทาง",
    "** ข้อความเวทีพิมพ์ปี 2568 — ควรเป็น 2569 **"
   ]
  },
  {
   "n": "F&B Office",
   "who": "คุณวิรัตน์",
   "t": [
    "จัดทำป้ายเมนูอาหารที่ไลน์บุฟเฟ่ต์ ***รายการตามแนบ***"
   ]
  },
  {
   "n": "ฝ่ายจัดเลี้ยง",
   "who": "คุณวิรัตน์",
   "t": [
    "— DD1 Meeting 08.00–16.30 —",
    "Classroom 110 ที่นั่ง",
    "โต๊ะวิทยากรบนเวที",
    "โพเดียม 2 ตัว (บนเวที 1 · ข้างเวที 1)",
    "โซฟาข้างเวที สำหรับรองรับ VIP",
    "ฟลิปชาร์ต 5 ชุด",
    "** จัดเตรียมห้อง DD2 สำหรับแต่งตัว **",
    "— DD1 Dinner Buffet 18.30–22.30 —",
    "โต๊ะกลม 11 โต๊ะ ๆ ละ 10 ท่าน (VIP 1 โต๊ะ)",
    "ไลน์อาหารในห้อง (สามารถเซตไว้ได้เลย)"
   ]
  },
  {
   "n": "บาร์",
   "who": "",
   "t": [
    "น้ำดื่มแบบขวดเสิร์ฟช่วงประชุม และทานอาหารกลางวัน",
    "Soft Drink ตลอดงาน",
    "บาร์น้ำในห้องฝั่งบันไดวน"
   ]
  },
  {
   "n": "ช่าง / อุปกรณ์",
   "who": "คุณกรกฎ 089-0770436",
   "t": [
    "— Meeting —",
    "จอ LED + Notebook",
    "ไมค์ลอย 4 ตัว + โพเดียม 2 ตัว",
    "— Party —",
    "ไมค์ลอย 3 ตัว",
    "Notebook + LED",
    "คาราโอเกะ",
    "เจ้าหน้าที่ Stand by ตลอดงาน"
   ]
  },
  {
   "n": "ครัว / เบเกอรี่",
   "who": "คุณปฐมกฤษณ์ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์จัดเลี้ยง คุณปฐมกฤษณ์",
   "t": [
    "09.30 ว่างเช้า: แซนวิชแฮมชีส · บราวนี่",
    "11.30 อาหารกลางวัน (Mum's Bistro ชั้น 20) ตามแนบ",
    "14.45 ว่างบ่าย: ซอสเซสโรล · แยมโรลมะนาว",
    "18.00 บุฟเฟ่ต์มื้อเย็น ตามแนบ (DD1)",
    "Remark: อาหาร VIP จากครัว 1 ชุด"
   ]
  },
  {
   "n": "แม่บ้าน",
   "who": "คุณอังคณา / คุณโสภา · ธีม ** แจ้งตาม ** (ซุ้ม แดง-เขียว-ขาว)",
   "t": [
    "— Meeting —",
    "ดอกไม้โต๊ะลงทะเบียน",
    "Stand Flower ซ้าย-ขวา หน้าเวที",
    "ดอกไม้โต๊ะวิทยากร / โพเดียม 2 ตัว",
    "— Party —",
    "ดอกไม้ซุ้มถ่ายรูป",
    "ดอกไม้โต๊ะอาหาร 11 โต๊ะ / VIP 1 โต๊ะ"
   ]
  },
  {
   "n": "รปภ. / ที่จอดรถ",
   "who": "คุณอาทิตย์",
   "t": [
    "ที่จอดรถชั้น 1 VIP ตั้งป้าย ** แจ้งตาม **",
    "ที่จอดรถผู้ร่วมงาน ตั้งป้าย \"บ.อินเทลโนเวชั่น\"",
    "เจ้าหน้าที่เดินตรวจความเรียบร้อยเป็นระยะ"
   ]
  },
  {
   "n": "Event",
   "who": "คุณพรทิพย์",
   "t": [
    "ยอดรวม 142,500 บาท (ประชุม 750 = เบรค 125 × 2 + กลางวัน 500 · ปาร์ตี้ 750 → 1,500 × 95) · ชำระหลังเสร็จสิ้นงาน",
    "** การันตีลดจาก 100 → 95 ท่าน (set up 105) — ใบคาดการณ์เดิมยังเป็นยอดผิด 825,000 **",
    "** ข้อความเวทียังพิมพ์ปี 2568 · ข้อความ Backdrop / ซุ้ม / ป้าย · ธีมแม่บ้าน · ป้าย VIP ยังแจ้งตาม · ไม่มีที่อยู่ / Tax ID **",
    "** เมนูผัดกลางวันมี 3 รายการ (ผัดพริกขิงไก่กรอบตีกรอบไว้) — ยืนยันว่าเลือก 2 หรือ 3 **"
   ]
  }
 ],
 "sales": "PONGPAT",
 "approve": "PACHARAPOL"
};
  const PHOTOS = [
 {
  "dept": "เอกสาร / อื่น ๆ",
  "cap": "ใบ BEO 25/12 UPDATE 17/12 (95 ท่าน · Mum's Bistro · เบรค)",
  "src": "img/20261225/intelnovation-beo-1712.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "รายการอาหารกลางวัน หน้า 1",
  "src": "img/20261225/intelnovation-lunch-1.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "รายการอาหารกลางวัน หน้า 2",
  "src": "img/20261225/intelnovation-lunch-2.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "รายการอาหารกลางวัน หน้า 3",
  "src": "img/20261225/intelnovation-lunch-3.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "Buffet menu มื้อค่ำ หน้า 1",
  "src": "img/20261225/intelnovation-dinner-1.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "Buffet menu มื้อค่ำ หน้า 2",
  "src": "img/20261225/intelnovation-dinner-2.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "Buffet menu มื้อค่ำ หน้า 3",
  "src": "img/20261225/intelnovation-dinner-3.jpg"
 }
];
  function ensureMenus(){
    let added=false;
    for(const [k,v] of Object.entries(MENUS_NEW)) if(!MENUS[k]){ MENUS[k]=v; added=true; }
    if(added && typeof rebuildMenuOrder==="function") rebuildMenuOrder();
  }

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee===95) return true;
    const old=x.ver||1, nv=old+1;
    Object.assign(x, JSON.parse(JSON.stringify(NEW)));
    x.ver=nv; x.adj=x.adj||[];
    x.adj.push({ date:"17 ธ.ค. 2569", topic:"UPDATE FUNCTION — การันตี / ห้องกลางวัน / อาหารว่าง / เมนู", ver:nv, by:"PONGPAT (Sales)", cc:"ทุกแผนก",
      from:["ร่างฟังก์ชั่น · 100 ท่าน set up 110","กลางวันห้อง DD1","ว่างเช้า 08.30 / ว่างบ่าย / เมนูทุกมื้อ ** แจ้งตาม **"],
      to:["95 ท่าน set up 105 · ยอด 142,500","กลางวัน Mum's Bistro ชั้น 20","ว่างเช้า 09.30 แซนวิชแฮมชีส · บราวนี่ / ว่างบ่าย ซอสเซสโรล · แยมโรลมะนาว · เมนูกลางวัน + บุฟเฟ่ต์ค่ำตามแนบ · ห้อง DD2 แต่งตัว"] });
    const st=state[ID] || (state[ID]={menu:[],done:new Set(),menuOverrides:{},photos:[]});
    st.menu=x.days.map(d=>initSel(d.menu));
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_u"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    ensureMenus();
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261225_intelnovation").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 25/12 Intelnovation UPDATE 17/12 + menus");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Intelnovation update failed:", e); }
  }, 3000);
})();

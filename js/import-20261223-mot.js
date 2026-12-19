/* =============================================================
   One-time import — QL 26/12 กระทรวงคมนาคม · 23 ธ.ค. 2569 (ร่าง)
   ============================================================= */
(function(){
  const MARK = "import_20261223_mot";
  const MENUS_NEW = {};
  const EV = {
 "doc": "ร่าง",
 "status": "รอยืนยัน",
 "email": "",
 "onsite": "",
 "diet": "",
 "ver": 1,
 "miles": {},
 "taxId": "",
 "address": "",
 "unit": "ท่าน",
 "dep": {
  "amt": 0,
  "when": "ชำระเป็นเงินสด หรือบัตรเครดิต ณ วันงาน"
 },
 "pays": [],
 "seed": "",
 "adj": [],
 "event": "PORNTIP",
 "id": "q20261223_mot",
 "hotel": "QL",
 "no": "26/12",
 "kind": "ประชุมสัมมนา",
 "title": "งานประชุม กระทรวงคมนาคม",
 "company": "กระทรวงคมนาคม",
 "contact": "** แจ้งตาม **",
 "phone": "",
 "created": "2026-12-19",
 "updAt": "19 ธ.ค. 2569 (ร่างฟังก์ชั่น · UPDATE FUNCTION)",
 "guarantee": 80,
 "setup": 90,
 "style": "Classroom",
 "mode": "meal",
 "price": 950,
 "days": [
  {
   "d": "2026-12-23",
   "time": "08.00 – 17.00 น.",
   "room": "Diamond Dome 1 ชั้น 22",
   "set": "Classroom 80 ที่นั่ง · โต๊ะสังเกตการณ์ท้ายห้อง 10 ที่ · 80 ท่าน set up 90",
   "menu": "ไม่มีอาหาร",
   "note": "07.00 อาหารว่าง VIP · ว่างเช้า / ว่างบ่าย: เวลาและรายการ ** แจ้งตาม **"
  },
  {
   "d": "2026-12-23",
   "time": "12.00 – 13.00 น.",
   "room": "Mum's Bistro ชั้น 20",
   "set": "Lunch 80 ท่าน set up 90",
   "menu": "ไม่มีอาหาร",
   "note": "บุฟเฟ่ต์กลางวัน Mum's Bistro 650 บาท · เวลาและรายการอาหาร ** แจ้งตาม **"
  }
 ],
 "rev": [
  {
   "n": "อาหารว่างเช้า",
   "price": 150,
   "qty": 80,
   "times": 1
  },
  {
   "n": "อาหารกลางวัน Mum's Bistro",
   "price": 650,
   "qty": 80,
   "times": 1
  },
  {
   "n": "อาหารว่างบ่าย",
   "price": 150,
   "qty": 80,
   "times": 1
  }
 ],
 "prog": [
  [
   "07:00",
   "อาหารว่าง VIP"
  ],
  [
   "08:00",
   "เริ่มประชุม (Classroom)"
  ],
  [
   "12:00",
   "กลางวัน Mum's Bistro ชั้น 20"
  ],
  [
   "17:00",
   "ปิดงาน"
  ]
 ],
 "depts": [
  {
   "n": "Artist / Backdrop / ป้าย",
   "who": "คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์",
   "t": [
    "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
    "Backdrop: ** ข้อความ แจ้งตาม ** · วันพุธที่ 23 ธันวาคม 2569 · โรงแรมควีนส์แลนด์",
    "ป้ายต้อนรับ: ยินดีต้อนรับ ** ข้อความ แจ้งตาม ** · วันพุธที่ 23 ธันวาคม 2569 เวลา 08.00–17.00 น. ห้องไดมอนด์โดม 1 ชั้น 22",
    "รบกวน PR จัดทำป้ายบอกทาง ปริ้น 2 ชุด"
   ]
  },
  {
   "n": "F&B Office",
   "who": "คุณวิรัตน์",
   "t": [
    "จัดทำป้ายเมนูอาหารบุฟเฟ่ต์ ***รายการตามแนบ*** (ยังไม่ได้รับเมนู)"
   ]
  },
  {
   "n": "ฝ่ายจัดเลี้ยง",
   "who": "คุณวิรัตน์",
   "t": [
    "โต๊ะลงทะเบียนหน้าห้อง · ที่ปั๊มบัตรจอดรถ",
    "ไลน์อาหารว่างบริเวณหน้าห้อง · โพเดียม 2 ตัว",
    "ช่วงเช้า: Classroom 80 ที่นั่ง",
    "โต๊ะสังเกตการณ์ท้ายห้อง 10 ที่นั่ง",
    "** อื่น ๆ แจ้งตาม **"
   ]
  },
  {
   "n": "บาร์",
   "who": "",
   "t": [
    "เครื่องกดกาแฟ พร้อมชา ช่วงเบรค",
    "น้ำดื่ม ตลอดงาน"
   ]
  },
  {
   "n": "ช่าง / อุปกรณ์",
   "who": "คุณกรกฎ 089-0770436",
   "t": [
    "ไมค์ลอย 5 ตัว · Pointer",
    "Notebook + LED บนเวที",
    "ระบบแสง สี เสียง",
    "เจ้าหน้าที่ Stand by ตลอดงาน"
   ]
  },
  {
   "n": "ครัว / เบเกอรี่",
   "who": "คุณปฐมกฤษณ์ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณรวีวรรณ / คุณผุสดี",
   "t": [
    "07.00 อาหารว่างสำหรับ VIP",
    "ว่างเช้า: เวลา / รายการ ** แจ้งตาม **",
    "กลางวัน บุฟเฟ่ต์ ที่ Mum's Bistro ชั้น 20: เวลา / รายการ ** แจ้งตาม **",
    "ว่างบ่าย: เวลา / รายการ ** แจ้งตาม **"
   ]
  },
  {
   "n": "แม่บ้าน",
   "who": "คุณอังคณา / คุณโสภา · ธีมสีฟ้า ขาว",
   "t": [
    "Stand Flower บนเวที",
    "ดอกไม้โต๊ะวิทยากร, โพเดียม 2 ตัว, โต๊ะลงทะเบียน"
   ]
  },
  {
   "n": "รปภ. / ที่จอดรถ",
   "who": "คุณอาทิตย์",
   "t": [
    "ที่จอดรถ VIP ชั้น 1 ทะเบียน ** แจ้งตาม **",
    "ที่จอดรถผู้ร่วมงาน ตั้งป้าย \"กระทรวงคมนาคม\"",
    "เจ้าหน้าที่เดินตรวจความเรียบร้อยเป็นระยะ"
   ]
  },
  {
   "n": "Event",
   "who": "คุณพรทิพย์",
   "t": [
    "ป้ายวิทยากร และป้ายตั้งห้องอาหาร **ตามแนบ**",
    "ยอดรวม 76,000 บาท (950 × 80) · ชำระ ณ วันงาน",
    "** ร่างฟังก์ชั่น: ยังไม่มีผู้ติดต่อ / เบอร์ / Tax ID / ที่อยู่ — ข้อความ Backdrop, เมนู, เวลาอาหาร, ทะเบียน VIP แจ้งตาม **",
    "** PRICE ใน BEO เขียนอาหารว่าง 1 มื้อ แต่ใบคาดการณ์มีว่างเช้า + ว่างบ่าย (2 มื้อ) · ใบคาดการณ์พิมพ์ Function No.26/11 (BEO 26/12) **"
   ]
  }
 ],
 "sales": "SIKSAKA",
 "approve": "PACHARAPOL"
};
  const PHOTOS = [
 {
  "dept": "เอกสาร / อื่น ๆ",
  "cap": "ร่าง BEO 26/12 UPDATE 19/12",
  "src": "img/20261223/mot-beo-draft.jpg"
 },
 {
  "dept": "เอกสาร / อื่น ๆ",
  "cap": "คาดการณ์รายได้ 76,000 (ใบพิมพ์ 26/11)",
  "src": "img/20261223/mot-revenue.jpg"
 }
];

  function ensureMenus(){
    let added=false;
    for(const [k,v] of Object.entries(MENUS_NEW)) if(!MENUS[k]){ MENUS[k]=v; added=true; }
    if(added && typeof rebuildMenuOrder==="function") rebuildMenuOrder();
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    ensureMenus();
    if(m.data) return true;

    syncBusy=true;
    try{
      const now=new Date().toISOString();
      if(!FUNCS.some(y=>y.id===EV.id)){
        state[EV.id]={ menu:EV.days.map(d=>initSel(d.menu)), done:new Set(), menuOverrides:{},
                       photos:PHOTOS.map((p,i)=>({...p, id:EV.id+"_i"+i})) };
        const payload={ f:EV, st:packState(EV.id) };
        const {error}=await sb.from(T_FUNC).upsert({ id:EV.id, data:payload, updated_at:now });
        if(error){ delete state[EV.id]; throw error; }
        FUNCS.push(EV);
        lastHash[EV.id]=snapFunc(EV);
        FUNCS.sort((a,b)=> a.days[0].d===b.days[0].d ? (a.no<b.no?-1:1) : (a.days[0].d<b.days[0].d?-1:1));
      }
      const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:[EV.id] }, updated_at:now });
      if(error) throw error;
    } finally { syncBusy=false; }

    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] imported QL 26/12 Ministry of Transport");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import QL 26/12 Ministry of Transport failed:", e); }
  }, 2500);
})();

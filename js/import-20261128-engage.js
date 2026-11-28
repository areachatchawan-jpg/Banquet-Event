/* =============================================================
   One-time import (Queensland)
   - ใบ 32/11 พิธีหมั้นระหว่างคุณธันย์พิชา และคุณสุกฤษดิ์ (Toey & Jew)
     เสาร์ 28 พ.ย. 2569 · Diamond Dome 2 ชั้น 22 · 07.00–10.30 (FINAL FUNCTION 20/11/2026)
   งานเลี้ยงต่อเนื่องคือใบ 33/11 (DD1) — import-20261128-wedding.js
   ============================================================= */
(function(){
  const MARK = "import_20261128_tj_engage";
  const IMG = "img/20261128/";
  const MENU = "อาหารเช้าพิธีหมั้น (28 พ.ย. 69 · Toey & Jew)";
  const MENUS_NEW = {
    [MENU]:[{g:"อาหารเช้าพิธีหมั้น 50 ท่าน — 06.00 น.", fixed:[
      "05.00 น. เซตอาหารเช้าเสิร์ฟที่ห้องพัก 2 ชุด (เลขห้องแจ้งตาม): ไข่ดาว / ไส้กรอก / ข้าวต้มหมู",
      "ซุ้มข้าวเหนียวหมูปิ้ง",
      "ซุ้มอาหารว่าง: แซนวิชแฮมชีส (มินิ) · แยมโรลมะนาว · ชิโอะปัง",
      "เครื่องดื่ม 06.30: น้ำอัญชันมะนาว · น้ำใบเตย (น้ำสมุนไพรต้มสด) · น้ำเปล่า · ชา / เครื่องกดกาแฟสด",
      "ขนมอี๋ 2 ชุด สำหรับใช้ในพิธี"
    ]}]
  };
  const EV = {
    id:"q20261128_tj_engage", hotel:"QL", no:"32/11", doc:"Final", status:"ยืนยันแล้ว", kind:"พิธีหมั้น",
    title:"พิธีหมั้น Toey & Jew — คุณธันย์พิชา และคุณสุกฤษดิ์",
    company:"พิธีหมั้นระหว่างคุณธันย์พิชา และคุณสุกฤษดิ์", contact:"คุณธันย์พิชา และคุณสุกฤษดิ์ (เพ็งเจริญธรรม)", phone:"087-6201276", email:"",
    onsite:"", diet:"เจ้าสาวไม่ชอบดอกไม้โทนสีส้ม", ver:1, miles:{}, created:"2026-11-20", updAt:"20 พ.ย. 2569 (FINAL FUNCTION)",
    taxId:"", address:"เลขที่ 1090 เดอะไลน์ พหลโยธิน พาร์ค อาคารบี ห้อง 311 ถ.พหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพฯ 10900",
    unit:"ท่าน", guarantee:50, setup:60, style:"Theater", mode:"meal", price:29990,
    days:[
      {d:"2026-11-28", time:"07.00 – 10.30 น.", room:"Diamond Dome 2 ชั้น 22", set:"Theater 50 ที่นั่ง · เก้าอี้แถวหน้าฝั่งละ 4 (รวม 8) + โต๊ะสตูเตี้ย · โซฟาบนเวที 8 ที่นั่ง · 50 ท่าน set up 60", menu:MENU,
       note:"05.00 อาหารเช้าที่ห้องพัก 2 ชุด · 06.00 อาหารเช้า 50 ท่าน · 06.30 น้ำสมุนไพร · 07.59 เริ่มขันหมาก · LED ลูกค้าทำมาเอง · ต่อด้วยงานเลี้ยงใบ 33/11 ที่ DD1 12.00 น."}
    ],
    rev:[{n:"แพคเกจพิธีหมั้น (ใบเสนอราคา 29,900)", price:29990, qty:1, times:1},
         {n:"ซุ้มข้าวเหนียวหมูปิ้ง 50 ท่าน", price:3500, qty:1, times:1},
         {n:"ซุ้มอาหารว่าง ชา กาแฟ 50 ท่าน", price:5000, qty:1, times:1}],
    dep:{amt:0, when:"ชำระรวมกับใบ 33/11 — ดูมัดจำ / ยอดคงเหลือที่งานเลี้ยง"}, pays:[],
    prog:[["05:00","อาหารเช้าเสิร์ฟที่ห้องพัก 2 ชุด"],["06:00","อาหารเช้า 50 ท่าน (ข้าวเหนียวหมูปิ้ง + อาหารว่าง)"],["06:30","น้ำสมุนไพร"],
          ["07:59","เริ่มขันหมาก"],["08:10","กั้นหลักฯ 5 ประตู"],["08:35","สู่ขอ + สินสอด + หมั้น/สวมแหวน + ทานขนมอี๋"],
          ["09:09","ยกน้ำชา + รับพรผู้ใหญ่"],["09:45","ส่งตัว"],["10:22","คุณพ่อคุณแม่อวยพรตามฤกษ์"],
          ["10:25","เปลี่ยนชุด + แต่งหน้า/ทำผม"],["11:30","ถ่ายรูป"],["12:00","เริ่มงานเลี้ยง (DD1 · ใบ 33/11)"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:[
        "ติดตั้งป้ายบอกทางที่ชั้น 1 / ลิฟต์ลานจอด และหน้าห้องจัดงาน",
        "Backdrop: LED ลูกค้าทำมาเอง",
        "จัดทำสติ๊กเกอร์โลโก้ \"Toey Jew\" ติดกล่องใส่ซอง 1 กล่อง",
        "จัดทำสมุดอวยพร 1 เล่ม / ติดตั้งรูปแกลลอรี่ 6 รูป",
        "ป้ายต้อนรับ (PR): รูปคู่บ่าวสาว · Toey & Jew · 28 Nov 2026 · Queensland Hotel, Diamond Dome, 22nd Floor"]},
      {n:"F&B Office", who:"", t:["จัดเตรียมป้าย: น้ำอัญชันมะนาว · น้ำใบเตย"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:[
        "ที่นั่ง Theater จำนวน 50 ที่นั่ง",
        "เก้าอี้แถวหน้าสุด ฝั่งละ 4 ที่นั่ง (รวม 8 ที่นั่ง) + โต๊ะสตูเตี้ย",
        "โซฟาบนเวที 8 ที่นั่ง (ตามรูปตัวอย่าง)",
        "ไลน์อาหารว่าง ชา/กาแฟ น้ำสมุนไพรในห้อง",
        "โต๊ะกลางสีขาว / ชุดยกน้ำชา",
        "เวที ติดสเก็ตสีครีม"]},
      {n:"บาร์", who:"คุณวิรัตน์", t:["06.30 น. เสิร์ฟน้ำสมุนไพร: น้ำอัญชันมะนาว · น้ำใบเตย · น้ำเปล่า · ชา / เครื่องกดกาแฟสด","** น้ำสมุนไพรต้มสด **"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:[
        "Computer Notebook + จอ LED สำหรับเปิดเพลงตลอดช่วงพิธี",
        "ไมค์ลอย 3 ตัว · ปลั๊กไฟ 4 ชุด",
        "ไมค์และลำโพงหน้าห้อง สำหรับแห่ขันหมาก",
        "เจ้าหน้าที่ Stand by ตลอดงาน"]},
      {n:"ครัว / เบเกอรี่", who:"เชฟปฐมกฤษณ์ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณรวีวรรณ / คุณผุสดี", t:[
        "05.00 น. เซตอาหารเช้าเสิร์ฟที่ห้อง (เลขห้องแจ้งตาม): ไข่ดาว / ไส้กรอก / ข้าวต้มหมู จำนวน 2 ชุด",
        "06.00 น. อาหารเช้า 50 ท่าน: ซุ้มข้าวเหนียวหมูปิ้ง · ซุ้มอาหารว่าง แซนวิชแฮมชีส (มินิ) / แยมโรลมะนาว / ชิโอะปัง",
        "Remark: จัดเตรียมขนมอี๋ 2 ชุด สำหรับใช้ในพิธี"]},
      {n:"แม่บ้าน", who:"คุณอังคณา / คุณโสภา · โทนสีชมพู แดง ขาว", t:[
        "ช่อบูเก้รับตัว (สีขาว / ชมพู)",
        "ผ้าคลุมโต๊ะสตูเตี้ย 6 ผืน (สีครีม ขอบลูกไม้)",
        "พรมขนสีขาว ปูบนเวที · สมุนปราสาทพร 1 เล่ม",
        "ดอกไม้ที่โต๊ะสตูเตี้ยหน้าโซฟา · ดอกไม้ที่ Backdrop เวที / บล็อกไม้โยงผ้าโปร่งครีมทับก่อน",
        "ดอกไม้แกลลอรี่ 6 บล็อก + ไฟส่อง หน้าห้อง DD2",
        "ดอกไม้ที่โต๊ะทานเบรก",
        "Remark: เจ้าสาวไม่ชอบดอกไม้โทนสีส้ม"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณอาทิตย์", t:[
        "รปภ. เดินตรวจภายในงาน และที่บริเวณหน้างาน",
        "ที่จอดรถ VIP: ภฉ 6002 · 4ขฌ 563 · 5กก 1415 · ญฮ1147 · 5กล 9477 · 8ขฌ 1152 · ษน 4644",
        "ที่จอดรถในอาคาร ตั้งป้าย \"Toey & Jew\" · อำนวยความสะดวกให้ลูกค้า"]},
      {n:"Event", who:"คุณพรทิพย์", t:[
        "ตรวจสอบความเรียบร้อยภายในงาน",
        "ยอดพิธีหมั้น 38,490 บาท (แพคเกจ 29,990 + ซุ้มข้าวเหนียวหมูปิ้ง 3,500 + ซุ้มอาหารว่าง 5,000) · ชำระรวมกับใบ 33/11",
        "** ใบเสนอราคาเขียนแพคเกจ 29,900 แต่ BEO / ใบคาดการณ์ 29,990 **"]}
    ],
    sales:"PAPHAON", event:"PORNTIP", approve:"PATCHARAPOL", seed:"", adj:[]
  };

  const PHOTOS_ALL = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 32/11 พิธีหมั้น (FINAL FUNCTION 20/11/2026)", src:IMG+"tj-beo-engage.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 32/11 หน้า 2 — ลำดับพิธี + ครัว (UPDATE 20/11)", src:IMG+"tj-beo-engage-2.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 33/11 งานเลี้ยงมงคลสมรส (UPDATE 20/11/2026)", src:IMG+"tj-beo-wedding.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 32–33/11 รวม 279,990", src:IMG+"tj-revenue.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบเสนอราคา 19 พ.ย. — 290,400 · มัดจำ 20,000 (240 ท่าน · พิมพ์ 28 ธันวาคม)", src:IMG+"tj-quotation.jpg"},
    {dept:"ฝ่ายจัดเลี้ยง", cap:"แปลน DD1 + DD2 — Theater 50 · โต๊ะ 1–29 (VIP) · ทางเดิน · ซุ้มชาเย็น · Gallery · Photo booth", src:IMG+"tj-floorplan.jpg"},
    {dept:"แม่บ้าน", cap:"ตัวอย่างเก้าอี้บนเวทีพิธีหมั้น + ตกแต่งเวที ชมพู แดง ขาว", src:IMG+"tj-stage-ref.jpg"},
    {dept:"แม่บ้าน", cap:"แบบเค้ก + ตกแต่งโต๊ะเค้ก · ของชำร่วย", src:IMG+"tj-cake-gift-ref.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"รูปเค้ก 5 ชั้น + โต๊ะเค้ก (ตัวอย่าง)", src:IMG+"tj-cake-photo.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B งานแต่ง หน้า 1 (บักกุ๊ดเต๋ · ครีมข้าวโพด)", src:IMG+"tj-menu-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 2 (สตูว์ไก่ · พะแนงหมู · ผัดวุ้นราดซอสมันปู · ขนมจีน)", src:IMG+"tj-menu-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 3 (Seafood Station · ชาบูน้ำตก)", src:IMG+"tj-menu-3.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 4 (บัวลอยเผือก · เต้าทึงเย็น · ปลากริม)", src:IMG+"tj-menu-4.jpg"}
  ];
  const PHOTOS = PHOTOS_ALL.filter(p=>["tj-beo-engage.jpg", "tj-beo-engage-2.jpg", "tj-revenue.jpg", "tj-quotation.jpg", "tj-floorplan.jpg", "tj-stage-ref.jpg"].some(k=>p.src.endsWith(k)));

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
    console.info("[Banquet-Event] imported QL 32/11 Toey & Jew engagement");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import QL 32/11 Toey & Jew engagement failed:", e); }
  }, 2500);
})();

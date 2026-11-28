/* =============================================================
   One-time import (Queensland)
   - ใบ 26/11 โรงเรียนสาธิตจุฬาฯ รุ่น 10 — CUD 10 Bohemian Reunion
     เสาร์ 21 พ.ย. 2569 · Diamond Dome 2 ชั้น 22 · 11.00–16.00 (FINAL FUNCTION 16/11/2026)
   ============================================================= */
(function(){
  const MARK = "import_20261121_cud10";
  const IMG = "img/20261121/";
  const MENU = "บุฟเฟ่ต์เมนู A DD2 (21 พ.ย. 69 · CUD 10 Bohemian Reunion)";
  const MENUS_NEW = {
    [MENU]:[{g:"BUFFET MENU A (For 50 persons) — CUD 10 · 21/11/26 DD2", fixed:[
      "Bread Corner: ขนมปังต่าง ๆ",
      "ซุป: ซุปซี่โครงหมูตุ๋นยาจีน (บักกุ๊ดเต๋) · ซุปครีมข้าวโพด",
      "Appetizer: มันฝรั่งทอด · หอยจ๊อ · เกี๊ยวกรอบไส้หมู · ปอเปี๊ยะทอด · ลาบไก่ · ยำวุ้นเส้น",
      "Pizza หน้าไส้กรอกรวม / หน้าผักรวม · กุ้งค็อกเทล + ซอสค็อกเทล",
      "Salad Bar + มิกซ์สลัด 2 รายการ · Dressing: เธาซันไอแลนด์ / ฝรั่งเศส / อิตาลี / น้ำส้มหมัก / ซอสหวาน / ซีซาร์",
      "Hot Dish: อกไก่ราดมัชรูมซอส · ปลากะพงทอดกับทาร์ทาร์ซอส + โรตี (เพิ่ม)",
      "Hot Dish: แกงมัสมั่นไก่ · พะแนงหมูตุ๋น · ข้าวผัด · บะหมี่ฮกเกี้ยน",
      "Pasta: ผัดมักกะโรนีกุ้ง · สปาเก็ตตี้ ซอสคาโบนาร่า / มารินาร่า + ขนมปังเนยกระเทียม",
      "Premium Station: ซุ้มข้าวหน้าล้น — ข้าวคลุกน้ำปลาทะเลปลาแกะ · ข้าวแซลมอนไข่ดอง · ข้าวไข่ข้นกุ้งกระเทียมพริกขี้หนู",
      "Demon: ซุ้มขนมจีน 2 รายการ — น้ำยากะทิ · แกงเขียวหวานลูกชิ้นปลากราย",
      "Japanese: บะหมี่เย็น-เทมปุระ · ปูอัด / ไข่หวาน / ปลาดิบ (จานรวม) · Maki 4 ไส้ · Nigiri 4 หน้า · ซุปเต้าเจี้ยว · ข้าวแกงกะหรี่ + ทงคัตสึ",
      "ของหวาน: เค้กต่าง ๆ · ผลไม้ตามฤดูกาล · ขนมไทยชิ้น · ไอศกรีม · ขนมน้ำแข็งใส",
      "ขนมไทยหม้อร้อน (3): บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี",
      "เครื่องดื่ม: Soft Drink ตลอดงาน · ชาร้อน / กาแฟร้อนแบบพ็อต · เบียร์สิงห์ขวดเล็ก 40 ขวด (สั่งจาก Mum's Bistro)"
    ]}]
  };
  const EV = {
    id:"q20261121_cud10", hotel:"QL", no:"26/11", doc:"Final", status:"ยืนยันแล้ว", kind:"อื่น ๆ",
    title:"CUD 10 Bohemian Reunion — โรงเรียนสาธิตจุฬาลงกรณ์มหาวิทยาลัย รุ่น 10",
    company:"โรงเรียนสาธิตจุฬาลงกรณ์มหาวิทยาลัย รุ่น 10 (Reunion Cud10)", contact:"คุณสุรวุฒิ สภาวสุ (กรรมการสาธิตจุฬา รุ่น 10)", phone:"085-3538520", email:"",
    onsite:"", diet:"", ver:1, miles:{}, created:"2026-11-16", updAt:"16 พ.ย. 2569 (FINAL FUNCTION)",
    taxId:"", address:"",
    unit:"ท่าน", guarantee:50, setup:60, style:"Round", mode:"meal", price:850,
    days:[
      {d:"2026-11-21", time:"11.00 – 16.00 น.", room:"Diamond Dome 2 ชั้น 22", set:"Round โต๊ะกลม 6 โต๊ะ ๆ ละ 10 ท่าน · 50 ท่าน set up 60 · Dance Floor 7.30 × 4.80 ม.", menu:MENU,
       note:"11.00 น. บุฟเฟ่ต์กลางวันพร้อมทาน · ไลน์อาหารในห้อง + นอกห้อง (VIP Room 1) · บาร์ในห้อง · เบียร์สิงห์ขวดเล็ก 40 ขวด · วงดนตรีไวโอลิน (ลูกค้านำเข้า) · คาราโอเกะ · ธีมสีเขียว น้ำตาล แดง ส้ม (Bohemian)"}
    ],
    rev:[{n:"Buffet Lunch รวม Soft Drink (Menu A · ลดจาก 950)", price:850, qty:50, times:1},
         {n:"ค่านำเข้าวงดนตรี", price:5000, qty:1, times:1},
         {n:"เบียร์สิงห์ขวดเล็ก 320 ml (สั่งจาก Mum's Bistro)", price:60, qty:40, times:1}],
    dep:{amt:20000, when:"มัดจำ 20,000 บาท โอนกรุงไทย 3 ก.ย. 2569 12:09 (นายสุรวุฒิ ส. → บจก.ไดมอนด์ ปาร์ค กสิกรไทย · อ้างอิง A84305f930fee4465) · ที่เหลือชำระเงินสด / บัตรเครดิต ณ วันงาน"},
    pays:[{d:"03/09/2026", amt:20000, note:"มัดจำ โอนกรุงไทย อ้างอิง A84305f930fee4465"}],
    prog:[["11:00","เริ่มงาน · บุฟเฟ่ต์กลางวันพร้อมทาน"],["16:00","ปิดงาน"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:[
        "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
        "Backdrop: โลโก้ CUD 10 Bohemian Reunion · 21 NOVEMBER 2026 (ขนนก) — เวทีใช้จอ LED",
        "ข้อความซุ้มถ่ายรูป (Backdrop hotel ที่ Foyer 2 ตามแปลน · ตัวอย่างซุ้มกระโจม / ฟางข้าว / ธงสามเหลี่ยม)",
        "ป้ายต้อนรับ: โลโก้ CUD 10 Bohemian Reunion · SATURDAY 21st NOVEMBER 2026 TIME: 11.00–16.00 HRS. · AT DIAMOND DOME 2, 22FL. QUEENSLAND HOTEL",
        "รบกวน PR ทำป้ายบอกทางโปสเตอร์ 2 ชุด"]},
      {n:"F&B Office", who:"", t:["จัดทำป้ายเมนูอาหารบุฟเฟ่ต์ (รายการตามแนบ)"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:[
        "ที่นั่งโต๊ะกลม จำนวน 6 โต๊ะ / โต๊ะละ 10 ท่าน",
        "บล็อกไม้สำหรับซุ้มถ่ายรูปหน้าห้อง",
        "โต๊ะลงทะเบียนในห้อง",
        "โต๊ะไลน์อาหารในห้อง + นอกห้อง (VIP Room 1 ตามแปลน)",
        "โต๊ะวางของด้านข้างเวที · บาร์ในห้อง · กล่องจับฉลาก 1 กล่อง",
        "ผ้าโปร่งสีครีมโปรยปิดฐานซุ้มถ่ายรูปหน้าห้อง",
        "ชาร้อน / กาแฟร้อนแบบพ็อต + ขนมเบรค สำหรับผู้จัด",
        "ลูกค้าสั่งเบียร์สิงห์ขวดเล็ก 40 ขวด จาก Mum's Bistro (นำขึ้นมาไว้ที่บาร์)",
        "** ปู Dance Floor ขนาด 7.30 × 4.80 ม. **"]},
      {n:"บาร์", who:"คุณวิรัตน์", t:["น้ำดื่ม Soft drink ตลอดงาน","เบียร์สิงห์ขวดเล็ก 40 ขวด จาก Mum's Bistro (ไว้ที่บาร์)","ชาร้อน / กาแฟร้อน แบบพ็อต"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:[
        "จอ LED + Notebook · ระบบแสง สี เสียง · ไมค์ลอย 4 ตัว · ชุดคาราโอเกะ",
        "ช่าง Stand by ตลอดงาน · ไฟส่องซุ้มถ่ายรูป",
        "*** ลูกค้านำเข้านักดนตรีไวโอลิน ***",
        "ช่าง Queensland: บล็อกไม้ซุ้มถ่ายรูป 6 บล็อก · ปู Dance Floor 7.30 × 4.80 ม."]},
      {n:"ครัว / เบเกอรี่", who:"คุณปฐมกฤษณ์ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์จัดเลี้ยง คุณผุสดี", t:[
        "11.00 น. อาหารมื้อกลางวันพร้อมทาน — บุฟเฟ่ต์เมนู A (รายการตามแนบ)",
        "เลือก: บักกุ๊ดเต๋ + ซุปครีมข้าวโพด · มัสมั่นไก่ + พะแนงหมู · เพิ่มโรตี · ซุ้มข้าวหน้าล้น · ขนมจีน น้ำยากะทิ + แกงเขียวหวานลูกชิ้นปลากราย · บัวลอยเผือก / เต้าทึงเย็น / กล้วยบวชชี",
        "ขนมเบรค + ชากาแฟ สำหรับผู้จัด"]},
      {n:"แม่บ้าน", who:"คุณอังคณา / คุณโสภา · ธีมสีเขียว น้ำตาล แดง ส้ม", t:[
        "ดอกไม้โต๊ะลงทะเบียน · Stand Flower 1 คู่บนเวที",
        "ดอกไม้ซุ้มถ่ายรูป ** แบบตามแนบ ** (ดอกไม้โทนส้ม-แดง-เหลือง-เขียว 2 ข้าง)",
        "ดอกไม้ที่โต๊ะกลม จำนวน 6 โต๊ะ",
        "กอใบไม้ซุ้มหน้าห้อง 5 กอ (ตั้งซุ้มที่ลูกค้านำมา)"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณอาทิตย์", t:[
        "ที่จอดรถชั้น 1, 2 ตั้งป้าย \"CUD10\"",
        "ที่จอดรถ VIP 5 คัน ตั้งป้าย ** แจ้งตาม **",
        "อำนวยความสะดวกแขกที่มาร่วมงาน"]},
      {n:"Event", who:"คุณพรทิพย์", t:[
        "ตรวจสอบความเรียบร้อยภายในงาน",
        "ยอดรวม 49,900 บาท (บุฟเฟ่ต์ 850 × 50 = 42,500 + วงดนตรี 5,000 + เบียร์ 60 × 40 = 2,400) · มัดจำ 20,000 · คงเหลือ 29,900",
        "** ใบคาดการณ์ 47,500 ไม่รวมเบียร์ 2,400 · ใบเสนอราคาให้คาราโอเกะฟรี / แอลกอฮอล์ 20 ขวดแรกไม่คิดค่านำเข้า **"]}
    ],
    sales:"PAPHAON", event:"PORNTIP", approve:"PACHARAPOL", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 26/11 (FINAL FUNCTION 16/11/2026)", src:IMG+"cud10-beo.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 47,500", src:IMG+"cud10-revenue.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบเสนอราคา 20 ส.ค. 2569 — 850 (ลดจาก 950)", src:IMG+"cud10-quotation.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"สลิปมัดจำ 20,000 กรุงไทย 3 ก.ย. 2569", src:IMG+"cud10-deposit-slip.jpg"},
    {dept:"ฝ่ายจัดเลี้ยง", cap:"แปลน DD2 — โต๊ะ 6 · Dance Floor · ไลน์บุฟเฟ่ต์ VIP Room 1 · ซุ้มหน้าห้อง Foyer 2", src:IMG+"cud10-floorplan.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โลโก้ CUD 10 Bohemian Reunion", src:IMG+"cud10-logo.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"ตัวอย่าง Backdrop + ดอกไม้ 2 ข้าง", src:IMG+"cud10-backdrop-ref.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"ตัวอย่างซุ้มกระโจม / ฟางข้าว 1", src:IMG+"cud10-booth-ref-1.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"ตัวอย่างซุ้มกระโจม / ฟางข้าว 2", src:IMG+"cud10-booth-ref-2.jpg"},
    {dept:"แม่บ้าน", cap:"ตัวอย่างกอใบไม้หน้าห้อง", src:IMG+"cud10-plant-ref.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ A หน้า 1 (บักกุ๊ดเต๋ · ครีมข้าวโพด)", src:IMG+"cud10-menu-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ A หน้า 2 (+โรตี · มัสมั่น · พะแนง · ข้าวหน้าล้น · ขนมจีน)", src:IMG+"cud10-menu-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ A หน้า 3 (บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี)", src:IMG+"cud10-menu-3.jpg"}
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
    console.info("[Banquet-Event] imported QL 26/11 CUD10");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import CUD10 failed:", e); }
  }, 2500);
})();

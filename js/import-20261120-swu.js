/* =============================================================
   One-time import (Baiyoke Sky)
   - ใบ 28/11 คณะบริหารธุรกิจเพื่อสังคม มหาวิทยาลัยศรีนครินทรวิโรฒ
     โครงการฝึกอบรมทักษะการจัดการความรู้ฯ · ศุกร์ 20 พ.ย. 2569
     Rainbow Hall ชั้น 17 + กลางวัน Crystal Grill ชั้น 82 / Bangkok Balcony ชั้น 81 (FUNCTION 16/11/2026)
   ============================================================= */
(function(){
  const MARK = "import_20261120_swu";
  const IMG = "img/20261120/";
  const MCG = "บุฟเฟ่ต์กลางวัน Crystal Grill ชั้น 82";
  const MBB = "บุฟเฟ่ต์กลางวัน Bangkok Balcony ชั้น 81";
  const MENUS_NEW = {};
  const EV = {
    id:"q20261120_swu", hotel:"BY", no:"28/11", doc:"Final", status:"ยืนยันแล้ว", kind:"ประชุมสัมมนา",
    title:"โครงการฝึกอบรมทักษะการจัดการความรู้ ด้วยแนวคิดความเป็นมาตรฐานสากลและการเป็นผู้ประกอบการยุคใหม่ — คณะบริหารธุรกิจเพื่อสังคม มศว",
    company:"คณะบริหารธุรกิจเพื่อสังคม มหาวิทยาลัยศรีนครินทรวิโรฒ", contact:"คุณกมลทิพย์ ประสิทธิ์ชินราพันธุ์", phone:"097-2691728", email:"",
    onsite:"", diet:"", ver:1, miles:{}, created:"2026-11-16", updAt:"16 พ.ย. 2569 (FUNCTION)",
    taxId:"0994000158181", address:"114 ซอยสุขุมวิท 23 แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพฯ 10100",
    unit:"ท่าน", guarantee:180, setup:190, style:"Classroom", mode:"meal", price:950,
    days:[
      {d:"2026-11-20", time:"08.00 – 17.00 น.", room:"Rainbow Hall", set:"ชั้น 17 · Classroom 180 ที่นั่ง · 180 ท่าน set up 190 · โต๊ะ Observe หลังห้อง 10 ที่ · เก้าอี้ Coffee Shop 3 ตัว + โต๊ะสตูบนเวที (10.00 น.)", menu:"ไม่มีอาหาร",
       note:"07.00 น้ำเต้าหู้ + ปาท่องโก๋ เจ้าหน้าที่และวิทยากร · 09.45 เบรคเช้า: พัฟไก่ · เอแคลร์ · ผลไม้ · 14.30 เบรคบ่าย: บันกาแฟ · บราวนี่ (ใส่ถุงกระดาษ) · ไลน์เบรคหน้า Foyer"},
      {d:"2026-11-20", time:"12.00 – 13.00 น.", room:"Crystal Grill ชั้น 82", set:"Lunch 120 ท่าน set up 120 · VIP 1 โต๊ะ 8 ท่าน (ลงอาหาร)", menu:MCG, note:"เมนูบุฟเฟ่ต์มื้อกลางวันห้องอาหารชั้น 82"},
      {d:"2026-11-20", time:"12.00 – 13.00 น.", room:"Bangkok Balcony ชั้น 81", set:"Lunch 60 ท่าน set up 70", menu:MBB, note:"เมนูบุฟเฟ่ต์มื้อกลางวันห้องอาหารชั้น 81"}
    ],
    rev:[{n:"อาหารว่างเช้า", price:150, qty:180, times:1},
         {n:"อาหารกลางวัน Crystal Grill ชั้น 82", price:650, qty:120, times:1},
         {n:"อาหารกลางวัน Bangkok Balcony ชั้น 81", price:650, qty:60, times:1},
         {n:"อาหารว่างบ่าย", price:150, qty:180, times:1}],
    dep:{amt:0, when:"ชำระเป็นเงินสด หรือบัตรเครดิต ณ วันงาน"}, pays:[],
    prog:[["07:00","น้ำเต้าหู้ + ปาท่องโก๋ เจ้าหน้าที่และวิทยากร"],["08:00","ลงทะเบียน / เริ่มอบรม"],["09:45","อาหารว่างเช้า"],
          ["10:00","จัดเก้าอี้ Coffee Shop บนเวที"],["12:00","กลางวัน Crystal Grill 82 (120) / Bangkok Balcony 81 (60)"],["14:30","อาหารว่างบ่าย"],["17:00","ปิดอบรม"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:[
        "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
        "Backdrop: ตรามหาวิทยาลัยศรีนครินทรวิโรฒ · โครงการฝึกอบรมทักษะการจัดการความรู้ ด้วยแนวคิดความเป็นมาตรฐานสากลและการเป็นผู้ประกอบการยุคใหม่ · วันพฤหัสบดีที่ 20 พฤศจิกายน 2569 เวลา 08.00–17.00 น. · ณ โรงแรมใบหยกสกาย กรุงเทพมหานคร",
        "Remark: จัดทำข้อความ LED",
        "ป้ายต้อนรับ: ตรา มศว · ชื่อโครงการเดียวกัน · ที่ห้องเรนโบว์ ฮอลล์ ชั้น 17 โรงแรมใบหยกสกาย",
        "** BEO พิมพ์ \"วันพฤหัสบดีที่ 20\" แต่ 20 พ.ย. 2569 เป็นวันศุกร์ **",
        "รบกวน PR ทำป้ายบอกทาง"]},
      {n:"F&B Office", who:"", t:["จัดเตรียมที่นั่งบนห้องอาหารชั้น 81/82","ที่นั่ง VIP 1 โต๊ะ ๆ ละ 8 ท่าน (ลงอาหาร) ชั้น 82"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:[
        "ที่นั่ง Classroom จำนวน 180 ที่นั่ง พร้อมลงกระดาษ + ดินสอ + น้ำดื่ม",
        "โต๊ะวิทยากรบนเวที สำหรับ 1 ท่าน แก้ว + น้ำ + หลอด",
        "โต๊ะลงทะเบียนหน้าห้อง สำหรับ 6 ที่นั่ง",
        "โซฟารับรองข้างเวที, ในห้อง VIP",
        "เก้าอี้ Coffee Shop 3 ตัว + โต๊ะสตู ** 10.00 น. **",
        "โต๊ะ Observe หลังห้อง 10 ที่นั่ง",
        "ไลน์เบรคหน้า Foyer · เครื่องสแกนบัตรจอดรถพร้อมเจ้าหน้าที่"]},
      {n:"บาร์", who:"คุณวิรัตน์", t:["น้ำดื่มเสิร์ฟตลอดการประชุม","เครื่องกดกาแฟ, ชา (Pot), กาแฟ (Pot)"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:["Notebook + LED Screen","ไมค์ลอย 4 ตัว (โต๊ะวิทยากร)","ปลั๊กไฟ 5 ชุด","ช่าง Stand by ตลอดงาน"]},
      {n:"ครัว / เบเกอรี่", who:"ควบคุมการผลิต คุณรวีวรรณ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณผุสดี", t:[
        "07.00 น. น้ำเต้าหู้ + ปาท่องโก๋ สำหรับเจ้าหน้าที่และวิทยากร",
        "09.45 น. อาหารว่างเช้า: พัฟไก่ · เอแคลร์ · ผลไม้",
        "12.00 น. กลางวัน Crystal Grill ชั้น 82 (120 ท่าน) และ Bangkok Balcony ชั้น 81 (60 ท่าน) — เมนูบุฟเฟ่ต์มื้อกลางวันห้องอาหาร 81/82",
        "14.30 น. อาหารว่างบ่าย: บันกาแฟ · บราวนี่ * ใส่ถุงกระดาษ *"]},
      {n:"แม่บ้าน", who:"คุณโสภา · ธีมสีแดง", t:["Stand Flower 1 คู่ บนเวที","ดอกไม้ที่โซฟา VIP, ที่โต๊ะวิทยากร, โต๊ะลงทะเบียน, โต๊ะเสวนา"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณนิพนธ์", t:[
        "ที่จอดรถบัสชั้น 1 จำนวน 2 คัน (ทะเบียน ** แจ้งตาม **)",
        "ที่จอดรถ VIP 2 คัน (ทะเบียน ** แจ้งตาม **)",
        "ที่จอดรถผู้ร่วมงานชั้น 6 ตั้งป้าย 10 คัน \"คณะบริหารธุรกิจเพื่อสังคม มศว.\"",
        "รปภ. เดินตรวจภายในงาน และที่บริเวณหน้างาน"]},
      {n:"Event", who:"คุณพรทิพย์ · Event in charge คุณวิระดา / คุณจิรวรรณ", t:[
        "ตรวจสอบความเรียบร้อยภายในงาน",
        "ป้ายวิทยากร ** ตามไฟล์แนบ **",
        "ยอดรวม 171,000 บาท (950 × 180) · ชำระเงินสด / บัตรเครดิต ณ วันงาน"]}
    ],
    sales:"MAHADEE", event:"PORNTIP", approve:"WARA / NOPPADON", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 28/11 (FUNCTION 16/11/2026)", src:IMG+"swu-beo.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 171,000 บาท", src:IMG+"swu-revenue.jpg"},
    {dept:"ฝ่ายจัดเลี้ยง", cap:"แปลน Rainbow Hall — Classroom · โซฟาเวที · Line Break Foyer · VIP Room", src:IMG+"swu-floorplan.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"ตรามหาวิทยาลัยศรีนครินทรวิโรฒ", src:IMG+"swu-logo.jpg"}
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
    console.info("[Banquet-Event] imported BY 28/11 SWU");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import SWU failed:", e); }
  }, 2500);
})();

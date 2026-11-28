/* =============================================================
   One-time import (Queensland) — ร่าง FUNCTION
   - ใบ 7/12 ธนาคารกรุงไทย — งานเลี้ยงสังสรรค์ · ศุกร์ 4 ธ.ค. 2569 · Diamond Dome 1 ชั้น 22 · 17.00–22.00
   ============================================================= */
(function(){
  const MARK = "import_20261204_ktb";
  const IMG = "img/20261204/";
  const MENU = "บุฟเฟ่ต์มื้อค่ำ 800 (4 ธ.ค. 69 · กรุงไทย — เมนูแจ้งตาม)";
  const MENUS_NEW = { [MENU]:[{g:"บุฟเฟ่ต์มื้อค่ำ 800 บาท รวม Soft Drink — เมนูแจ้งตาม", fixed:["** เมนูแจ้งตาม **","เครื่องดื่ม: Soft Drink ตลอดงาน · เบียร์สิงห์สด 30 ลิตร 2 ถัง"]}] };
  const EV = {
    id:"q20261204_ktb", hotel:"QL", no:"7/12", doc:"ร่าง", status:"รอยืนยัน", kind:"งานเลี้ยงบริษัท",
    title:"งานเลี้ยงสังสรรค์ ธนาคารกรุงไทย", company:"ธนาคารกรุงไทย", contact:"คุณเต้ย", phone:"084-0084000", email:"",
    onsite:"", diet:"", ver:1, miles:{}, created:"2026-11-27", updAt:"27 พ.ย. 2569 (ร่าง FUNCTION)",
    taxId:"", address:"",
    unit:"ท่าน", guarantee:100, setup:110, style:"Round", mode:"meal", price:800,
    days:[{d:"2026-12-04", time:"17.00 – 22.00 น.", room:"Diamond Dome 1 ชั้น 22", set:"Round โต๊ะกลม 14 โต๊ะ ๆ ละ 8 ท่าน · 100 ท่าน set up 110", menu:MENU,
      note:"เวลาเสิร์ฟ ** แจ้งตาม ** · ไลน์บุฟเฟ่ต์ในห้อง · เบียร์สิงห์สด 2 ถัง · คาราโอเกะ · ลูกค้าเข้ามาตกแต่งซุ้มเอง"}],
    rev:[{n:"Buffet Dinner รวม Soft Drink (Diamond Dome 1)", price:800, qty:100, times:1},{n:"เบียร์สิงห์สด 30 ลิตร", price:8500, qty:2, times:1}],
    dep:{amt:0, when:"ชำระเป็นเงินสด หรือบัตรเครดิต ณ วันงาน"}, pays:[],
    prog:[["17:00","เริ่มงาน"],["22:00","ปิดงาน"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:["Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน","Backdrop: ** แจ้งตาม ** · วันศุกร์ที่ 4 ธันวาคม 2569 · โรงแรมควีนสแลนด์ · เพิ่มข้อความที่ซุ้มถ่ายรูป 1 จุด","ป้ายต้อนรับ: ** แจ้งตาม ** · วันศุกร์ที่ 4 ธันวาคม 2569 เวลา 17.00–22.00 น. · ห้องไดมอนด์โดม 1 ชั้น 22","รบกวน PR จัดทำป้ายบอกทาง"]},
      {n:"F&B Office", who:"", t:["จัดทำป้ายเมนูอาหารที่ไลน์บุฟเฟ่ต์ ** แจ้งตาม **"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:["โต๊ะกลม 14 โต๊ะ / โต๊ะละ 8 ท่าน","ไลน์อาหารบุฟเฟ่ต์ในห้อง","บล็อกไม้ซุ้มถ่ายรูป 6 บล็อก หน้าห้อง (ลูกค้าเข้ามาตกแต่งเอง)","** อื่น ๆ แจ้งตาม · BEO เป็นร่าง — รอ Final **","** โต๊ะ 14 × 8 = 112 ที่ แต่ set up 110 **"]},
      {n:"บาร์", who:"", t:["เสิร์ฟน้ำดื่ม Soft Drink ตลอดงาน","เบียร์สิงห์สด 30 ลิตร (2 ถัง)"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:["ไมค์ลอย 3 ตัว","Notebook + LED Screen · คาราโอเกะ","เจ้าหน้าที่ Stand by ตลอดงาน"]},
      {n:"ครัว / เบเกอรี่", who:"คุณปฐมกฤษณ์ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณรวีวรรณ / คุณผุสดี", t:["อาหารมื้อค่ำบุฟเฟ่ต์ — เวลา ** แจ้งตาม ** · เมนู ** แจ้งตาม **"]},
      {n:"แม่บ้าน", who:"คุณอังคณา / คุณโสภา · ธีมสี ** แจ้งตาม **", t:["ดอกไม้ที่โต๊ะต้อนรับ","ดอกไม้ที่โต๊ะรับประทานอาหาร 14 โต๊ะ / VIP ** แจ้งตาม **","ดอกไม้ ซ้าย-ขวา เวที"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณอาทิตย์", t:["ที่จอดรถชั้น 1 ตั้งป้าย ** แจ้งตาม **","เจ้าหน้าที่เดินตรวจความเรียบร้อยบริเวณงานเป็นระยะ"]},
      {n:"Event", who:"คุณพรทิพย์", t:["ตรวจสอบความเรียบร้อยภายในงาน","ยอดรวม 97,000 บาท (บุฟเฟ่ต์ 800 × 100 + เบียร์สด 8,500 × 2) · ชำระ ณ วันงาน","** BEO หัว \"ร่าง FUNCTION\" แต่มุมขวาพิมพ์ FINAL FUNCTION 27/11 — ยืนยันสถานะกับ Sales (PONGPAT) **"]}
    ],
    sales:"PONGPAT", event:"PORNTIP", approve:"PACHARAPOL", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 7/12 (ร่าง FUNCTION · 27/11/2026)", src:IMG+"ktb-beo.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 97,000 บาท", src:IMG+"ktb-revenue.jpg"}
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
    console.info("[Banquet-Event] imported QL 7/12 KTB (draft)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import QL 7/12 KTB (draft) failed:", e); }
  }, 2500);
})();

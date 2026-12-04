/* =============================================================
   One-time import (Baiyoke Sky)
   - ใบ 8/12 วิทยาลัยอาชีวศึกษาเอี่ยมละออ — ศึกษาดูงาน "ชมรมวิชาชีพการโรงแรมสู่มาตรฐานสากล"
     พุธ 23 ธ.ค. 2569 · Sky Room 17 (บรรยาย) + Bangkok Sky 76/78 (กลางวัน) · FUNCTION 1/12/2026
   ============================================================= */
(function(){
  const MARK = "import_20261223_eovc";
  const IMG = "img/20261223/";
  const LN = "บุฟเฟ่ต์กลางวัน Bangkok Sky ชั้น 76/78";
  const MENUS_NEW = {};
  const EV = {
    id:"q20261223_eovc", hotel:"BY", no:"8/12", doc:"Final", status:"ยืนยันแล้ว", kind:"ประชุมสัมมนา",
    title:"ศึกษาดูงาน \"ชมรมวิชาชีพการโรงแรมสู่มาตรฐานสากล\" — ธุรกิจโรงแรมในยุคปัจจุบัน", company:"วิทยาลัยอาชีวศึกษาเอี่ยมละออ", contact:"คุณครูมนฤดี ศรีรักษา", phone:"095-5492466", email:"maew.molly@hotmail.com",
    onsite:"", diet:"", ver:1, miles:{}, created:"2026-12-01", updAt:"1 ธ.ค. 2569 (FUNCTION)",
    taxId:"", address:"507/2 ถนนสาทร 3 แขวงทุ่งมหาเมฆ เขตสาทร กรุงเทพฯ 10120",
    unit:"ท่าน", guarantee:53, setup:60, style:"Classroom", mode:"meal", price:490,
    days:[
      {d:"2026-12-23", time:"10.00 – 11.00 น.", room:"Sky Room ชั้น 17", set:"Classroom 60 ที่นั่ง · 53 ท่าน (นักเรียน ปวช. 45 + ปวส. 2 + ครู 6)", menu:"ไม่มีอาหาร",
       note:"บรรยาย \"ธุรกิจโรงแรมในยุคปัจจุบัน\" + เยี่ยมชมส่วนหน้า แม่บ้าน F&B และครัว · Show Room"},
      {d:"2026-12-23", time:"11.00 – 13.00 น.", room:"Bangkok Sky ชั้น 76/78", set:"Lunch 53 ท่าน set up 60 · Booking No.261200239", menu:LN, note:"11.30 น. รับประทานอาหารกลางวัน (International Buffet Lunch)"}
    ],
    rev:[{n:"Buffet Lunch (Bangkok Sky 76/78)", price:490, qty:53, times:1}],
    dep:{amt:0, when:"ชำระเป็นเงินสด บัตรเครดิต หรือโอนชำระ ในวันงาน"}, pays:[],
    prog:[["09:15","ออกเดินทางจากวิทยาลัย · Welcome drink (ตามกำหนดการลูกค้า)"],["10:00","บรรยาย + เยี่ยมชมส่วนหน้า / แม่บ้าน / F&B / ครัว"],["11:00","อาหารกลางวัน Bangkok Sky (BEO ครัว 11.30)"],["13:00","ชมวิวดาดฟ้าหมุนชั้น 84 (ตามกำหนดการลูกค้า)"],["14:00","เดินทางกลับ"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:["ป้ายบอกทางชั้น 1 / ลิฟต์ลานจอด / หน้าห้อง","Backdrop: ** ไม่มี ** · ป้ายต้อนรับ: ** ไม่มี **"]},
      {n:"F&B Office", who:"", t:["จัดเตรียมโต๊ะรับประทานอาหารมื้อกลางวันที่ห้องอาหาร Bangkok Sky ชั้น 76","Booking No.261200239"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:["ที่นั่งแบบ Classroom 60 ที่นั่ง","โต๊ะวิทยากร พร้อมน้ำดื่ม"]},
      {n:"บาร์", who:"คุณวิรัตน์", t:["** ไม่มี **","** กำหนดการลูกค้ามี Welcome drink (09.15–10.00) — BEO/ใบคาดการณ์ไม่มี **"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:["LED Projector + Notebook","ไมค์ลอย 2 ตัว","เจ้าหน้าที่ Stand by ตลอดงาน"]},
      {n:"ครัว / เบเกอรี่", who:"คุณปฐมกฤษณ์ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณรวีวรรณ / คุณผุสดี", t:["11.30 น. รับประทานอาหารกลางวันที่ห้องอาหาร Bangkok Sky ชั้น 76/78 (เมนูบุฟเฟ่ต์ห้องอาหาร)","** ตารางห้องระบุ 11.00–13.00 แต่ครัวระบุ 11.30 **"]},
      {n:"แม่บ้าน", who:"คุณอัญชลี / คุณวิชิต", t:["Stand Flower 1 คู่ บนเวที","ดอกไม้โต๊ะวิทยากร","จัดเตรียมห้อง Show Room (ประเภทที่ต่างกัน)","เจ้าหน้าที่สาธิตการปูเตียงและพับผ้าขนหนู"]},
      {n:"HR", who:"คุณสุธาลินี", t:["เจ้าหน้าที่พร้อมข้อมูลบรรยายเกี่ยวกับข้อมูลโรงแรม"]},
      {n:"Front Office", who:"คุณสุรเชษฐ์", t:["เจ้าหน้าที่บรรยายเกี่ยวกับการทำงานส่วนหน้า","จัดเตรียมห้อง Show Room (ประเภทที่ต่างกัน)"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณนิพนธ์", t:["รปภ. เดินตรวจภายในงาน และบริเวณหน้างาน"]},
      {n:"Event", who:"คุณพรทิพย์", t:["ยอดรวม 25,970 บาท (490 × 53) · ชำระ ณ วันงาน",
        "** ใบคาดการณ์พิมพ์ Function No.3/12 และ \"Sky room ชั้น 19\" — BEO เป็น 8/12 · Sky Room ชั้น 17 **",
        "** กำหนดการลูกค้า 13.00–14.00 ชมวิวดาดฟ้าหมุนชั้น 84 — BEO ไม่ได้ระบุ (คูปองชมวิว?) **"]}
    ],
    sales:"NUTTAWUT", event:"PORNTIP", approve:"WARA / NOPPADON", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 8/12 (FUNCTION 1/12/2026)", src:IMG+"eovc-beo.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 25,970 (หัวพิมพ์ 3/12 · Sky room ชั้น 19)", src:IMG+"eovc-revenue.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"หนังสือขอความอนุเคราะห์ศึกษาดูงาน (53 คน)", src:IMG+"eovc-letter.jpg"},
    {dept:"Event", cap:"กำหนดการศึกษาดูงาน 23 ธ.ค. 2569", src:IMG+"eovc-schedule.jpg"}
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
    console.info("[Banquet-Event] imported BY 8/12 Eiamlaor Vocational College");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import BY 8/12 Eiamlaor Vocational College failed:", e); }
  }, 2500);
})();

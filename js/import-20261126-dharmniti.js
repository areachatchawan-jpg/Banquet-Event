/* =============================================================
   One-time import (Baiyoke Sky)
   - ใบ 31/11 บริษัท ฝึกอบรมและสัมมนาธรรมนิติ จำกัด — Crisis Management For Accounting
     พฤหัส 26 พ.ย. 2569 · Kontent Space ชั้น 19 + กลางวัน Bangkok Sky ชั้น 76/78 (FUNCTION 19/11/2026)
   (คนละงานกับใบ 19/11 ธรรมนิติ 13 พ.ย.)
   ============================================================= */
(function(){
  const MARK = "import_20261126_dharmniti";
  const IMG = "img/20261126/";
  const MENU = "บุฟเฟ่ต์กลางวัน Bangkok Sky ชั้น 76/78";
  const MENUS_NEW = {};
  const EV = {
    id:"q20261126_dharmniti", hotel:"BY", no:"31/11", doc:"Final", status:"ยืนยันแล้ว", kind:"ประชุมสัมมนา",
    title:"การบริหารและจัดการข้อมูลในงบการเงินเพื่อประโยชน์ในการตัดสินใจและการรับมือกับภาวะวิกฤติ (Crisis Management For Accounting) — ธรรมนิติ",
    company:"บริษัท ฝึกอบรมและสัมมนาธรรมนิติ จำกัด", contact:"คุณอรพรรณ", phone:"0-2574-1588", email:"",
    onsite:"", diet:"", ver:1, miles:{}, created:"2026-11-19", updAt:"19 พ.ย. 2569 (FUNCTION)",
    taxId:"0105533001556",
    address:"178 อาคารธรรมนิติ ชั้น 4 ซอยเพิ่มทรัพย์ (ประชาชื่น 20) ถนนประชาชื่น แขวงบางซื่อ เขตบางซื่อ กรุงเทพฯ 10800",
    unit:"ท่าน", guarantee:45, setup:55, style:"Classroom", mode:"meal", price:750,
    days:[
      {d:"2026-11-26", time:"09.00 – 16.30 น.", room:"Kontent Space ชั้น 19", set:"Classroom 55 ที่นั่ง · 45 ท่าน set up 55 · โต๊ะวิทยากรหน้าเวที 1 ท่าน", menu:"ไม่มีอาหาร",
       note:"07.00 น้ำเต้าหู้ + ปาท่องโก๋ เจ้าหน้าที่ · 10.30 เบรคเช้า: แซนวิชทูน่า · แยมโรลวานิลา · 14.30 เบรคบ่าย: ขนมปังไส้กรอกไก่ · ท็อปฟี่เค้ก · สาย LAN ที่โต๊ะวิทยากร (Zoom)"},
      {d:"2026-11-26", time:"12.00 – 13.00 น.", room:"Bangkok Sky ชั้น 76/78", set:"Lunch 45 ท่าน set up 55", menu:MENU,
       note:"12.00 น. บุฟเฟ่ต์กลางวัน ห้องอาหาร Bangkok Sky ชั้น 76/78"}
    ],
    rev:[{n:"อาหารว่างเช้า", price:125, qty:45, times:1},
         {n:"Buffet Lunch (Bangkok Sky ชั้น 78)", price:500, qty:45, times:1},
         {n:"อาหารว่างบ่าย", price:125, qty:45, times:1}],
    dep:{amt:0, when:"ชำระเป็นเงินสด หรือบัตรเครดิตหลังเสร็จสิ้นงาน"}, pays:[],
    prog:[["07:00","น้ำเต้าหู้ + ปาท่องโก๋ สำหรับเจ้าหน้าที่"],["09:00","เริ่มอบรม"],["10:30","อาหารว่างเช้า"],
          ["12:00","บุฟเฟ่ต์กลางวัน Bangkok Sky ชั้น 76/78"],["14:30","อาหารว่างบ่าย"],["16:30","ปิดอบรม"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:[
        "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
        "Backdrop: โลโก้ธรรมนิติ (DHARMNITI) · บริษัท ฝึกอบรมและสัมมนาธรรมนิติ จำกัด · การบริหารและจัดการข้อมูลในงบการเงิน เพื่อประโยชน์ในการตัดสินใจและการรับมือกับภาวะวิกฤติ (Crisis Management For Accounting) · วันที่ 26 พฤศจิกายน 2569 โรงแรมใบหยกสกาย",
        "Remark: จัดทำข้อความ LED",
        "ป้ายต้อนรับ: ยินดีต้อนรับผู้เข้าร่วมอบรม · โลโก้ธรรมนิติ · หัวข้อเดียวกับ Backdrop · วันพฤหัสบดีที่ 26 พฤศจิกายน 2569 เวลา 09.00–16.30 น. · ณ ห้องคอนเทนต์ สเปซ ชั้น 19 โรงแรมใบหยกสกาย",
        "รบกวน PR ทำป้ายบอกทาง"]},
      {n:"F&B Office", who:"", t:["รับประทานอาหารกลางวัน ห้องอาหาร Bangkok Sky ชั้น 76/78"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:[
        "ที่นั่งแบบ Classroom จำนวน 55 ท่าน ลงแก้ว น้ำดื่ม หลอด กระดาษ ปากกา",
        "โพเดียม 1 ตัว ข้างเวที",
        "โต๊ะวิทยากรหน้าเวที สำหรับ 1 ท่าน + ทิชชู่ + น้ำร้อน + หลอด",
        "โต๊ะลงทะเบียนในห้อง (โต๊ะยาวนั่ง 3 ท่าน) จำนวน 2 ชุด",
        "โต๊ะรับชำระเงินในห้อง (โต๊ะยาวนั่ง 3 ท่าน)",
        "ไลน์เบรคบริเวณในห้อง",
        "เครื่องสแกนบัตรจอดรถพร้อมพนักงานดูแล"]},
      {n:"บาร์", who:"", t:["น้ำดื่มแบบขวดตลอดงานประชุม","เครื่องกดกาแฟ, ชา ช่วงเบรค"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:[
        "Notebook + LED Projector + จอ Screen",
        "ไมค์ลอย 3 ตัว (ไมค์ที่โพเดียม, โต๊ะวิทยากร)",
        "สาย LAN ที่โต๊ะวิทยากร (สำหรับ Zoom)",
        "เจ้าหน้าที่ Stand by ตลอดงาน"]},
      {n:"ครัว / เบเกอรี่", who:"ผู้ควบคุมบุฟเฟ่ต์ห้องอาหาร · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณรวีวรรณ / คุณผุสดี", t:[
        "07.00 น. น้ำเต้าหู้ + ปาท่องโก๋ สำหรับเจ้าหน้าที่",
        "10.30 น. อาหารว่างเช้า: แซนวิชทูน่า · แยมโรลวานิลา",
        "12.00 น. รับประทานอาหารกลางวัน ห้องอาหาร Bangkok Sky ชั้น 76/78",
        "14.30 น. อาหารว่างบ่าย: ขนมปังไส้กรอกไก่ · ท็อปฟี่เค้ก"]},
      {n:"แม่บ้าน", who:"คุณโสภา · สีฟ้า-ขาว", t:["ดอกไม้ Flower Stand 1 คู่ (บนเวที) / โพเดียม / โต๊ะลงทะเบียน / โต๊ะวิทยากร"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณนิพนธ์", t:[
        "รปภ. เดินตรวจภายในงาน และที่บริเวณหน้างาน",
        "ที่จอดรถ VIP ชั้น 6A ทะเบียน 7ขถ4359 (วิทยากรธรรมนิติ)",
        "ที่จอดรถชั้น 6A, 6B ตั้งป้าย \"ธรรมนิติ\""]},
      {n:"Event", who:"คุณพรทิพย์ · Event in charge คุณวิระดา / คุณจิรวรรณ", t:[
        "ตรวจสอบความเรียบร้อยภายในงาน",
        "จัดเตรียมป้ายวิทยากร \"อ.คำนึง สาริสระ\"",
        "ยอดรวม 33,750 บาท (เบรค 125 × 2 + กลางวัน 500 = 750 × 45) · ชำระหลังเสร็จสิ้นงาน",
        "** ใบคาดการณ์เขียนเวลา 09.30–16.30 · BEO 09.00–16.30 **"]}
    ],
    sales:"NUTTAWUT", event:"PORNTIP", approve:"WARA / NOPPADON", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 31/11 (FUNCTION 19/11/2026)", src:IMG+"dharm-beo.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 33,750 บาท", src:IMG+"dharm-revenue.jpg"}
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
    console.info("[Banquet-Event] imported BY 31/11 Dharmniti 26/11");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import Dharmniti 26/11 failed:", e); }
  }, 2500);
})();

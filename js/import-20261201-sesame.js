/* =============================================================
   One-time import (Baiyoke Sky)
   - ใบ 5/12 SESAME SARL (Mali) — Business & Trade Mission to Thailand · Opening Ceremony
     อังคาร 1 ธ.ค. 2569 · Bangkok Sky 78 (Lunch) + Kontent Space 19 (FINAL FUNCTION 29/11/2026)
   ============================================================= */
(function(){
  const MARK = "import_20261201_sesame";
  const IMG = "img/20261201/";
  const LN = "บุฟเฟ่ต์กลางวัน Bangkok Sky ชั้น 76/78";
  const MENUS_NEW = {};
  const EV = {
    id:"q20261201_sesame", hotel:"BY", no:"5/12", doc:"Final", status:"ยืนยันแล้ว", kind:"ประชุมสัมมนา",
    title:"Opening Ceremony — Business & Trade Mission to Thailand (West Africa × Thailand)", company:"SESAME SARL (Mali) · ร่วมกับ FTI Samut Sakhon", contact:"คุณ Adama N. DIARRA", phone:"065-0897244", email:"sesamepublicrelations@gmail.com",
    onsite:"", diet:"", ver:1, miles:{}, created:"2026-11-29", updAt:"29 พ.ย. 2569 (FINAL FUNCTION)",
    taxId:"", address:"Immeuble ABK1 Bureau 203 Hamdallaye ACI 2000 - BP E3549 (Bamako, Mali)",
    unit:"ท่าน", guarantee:70, setup:80, style:"แบ่งกลุ่ม (โต๊ะกลม)", mode:"rent", price:50000,
    days:[
      {d:"2026-12-01", time:"11.00 – 13.00 น.", room:"Bangkok Sky ชั้น 78", set:"Lunch 13 ท่าน set up 15", menu:LN, note:"อาหารกลางวันห้องอาหารชั้น 78 · 490 บาท/ท่าน"},
      {d:"2026-12-01", time:"13.00 – 19.00 น.", room:"Kontent Space ชั้น 19", set:"แบ่งกลุ่ม โต๊ะกลม 14 โต๊ะ ๆ ละ 6 ท่าน · 70 ท่าน set up 80 · บูธริมกำแพง 3 บูธ", menu:"ไม่มีอาหาร",
       note:"Opening Ceremony + B2B matching · 18.45 ซอฟดริ้งค์ (น้ำอัดลม) · น้ำดื่ม + กาแฟ/ชา ตลอดการประชุม"}
    ],
    rev:[{n:"ค่าเช่าห้อง Kontent Space ชั้น 19", price:50000, qty:1, times:1},{n:"อาหารกลางวัน ชั้น 78", price:490, qty:13, times:1},{n:"เครื่องดื่มซอฟดริ้งค์", price:3500, qty:1, times:1}],
    dep:{amt:0, when:"ชำระเป็นเงินสด หรือบัตรเครดิต ณ วันงาน"}, pays:[],
    prog:[["11:00","อาหารกลางวัน Bangkok Sky ชั้น 78 (13 ท่าน)"],["13:00","ลงทะเบียน · รับ Badge"],["13:30","พิธีเปิด (Baiyoke Group · FTI Samut Sakhon · กงสุลกิตติมศักดิ์มาลี · SESAME)"],["14:45","Business climate panels"],["15:50","Elevator pitches"],["16:30","Sector tables & speed meetings (7 โต๊ะ หมุน 15 นาที)"],["17:55","ยืนยันตาราง B2B"],["18:45","Networking reception · ซอฟดริ้งค์"],["19:00","ปิดงาน (BEO) — โปรแกรมลูกค้าระบุ 20:00"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:["Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน","Backdrop (LED): โลโก้ Sesame SARL · Business & Trade Mission to thailand · Opening Ceremony · West Africa alliance of sahel states · Tuesday 1st December 2026 · At Baiyoke Sky Hotel","Remark: จัดทำข้อความ LED (โทนสีม่วง-ส้ม)","ป้ายต้อนรับ: ข้อความเดียวกัน · At Kontent Space 19 fl. Baiyoke Sky Hotel","รบกวน PR ทำป้ายบอกทาง (โทนสีม่วง-ส้ม)","** BEO พิมพ์ \"Teusday\" / \"thailand\" — ตรวจคำก่อนขึ้นจอ **"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:["ที่นั่งแบ่งกลุ่ม (โต๊ะกลม) โต๊ะละ 6 ท่าน จำนวน 14 โต๊ะ","โพเดียม 1 ตัว ด้านบนเวที","โต๊ะลงทะเบียนในห้องซ้ายมือ สำหรับ 4 ท่าน","โซฟารับรองข้างเวที","โต๊ะเจ้าหน้าที่ 4 ที่นั่ง ด้านซ้ายเวที","โต๊ะบูธริมกำแพง 3 บูธ","เครื่องสแกนบัตรจอดรถพร้อมเจ้าหน้าที่","** 14 × 6 = 84 ที่ แต่ set up 80 · ใบ BEO ฉบับก่อนเป็นโต๊ะ 10 ท่าน × 8 โต๊ะ ไม่มีบูธ **"]},
      {n:"บาร์", who:"คุณวิรัตน์", t:["น้ำดื่มเสิร์ฟตลอดการประชุม","เครื่องกดกาแฟ, ชา ตลอดการประชุม","ซอฟดริ้งค์ (น้ำอัดลม) เวลา 18.45 น. (3,500 บาท)"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:["Notebook + LED Screen","ไมค์ลอย 4 ตัว (ไมค์ที่โพเดียม)","ช่าง Stand by ตลอดงาน","ปลั๊กไฟ 7 ชุด (โต๊ะ sector 7 โต๊ะ)"]},
      {n:"ครัว / เบเกอรี่", who:"", t:["อาหารกลางวัน 11.00 ห้องอาหาร Bangkok Sky ชั้น 78 — 13 ท่าน","ห้อง Kontent Space ** ไม่มีอาหาร ** (Networking 18.45 มีเฉพาะซอฟดริ้งค์)","** บรรทัดราคาเขียน \"ชั้น 76\" แต่ห้อง/ใบคาดการณ์ระบุชั้น 78 **"]},
      {n:"แม่บ้าน", who:"คุณโสภา · ธีมสีม่วง-ส้ม", t:["Stand Flower 1 คู่ บนเวที","ดอกไม้ที่โซฟา VIP, โต๊ะลงทะเบียน, โพเดียม"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณนิพนธ์", t:["** ไม่มี **"]},
      {n:"Event", who:"คุณพรทิพย์ · Event in charge คุณวิระดา / คุณจิรวรรณ", t:["ตรวจสอบความเรียบร้อยภายในงาน","จัดเตรียมป้ายวิทยากร","ยอดรวม 59,870 บาท (ห้อง 50,000 + กลางวัน 490 × 13 + ซอฟดริ้งค์ 3,500) · ชำระ ณ วันงาน","** โปรแกรม/โปสเตอร์ลูกค้าระบุ 13:00–20:00 (Networking ถึง 20.00) แต่ BEO 13.00–19.00 — เช็คค่าห้องล่วงเวลา **","** บันทึกย้อนหลัง — งานจัดไปแล้ว 1 ธ.ค. **"]}
    ],
    sales:"PONGPAT", event:"PORNTIP", approve:"WARA / NOPPADON", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 5/12 FINAL (ฉบับล่าสุด · โต๊ะ 6 × 14 + บูธ 3)", src:IMG+"sesame-beo-final.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 5/12 ฉบับก่อน (โต๊ะ 10 × 8)", src:IMG+"sesame-beo-v1.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 59,870 บาท", src:IMG+"sesame-revenue.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โลโก้ Sesame SARL", src:IMG+"sesame-logo.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โปสเตอร์ Opening Ceremony (EN)", src:IMG+"sesame-flyer-en.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โปสเตอร์ Cérémonie d'ouverture (FR)", src:IMG+"sesame-flyer-fr.jpg"},
    {dept:"Event", cap:"กำหนดการบ่าย EN/FR (13:00–20:00)", src:IMG+"sesame-programme.jpg"}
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
    console.info("[Banquet-Event] imported BY 5/12 Sesame SARL");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import BY 5/12 Sesame SARL failed:", e); }
  }, 2500);
})();

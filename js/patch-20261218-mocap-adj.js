/* =============================================================
   One-time patch (Queensland) — ใบ 15/12 บ.เอ็มโอแค็ป (MOCAP) · 18 ธ.ค. 2569
   - ใบแก้ไข 11 ธ.ค. (พรทิพย์): การันตี 50/60 → 58/70 · VIP 1 โต๊ะ (อาหารจากครัว)
   - เมนู A ที่ลูกค้าเลือก + Artwork 2027 NEW YEAR → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261218_mocap_adj";
  const ID = "q20261218_mocap";
  const HIT = ["ฝ่ายจัดเลี้ยง","ครัว / เบเกอรี่","F&B Office","บาร์","แม่บ้าน","Artist / Backdrop / ป้าย","Event"];
  const M = "บุฟเฟ่ต์เมนู A Diamond Dome 2 (18 ธ.ค. 69 · MOCAP · เลือกแล้ว)";
  const MENUS_NEW = {
 "บุฟเฟ่ต์เมนู A Diamond Dome 2 (18 ธ.ค. 69 · MOCAP · เลือกแล้ว)": [
  {
   "g": "BUFFET MENU A Queensland (For 50 persons) — MOCAP 58 ท่าน · VIP 1 โต๊ะ",
   "fixed": [
    "ขนมปังต่าง ๆ",
    "ซุป: ต้มแซ่บซี่โครงหมู · ซุปเห็ดทรัฟเฟิล – ครัวซองต์",
    "ของว่าง: มันฝรั่งทอด · หอยจ๊อ · เกี๊ยวกรอบไส้หมู · ปอเปี๊ยะทอด · ลาบไก่ · ยำวุ้นเส้น · พิซซ่าไส้กรอกรวม / ผักรวม · กุ้งค็อกเทล",
    "สลัดบาร์: ผักสลัด มะเขือเทศเชอร์รี่ แตงกวา หอมใหญ่ แครอท ข้าวโพด ถั่วลันเตา ลูกเดือย มิกซ์สลัด 2 · น้ำสลัด 6 ชนิด",
    "Hot dish: พายไก่ (แทนอกไก่ราดมัชรูมซอส) · พาย… เขียนมือแทนปลากะพงทอด (อ่านไม่ชัด — ยืนยัน) · แกงมัสมั่นไก่ · พะแนงหมูตุ๋น · ข้าวผัด · บะหมี่ฮกเกี้ยน",
    "พาสต้า: ผัดมักกะโรนีกุ้ง · สปาเก็ตตี้ คาโบนาร่า / มารินาร่า · ขนมปังเนยกระเทียม",
    "Premium 7.1 Cutting: หมูอบย่าง · พายปลา · ผักสามสี · มันอบชีส · ซอสแอปเปิ้ล / ทาร์ทาร์",
    "Demon 8.1: ผัดไทยกุ้งตะกาด · ก๋วยเตี๋ยวเย็นตาโฟ และ ต้มยำลูกชิ้นปลาไข่หวาน",
    "8.2 ซุ้มขนมจีน: น้ำยากะทิ · แกงเขียวหวานลูกชิ้นปลากราย",
    "ญี่ปุ่น: บะหมี่เย็น-เทมปุระ · ปูอัด/ไข่หวาน/ปลาดิบ (จานรวม) · มากิ 4 · นิกิริ 4 · ซุปเต้าเจี้ยว · ข้าวแกงกะหรี่ทงคัตสึ",
    "ของหวาน: เค้กต่าง ๆ · ผลไม้ · ขนมไทยชิ้น · ไอศกรีม · ขนมน้ำแข็งใส",
    "ขนมไทยหม้อร้อน: บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี",
    "เครื่องดื่ม: Soft Drink ตลอดงาน · เบียร์สิงห์สด 30 ลิตร 1 ถัง + สำรอง 1"
   ]
  }
 ]
};
  const PHOTOS = [
 {
  "dept": "เอกสาร / อื่น ๆ",
  "cap": "ใบแก้ไข 11 ธ.ค. — การันตี 50 → 58 (set up 70) · VIP 1 โต๊ะ",
  "src": "img/20261218/mocap-adj-1112.jpg"
 },
 {
  "dept": "Artist / Backdrop / ป้าย",
  "cap": "Artwork 2027 NEW YEAR · 18 December 6:00 PM · DD2",
  "src": "img/20261218/mocap-poster.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "เมนู A หน้า 1 (ลูกค้าเลือก)",
  "src": "img/20261218/mocap-menuA-1.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "เมนู A หน้า 2 (ลูกค้าเลือก)",
  "src": "img/20261218/mocap-menuA-2.jpg"
 },
 {
  "dept": "ครัว / เบเกอรี่",
  "cap": "เมนู A หน้า 3 (ลูกค้าเลือก)",
  "src": "img/20261218/mocap-menuA-3.jpg"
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
    if(x.guarantee===58) return true;
    x.guarantee=58; x.setup=70;
    (x.rev||[]).forEach(r=>{ if(r.qty===50) r.qty=58; });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    x.days[0].menu=M; st.menu=st.menu||[]; st.menu[0]=initSel(M);
    x.days[0].set="โต๊ะกลม ** แจ้งตาม ** (BEO เดิม 7 × 8) · VIP 1 โต๊ะ · 58 ท่าน set up 70 (ใบแก้ไข 11/12)";
    const R=s=>String(s).split("** ยังไม่ได้รับไฟล์เมนูที่ลูกค้าเลือก **").join("เลือก: ต้มแซ่บซี่โครงหมู · ซุปเห็ดทรัฟเฟิล · พายไก่ · มัสมั่นไก่ · พะแนงหมูตุ๋น · 7.1 Cutting · ผัดไทย/เย็นตาโฟ/ต้มยำ · ขนมจีนน้ำยากะทิ + แกงเขียวหวานลูกชิ้นปลากราย · บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี")
                         .split("Backdrop: ** แจ้งตาม ** · 18 December 2026 · Queensland Hotel").join("Backdrop: Artwork ลูกค้า 2027 NEW YEAR · 18 December 6:00 PM · Diamond Dome 2, 22nd Fl., Queensland Hotel");
    x.depts.forEach(d=>{ d.t=d.t.map(R); });
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("ฝ่ายจัดเลี้ยง","ใบแก้ไข 11/12: การันตี 58 ท่าน set up 70 · เพิ่มโต๊ะ VIP 1 โต๊ะ — ** โต๊ะ 7 × 8 = 56 ไม่พอ ต้องเพิ่มโต๊ะ (ยืนยันจำนวน) **");
    add("ครัว / เบเกอรี่","ใบแก้ไข 11/12: บุฟเฟ่ต์ 58 ท่าน · จัดเตรียมโต๊ะ VIP 1 โต๊ะ (อาหารจากครัว)");
    add("ครัว / เบเกอรี่","** Hot dish 5.2 ขีดฆ่าปลากะพงทอด เขียนมือ \"พาย…\" อ่านไม่ชัด — ยืนยันกับ Sales **");
    add("แม่บ้าน","ใบแก้ไข 11/12: เพิ่มดอกไม้โต๊ะ VIP 1 โต๊ะ");
    add("Event","** ใบแก้ไข 11 ธ.ค.: การันตี 50 → 58 · ยอดใหม่ 57,800 (850 × 58 + เบียร์ 8,500) · หักมัดจำ 13,000 คงเหลือ 44,800 · ใบคาดการณ์ยังเป็น 51,000 **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="11 ธ.ค. 2569 (ใบแก้ไข · เพิ่มการันตี + เมนู)"; x.adj=x.adj||[];
    x.adj.push({ date:"11 ธ.ค. 2569", topic:"เพิ่มจำนวนการันตี + VIP + เมนู", ver:nv, by:"พรทิพย์ สถาพร (Asst. Manager Event)", cc:"Account / Banquet / Fruit Court / Steward / F&B",
      from:["การันตี 50 ท่าน SET UP 60 ท่าน","เมนู A ตามแนบ (ยังไม่ได้รับ)"], to:["การันตี 58 ท่าน SET UP 70 ท่าน · VIP 1 โต๊ะ (อาหารจากครัว)","เมนู A ที่ลูกค้าเลือก"] });
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=nv; });
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_a"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    ensureMenus();
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261218_mocap").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 15/12 MOCAP 58 pax + menu (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch MOCAP adj failed:", e); }
  }, 3000);
})();

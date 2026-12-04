/* =============================================================
   One-time patch (Queensland) — ใบ 7/12 ธนาคารกรุงไทย · 4 ธ.ค. 2569
   - เมนูบุฟเฟ่ต์ A (เลือกแล้ว · เขียนมือ 100 ท่าน) แทน "เมนูแจ้งตาม"
   - UPDATE FUNCTION 27/11: VIP 3 โต๊ะ · ธีมสีส้มสดใส → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261204_ktb_menu";
  const ID = "q20261204_ktb";
  const IMG = "img/20261204/";
  const HIT = ["ครัว / เบเกอรี่","F&B Office","ฝ่ายจัดเลี้ยง","แม่บ้าน"];
  const MENU = "บุฟเฟ่ต์เมนู A Diamond Dome (4 ธ.ค. 69 · กรุงไทย)";
  const MENUS_NEW = { [MENU]:[{g:"BUFFET MENU A Queensland (For 50 persons — เขียนมือ 100 ท่าน)", fixed:[
    "ขนมปังต่าง ๆ",
    "ซุป: ซุปซี่โครงหมูตุ๋นยาจีน (บักกุ๊ดเต๋) · ซุปเห็ดทรัฟเฟิล – ครัวซองต์",
    "ของว่าง: มันฝรั่งทอด · หอยจ๊อ · เกี๊ยวกรอบไส้หมู · ปอเปี๊ยะทอด · ลาบไก่ · ยำวุ้นเส้น · พิซซ่าไส้กรอกรวม / ผักรวม · กุ้งค็อกเทล",
    "สลัดบาร์: ผักสลัด มะเขือเทศเชอร์รี่ แตงกวา หอมใหญ่ แครอท ข้าวโพด ถั่วลันเตา ลูกเดือย มิกซ์สลัด 2 รายการ · น้ำสลัด 6 ชนิด",
    "Hot dish: อกไก่ราดมัชรูมซอส · ปลากะพงทอดทาร์ทาร์ซอส · แกงมัสมั่นไก่ · พะแนงหมูตุ๋น · ข้าวผัด · บะหมี่ฮกเกี้ยน",
    "พาสต้า: ผัดมักกะโรนีกุ้ง · สปาเก็ตตี้ซอสคาโบนาร่า / มารินาร่า · ขนมปังเนยกระเทียม",
    "Premium station: 7.1 Cutting — หมูอบย่าง · พายปลา · ผักสามสี · มันอบชีส · ซอสแอปเปิ้ล / ทาร์ทาร์",
    "Demon: 8.1 ผัดไทยกุ้งตะกาด · ก๋วยเตี๋ยวเย็นตาโฟ และ ก๋วยเตี๋ยวต้มยำลูกชิ้นปลาไข่หวาน",
    "ญี่ปุ่น: บะหมี่เย็น-เทมปุระ · ปูอัด/ไข่หวาน/ปลาดิบ (จานรวม) · มากิ 4 ชนิด · นิกิริ 4 ชนิด · ซุปเต้าเจี้ยว · ข้าวแกงกะหรี่ทงคัตสึ",
    "ของหวาน: เค้กต่าง ๆ · ผลไม้ · ขนมไทยชิ้น · ไอศกรีม · ขนมน้ำแข็งใส",
    "ขนมไทยหม้อร้อน: บัวลอยเผือก · ครองแครงแก้ว · กล้วยบวชชี",
    "เครื่องดื่ม: Soft Drink ตลอดงาน · เบียร์สิงห์สด 30 ลิตร 2 ถัง"]}]};
  const PHOTOS = [
    {dept:"ครัว / เบเกอรี่", cap:"เมนู A หน้า 1 (บักกุ๊ดเต๋ · ซุปเห็ดทรัฟเฟิล · เขียนมือ 100 ท่าน)", src:IMG+"ktb-menu-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู A หน้า 2 (มัสมั่นไก่ · พะแนงหมู · Cutting · ผัดไทย)", src:IMG+"ktb-menu-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู A หน้า 3 (บัวลอยเผือก · ครองแครงแก้ว · กล้วยบวชชี)", src:IMG+"ktb-menu-3.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 7/12 UPDATE FUNCTION 27/11 (VIP 3 โต๊ะ · ธีมส้มสดใส)", src:IMG+"ktb-beo-update.jpg"}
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
    if(x.days[0].menu===MENU) return true;
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    x.days[0].menu=MENU; st.menu=st.menu||[]; st.menu[0]=initSel(MENU);
    x.days[0].set="Round โต๊ะกลม 14 โต๊ะ ๆ ละ 8 ท่าน (VIP 3 โต๊ะ) · 100 ท่าน set up 110";
    x.days[0].note=String(x.days[0].note||"").replace("เวลาเสิร์ฟ ** แจ้งตาม **","บุฟเฟ่ต์เมนู A (เลือกแล้ว) · เวลาเสิร์ฟ ** แจ้งตาม **");
    const R = s => String(s).split("อาหารมื้อค่ำบุฟเฟ่ต์ — เวลา ** แจ้งตาม ** · เมนู ** แจ้งตาม **").join("อาหารมื้อค่ำบุฟเฟ่ต์เมนู A (100 ท่าน) — เวลา ** แจ้งตาม **")
                            .split("จัดทำป้ายเมนูอาหารที่ไลน์บุฟเฟ่ต์ ** แจ้งตาม **").join("จัดทำป้ายเมนูอาหารที่ไลน์บุฟเฟ่ต์ — บุฟเฟ่ต์เมนู A (ตามไฟล์แนบ)")
                            .split("โต๊ะกลม 14 โต๊ะ / โต๊ะละ 8 ท่าน").join("โต๊ะกลม 14 โต๊ะ / โต๊ะละ 8 ท่าน \"VIP 3 โต๊ะ\"")
                            .split("ดอกไม้ที่โต๊ะรับประทานอาหาร 14 โต๊ะ / VIP ** แจ้งตาม **").join("ดอกไม้ที่โต๊ะรับประทานอาหาร 14 โต๊ะ / VIP 3 โต๊ะ");
    x.depts.forEach(d=>{ d.t=d.t.map(R); if(d.n==="แม่บ้าน") d.who="คุณอังคณา / คุณโสภา · ธีมสีส้มสดใส"; });
    const k=x.depts.find(z=>z.n==="ครัว / เบเกอรี่");
    const kn="เลือก: บักกุ๊ดเต๋ · ซุปเห็ดทรัฟเฟิล · มัสมั่นไก่ · พะแนงหมูตุ๋น · 7.1 Cutting · 8.1 ผัดไทย/ก๋วยเตี๋ยว · บัวลอยเผือก · ครองแครงแก้ว · กล้วยบวชชี";
    if(k){ if(!k.t.includes(kn)) k.t.push(kn); k.t.push("** หัวเมนูพิมพ์ For 50 persons — เขียนมือ 100 ท่าน · เวลาเสิร์ฟยังไม่ระบุ **"); }
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="27 พ.ย. 2569 (UPDATE FUNCTION + เมนู A)"; x.adj=x.adj||[];
    x.adj.push({ date:"27 พ.ย. 2569", topic:"UPDATE FUNCTION + ยืนยันเมนู", ver:nv, by:"PONGPAT (Sales)", cc:"Banquet / ครัว / F&B / H/K",
      from:["เมนู ** แจ้งตาม **","VIP ** แจ้งตาม ** · ธีมสี ** แจ้งตาม **"], to:["บุฟเฟ่ต์เมนู A (เลือกรายการแล้ว · 100 ท่าน)","VIP 3 โต๊ะ · ธีมสีส้มสดใส"] });
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=nv; });
    st.photos=st.photos||[];
    PHOTOS.forEach((p,j)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_a"+j}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    ensureMenus();
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261204_ktb").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 7/12 KTB menu A + VIP 3 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch patched QL 7/12 KTB menu A + VIP 3 (V2) failed:", e); }
  }, 3000);
})();

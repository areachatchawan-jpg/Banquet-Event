/* =============================================================
   One-time patch (Queensland) — ใบ 29/11 งานเลี้ยงค่าย VESC 8 5 6 7 8 9 · 21 พ.ย. 2569
   ร่าง → FINAL FUNCTION 18/11/2026 · เมนูบุฟเฟ่ต์ B ที่ลูกค้าเลือก · Backdrop / ป้าย / ธีม
   ทำครั้งเดียว (marker patch_20261128_vesc_final) · เมนูโหลดทุกครั้ง
   ============================================================= */
(function(){
  const MARK = "patch_20261128_vesc_final";
  const ID = "q20261121_vesc";
  const IMG = "img/20261121/";
  const MENU = "บุฟเฟ่ต์เมนู B DD1 (21 พ.ย. 69 · VESC 8 5 6 7 8 9)";
  const MENUS_NEW = {
    [MENU]:[{g:"BUFFET MENU B — งานเลี้ยง 21/11/26 DD1 จำนวน 100 ท่าน", fixed:[
      "Bread Corner: ขนมปังต่าง ๆ",
      "ซุป (2): ซุปซี่โครงหมูตุ๋นยาจีน (บักกุ๊ดเต๋) · กระเพาะปลา",
      "Appetizer: มันฝรั่งทอด · ข้าวตังหน้าตั้ง · ปอเปี๊ยะทอด · ลาบไก่ · ยำไข่ดาว, หมูยอ",
      "Pizza หน้าไส้กรอกรวม / หน้าผักรวม · กุ้งค็อกเทล + ซอสค็อกเทล",
      "Salad Bar + สลัดรวม 2 รายการ · Dressing: เธาซันไอแลนด์ / ฝรั่งเศส / อิตาลี / น้ำส้มหมัก / ซอสหวาน / ซีซาร์",
      "Hot Dish: ปลากะพงทอดราดซอสเลมอนแคปเปอร์ · หมูอบราดมัชรูมซอส · อกไก่อบราดฮันนี่มัสตาด · กุ้งพริกเกลือ",
      "อาหารไทย (2): สตูว์ไก่แบบไทย · พะแนงหมูตุ๋น",
      "ผัดฉ่าทะเล · ข้าวผัดคะน้าปลาเค็ม · บะหมี่ฮกเกี้ยน",
      "Pasta: ผัดมักกะโรนี · สปาเก็ตตี้ ซอสคาโบนาร่า / มารินาร่า + ขนมปังเนยกระเทียม",
      "ซุ้มขนมจีน (2): น้ำยากะทิ · แกงเขียวหวานไก่และตีนไก่",
      "ซุ้มน้ำพริก (2): หลนเต้าเจี้ยว · น้ำพริกลงเรือ",
      "Premium: Seafood Station — กุ้งแม่น้ำย่าง · กุ้งขาวเกษตรลวก · ปลาหมึกย่าง · หอยแมลงภู่ลวก + ซุ้มข้าวหน้าล้น",
      "Demon: ผัดไทยกุ้งกรอบ · เป็ดย่าง หมูกรอบ (บะหมี่ หรือ ข้าว) · เกี๊ยวกุ้ง · ต้มแซ่บเนื้อเป็ด · บะหมี่ปูหมูแดง",
      "Japanese: บะหมี่เย็น-เทมปุระรวม · ปูอัด / ไข่หวาน / ปลาดิบ (จานรวม) · Maki 4 ไส้ · Nigiri 4 หน้า · ซุปเต้าเจี้ยว · ข้าวแกงกะหรี่ + ทงคัตสึ",
      "ของหวาน: เค้กต่าง ๆ · ผลไม้ตามฤดูกาล · ขนมไทยชิ้น · ข้าวเหนียวมะม่วงทรงเครื่อง · ไอศกรีม · ขนมน้ำแข็งใส",
      "ขนมไทยหม้อร้อน (3): บัวลอยเผือก · ครองแครงแก้ว · เต้าทึงเย็น",
      "เครื่องดื่ม: Soft Drink ตลอดงาน · ชา / กาแฟร้อนแบบพ็อต · ลูกค้านำไวน์ + เบียร์สด 4 ถัง เข้า"
    ]}]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 29/11 FINAL FUNCTION 18/11/2026", src:IMG+"vesc-beo-final.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 1 (บักกุ๊ดเต๋ · กระเพาะปลา)", src:IMG+"vesc-menu-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 2 (สตูว์ไก่ · พะแนงหมู · ผัดฉ่าทะเล · ขนมจีน · น้ำพริก)", src:IMG+"vesc-menu-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 3 (Seafood Station · Demon เป็ดย่าง หมูกรอบ)", src:IMG+"vesc-menu-3.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 4 (บัวลอยเผือก · ครองแครงแก้ว · เต้าทึงเย็น)", src:IMG+"vesc-menu-4.jpg"}
  ];
  const SET = {
    "Artist / Backdrop / ป้าย":[
      "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
      "Backdrop: งานเลี้ยงค่าย \"VESC 8 5 6 7 8 9\" · วันเสาร์ที่ 21 พฤศจิกายน 2569 · โรงแรมควีนสแลนด์",
      "เพิ่มข้อความที่ซุ้มถ่ายรูป 1 จุด · ข้อความสีแดงเลือดหมู",
      "ป้ายต้อนรับ: ยินดีต้อนรับ · งานเลี้ยงค่าย \"VESC 8 5 6 7 8 9\" · วันเสาร์ที่ 21 พฤศจิกายน 2569 เวลา 17.00–22.00 น. · ห้องไดมอนด์โดม 1 ชั้น 22 โรงแรมควีนสแลนด์",
      "รบกวน PR จัดทำป้ายบอกทาง · ข้อความสีแดงเลือดหมู"],
    "F&B Office":["จัดทำป้ายเมนูอาหารที่ไลน์บุฟเฟ่ต์ (บุฟเฟ่ต์ B ตามแนบ)"],
    "ฝ่ายจัดเลี้ยง":["โต๊ะลงทะเบียนหน้าห้อง","ซุ้มถ่ายรูปบล็อกไม้หน้าห้อง","โต๊ะสำหรับวาง ชา / กาแฟร้อนแบบพ็อต","โต๊ะกลม 14 โต๊ะ / โต๊ะละ 8 ท่าน","ไลน์อาหารบุฟเฟ่ต์ในห้อง","Remark: ลูกค้านำเข้าเบียร์สด 4 ถัง"],
    "บาร์":["เสิร์ฟน้ำดื่ม Soft Drink ตลอดงาน","ลูกค้านำเข้าไวน์ จัดเตรียมแก้วไวน์","ลูกค้านำเข้าเบียร์สด 4 ถัง"],
    "ช่าง / อุปกรณ์":["ไมค์ลอย 3 ตัว + ไมค์โพเดียม","คาราโอเกะ + จอคาราโอเกะ","Notebook + LED Screen","เจ้าหน้าที่ Stand by ตลอดงาน","Remark: วงดนตรี Set up ช่วงบ่าย"],
    "ครัว / เบเกอรี่":["18.00 น. อาหารมื้อค่ำพร้อมเสิร์ฟ — บุฟเฟ่ต์ B (รายการตามแนบ)","Seafood Station · Demon เป็ดย่าง หมูกรอบ · หม้อร้อน บัวลอยเผือก / ครองแครงแก้ว / เต้าทึงเย็น","ใบกำไร/ขาดทุน: Food cost 25% = 19,116.40 บาท · Cook 3 · Bar 1 · Waiter 7 · Steward 2","** ใบเมนูเป็นแบบฟอร์มหัวใบหยก (UPDATE 01.08.2026) **"],
    "แม่บ้าน":["ดอกไม้ที่โต๊ะต้อนรับ","ดอกไม้ที่โต๊ะรับประทานอาหาร จำนวน 14 โต๊ะ","ดอกไม้ที่ซุ้มถ่ายรูป","ดอกไม้ ซ้าย - ขวา เวที"],
    "รปภ. / ที่จอดรถ":["ที่จอดรถชั้น 1 ตั้งป้าย *** แจ้งตาม ***","เจ้าหน้าที่เดินตรวจความเรียบร้อยบริเวณงานเป็นระยะ"],
    "Event":["ตรวจสอบความเรียบร้อยภายในงาน","ยอดรวม 90,000 บาท (900 × 100) · ชำระเงินสด / บัตรเครดิต ณ วันงาน","ใบกำไร/ขาดทุน F&B: รายได้สุทธิ 76,465.59 · ต้นทุนรวม 36,119.58 · กำไร 40,346.01 (52.76%)","** ใบกำไร/ขาดทุนระบุ Mum's Bistro แต่ BEO Final ระบุ DD1 ชั้น 22 · ผู้ติดต่อใน BEO ว่าง **"]
  };

  function ensureMenus(){
    let added=false;
    for(const [k,v] of Object.entries(MENUS_NEW)) if(!MENUS[k]){ MENUS[k]=v; added=true; }
    if(added && typeof rebuildMenuOrder==="function") rebuildMenuOrder();
  }

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    x.doc="Final"; x.status="ยืนยันแล้ว"; x.updAt="18 พ.ย. 2569 (FINAL FUNCTION)";
    x.days.forEach(d=>{ d.menu=MENU; d.note="18.00 น. บุฟเฟ่ต์มื้อค่ำ เมนู B พร้อมเสิร์ฟ · ไลน์บุฟเฟ่ต์ในห้อง · คาราโอเกะ · วงดนตรี Set up ช่วงบ่าย · ลูกค้านำไวน์ + เบียร์สด 4 ถังเข้า · ธีมสีแดง-ขาว"; });
    x.prog=[["บ่าย","วงดนตรี Set up"],["17:00","เริ่มงาน"],["18:00","บุฟเฟ่ต์มื้อค่ำ เมนู B"],["22:00","ปิดงาน"]];
    x.depts.forEach(d=>{ if(SET[d.n]) d.t=SET[d.n].slice(); if(d.n==="แม่บ้าน") d.who="คุณอังคณา / คุณโสภา · สีแดง-ขาว"; });
    const st=state[ID] || (state[ID]={menu:[],done:new Set(),menuOverrides:{},photos:[]});
    st.menu=x.days.map(d=>initSel(d.menu));
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_f"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    ensureMenus();
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261121_vesc").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;

    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;

    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;

    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 29/11 VESC → Final + menu B");
    return true;
  }

  ensureMenus();
  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch VESC final failed:", e); }
  }, 3000);
})();

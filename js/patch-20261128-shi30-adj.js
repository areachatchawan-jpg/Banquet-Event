/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 22/11 บัญชี จุฬาฯ รุ่น 30 (SHI 30) · 21 พ.ย. 2569
   ใบแก้ไข 17 พ.ย. 2569 (ณัฐวุฒิ ชมภูบุตร · Sales Manager):
   - ราคา 750 → 850 บาท · เมนู A → เมนู B (Seafood Station) → V2
   ทำครั้งเดียว (marker patch_20261128_shi30_adj) · เมนู B โหลดทุกครั้ง
   ============================================================= */
(function(){
  const MARK = "patch_20261128_shi30_adj";
  const ID = "q20261121_shi30";
  const IMG = "img/20261121/";
  const MENU = "บุฟเฟ่ต์จัดเลี้ยง B (21 พ.ย. 69 · บัญชี จุฬาฯ รุ่น 30)";
  const HIT = ["F&B Office","ครัว / เบเกอรี่","Event","ฝ่ายจัดเลี้ยง"];
  const MENUS_NEW = {
    [MENU]:[{g:"BUFFET MENU B (For 100 persons up) — งานวันที่ 21/11/2026 · บัญชี จุฬาฯ รุ่น 30", fixed:[
      "Bread Corner: ขนมปังต่าง ๆ",
      "ซุป (2): กระเพาะปลา · ซุปเห็ดทรัฟเฟิล - ครัวซองต์",
      "Appetizer: เกี๊ยวกรอบไส้หมู · ข้าวตังหน้าตั้ง · ทอดมัน · ลาบไก่ · ยำวุ้นเส้นทะเล, หมูยอ",
      "Pizza หน้าไส้กรอกรวม / หน้าผักรวม · กุ้งค็อกเทล + ซอสค็อกเทล",
      "Salad Bar + สลัดรวม 2 รายการ · Dressing: เธาซันไอแลนด์ / ฝรั่งเศส / อิตาลี / น้ำส้มหมัก / ซอสหวาน / ซีซาร์",
      "Hot Dish: ปลากะพงทอดราดซอสเลมอนแคปเปอร์ · หมูอบราดมัชรูมซอส · อกไก่อบราดฮันนี่มัสตาด · กุ้งพริกเกลือ",
      "อาหารไทย (2): สตูว์ไก่แบบไทย · พะแนงหมูตุ๋น",
      "ทะเลรวมผัดผงกะหรี่ · ข้าวผัดหยางโจว · บะหมี่ฮกเกี้ยน",
      "Pasta: ผัดมักกะโรนี · สปาเก็ตตี้ ซอสคาโบนาร่า / มารินาร่า + ขนมปังเนยกระเทียม",
      "ซุ้มขนมจีน (2): ซาวน้ำกุ้งสับ · แกงเขียวหวานลูกชิ้นปลากราย",
      "ซุ้มน้ำพริก (2): หลนเต้าเจี้ยว · น้ำพริกลงเรือ",
      "Premium: Seafood Station — กุ้งแม่น้ำย่าง · กุ้งขาวเกษตรลวก · ปลาหมึกย่าง · หอยแมลงภู่ลวก + ซุ้มข้าวหน้าล้น",
      "Demon: ผัดไทยกุ้งกรอบ · ก๋วยเตี๋ยวชาบูน้ำตกหมู / เนื้อ",
      "Japanese: บะหมี่เย็น-เทมปุระรวม · ปูอัด / ไข่หวาน / ปลาดิบ (จานรวม) · Maki 4 ไส้ · Nigiri 4 หน้า · ซุปเต้าเจี้ยว · ข้าวแกงกะหรี่ + ทงคัตสึ",
      "ของหวาน: เค้กต่าง ๆ · ผลไม้ตามฤดูกาล · ขนมไทยชิ้น · ข้าวเหนียวมะม่วงทรงเครื่อง · ไอศกรีม · ขนมน้ำแข็งใส",
      "ขนมไทยหม้อร้อน (3): บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี",
      "เครื่องดื่ม: Soft Drink ตลอดงาน · ชาพอต และเครื่องกดกาแฟ"
    ]}]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 17 พ.ย. — ราคา 750 → 850 · เมนู A → B", src:IMG+"shi30-adj-1711.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 91,000 (ฉบับก่อนใบแก้ไข · 750)", src:IMG+"shi30-revenue.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 1 (กระเพาะปลา · ซุปเห็ดทรัฟเฟิล)", src:IMG+"shi30-menuB-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 2 (สตูว์ไก่ · พะแนงหมู · ขนมจีน · น้ำพริก)", src:IMG+"shi30-menuB-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 3 (Seafood Station · ชาบูน้ำตก)", src:IMG+"shi30-menuB-3.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"บุฟเฟ่ต์ B หน้า 4 (บัวลอยเผือก · เต้าทึงเย็น · กล้วยบวชชี)", src:IMG+"shi30-menuB-4.jpg"}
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
    if(x.price===850) return true;
    x.price=850;
    x.days.forEach(d=>{ d.menu=MENU; d.note=String(d.note||"").split("เมนูจัดเลี้ยง A").join("เมนูจัดเลี้ยง B").split("บุฟเฟ่ต์จัดเลี้ยง A").join("บุฟเฟ่ต์จัดเลี้ยง B"); });
    (x.rev||[]).forEach(r=>{ if(r.price===750){ r.price=850; r.n="บุฟเฟ่ต์จัดเลี้ยง B รวม Soft Drink (Rainbow Hall ชั้น 17) — ใบแก้ไข 17/11"; } });
    x.prog=(x.prog||[]).map(([t,s])=>[t,String(s).split("บุฟเฟ่ต์จัดเลี้ยง A").join("บุฟเฟ่ต์จัดเลี้ยง B")]);
    x.depts.forEach(d=>{ d.t=d.t.map(s=>s.split("บุฟเฟ่ต์จัดเลี้ยง A").join("บุฟเฟ่ต์จัดเลี้ยง B").split("เมนูจัดเลี้ยง A").join("เมนูจัดเลี้ยง B")); });
    const k=x.depts.find(z=>z.n==="ครัว / เบเกอรี่");
    const kn="ใบแก้ไข 17/11: เปลี่ยนเป็นบุฟเฟ่ต์ B — Seafood Station · ชาบูน้ำตกหมู/เนื้อ · ขนมจีน ซาวน้ำกุ้งสับ + แกงเขียวหวานลูกชิ้นปลากราย · หม้อร้อน บัวลอยเผือก / เต้าทึงเย็น / กล้วยบวชชี";
    if(k && !k.t.includes(kn)) k.t.push(kn);
    const ev=x.depts.find(z=>z.n==="Event");
    const en="** ใบแก้ไข 17 พ.ย. (ณัฐวุฒิ): ราคา 750 → 850 · เมนู A → B · ยอดใหม่ 103,000 บาท (850 × 120 + ดอกกุหลาบ 1,000) · ใบคาดการณ์ที่แนบยังเป็นยอดเดิม 91,000 **";
    if(ev && !ev.t.includes(en)) ev.t.push(en);

    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="17 พ.ย. 2569 (ใบแก้ไข · ราคา + เมนู)"; x.adj=x.adj||[];
    x.adj.push({ date:"17 พ.ย. 2569", topic:"เปลี่ยนแปลงรายละเอียด (ราคา + เมนู)", ver:nv, by:"ณัฐวุฒิ ชมภูบุตร (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["ราคา 750 บาท","เมนู A"], to:["ราคา 850 บาท","เมนู B"] });
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=nv; });

    const st=state[ID] || (state[ID]={menu:[],done:new Set(),menuOverrides:{},photos:[]});
    st.menu=x.days.map(d=>initSel(d.menu));
    st.photos=st.photos||[];
    PHOTOS.forEach((p,j)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_b"+j}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    ensureMenus();
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261121_shi30").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 22/11 SHI 30 → 850 + menu B (V2)");
    return true;
  }

  ensureMenus();
  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch SHI 30 adj failed:", e); }
  }, 3000);
})();

/* =============================================================
   One-time patch (Queensland) — ใบ 26/12 กระทรวงคมนาคม · 23 ธ.ค. 2569
   - ได้รับรายการอาหารกลางวัน (Mum's Bistro) → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261223_mot_menu";
  const ID = "q20261223_mot";
  const MN = "บุฟเฟ่ต์กลางวัน กระทรวงคมนาคม (23 ธ.ค. 69 · Mum's Bistro)";
  const MENUS_NEW = {"บุฟเฟ่ต์กลางวัน กระทรวงคมนาคม (23 ธ.ค. 69 · Mum's Bistro)": [{"g": "รายการอาหารงานประชุม — กระทรวงคมนาคม 80 ท่าน", "fixed": ["ซุป: ต้มยำปลา", "ยำ: ยำไก่ย่าง", "ของทอด: หอยจ๊อ · ปอเปี๊ยะ", "สลัดคลุก: สลัดผลไม้ · สลัดธัญพืช", "สลัดบาร์ + น้ำสลัด", "ซุ้มน้ำพริก: น้ำพริกลงเรือ · หลนเต้าเจี้ยว", "ข้าวสวย", "เมนูผัด: ผัดบร็อคโคลี่ซอสใส่กุ้ง · ทะเลผัดผงกะหรี่", "เมนูแกง: ต้มแซ่บซี่โครงหมูอ่อน · แพนงไก่", "เมนูทอด/อบ: ทอดมันปลา · หมูปั้นก้อนทอด", "เมนูไข่: ไข่เจียวทรงเครื่อง", "ซุ้มขนมจีน: น้ำยากะทิ · น้ำเงี้ยว", "ข้าวผัด: ข้าวผัดหยางโจว", "เส้น: สปาเก็ตตี้ผัดขี้เมา", "ซุ้มก๋วยเตี๋ยว: ก๋วยเตี๋ยวชาบูหมูน้ำตก", "Cutting: หมูย่างจิ้มแจ่ว · หมูย่างน้ำตก", "พิซซ่า และเฟรนช์ฟราย", "ของหวาน: เค้กต่าง ๆ · ผลไม้ตามฤดูกาล · ขนมไทยชิ้น · ไอศกรีม · บัวลอยเผือก"]}]};
  const HIT = ["F&B Office","ครัว / เบเกอรี่","Event"];
  const PHOTOS = [
    {dept:"ครัว / เบเกอรี่", cap:"รายการอาหารงานประชุม หน้า 1", src:"img/20261223/mot-menu-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"รายการอาหารงานประชุม หน้า 2", src:"img/20261223/mot-menu-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"รายการอาหารงานประชุม หน้า 3", src:"img/20261223/mot-menu-3.jpg"}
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
    const k=x.days.findIndex(d=>/Mum/.test(d.room));
    if(k<0 || x.days[k].menu===MN) return true;
    x.days[k].menu=MN;
    x.days[k].note="บุฟเฟ่ต์กลางวัน Mum's Bistro 650 บาท · รายการตามแนบ · เวลาเสิร์ฟ ** แจ้งตาม **";
    x.depts.forEach(d=>{ d.t=d.t.map(s=>s
      .split("กลางวัน บุฟเฟ่ต์ ที่ Mum's Bistro ชั้น 20: เวลา / รายการ ** แจ้งตาม **").join("กลางวัน บุฟเฟ่ต์ ที่ Mum's Bistro ชั้น 20: รายการตามแนบ · เวลา ** แจ้งตาม **")
      .split("จัดทำป้ายเมนูอาหารบุฟเฟ่ต์ ***รายการตามแนบ*** (ยังไม่ได้รับเมนู)").join("จัดทำป้ายเมนูอาหารบุฟเฟ่ต์ ***รายการตามแนบ***")
      .split("เมนู, เวลาอาหาร").join("เวลาอาหาร")); });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.menu=st.menu||[]; st.menu[k]=initSel(MN);
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="21 ธ.ค. 2569 (ได้รับเมนูกลางวัน)"; x.adj=x.adj||[];
    x.adj.push({ date:"21 ธ.ค. 2569", topic:"รายการอาหารกลางวัน Mum's Bistro", ver:nv, by:"SIKSAKA (Sales)", cc:"F&B Office / ครัว",
      from:["เมนูกลางวัน ** แจ้งตาม **"], to:["บุฟเฟ่ต์ตามแนบ: ต้มยำปลา · แพนงไก่ · ต้มแซ่บซี่โครงหมูอ่อน · ขนมจีน · ชาบูหมูน้ำตก · Cutting ฯลฯ"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261223_mot").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 26/12 MOT lunch menu (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch MOT menu failed:", e); }
  }, 3000);
})();

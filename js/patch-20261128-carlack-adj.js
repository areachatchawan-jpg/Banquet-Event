/* =============================================================
   One-time patch (Queensland) — ใบ 15/11 บ.คาร์แลค (ไทย-เยอรมัน) · 18 พ.ย. 2569
   - UPDATE FUNCTION 10/11: Backdrop / ป้าย LIQUI MOLY "สร้างทักษะ เสริมเงินล้าน" · เบรค 09.00 / 14.00
   - ใบแก้ไข 16 พ.ย. (พรทิพย์ สถาพร): ราคา 800 → 900 (กลางวัน 500 → 600) → V2
   ทำครั้งเดียว (marker patch_20261128_carlack_adj)
   ============================================================= */
(function(){
  const MARK = "patch_20261128_carlack_adj";
  const ID = "q20261118_carlack";
  const IMG = "img/20261118/";
  const HIT = ["Artist / Backdrop / ป้าย","ครัว / เบเกอรี่","Event","F&B Office"];
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 15/11 UPDATE FUNCTION 10/11/2026 (Artwork LIQUI MOLY + เมนูเบรค)", src:IMG+"carlack-beo-1011.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 16 พ.ย. — ราคา 800 → 900 (กลางวัน 500 → 600)", src:IMG+"carlack-adj-1611.jpg"}
  ];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.price===900) return true;
    x.price=900;
    (x.rev||[]).forEach(r=>{ if(r.price===500){ r.price=600; r.n="Buffet Lunch (Mum's Bistro ชั้น 20) — ใบแก้ไข 16/11"; } });
    const BK = s => String(s).split("ว่างเช้า 09.00 / ว่างบ่าย 14.00 (เมนู ** แจ้งตาม **)").join("ว่างเช้า 09.00 แซนวิชแฮมชีส + บราวนี่ / ว่างบ่าย 14.00 ซอสเซสโรล + แยมโรลมะนาว")
                          .split("09.00 น. อาหารว่างเช้าพร้อมเสิร์ฟ (** แจ้งตาม **)").join("09.00 น. อาหารว่างเช้าพร้อมเสิร์ฟ: แซนวิชแฮมชีส · บราวนี่")
                          .split("14.00 น. อาหารว่างบ่ายพร้อมเสิร์ฟ (** แจ้งตาม **)").join("14.00 น. อาหารว่างบ่ายพร้อมเสิร์ฟ: ซอสเซสโรล · แยมโรลมะนาว")
                          .split("คุณธิตราวรรณ").join("คุณธิดารัตน์");
    x.days.forEach(d=>{ d.note=BK(d.note||""); });
    x.depts.forEach(d=>{ d.who=BK(d.who||""); d.t=d.t.map(BK); });
    const a=x.depts.find(z=>z.n==="Artist / Backdrop / ป้าย");
    if(a) a.t=a.t.map(s=>s.indexOf("Backdrop:")===0 ? "Backdrop: Artwork LIQUI MOLY — ยินดีต้อนรับ · \"สร้างทักษะ เสริมเงินล้าน\" (LIQUI MOLY THAILAND × พ่อมด TikTok) · วันพุธที่ 18 พ.ย. 2569 · ห้อง Diamond Dome ชั้น 22 Queensland Hotel Bangkok · จัดทำไฟล์แบล็คดรอปที่เวที"
                                : s.indexOf("ป้ายต้อนรับ:")===0 ? "ป้ายต้อนรับ: Artwork LIQUI MOLY เดียวกับ Backdrop · วันพุธที่ 18 พ.ย. 2569 เวลา 09.00–17.00 น. เชิญห้องไดมอนด์ โดม 1 ชั้น 22 โรงแรมควีนสแลนด์" : s);
    const ev=x.depts.find(z=>z.n==="Event");
    const n="** ใบแก้ไข 16 พ.ย. (พรทิพย์): ราคา 800 → 900 บาท/ท่าน (เบรค 150 + กลางวัน 600 + เบรค 150) · ยอดใหม่ 112,500 (900 × 125) · หักมัดจำ 27,000 คงเหลือ 85,500 วางบิล · ใบคาดการณ์ที่แนบยังเป็น 100,000 **";
    if(ev && !ev.t.includes(n)) ev.t.push(n);
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="16 พ.ย. 2569 (ใบแก้ไข · แก้ไขราคา)"; x.adj=x.adj||[];
    x.adj.push({ date:"16 พ.ย. 2569", topic:"แก้ไขราคา", ver:nv, by:"พรทิพย์ สถาพร (Asst. Event Manager)",
      cc:"Account / Banquet / Fruit Court / Steward / F&B",
      from:["ราคา 800 บาท/ท่าน (เบรคเช้า 150 · กลางวัน 500 · เบรคบ่าย 150)"], to:["ราคา 900 บาท/ท่าน (เบรคเช้า 150 · กลางวัน 600 · เบรคบ่าย 150)"] });
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=nv; });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_a"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261118_carlack").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 15/11 Carlack → 900 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Carlack adj failed:", e); }
  }, 3000);
})();

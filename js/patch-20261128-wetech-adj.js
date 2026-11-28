/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 29/11 บ.วี เทค คอนซัลติ้ง · 22 พ.ย. 2569
   ใบแก้ไข 2 ฉบับ (ปภาอร โฉสุวรรณจินดา):
   - ครั้งที่ 1 (21 พ.ย.): เบรค 250 → 150 · บุฟเฟ่ต์ชั้น 81–82 700 → 750 (V2)
   - ครั้งที่ 2 (22 พ.ย.): เบรค 150 → 200 · บุฟเฟ่ต์ 750 คงเดิม (V3)
   - ราคารวมต่อท่านยังเป็น 950 · ยอดรวม 153,900 เท่าเดิม · เวลาในใบแก้ไข 08.00–13.00
   ทำครั้งเดียว (marker patch_20261128_wetech_adj)
   ============================================================= */
(function(){
  const MARK = "patch_20261128_wetech_adj";
  const ID = "q20261122_wetech";
  const IMG = "img/20261122/";
  const HIT = ["F&B Office","ครัว / เบเกอรี่","Event"];
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไขครั้งที่ 1 (21 พ.ย.) — เบรค 150 · บุฟเฟ่ต์ 750", src:IMG+"wetech-adj-2111.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไขครั้งที่ 2 (22 พ.ย.) — เบรค 200 · บุฟเฟ่ต์ 750", src:IMG+"wetech-adj-2211.jpg"}
  ];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if((x.adj||[]).some(a=>a.date==="22 พ.ย. 2569")) return true;
    (x.rev||[]).forEach(r=>{
      if(r.n==="อาหารว่างเช้า") r.price=200;
      if(String(r.n).indexOf("Buffet Lunch")===0) r.price=750;
    });
    x.depts.forEach(d=>{
      d.t=d.t.map(s=>s.replace("ยอดรวมประมาณ 153,900 บาท (เบรค 250 × 162 = 40,500 + กลางวัน 700 × 162 = 113,400)",
        "ยอดรวมประมาณ 153,900 บาท (เบรค 200 × 162 = 32,400 + กลางวัน 750 × 162 = 121,500) · ตามใบแก้ไขครั้งที่ 2 (22 พ.ย.)"));
    });
    const ev=x.depts.find(z=>z.n==="Event");
    const note="** ใบแก้ไข 21 พ.ย. + 22 พ.ย. (ปภาอร): Breakdown เบรค 250 → 150 → 200 · บุฟเฟ่ต์ 700 → 750 · รวม 950/ท่านเท่าเดิม · ใบแก้ไขระบุเวลา 08.00–13.00 **";
    if(ev && !ev.t.includes(note)) ev.t.push(note);

    const old=x.ver||1;
    x.adj=x.adj||[];
    x.adj.push({ date:"21 พ.ย. 2569", topic:"เปลี่ยนแปลงราคา Breakdown", ver:old+1, by:"ปภาอร โฉสุวรรณจินดา (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["1 เบรค 250 บาท/ท่าน","บุฟเฟ่ต์กลางวันชั้น 81–82 700 บาท/ท่าน"], to:["1 เบรค 150 บาท/ท่าน","บุฟเฟ่ต์กลางวันชั้น 81–82 750 บาท/ท่าน"] });
    x.adj.push({ date:"22 พ.ย. 2569", topic:"เปลี่ยนแปลงราคา Breakdown ครั้งที่ 2", ver:old+2, by:"ปภาอร โฉสุวรรณจินดา (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["1 เบรค 150 บาท/ท่าน","บุฟเฟ่ต์กลางวันชั้น 81–82 750 บาท/ท่าน"], to:["1 เบรค 200 บาท/ท่าน","บุฟเฟ่ต์กลางวันชั้น 81–82 750 บาท/ท่าน"] });
    x.ver=old+2; x.updAt="22 พ.ย. 2569 (ใบแก้ไขครั้งที่ 2 · ราคา Breakdown)";
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=x.ver; });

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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261122_wetech").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;

    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;

    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;

    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 29/11 WeTech → breakdown 200 + 750 (V3)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch WeTech adj failed:", e); }
  }, 3000);
})();

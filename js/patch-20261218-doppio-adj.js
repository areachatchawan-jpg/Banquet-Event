/* =============================================================
   One-time patch (Queensland) — ใบ 14/12 บ.ด๊อปปิโอเทค · 18 ธ.ค. 2569
   - ใบแก้ไข 14 ธ.ค. (พรทิพย์): เพิ่ม Backdrop ถ่ายรูป + ดอกไม้ · โต๊ะกลม 30×8 → 24×10 · เว้นพื้นที่ทางเข้าห้องสำหรับ Photo booth → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261218_doppio_adj";
  const ID = "q20261218_doppio";
  const IMG = "img/20261218/";
  const HIT = ["Artist / Backdrop / ป้าย","ฝ่ายจัดเลี้ยง","แม่บ้าน","Event"];
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 14 ธ.ค. — เพิ่ม Backdrop ถ่ายรูป + ดอกไม้ · โต๊ะ 24 × 10", src:IMG+"doppio-adj-1412.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"ตัวอย่าง Backdrop ถ่ายรูป (ม่านแดง + ดอกไม้ ข้อความ Doppio End of year 2026 Netflix Night)", src:IMG+"doppio-backdrop-ref.jpg"},
    {dept:"ฝ่ายจัดเลี้ยง", cap:"พื้นที่ทางเข้าห้อง (กรอบแดง) เว้นไว้ทำ Photo booth", src:IMG+"doppio-photobooth-area.jpg"}
  ];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if((x.adj||[]).some(a=>a.date==="14 ธ.ค. 2569")) return true;
    const T=s=>String(s).split("โต๊ะกลม 30 โต๊ะ ๆ ละ 8 ท่าน").join("โต๊ะกลม 24 โต๊ะ ๆ ละ 10 ท่าน (ใบแก้ไข 14/12 · เดิม 30 × 8)")
                        .split("โต๊ะกลม 30 โต๊ะ / โต๊ะละ 8 ท่าน").join("โต๊ะกลม 24 โต๊ะ / โต๊ะละ 10 ท่าน (ใบแก้ไข 14/12 · เดิม 30 × 8)")
                        .split("ดอกไม้โต๊ะอาหาร 30 โต๊ะ").join("ดอกไม้โต๊ะอาหาร 24 โต๊ะ (ใบแก้ไข)");
    x.days.forEach(d=>{ d.set=T(d.set||""); d.note=T(d.note||""); });
    x.depts.forEach(d=>{ d.t=d.t.map(T); });
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("Artist / Backdrop / ป้าย","ใบแก้ไข 14/12: เพิ่ม Backdrop ถ่ายรูป — ม่านกำมะหยี่แดง + ข้อความ \"Doppio · End of year 2026 · Netflix Night\" (ตามภาพตัวอย่าง)");
    add("ฝ่ายจัดเลี้ยง","ใบแก้ไข 14/12: แก้รูปแบบจัดโต๊ะ — โต๊ะกลม 24 โต๊ะ ๆ ละ 10 ท่าน (240 ที่) · เว้นพื้นที่ทางเข้าห้องสำหรับ Photo booth (ตามภาพกรอบแดง)");
    add("แม่บ้าน","ใบแก้ไข 14/12: ดอกไม้ตกแต่ง Backdrop ถ่ายรูป ซ้าย-ขวา (แดง / ขาว / ชมพูเข้ม ตามภาพตัวอย่าง) · ดอกไม้โต๊ะอาหาร 24 โต๊ะ");
    add("Event","** ใบแก้ไข 14 ธ.ค.: เพิ่ม Backdrop + ดอกไม้ (ไม่ระบุค่าใช้จ่าย) · โต๊ะ 24 × 10 = 240 = set up 240 ✓ · VIP 4 โต๊ะ ยังคงเดิม? **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="14 ธ.ค. 2569 (ใบแก้ไข · เพิ่ม Backdrop + แก้โต๊ะ)"; x.adj=x.adj||[];
    x.adj.push({ date:"14 ธ.ค. 2569", topic:"เพิ่ม Backdrop + แก้รูปแบบจัดโต๊ะ", ver:nv, by:"พรทิพย์ สถาพร (Asst. Manager Event)", cc:"Account / Banquet / Fruit Court / Steward / F&B",
      from:["ไม่มี Backdrop ถ่ายรูป","โต๊ะกลม 30 โต๊ะ ๆ ละ 8 ท่าน"], to:["Backdrop ถ่ายรูป + ดอกไม้ (Doppio End of year 2026 Netflix Night)","โต๊ะกลม 24 โต๊ะ ๆ ละ 10 ท่าน · เว้นพื้นที่ทางเข้าสำหรับ Photo booth"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261218_doppio").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 14/12 Doppio backdrop + 24 tables (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Doppio adj failed:", e); }
  }, 3000);
})();

/* =============================================================
   One-time patch (Queensland) — ใบ 1/12 องค์การเภสัชกรรม · 2 ธ.ค. 2569
   - ใบแก้ไข 1 ธ.ค. 2569 (พรทิพย์): การันตี 90 / set up 100 → 100 / set up 110 → V3
   ============================================================= */
(function(){
  const MARK = "patch_20261202_gpo_guarantee";
  const ID = "q20261202_gpo";
  const IMG = "img/20261202/";
  const HIT = ["ครัว / เบเกอรี่","Event","ฝ่ายจัดเลี้ยง","บาร์","F&B Office"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 1 ธ.ค. — การันตี 90 → 100 (set up 110)", src:IMG+"gpo-adj-0112.jpg"}];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee===100) return true;
    x.guarantee=100; x.setup=110;
    (x.rev||[]).forEach(r=>{ if(r.qty===90) r.qty=100; });
    const G = s => String(s).split("90 ท่าน set up 100").join("100 ท่าน set up 110 (ใบแก้ไข 1/12)")
                            .split("** กลุ่มรวม 110 ที่ (15×7 + 5) แต่ set up 100 — ยืนยันกับ Sales (PAPHAON) **").join("กลุ่มรวม 110 ที่ (15×7 + 5) = set up 110 ตามใบแก้ไข 1/12 ✓");
    x.days.forEach(d=>{ d.set=G(d.set||""); d.note=G(d.note||""); });
    x.depts.forEach(d=>{ d.t=d.t.map(G); });
    const ev=x.depts.find(z=>z.n==="Event");
    const n="** ใบแก้ไข 1 ธ.ค.: การันตี 90 → 100 ท่าน (set up 110) · ยอดใหม่ 95,000 (950 × 100) · ใบเสนอราคา/คาดการณ์ยังเป็น 85,500 **";
    if(ev && !ev.t.includes(n)) ev.t.push(n);
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="1 ธ.ค. 2569 (ใบแก้ไข · เพิ่มการันตี)"; x.adj=x.adj||[];
    x.adj.push({ date:"1 ธ.ค. 2569", topic:"เพิ่มการันตี", ver:nv, by:"พรทิพย์ สถาพร (Asst. Manager Event)",
      cc:"Account / Banquet / Fruit Court / Steward / F&B",
      from:["การันตี 90 ท่าน Set up 100 ท่าน"], to:["การันตี 100 ท่าน Set up 110 ท่าน"] });
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=nv; });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_b"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261202_gpo").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 1/12 GPO guarantee 100 (V3)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch GPO guarantee failed:", e); }
  }, 3000);
})();

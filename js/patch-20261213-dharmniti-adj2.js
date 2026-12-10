/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 12/12 ธรรมนิติ · 13 ธ.ค. 2569
   - ใบแก้ไขฉบับ 2 (ณัฐวุฒิ): การันตี 40 / set up 50 → 50 / set up 60 → V3
   ============================================================= */
(function(){
  const MARK = "patch_20261213_dharmniti_adj2";
  const ID = "q20261213_dharmniti";
  const IMG = "img/20261213/";
  const HIT = ["ฝ่ายจัดเลี้ยง","ครัว / เบเกอรี่","F&B Office","บาร์","Event"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไขฉบับ 2 — การันตี 40 → 50 (set up 60)", src:IMG+"dharmniti-adj2.jpg"}];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee===50) return true;
    if(x.guarantee!==40) return false;
    x.guarantee=50; x.setup=60;
    (x.rev||[]).forEach(r=>{ if(r.qty===40) r.qty=50; });
    const G=s=>String(s).split("40 ท่าน set up 50 (ใบแก้ไข)").join("50 ท่าน set up 60 (ใบแก้ไขฉบับ 2)").split("Lunch 40 ท่าน").join("Lunch 50 ท่าน");
    x.days.forEach(d=>{ d.set=G(d.set||""); d.note=G(d.note||""); });
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("ฝ่ายจัดเลี้ยง","ใบแก้ไขฉบับ 2: เพิ่มการันตีเป็น 50 ท่าน set up 60 — ปรับ Classroom เป็น 60 ที่นั่ง");
    add("F&B Office","ใบแก้ไขฉบับ 2: แจ้งห้องอาหาร Bangkok Sky เพิ่มที่นั่งเป็น 50 ท่าน (set up 60)");
    add("ครัว / เบเกอรี่","ใบแก้ไขฉบับ 2: เพิ่มอาหารว่างเช้า/บ่าย เป็น 50 ท่าน");
    add("Event","** ใบแก้ไขฉบับ 2: การันตี 40 → 50 ท่าน · ยอดใหม่ 37,500 (750 × 50) · ใบคาดการณ์ยังเป็น 30 ท่าน 22,500 · หัวใบแก้ไขยังพิมพ์ 10 พ.ย. **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="10 ธ.ค. 2569 (ใบแก้ไขฉบับ 2 · เพิ่มการันตี)"; x.adj=x.adj||[];
    x.adj.push({ date:"10 ธ.ค. 2569", topic:"เพิ่มจำนวนการันตี (ฉบับ 2)", ver:nv, by:"ณัฐวุฒิ ชมภูบุตร (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["การันตี 40 ท่าน set up 50 ท่าน"], to:["การันตี 50 ท่าน set up 60 ท่าน"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","patch_20261213_dharmniti_adj").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 12/12 Dharmniti guarantee 50 (V3)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Dharmniti adj2 failed:", e); }
  }, 3000);
})();

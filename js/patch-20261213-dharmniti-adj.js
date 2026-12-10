/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 12/12 ธรรมนิติ · 13 ธ.ค. 2569
   - ใบแก้ไข (ณัฐวุฒิ ลงนาม 10.12.69): การันตี 30 / set up 40 → 40 / set up 50 → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261213_dharmniti_adj";
  const ID = "q20261213_dharmniti";
  const IMG = "img/20261213/";
  const HIT = ["ฝ่ายจัดเลี้ยง","ครัว / เบเกอรี่","F&B Office","บาร์","Event"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข — การันตี 30 → 40 (set up 50)", src:IMG+"dharmniti-adj-1012.jpg"}];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee===40) return true;
    x.guarantee=40; x.setup=50;
    (x.rev||[]).forEach(r=>{ if(r.qty===30) r.qty=40; });
    const G=s=>String(s).split("30 ท่าน set up 40").join("40 ท่าน set up 50 (ใบแก้ไข)").split("Lunch 30 ท่าน").join("Lunch 40 ท่าน");
    x.days.forEach(d=>{ d.set=G(d.set||""); d.note=G(d.note||""); });
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("ฝ่ายจัดเลี้ยง","ใบแก้ไข: เพิ่มการันตีเป็น 40 ท่าน set up 50 — ปรับ Classroom จาก 40 เป็น 50 ที่นั่ง");
    add("F&B Office","ใบแก้ไข: แจ้งห้องอาหาร Bangkok Sky เพิ่มที่นั่งเป็น 40 ท่าน (set up 50)");
    add("ครัว / เบเกอรี่","ใบแก้ไข: เพิ่มอาหารว่างเช้า/บ่าย เป็น 40 ท่าน");
    add("Event","** ใบแก้ไข: การันตี 30 → 40 ท่าน · ยอดใหม่ 30,000 (750 × 40) · ใบคาดการณ์ยังเป็น 22,500 · หัวใบแก้ไขพิมพ์ 10 พ.ย. 2569 แต่ลงนาม 10.12.69 **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="10 ธ.ค. 2569 (ใบแก้ไข · เพิ่มการันตี)"; x.adj=x.adj||[];
    x.adj.push({ date:"10 ธ.ค. 2569", topic:"เพิ่มจำนวนการันตี", ver:nv, by:"ณัฐวุฒิ ชมภูบุตร (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["การันตี 30 ท่าน set up 40 ท่าน"], to:["การันตี 40 ท่าน set up 50 ท่าน"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261213_dharmniti").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 12/12 Dharmniti guarantee 40 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Dharmniti adj failed:", e); }
  }, 3000);
})();

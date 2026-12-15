/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 18/12 บ.เจดับบิวเทค · 18 ธ.ค. 2569
   - ใบแก้ไข 15 ธ.ค. (ณัฐวุฒิ): การันตี 320 → 370 → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261218_jwtech_adj";
  const ID = "q20261218_jwtech";
  const IMG = "img/20261218/";
  const HIT = ["ฝ่ายจัดเลี้ยง","ครัว / เบเกอรี่","F&B Office","บาร์","แม่บ้าน","Event","บัญชี"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 15 ธ.ค. — การันตี 320 → 370", src:IMG+"jwtech-adj-1512.jpg"}];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee===370) return true;
    x.guarantee=370;
    (x.rev||[]).forEach(r=>{ if(r.qty===320) r.qty=370; });
    x.days.forEach(d=>{ d.set=String(d.set||"").split("320 ท่าน set up 330").join("370 ท่าน (ใบแก้ไข 15/12 · เดิม 320 set up 330)"); });
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("ฝ่ายจัดเลี้ยง","ใบแก้ไข 15/12: การันตี 370 ท่าน — ** โต๊ะเดิม 42 × 8 = 336 ที่ ไม่พอ ต้องเพิ่มโต๊ะ (ยืนยันจำนวนโต๊ะ / set up) **");
    add("ครัว / เบเกอรี่","ใบแก้ไข 15/12: บุฟเฟ่ต์เมนู B เพิ่มเป็น 370 ท่าน");
    add("แม่บ้าน","ใบแก้ไข 15/12: เพิ่มดอกไม้ตามจำนวนโต๊ะที่เพิ่ม");
    add("บัญชี","ใบแก้ไข 15/12: คูปองชมวิวเดิม 320 ใบ — ยืนยันว่าเพิ่มเป็น 370 หรือไม่");
    add("Event","** ใบแก้ไข 15 ธ.ค.: การันตี 320 → 370 · ยอดใหม่ 374,500 (850 × 370 + เบียร์ 42,500 + นำเข้า 7,500 + ล่วงเวลา 10,000) · หักมัดจำ 99,600 คงเหลือ 274,900 · ใบแก้ไขไม่ระบุ set up / โต๊ะ **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="15 ธ.ค. 2569 (ใบแก้ไข · เพิ่มการันตี)"; x.adj=x.adj||[];
    x.adj.push({ date:"15 ธ.ค. 2569", topic:"เพิ่มจำนวนการันตี", ver:nv, by:"ณัฐวุฒิ ชมภูบุตร (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["การันตี 320 ท่าน"], to:["การันตี 370 ท่าน"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261218_jwtech").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 18/12 JW Tech guarantee 370 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch JW Tech adj failed:", e); }
  }, 3000);
})();

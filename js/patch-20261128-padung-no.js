/* =============================================================
   One-time patch (Queensland) — โรงเรียนผดุงครุณี · 22 พ.ย. 2569 (q20261122_padung)
   ใบคาดการณ์รายได้ระบุ Function No. 27/11 → เปลี่ยนเลขใบ 28/11 → 27/11
   (แก้เลขซ้ำกับสาธิตจุฬา รุ่น 4 ที่ใช้ 28/11) · แนบใบคาดการณ์ 40,250
   ทำครั้งเดียว (marker patch_20261128_padung_no)
   ============================================================= */
(function(){
  const MARK = "patch_20261128_padung_no";
  const ID = "q20261122_padung";
  const SRC = "img/20261122/padung-revenue.jpg";
  const OLDN = "** เลขใบ 28/11 ซ้ำกับงานสาธิตจุฬา รุ่น 4 (DD2 วันเดียวกัน) และใช้ผู้ติดต่อ คุณจิ๋ม 081-5502553 เหมือนกัน — ยืนยันเลขใบ / ผู้ติดต่อกับ Sales (PONGPAT) **";
  const NEWN = "เลขใบ 27/11 ตามใบคาดการณ์รายได้ (BEO ร่างพิมพ์ 28/11 ซ้ำกับสาธิตจุฬา รุ่น 4) · ใบคาดการณ์ 40,250 ตรงกับระบบ · ใบคาดการณ์เขียนเวลา 10.00–15.00 · ผู้ติดต่อคุณจิ๋มเหมือนงานสาธิตจุฬา รุ่น 4";

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    x.no="27/11";
    x.depts.forEach(d=>{ d.t=d.t.map(s=>s===OLDN?NEWN:s); });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    if(!st.photos.some(q=>q.src===SRC)) st.photos.push({dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ No. 27/11 — 40,250 บาท", src:SRC, id:ID+"_r0"});
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261122_padung").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched Padung → 27/11");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Padung no failed:", e); }
  }, 3000);
})();

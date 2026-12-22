/* =============================================================
   One-time patch (Baiyoke) — ใบ 27/12 โอสถสภา · 23 ธ.ค. 2569
   - ยืนยันวันที่ใบ Adjustment = 21 ธ.ค. (พิมพ์ผิดเป็น พ.ย.) — ไม่ขึ้นเวอร์ชัน
   ============================================================= */
(function(){
  const MARK = "patch_20261223_osotspa_adjdate";
  const ID = "q20261223_osotspa";
  const OLD = "** ใบ Adjustment ลงวันที่ 21 พฤศจิกายน 2569 — น่าจะเป็น 21 ธ.ค. (BEO UPDATE 18/12) **";
  const NEW = "ใบ Adjustment พิมพ์ 21 พฤศจิกายน — ยืนยันแล้วเป็น 21 ธันวาคม 2569";
  const PHOTOS = [];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    x.depts.forEach(d=>{ d.t=d.t.map(s=>s===OLD?NEW:s); });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_m"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261223_osotspa").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 27/12 Osotspa adj date confirmed");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Osotspa adj date failed:", e); }
  }, 3000);
})();

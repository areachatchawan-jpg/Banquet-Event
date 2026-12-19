/* =============================================================
   One-time patch (Queensland) — ใบ 24/12 สำนักงานคณะกรรมการกฤษฎีกา (OCS) · 21 ธ.ค. 2569
   - BEO UPDATE 17/12 ฉบับแก้: หัวเอกสารแก้เดือนเป็น DECEMBER แล้ว (เนื้อหาเดิม) — ไม่ขึ้นเวอร์ชัน
   ============================================================= */
(function(){
  const MARK = "patch_20261221_ocs_monthfix";
  const ID = "q20261221_ocs";
  const OLD = "** หัว BEO พิมพ์ MONDAY 21st NOVEMBER 2026 — ตารางห้อง 21/12/2026 (ใช้ ธ.ค.) · PRICE เขียนอาหารว่าง 1 มื้อ แต่ใบคาดการณ์/ครัวมี 2 มื้อ **";
  const NEW = "** PRICE ใน BEO เขียนอาหารว่าง 1 มื้อ แต่ใบคาดการณ์/ครัวมี 2 มื้อ ** (หัว BEO แก้เดือนเป็น DECEMBER แล้ว)";
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 24/12 UPDATE 17/12 (แก้เดือนที่หัวฟังก์ชั่น)", src:"img/20261221/ocs-beo-fix.jpg"}
  ];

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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261221_ocs").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 24/12 OCS BEO month fix (info)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch OCS month fix failed:", e); }
  }, 3000);
})();

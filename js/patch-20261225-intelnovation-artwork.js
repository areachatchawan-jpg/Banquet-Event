/* =============================================================
   One-time patch (Queensland) — ใบ 25/12 อินเทลโนเวชั่น · 25 ธ.ค. 2569
   - เพิ่ม Artwork ลูกค้า (เรือ NOVI AI · ธีมเขียว) — ข้อมูลประกอบ ไม่ขึ้นเวอร์ชัน
   ============================================================= */
(function(){
  const MARK = "patch_20261225_intelnovation_artwork";
  const ID = "q20261225_intelnovation";
  const PHOTOS = [
    {dept:"Artist / Backdrop / ป้าย", cap:"Artwork ลูกค้า: เรือ NOVI AI (ธีมเขียว · โลโก้ Intelnovation บนธง)", src:"img/20261225/intelnovation-artwork-noviai.jpg"}
  ];
  const ADD = {
    "Artist / Backdrop / ป้าย": ["ได้รับ Artwork ลูกค้า (24 ธ.ค.): ภาพเรือ \"NOVI AI\" ธีมเขียว — ใช้ประกอบจอ LED / ซุ้มถ่ายรูป (ยืนยันตำแหน่งกับ Sales) · ข้อความยังแจ้งตาม"]
  };

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    x.depts.forEach(d=>{ (ADD[d.n]||[]).forEach(s=>{ if(!d.t.includes(s)) d.t.push(s); }); });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_w"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","patch_20261225_intelnovation_update").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 25/12 Intelnovation artwork (info)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Intelnovation artwork failed:", e); }
  }, 3000);
})();

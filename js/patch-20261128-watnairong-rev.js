/* One-time patch (Baiyoke Sky) — ใบ 27/11 รร.มัธยมวัดนายโรง (18 พ.ย.) · แนบใบคาดการณ์รายได้ 70,000 (marker patch_20261128_watnairong_rev) */
(function(){
  const MARK="patch_20261128_watnairong_rev", ID="q20261118_watnairong", SRC="img/20261118/watnairong-revenue.jpg";
  const OLD="ยอดรวม 70,000 บาท (500 × 140) · ชำระเงินสด / บัตรเครดิต / โอน ณ วันงาน · ไม่มีใบคาดการณ์รายได้";
  const NEW="ยอดรวม 70,000 บาท (500 × 140) · ชำระเงินสด / บัตรเครดิต / โอน ณ วันงาน · ใบคาดการณ์ 70,000 ตรงกัน (ใบคาดการณ์พิมพ์ชื่อ \"วัดหนองโรง\" และเวลา 10.00–13.00)";
  function patchFunc(){
    const x=FUNCS.find(f=>f.id===ID); if(!x) return false;
    x.depts.forEach(d=>{ d.t=d.t.map(s=>s===OLD?NEW:s); });
    const st=state[ID]||(state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    if(!st.photos.some(q=>q.src===SRC)) st.photos.push({dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 70,000 บาท", src:SRC, id:ID+"_r0"});
    return true;
  }
  async function run(){
    if(!dbOn||!sb||!dbReady||syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error&&m.error.code!=="PGRST116") throw m.error; if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261118_watnairong").maybeSingle();
    if(imp.error&&imp.error.code!=="PGRST116") throw imp.error; if(!imp.data) return false;
    const ok=patchFunc(); await autoSync(); if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({id:MARK,data:{at:now,ids:ok?[ID]:[]},updated_at:now}); if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    return true;
  }
  let tries=0; const t=setInterval(async()=>{ if(++tries>150){clearInterval(t);return;} try{ if(await run()) clearInterval(t);}catch(e){console.error("[Banquet-Event] patch Wat Nairong rev failed:",e);} },3000);
})();

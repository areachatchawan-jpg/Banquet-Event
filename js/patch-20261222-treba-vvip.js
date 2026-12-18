/* =============================================================
   One-time patch (Queensland) — ใบ 23/12 สมาคมนายหน้าอสังหาริมทรัพย์ไทย (TREBA) · 22 ธ.ค. 2569
   - เพิ่มรายชื่อแขก VVIP 3 โต๊ะ (อัปเดต 15 ธ.ค.) + ทะเบียนรถ — ข้อมูลประกอบ ไม่ขึ้นเวอร์ชัน
   ============================================================= */
(function(){
  const MARK = "patch_20261222_treba_vvip";
  const ID = "q20261222_treba";
  const PHOTOS = [
    {dept:"Event", cap:"รายชื่อแขก VVIP 3 โต๊ะ (อัปเดต 15 ธ.ค. 69) เนื้อ/ปลา + ทะเบียนรถ", src:"img/20261222/treba-vvip-list.jpg"}
  ];
  const ADD = {
    "ครัว / เบเกอรี่": ["Western set ตามรายชื่อ VVIP (15 ธ.ค.): โต๊ะ 1 เนื้อ 2 / ปลา 7 · โต๊ะ 2 เนื้อ 2 / ปลา 4 / รอ 3 · โต๊ะ 3 เนื้อ 6 / ปลา 2 / รอ 1 (ดูรูปรายชื่อ)"],
    "รปภ. / ที่จอดรถ": ["ทะเบียนรถ VIP ดูจากรายชื่อแขก VVIP (15 ธ.ค.) ในรูปแนบ — บางท่านยังไม่แจ้ง / มีรถมารับส่ง · ทะเบียน 8ฌ 8018 มาด้วยกัน 2 ท่าน"],
    "Event": ["รายชื่อแขก VVIP 27 ท่าน 3 โต๊ะ × 9 (อัปเดต 15 ธ.ค.) มีแขกต่างชาติ (MRESA เมียนมา · Thai-Pakistan Chamber · สถานทูตคาซัคสถาน)",
              "** ลิสต์ VVIP 15 ธ.ค.: ปลา 13 / เนื้อ 10 / รอ 4 — ยืนยันกับ Sales ว่ารอ 4 = ปลาทั้งหมด (รวมเป็นปลา 17) **"]
  };

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    x.depts.forEach(d=>{ (ADD[d.n]||[]).forEach(s=>{ if(!d.t.includes(s)) d.t.push(s); }); });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    PHOTOS.forEach((p,k)=>{ if(!st.photos.some(q=>q.src===p.src)) st.photos.push({...p, id:ID+"_v"+k}); });
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261222_treba").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 23/12 TREBA VVIP list (info)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch TREBA VVIP failed:", e); }
  }, 3000);
})();

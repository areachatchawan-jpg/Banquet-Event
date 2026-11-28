/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 17/11 ปิ่นทองกรุ๊ป · 17–18 พ.ย. 2569
   ใบแก้ไข 6 พ.ย. 2569 (มาฮาดี อีแต · Sales Executive):
   ห้องประชุม Meeting Room 1 ชั้น 69 → Sky Room ชั้น 17 (17–18 พ.ย.) → V2
   กลางวัน Crystal Grill ชั้น 82 คงเดิม · ทำครั้งเดียว (marker patch_20261128_pinthong_room)
   ============================================================= */
(function(){
  const MARK = "patch_20261128_pinthong_room";
  const ID = "q20261117_pinthong";
  const SRC = "img/20261117/pinthong-adj-0611.jpg";
  const HIT = ["ฝ่ายจัดเลี้ยง","Artist / Backdrop / ป้าย","ช่าง / อุปกรณ์","แม่บ้าน","บาร์","Event"];
  const swap = s => String(s).split("Meeting Room 1 ชั้น 69").join("Sky Room ชั้น 17")
                             .split("MEETING ROOM 1, 69TH FLOOR").join("SKY ROOM, 17TH FLOOR");

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if((x.adj||[]).some(a=>a.date==="6 พ.ย. 2569")) return true;
    x.days.forEach(d=>{ d.room=swap(d.room); d.note=swap(d.note||""); });
    x.depts.forEach(d=>{ d.t=d.t.map(swap); });
    x.prog=(x.prog||[]).map(([t,s])=>[t,swap(s)]);
    const ev=x.depts.find(z=>z.n==="Event");
    const n="** ใบแก้ไข 6 พ.ย. (มาฮาดี): ย้ายห้องประชุมจาก Meeting Room 1 ชั้น 69 เป็น Sky Room ชั้น 17 · ป้ายต้อนรับ / ป้ายบอกทางเปลี่ยนชั้นตาม **";
    if(ev && !ev.t.includes(n)) ev.t.push(n);
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="6 พ.ย. 2569 (ใบแก้ไข · ย้ายห้องประชุม)"; x.adj=x.adj||[];
    x.adj.push({ date:"6 พ.ย. 2569", topic:"เปลี่ยนแปลงการใช้ห้องประชุม 17–18 พ.ย.", ver:nv, by:"มาฮาดี อีแต (Sales Executive)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["ห้อง Meeting Room 1 ชั้น 69"], to:["ห้อง Sky Room ชั้น 17"] });
    x.depts.forEach(d=>{ if(!HIT.includes(d.n) && d.ack && (d.ack.ver||1)===old) d.ack.ver=nv; });
    const st=state[ID] || (state[ID]={menu:x.days.map(d=>initSel(d.menu)),done:new Set(),menuOverrides:{},photos:[]});
    st.photos=st.photos||[];
    if(!st.photos.some(q=>q.src===SRC)) st.photos.push({dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 6 พ.ย. — ย้ายห้องเป็น Sky Room ชั้น 17", src:SRC, id:ID+"_a0"});
    return true;
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    if(m.data) return true;
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261117_pinthong").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 17/11 Pinthong → Sky Room ชั้น 17 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Pinthong room failed:", e); }
  }, 3000);
})();

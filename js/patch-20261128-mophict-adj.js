/* =============================================================
   One-time patch (Queensland) — ใบ 30/11 ศูนย์ ICT สป.สธ. · 26 พ.ย. 2569
   ใบแก้ไข (Banquet Function Adjustment Sheet) ลงวันที่ 23 พ.ย. 2569 โดย ปภาอร โฉสุวรรณจินดา (Sales Manager)
   - เพิ่มการันตี 70 → 80 ท่าน · set up 80 → 100 ท่าน
   - รายได้: เบรค 150 × 80 × 2 + กลางวัน 650 × 80 = 76,000 (เดิม 66,500)
   - ออกเป็นใบแก้ไข V2 · แผนกที่กระทบต้องกดรับทราบใหม่
   ทำครั้งเดียว (marker patch_20261128_mophict_adj)
   ============================================================= */
(function(){
  const MARK = "patch_20261128_mophict_adj";
  const ID = "q20261126_mophict";
  const IMG = "img/20261126/";
  const OLD = 70, NEW = 80, OLD_SU = 80, NEW_SU = 100;
  const HIT = ["F&B Office","ฝ่ายจัดเลี้ยง","บาร์","ครัว / เบเกอรี่","Event"];

  const ADD = [
    ["ฝ่ายจัดเลี้ยง","** ใบแก้ไข 23 พ.ย.: การันตี 80 ท่าน set up 100 ท่าน — จัด Classroom 100 ที่นั่ง (โต๊ะละ 2) · แปลนลูกค้าเดิม 104 ที่นั่ง **"],
    ["ครัว / เบเกอรี่","** ใบแก้ไข 23 พ.ย.: เพิ่มการันตี 70 → 80 ท่าน — อาหารว่างเช้า / บ่าย และบุฟเฟ่ต์กลางวัน Mum's Bistro เตรียม 80 ท่าน (set up 100) **"],
    ["บาร์","** ใบแก้ไข 23 พ.ย.: การันตี 80 ท่าน set up 100 **"],
    ["Event","** ใบแก้ไข 23 พ.ย. (ปภาอร โฉสุวรรณจินดา): การันตี 80 ท่าน set up 100 · ยอดใหม่ 76,000 บาท (เดิม 66,500) · ใบคาดการณ์รายได้ที่แนบยังเป็นยอด 70 ท่าน **"]
  ];

  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 23 พ.ย. 2569 — เพิ่มการันตี 70 → 80 · set up 80 → 100 (ปภาอร)", src:IMG+"mophict-adj-2311.jpg"}
  ];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee!==OLD) return true;           // แก้ไปแล้ว / มีคนแก้มือแล้ว

    x.guarantee=NEW; x.setup=NEW_SU;
    x.days.forEach(d=>{
      d.set=String(d.set||"").split(OLD+" ท่าน set up "+OLD_SU).join(NEW+" ท่าน set up "+NEW_SU)
            .split("Classroom 80 ท่าน").join("Classroom 100 ท่าน")
            + " (ใบแก้ไข 23/11 · เดิม "+OLD+" / "+OLD_SU+")";
    });
    (x.rev||[]).forEach(r=>{ if(r.qty===OLD) r.qty=NEW; });
    x.depts.forEach(d=>{
      d.t=d.t.map(s=>s.replace("ที่นั่ง Classroom จำนวน 80 ท่าน","ที่นั่ง Classroom จำนวน 100 ท่าน (เดิม 80)")
                  .replace("ยอดรวม 66,500 บาท (เบรค 150 × 70 × 2 + กลางวัน 650 × 70)","ยอดรวม 76,000 บาท (เบรค 150 × 80 × 2 + กลางวัน 650 × 80) · เดิม 66,500"));
    });
    ADD.forEach(([dn,txt])=>{
      const d=x.depts.find(z=>z.n===dn);
      if(d && !d.t.includes(txt)) d.t.push(txt);
    });

    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="23 พ.ย. 2569 (ใบแก้ไข · เพิ่มการันตี)"; x.adj=x.adj||[];
    x.adj.push({ date:"23 พ.ย. 2569", topic:"เพิ่มการันตี", ver:nv, by:"ปภาอร โฉสุวรรณจินดา (Sales Manager)",
      cc:"Account / Banquet / Fruit Court / Steward / F&B",
      from:["การันตี "+OLD+" ท่าน set up "+OLD_SU+" ท่าน"], to:["การันตี "+NEW+" ท่าน set up "+NEW_SU+" ท่าน"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261126_mophict").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;

    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;

    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;

    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 30/11 MOPH ICT → guarantee 80 / set up 100 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch MOPH ICT adj failed:", e); }
  }, 3000);
})();

/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 1/12 บ.โหลงไท่ อินเตอร์เนชั่นแนล · 19 ธ.ค. 2569
   - ใบแก้ไข 15 ธ.ค. (มาฮาดี อีแต): การันตี 90 → 100 · โต๊ะกลม 12 → 13 โต๊ะ ๆ ละ 8 → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261219_rongtai_adj";
  const ID = "q20261219_rongtai";
  const IMG = "img/20261219/";
  const HIT = ["ฝ่ายจัดเลี้ยง","ครัว / เบเกอรี่","F&B Office","บาร์","แม่บ้าน","Event","บัญชี"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 15 ธ.ค. — การันตี 90 → 100 · โต๊ะ 12 → 13", src:IMG+"rongtai-adj-1512.jpg"}];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.guarantee===100) return true;
    x.guarantee=100;
    (x.rev||[]).forEach(r=>{ if(r.qty===90) r.qty=100; });
    const G=s=>String(s).split("โต๊ะกลม 12 โต๊ะ ๆ ละ 8 ที่นั่ง · 90 ท่าน set up 100").join("โต๊ะกลม 13 โต๊ะ ๆ ละ 8 ที่นั่ง · 100 ท่าน set up 100 (ใบแก้ไข 15/12)")
                         .split("โต๊ะกลม 12 โต๊ะ ๆ ละ 8 ที่นั่ง").join("โต๊ะกลม 13 โต๊ะ ๆ ละ 8 ที่นั่ง (ใบแก้ไข 15/12 · เดิม 12)")
                         .split("** แจกัน 10 โต๊ะ แต่จัดโต๊ะ 12 โต๊ะ **").join("** แจกัน 10 โต๊ะ แต่จัดโต๊ะ 13 โต๊ะ (ใบแก้ไข) **");
    x.days.forEach(d=>{ d.set=G(d.set||""); d.note=G(d.note||""); });
    x.depts.forEach(d=>{ d.t=d.t.map(G); });
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("ครัว / เบเกอรี่","ใบแก้ไข 15/12: เพิ่มการันตีบุฟเฟ่ต์เป็น 100 ท่าน");
    add("Event","** ใบแก้ไข 15 ธ.ค.: การันตี 90 → 100 · โต๊ะ 13 × 8 = 104 ที่ · ยอดใหม่ 93,000 (850 × 100 + เปิดขวด 5,000 + คาราโอเกะ 3,000) · หักมัดจำ 25,350 คงเหลือ 67,650 · ใบแก้ไขไม่ระบุ set up (เดิม 100) · คูปองชมวิวยังเป็น 90 ใบ **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="15 ธ.ค. 2569 (ใบแก้ไข · เพิ่มการันตี)"; x.adj=x.adj||[];
    x.adj.push({ date:"15 ธ.ค. 2569", topic:"เพิ่มจำนวนการันตี + โต๊ะ", ver:nv, by:"มาฮาดี อีแต (Sales Executive)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["การันตี 90 ท่าน","โต๊ะกลม 12 โต๊ะ ๆ ละ 8 ที่นั่ง"], to:["การันตี 100 ท่าน","โต๊ะกลม 13 โต๊ะ ๆ ละ 8 ที่นั่ง"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261219_rongtai").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 1/12 Rongtai guarantee 100 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Rongtai adj failed:", e); }
  }, 3000);
})();

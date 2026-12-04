/* =============================================================
   One-time patch (Baiyoke Sky) — ใบ 3/12 บ.การ์ด แอสโซซิเอท · 4 ธ.ค. 2569
   - ใบแก้ไข 28 พ.ย. 2569 (ณัฐวุฒิ ชมภูบุตร): ราคา 800 → 900 · เวลารับประทานอาหาร 18.00 → 18.30 → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261204_guard_adj";
  const ID = "q20261204_guard";
  const IMG = "img/20261204/";
  const HIT = ["ครัว / เบเกอรี่","Event","บาร์","ฝ่ายจัดเลี้ยง"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 28 พ.ย. — ราคา 800 → 900 · อาหาร 18.00 → 18.30", src:IMG+"guard-adj-2811.jpg"}];
  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if(x.price===900) return true;
    x.price=900;
    (x.rev||[]).forEach(r=>{ if(r.price===800){ r.price=900; r.n+=" — ใบแก้ไข 28/11"; } });
    const T = s => String(s).split("18.00 บุฟเฟ่ต์เมนู A พร้อมเสิร์ฟ").join("18.30 บุฟเฟ่ต์เมนู A พร้อมเสิร์ฟ (เดิม 18.00)")
                            .split("18.00 น. อาหารบุฟเฟ่ต์พร้อมเสิร์ฟ").join("18.30 น. อาหารบุฟเฟ่ต์พร้อมเสิร์ฟ (ใบแก้ไข · เดิม 18.00)");
    x.days.forEach(d=>{ d.note=T(d.note||""); });
    x.depts.forEach(d=>{ d.t=d.t.map(T); });
    x.prog=[["12:00","ลูกค้าเข้า Set up (วงดนตรี / ซุ้ม)"],["18:00","เริ่มงาน"],["18:30","บุฟเฟ่ต์มื้อค่ำ เมนู A (ใบแก้ไข)"],["23:00","ปิดงาน"]];
    const ev=x.depts.find(z=>z.n==="Event");
    const n="** ใบแก้ไข 28 พ.ย.: ราคา 800 → 900 บาท/ท่าน · ยอดใหม่ 67,500 (900 × 60 + เบียร์ 8,500 + ซุ้ม 2,000 + ค่านำเข้า 3,000) · หักมัดจำ 18,450 คงเหลือ 49,050 · ใบเสนอราคา/คาดการณ์ยังเป็น 800 (61,500) **";
    if(ev && !ev.t.includes(n)) ev.t.push(n);
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="28 พ.ย. 2569 (ใบแก้ไข · ราคา + เวลาอาหาร)"; x.adj=x.adj||[];
    x.adj.push({ date:"28 พ.ย. 2569", topic:"เปลี่ยนแปลงรายละเอียด (ราคา + เวลารับประทานอาหาร)", ver:nv, by:"ณัฐวุฒิ ชมภูบุตร (Sales Manager)",
      cc:"Account / Banquet / ครัว 80 / Bakery / Fruit Court / Steward / F&B / ครัว 15",
      from:["ราคา 800 บาท/ท่าน","เวลารับประทานอาหาร 18.00 น."], to:["ราคา 900 บาท/ท่าน","เวลารับประทานอาหาร 18.30 น."] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261204_guard").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched BY 3/12 Guard → 900 / 18.30 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch patched BY 3/12 Guard → 900 / 18.30 (V2) failed:", e); }
  }, 3000);
})();

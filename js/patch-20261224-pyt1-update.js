/* =============================================================
   One-time patch (Queensland) — ใบ 19/12 แผนกเภสัชกรรม รพ.พญาไท 1 · 24 ธ.ค. 2569
   - UPDATE FUNCTION 17.12: Artwork "สุขสันต์วันขึ้นปีใหม่ และงานเกษียณพี่คุ้ง" · ธีมสีชมพู · เสิร์ฟ 18.30 → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261224_pyt1_update";
  const ID = "q20261224_pyt1";
  const IMG = "img/20261224/";
  const HIT = ["Artist / Backdrop / ป้าย","แม่บ้าน","ครัว / เบเกอรี่","Event"];
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 19/12 UPDATE 17.12 (Artwork + ธีมชมพู + เสิร์ฟ 18.30)", src:IMG+"pyt1-beo-1712.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"Artwork สุขสันต์วันขึ้นปีใหม่ และงานเกษียณพี่คุ้ง", src:IMG+"pyt1-artwork.jpg"}
  ];
  const ART = "Artwork ลูกค้า: โลโก้ PHYATHAI 1 HOSPITAL · \"สุขสันต์วันขึ้นปีใหม่ และงานเกษียณพี่คุ้ง\" · \"หมดเวลารับโทรศัพท์ ได้เวลากลับไปเที่ยว\" · Happy New Year / Happy Retirement";

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    if((x.adj||[]).some(a=>a.date==="17 ธ.ค. 2569")) return true;
    const R=s=>String(s).split("Backdrop: ** แจ้งตาม **").join("Backdrop (จอ LED + ซุ้มถ่ายรูป): "+ART)
      .split("ป้ายต้อนรับ: WELCOME ** แจ้งตาม **").join("ป้ายต้อนรับ: ยินดีต้อนรับ · Artwork เดียวกัน")
      .split("ปริ้น 2 ชุด / สี ** แจ้งตาม **").join("ปริ้น 2 ชุด / สีชมพู")
      .split("เวลา ** แจ้งตาม ** — บุฟเฟ่ต์เมนู A (ตามแนบ)").join("18.30 น. บุฟเฟ่ต์เมนู A พร้อมเสิร์ฟ (ตามแนบ · UPDATE 17.12)")
      .split("เวลาเสิร์ฟ ** แจ้งตาม ** (ใบเสนอราคา: ไลน์อาหาร 18.00–21.00)").join("เสิร์ฟ 18.30 น. (UPDATE 17.12 · ใบเสนอราคา: ไลน์อาหาร 18.00–21.00)")
      .split("Backdrop/ป้าย/ธีม/เวลาเสิร์ฟ แจ้งตาม").join("ที่จอดรถ VIP แจ้งตาม");
    x.days.forEach(d=>{ d.note=R(d.note||""); });
    x.depts.forEach(d=>{ d.t=d.t.map(R); if(d.n==="แม่บ้าน") d.who="คุณอังคณา / คุณโสภา · ธีมสีชมพู"; });
    const ev=x.depts.find(z=>z.n==="Event"); const n="งานนี้เป็นงานปีใหม่ + งานเกษียณ \"พี่คุ้ง\" (ตาม Artwork)";
    if(ev && !ev.t.includes(n)) ev.t.push(n);
    x.title="สุขสันต์วันขึ้นปีใหม่ และงานเกษียณพี่คุ้ง — แผนกเภสัชกรรม โรงพยาบาลพญาไท 1";
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="17 ธ.ค. 2569 (UPDATE FUNCTION)"; x.adj=x.adj||[];
    x.adj.push({ date:"17 ธ.ค. 2569", topic:"UPDATE FUNCTION — Artwork / ธีม / เวลาเสิร์ฟ", ver:nv, by:"PAPHAON (Sales)", cc:"Artist / PR / H/K / ครัว",
      from:["Backdrop / ป้าย ** แจ้งตาม **","ธีม ** แจ้งตาม **","เวลาเสิร์ฟ ** แจ้งตาม **"], to:["Artwork สุขสันต์วันขึ้นปีใหม่ และงานเกษียณพี่คุ้ง","ธีมสีชมพู","18.30 น. บุฟเฟ่ต์เมนู A"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261224_pyt1").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 19/12 Phyathai 1 artwork + 18.30 (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Phyathai 1 update failed:", e); }
  }, 3000);
})();

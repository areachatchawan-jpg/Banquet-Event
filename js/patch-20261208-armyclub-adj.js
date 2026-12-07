/* =============================================================
   One-time patch (Queensland) — ใบ 9/12 ชมรมพัฒนาสัมพันธ์ระดับผู้บริหารกองทัพบก · 8 ธ.ค. 2569
   - ใบแก้ไข 7 ธ.ค. (พรทิพย์): เพิ่มค่านำเข้าเครื่องดื่ม (ไวน์ 1 ลัง + เหล้า 1 ลัง) 1,000 · วงดนตรี 5 ชิ้น 5,000 → V2
   ============================================================= */
(function(){
  const MARK = "patch_20261208_armyclub_adj";
  const ID = "q20261208_armyclub";
  const IMG = "img/20261208/";
  const HIT = ["Event","บาร์","ช่าง / อุปกรณ์","ฝ่ายจัดเลี้ยง"];
  const PHOTOS = [{dept:"เอกสาร / อื่น ๆ", cap:"ใบแก้ไข 7 ธ.ค. — ค่านำเข้าเครื่องดื่ม 1,000 + วงดนตรี 5,000", src:IMG+"army-adj-0712.jpg"}];

  function patchFunc(){
    const i=FUNCS.findIndex(x=>x.id===ID);
    if(i<0) return false;
    const x=FUNCS[i];
    x.rev=x.rev||[];
    if(x.rev.some(r=>/ค่านำเข้าวงดนตรี/.test(r.n))) return true;
    x.rev.push({n:"ค่านำเข้าเครื่องดื่ม ไวน์ 1 ลัง + เหล้า 1 ลัง (ใบแก้ไข 7/12)", price:1000, qty:1, times:1});
    x.rev.push({n:"ค่านำเข้าวงดนตรี 5 ชิ้น (ใบแก้ไข 7/12)", price:5000, qty:1, times:1});
    const add=(n,s)=>{ const d=x.depts.find(z=>z.n===n); if(d && !d.t.includes(s)) d.t.push(s); };
    add("บาร์","ใบแก้ไข 7/12: ลูกค้านำเครื่องดื่มเข้า — ไวน์ 1 ลัง + เหล้า 1 ลัง (ค่านำเข้า 1,000) · เตรียมแก้ว/น้ำแข็ง");
    add("ช่าง / อุปกรณ์","ใบแก้ไข 7/12: ลูกค้านำวงดนตรี 5 ชิ้นเข้า (ค่านำเข้า 5,000) · เตรียมปลั๊ก/พื้นที่วง");
    add("ฝ่ายจัดเลี้ยง","ใบแก้ไข 7/12: กันพื้นที่วงดนตรี 5 ชิ้น");
    add("Event","** ใบแก้ไข 7 ธ.ค.: + ค่านำเข้าเครื่องดื่ม 1,000 + วงดนตรี 5,000 · ยอดใหม่ 66,000 · หักมัดจำ 15,000 คงเหลือ 51,000 · ใบแก้ไขเขียนห้องไดมอนด์โดม 1 แต่ BEO = Diamond Dome 2 **");
    const old=x.ver||1, nv=old+1;
    x.ver=nv; x.updAt="7 ธ.ค. 2569 (ใบแก้ไข · เพิ่มค่านำเข้า)"; x.adj=x.adj||[];
    x.adj.push({ date:"7 ธ.ค. 2569", topic:"เพิ่มค่านำเข้า", ver:nv, by:"พรทิพย์ สถาพร (Asst. Manager Event)", cc:"Account / Banquet / Fruit Court / Steward / F&B",
      from:["ไม่มีค่านำเข้า"], to:["ค่านำเข้าเครื่องดื่ม ไวน์ 1 ลัง + เหล้า 1 ลัง 1,000 บาท","ค่านำเข้าวงดนตรี 5 ชิ้น 5,000 บาท"] });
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
    const imp=await sb.from(T_SET).select("id").eq("id","import_20261208_armyclub").maybeSingle();
    if(imp.error && imp.error.code!=="PGRST116") throw imp.error;
    if(!imp.data) return false;
    const ok=patchFunc();
    await autoSync();
    if(lastDbError) return false;
    const now=new Date().toISOString();
    const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:ok?[ID]:[] }, updated_at:now });
    if(error) throw error;
    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] patched QL 9/12 Army club corkage (V2)");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] patch Army club adj failed:", e); }
  }, 3000);
})();

/* =============================================================
   One-time import (Baiyoke Sky)
   - ใบ 2/12 Thai Talent — 2026 WMTC World Mathematics Team Championship · Dinner & Meeting
     2–3 ธ.ค. 2569 · Rainbow Hall 17 / Sky Room 17 (มังสวิรัติ) / Kontent Space 19 / Bangkok Sky 78
     (UPDATE FUNCTION 27/11 — พิมพ์ปี 2025)
   ============================================================= */
(function(){
  const MARK = "import_20261202_wmtc";
  const IMG = "img/20261202/";
  const D2 = "บุฟเฟ่ต์ค่ำ Thai Talent (2 ธ.ค. 69 · Rainbow Hall)";
  const V2 = "Vegetarian & Jain (2 ธ.ค. 69 · Sky Room)";
  const D3 = "บุฟเฟ่ต์ค่ำ Thai Talent (3 ธ.ค. 69 · Rainbow Hall)";
  const V3 = "Vegetarian & Jain (3 ธ.ค. 69 · Sky Room)";
  const LN = "บุฟเฟ่ต์กลางวัน Bangkok Sky ชั้น 76/78";
  const SB = "Salad Bar: เทาส์ซันไอแลนด์ · ซีซ่าร์ · ซอสหวาน · อิตาเลี่ยน · น้ำมันมะกอก · บัลซามิก";
  const MENUS_NEW = {
    [D2]:[{g:"รายการอาหารงานประชุม Thai Talent — Dinner 2 ธ.ค. 2569 (450 คน · Up Date 25/11/69)", fixed:[
      "ขนมปัง-เนย: ฮาร์ดโรล · ซอฟท์โรล · ครัวซองต์ · เบรดสไลด์ · เนย",
      "ของทอด: สะเต๊ะไก่ · ปอเปี๊ยะทอด · ทอดมันกุ้ง · หอยจ๊อไก่ · ไก่ทอดซอสบาร์บีคิว · เฟรนช์ฟรายส์",
      "ซุป: ซุปไก่ (หอมใหญ่ + มันฝรั่ง) · ซุปครีมเห็ด",
      "สลัดคลุก: สลัดมักกะโรนีไส้กรอกไก่ · สลัดมันฝรั่งไข่ต้ม + มันหวาน", SB,
      "ซุ้มญี่ปุ่น: โซบะเย็น และ ซูชิ",
      "พิซซ่า: หน้าไส้กรอกไก่ · หน้าเห็ดรวม · สปาเก็ตตี้ คาโบนาร่าแฮมไก่ / ซอสมะเขือเทศไก่บด · ขนมปังกระเทียม",
      "ผัดมักกะโรนี · มันเทศเหลืองผัดเนย · สปาเก็ตตี้ + สตูว์ไก่ (จัดแบบข้าวหน้าล้น)",
      "อาหารหลัก (ตักเสิร์ฟ): สตูว์ไก่ + มันฝรั่งบด · Fish & Chips · บะหมี่ไก่ตุ๋น · ข้าวผัดอเมริกัน",
      "ผัดหมี่ฮกเกี้ยนกุ้ง · ก๋วยเตี๋ยวชาบูเนื้อโคขุนน้ำตก",
      "ของหวาน: เค้กต่าง ๆ · ไอศกรีม · ผลไม้ตามฤดูกาล",
      "เครื่องดื่ม: Soft drink ช่วงอาหารค่ำ · น้ำดื่ม · กาแฟ + ช็อกโกแลต + ชา แบบ Pot"
    ]}],
    [V2]:[{g:"Station Vegetarian & Jain Food — 2 ธ.ค. 2569 (60 ท่าน) · Sky Room 17", fixed:[
      "Indian Vegetarian: Butter paneer (แกงเนยชีส) · Chilli aloo (มันฝรั่งราดพริก) · Rajmah masala (ตุ๋นถั่วแดง) · Basmati rice · Naan · พิซซ่าหน้าเห็ด + ผัก · สปาเก็ตตี้ซอสมะเขือเทศ · ซุปฟักทอง · เฟรนช์ฟรายส์",
      "Indian Jain Food: Paneer capsicum (แกงชีสปานีย์พริกหวาน) · Gobi manchurian · Dal tadka (ซุปถั่วทอด) · Tomato rice · Paratha"
    ]}],
    [D3]:[{g:"รายการอาหารงานประชุม Thai Talent — Dinner 3 ธ.ค. 2569 (500 คน)", fixed:[
      "ขนมปัง-เนย: ฮาร์ดโรล · ซอฟท์โรล · ครัวซองต์ · เบรดสไลด์ · เนย",
      "ของทอด: สะเต๊ะไก่ · หอยจ๊อไก่ · ปอเปี๊ยะทอด · ทอดมันกุ้ง · ไก่ทอดแบบ KFC · เฟรนช์ฟรายส์",
      "ซุป: ซุปครีมข้าวโพด · ซุปเห็ดทรัฟเฟิล",
      "สลัดคลุก: สลัดผลไม้ (ลูกเกด + แฮมไก่) · สลัดมักกะโรนีไส้กรอกไก่", SB,
      "ซุ้มญี่ปุ่น: ยากิโซบะ และ ซูชิ",
      "พิซซ่า: ฮาวายเอี้ยน · หน้าเห็ดรวม · สปาเก็ตตี้ คาโบนาร่าแฮมไก่ / ซอสมะเขือเทศไก่บด · ผัดมักกะโรนี · มันเทศทอดทั้งเปลือก",
      "อาหารหลัก (ตักเสิร์ฟ): มักกะโรนีกาแตง + ไก่อบ · ข้าวผัดอเมริกัน · มักกะโรนีกาแตง + ปลาชุบแป้งทอดซอสมะนาว · สตูว์ไก่สไตล์จีน + มันฝรั่งบด",
      "ผัดหมี่ฮกเกี้ยนกุ้ง · ก๋วยเตี๋ยวชาบูเนื้อโคขุนน้ำตก",
      "ของหวาน: เค้กต่าง ๆ · ไอศกรีม · ผลไม้ตามฤดูกาล",
      "เครื่องดื่ม: Soft drink ช่วงอาหารค่ำ · น้ำดื่ม · กาแฟ + ช็อกโกแลต + ชา แบบ Pot"
    ]}],
    [V3]:[{g:"Station Vegetarian & Jain Food — 3 ธ.ค. 2569 (60 ท่าน) · Sky Room 17", fixed:[
      "Indian Vegetarian: Kadhai paneer (ชีสปานีย์ผัดพริกหวาน) · Gobi 65 · Dal makhani (ถั่วดำครีมซุป) · Tomato pulao · Naan · พิซซ่าหน้าเห็ด + ผัก · สปาเก็ตตี้ซอสมะเขือเทศ · ซุปมะเขือเทศ · เฟรนช์ฟรายส์",
      "Indian Jain Food: Mattar paneer · Gobi patta pakora · Chana masala · Kaju pulao (ข้าวเมล็ดมะม่วงหิมพานต์) · Paratha"
    ]}]
  };
  const EV = {
    id:"q20261202_wmtc", hotel:"BY", no:"2/12", doc:"Final", status:"ยืนยันแล้ว", kind:"ประชุมสัมมนา",
    title:"2026 WMTC World Mathematics Team Championship — Thai Talent (Dinner & Meeting)",
    company:"Thai Talent (Thai Talent Training)", contact:"คุณครูแก๊ก", phone:"098-7899394", email:"",
    onsite:"", diet:"Vegetarian / Indian Jain 30–72 ท่าน (Sky Room)", ver:1, miles:{}, created:"2026-11-27", updAt:"27 พ.ย. 2569 (UPDATE FUNCTION)",
    taxId:"", address:"",
    unit:"ท่าน", guarantee:458, setup:470, style:"Buffet", mode:"meal", price:450,
    days:[
      {d:"2026-12-02", time:"17.00 – 21.00 น.", room:"Rainbow Hall", set:"ชั้น 17 · Buffet Dinner 370 ท่าน set up 380 · โต๊ะ 47 โต๊ะ ๆ ละ 10 ที่ · ไลน์อาหารที่ Foyer", menu:D2, note:"17.00 น. บุฟเฟ่ต์ค่ำ (อาหารบุฟเฟ่ต์ทั่วไป) · เปิดเพลงระหว่างรับประทาน"},
      {d:"2026-12-02", time:"17.00 – 21.00 น.", room:"Sky Room ชั้น 17", set:"Buffet Dinner (Vegetarian) 30 ท่าน set up 40 · โต๊ะ 8 โต๊ะ ๆ ละ 10 ที่ · 20.00 Coach meeting", menu:V2, note:"17.00 น. อาหาร Vegetarian / Jain · 20.00–21.00 ใช้เป็นห้อง Coach meeting (LCD Projector + ไมค์ลอย 3)"},
      {d:"2026-12-03", time:"09.00 – 15.00 น.", room:"Kontent Space ชั้น 19", set:"Classroom 160 ท่าน set up 170 · โต๊ะวิทยากร 2 ที่ · โซฟา + โพเดียมข้างเวที", menu:"ไม่มีอาหาร", note:"อบรม — เตรียมความพร้อมก่อนแข่งขัน 2026 WMTC รอบ Final · 15.00 อาหารว่าง (ใส่ถุง): ซอสเซสโรล (แป้งพาย) · ขนมปังเนยสด"},
      {d:"2026-12-03", time:"12.00 – 13.00 น.", room:"Bangkok Sky ชั้น 76/78", set:"Buffet Lunch 160 ท่าน set up 170", menu:LN, note:"12.00 น. เมนูอาหารมื้อกลางวันชั้น 76/78"},
      {d:"2026-12-03", time:"17.00 – 21.00 น.", room:"Rainbow Hall", set:"ชั้น 17 · Buffet Dinner 458 ท่าน set up 470 · โต๊ะ 47 โต๊ะ ๆ ละ 10 ที่", menu:D3, note:"17.00 น. บุฟเฟ่ต์ค่ำ (อาหารบุฟเฟ่ต์ทั่วไป)"},
      {d:"2026-12-03", time:"17.00 – 21.00 น.", room:"Sky Room ชั้น 17", set:"Buffet Dinner (Vegetarian) 72 ท่าน set up 80 · โต๊ะ 8 โต๊ะ ๆ ละ 10 ที่", menu:V3, note:"17.00 น. อาหาร Vegetarian / Jain"}
    ],
    rev:[{n:"2 ธ.ค. Buffet Dinner (Rainbow Hall 17FL)", price:450, qty:370, times:1},
         {n:"2 ธ.ค. Buffet Dinner (Sky Room 17FL · Vegetarian)", price:450, qty:30, times:1},
         {n:"3 ธ.ค. Buffet Lunch (Bangkok Sky 78FL)", price:450, qty:160, times:1},
         {n:"3 ธ.ค. อาหารว่างบ่าย", price:100, qty:160, times:1},
         {n:"3 ธ.ค. Buffet Dinner (Rainbow Hall 17FL)", price:450, qty:458, times:1},
         {n:"3 ธ.ค. Buffet Dinner (Sky Room 17FL · Vegetarian)", price:450, qty:72, times:1}],
    dep:{amt:0, when:"ชำระเป็นเงินสด หรือบัตรเครดิต ณ วันงาน"}, pays:[],
    prog:[["2/12 17:00","บุฟเฟ่ต์ค่ำ Rainbow Hall + Vegetarian Sky Room"],["2/12 20:00","Coach meeting (Sky Room)"],
          ["3/12 09:00","อบรม Kontent Space ชั้น 19"],["3/12 12:00","กลางวัน Bangkok Sky ชั้น 78"],["3/12 15:00","อาหารว่าง (ใส่ถุง)"],["3/12 17:00","บุฟเฟ่ต์ค่ำ Rainbow Hall + Vegetarian Sky Room"]],
    depts:[
      {n:"Artist / Backdrop / ป้าย", who:"คุณธิดารัตน์ · ผู้รับผิดชอบ คุณอภิศักดิ์", t:[
        "Stand Poster ที่ Lobby / ลิฟต์ลานจอด / หน้าห้องจัดงาน",
        "ซุ้มถ่ายภาพ: โลโก้เจ็ดเหลี่ยม + โลโก้ 2026 WMTC · 2026 WMTC WORLD MATHEMATICS TEAM CHAMPIONSHIP · AT BAIYOKE SKY HOTEL · ติดที่บล็อกไม้ขนาด 6×3 เมตร",
        "ป้าย WELCOME: 2026 WMTC · December 2–3, 2026 Time: 17.00–20.00 hrs. · Dinner at Rainbow Hall, 17th Floor and Sky room, 17th Floor (Vegetarian) · Baiyoke Sky Hotel",
        "ป้ายต้อนรับ (อบรม 3 ธ.ค.): โลโก้ Thai Talent Training · เตรียมความพร้อมก่อนแข่งขัน 2026 WMTC รอบ Final · วันพฤหัสบดีที่ 3 ธ.ค. 2569 เวลา 09.00–15.00 น.",
        "Remark: จัดทำป้ายบอกทาง แบบแยกวัน",
        "** ป้ายอบรมเขียน \"ห้องคอนเทนท์ สเปซ ชั้น 17\" — Kontent Space อยู่ชั้น 19 **"]},
      {n:"F&B Office", who:"", t:["จัดเตรียมป้ายเมนูอาหาร ** ตามไฟล์แนบ ** (แยก 2 ธ.ค. / 3 ธ.ค. + Vegetarian & Jain)"]},
      {n:"ฝ่ายจัดเลี้ยง", who:"คุณวิรัตน์", t:[
        "— Rainbow Hall ชั้น 17 วันที่ 2–3 ธ.ค. (Buffet Dinner) —","โต๊ะรับประทานอาหาร 47 โต๊ะ ๆ ละ 10 ที่นั่ง","ไลน์อาหารที่ Foyer · เครื่องแสกนบัตรจอดรถ",
        "— Sky Room ชั้น 17 วันที่ 2–3 ธ.ค. (Vegetarian food) —","โต๊ะรับประทานอาหาร 8 โต๊ะ ๆ ละ 10 ที่นั่ง · ไลน์อาหารในห้อง","2 ธ.ค. 20.00 น. ใช้เป็นห้องประชุม Coach meeting",
        "— Kontent Space ชั้น 19 วันที่ 3 ธ.ค. (อบรม) —","โต๊ะ Classroom 170 ที่นั่ง · โต๊ะวิทยากรบนเวที 2 ที่ · โต๊ะลงทะเบียนในห้อง · โซฟาและโพเดียมข้างเวที"]},
      {n:"บาร์", who:"คุณชายยูดี", t:["น้ำดื่มแบบขวด","Soft drink ช่วงอาหารมื้อค่ำ","เครื่องกดกาแฟ + ช็อกโกแลต และชา แบบ Pot"]},
      {n:"ช่าง / อุปกรณ์", who:"คุณกรกฎ 089-0770436", t:[
        "Rainbow Hall + Sky Room: เปิดเพลงระหว่างลูกค้ารับประทานอาหารค่ำ · ช่าง Stand by",
        "Sky Room Coach meeting (20.00–21.00): LCD Projector + Screen + Notebook · ไมค์ลอย 3 ตัว",
        "Kontent Space 3 ธ.ค. (อบรม): LED Screen + Notebook · ไมค์ลอย 3 ตัว · ช่าง Stand by"]},
      {n:"ครัว / เบเกอรี่", who:"เชฟสมบัติ / เชฟสัญชาติ · อาหารว่าง คุณเอกสันต์ · บุฟเฟ่ต์ คุณรวีวรรณ / คุณผุสดี", t:[
        "2 ธ.ค. 17.00 น. Rainbow Hall บุฟเฟ่ต์ค่ำทั่วไป (เมนูตามไฟล์ 450 คน) · Sky Room Vegetarian / Jain (เมนูตามไฟล์ 60 ท่าน)",
        "3 ธ.ค. 12.00 น. บุฟเฟ่ต์กลางวัน (เมนูห้องอาหารชั้น 76/78)",
        "3 ธ.ค. 15.00 น. อาหารว่าง (ใส่ถุง): ซอสเซสโรล (แป้งพาย) · ขนมปังเนยสด",
        "3 ธ.ค. 17.00 น. Rainbow Hall บุฟเฟ่ต์ค่ำ (เมนูตามไฟล์ 500 คน) · Sky Room Vegetarian / Jain",
        "** เมนูระบุ 450 คน (2/12) และ 500 คน (3/12) · Vegetarian 60 ท่าน — BEO การันตี 370+30 / 458+72 **"]},
      {n:"แม่บ้าน", who:"คุณอัญชลี / คุณวิชิต", t:["Rainbow Hall + Sky Room: Stand Flower บนเวที 1 คู่ · แจกันดอกไม้โต๊ะอาหาร 47 + 8 โต๊ะ","Kontent Space 3 ธ.ค.: Stand Flower 1 คู่ · ดอกไม้โต๊ะลงทะเบียน โต๊ะวิทยากร และโพเดียม"]},
      {n:"รปภ. / ที่จอดรถ", who:"คุณนิพนธ์", t:["รปภ. เดินตรวจภายในงาน และบริเวณหน้างาน","ที่จอดรถชั้น 6, 7 ผู้ร่วมงาน ตั้งป้าย \"2026 WMTC\"","ที่จอดรถชั้น 1 ออแกไนซ์ 2 คัน วันที่ 2–7 ธ.ค. 2569 ทะเบียน 3300 และ 9504","ที่จอดรถบัสชั้น 1 ทะเบียน ** แจ้งตาม **"]},
      {n:"Event", who:"คุณพรทิพย์ · Event in charge คุณจิรวรรณ / คุณวิระดา", t:[
        "ดูแลความเรียบร้อยภายในงาน",
        "ยอดรวม 506,500 บาท (2 ธ.ค. 180,000 · 3 ธ.ค. 326,500) · ชำระเงินสด / บัตรเครดิต ณ วันงาน",
        "** BEO พิมพ์ปี 2025 หลายจุด (หัว UPDATE FUNCTION + ตารางวันที่) · ใบคาดการณ์หัวชื่อ บ.การ์ด แอสโซซิเอท (คัดลอกผิด) **"]}
    ],
    sales:"NUTTAWUT", event:"PORNTIP", approve:"WARA / NOPPADON", seed:"", adj:[]
  };
  const PHOTOS = [
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 2/12 หน้า 1 (UPDATE FUNCTION 27/11)", src:IMG+"wmtc-beo-1.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"ใบ BEO 2/12 หน้า 2 (ช่าง / ครัว / รปภ.)", src:IMG+"wmtc-beo-2.jpg"},
    {dept:"เอกสาร / อื่น ๆ", cap:"คาดการณ์รายได้ 506,500 (หัวชื่อบริษัทพิมพ์ผิด)", src:IMG+"wmtc-revenue.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โลโก้ 2026 WMTC Bangkok, Thailand", src:IMG+"wmtc-logo.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โลโก้เจ็ดเหลี่ยม", src:IMG+"wmtc-heptagon.jpg"},
    {dept:"Artist / Backdrop / ป้าย", cap:"โลโก้ Thai Talent Training", src:IMG+"wmtc-thaitalent-logo.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู Dinner 2 ธ.ค. หน้า 1 (450 คน)", src:IMG+"wmtc-menu0212-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู Dinner 2 ธ.ค. หน้า 2 + Vegetarian", src:IMG+"wmtc-menu0212-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู 2 ธ.ค. หน้า 3 — Indian Jain", src:IMG+"wmtc-menu0212-3.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู Dinner 3 ธ.ค. หน้า 1 (500 คน)", src:IMG+"wmtc-menu0312-1.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู Dinner 3 ธ.ค. หน้า 2 + Vegetarian", src:IMG+"wmtc-menu0312-2.jpg"},
    {dept:"ครัว / เบเกอรี่", cap:"เมนู 3 ธ.ค. หน้า 3 — Indian Jain", src:IMG+"wmtc-menu0312-3.jpg"}
  ];

  function ensureMenus(){
    let added=false;
    for(const [k,v] of Object.entries(MENUS_NEW)) if(!MENUS[k]){ MENUS[k]=v; added=true; }
    if(added && typeof rebuildMenuOrder==="function") rebuildMenuOrder();
  }

  async function run(){
    if(!dbOn || !sb || !dbReady || syncBusy) return false;
    const m=await sb.from(T_SET).select("id").eq("id",MARK).maybeSingle();
    if(m.error && m.error.code!=="PGRST116") throw m.error;
    ensureMenus();
    if(m.data) return true;

    syncBusy=true;
    try{
      const now=new Date().toISOString();
      if(!FUNCS.some(y=>y.id===EV.id)){
        state[EV.id]={ menu:EV.days.map(d=>initSel(d.menu)), done:new Set(), menuOverrides:{},
                       photos:PHOTOS.map((p,i)=>({...p, id:EV.id+"_i"+i})) };
        const payload={ f:EV, st:packState(EV.id) };
        const {error}=await sb.from(T_FUNC).upsert({ id:EV.id, data:payload, updated_at:now });
        if(error){ delete state[EV.id]; throw error; }
        FUNCS.push(EV);
        lastHash[EV.id]=snapFunc(EV);
        FUNCS.sort((a,b)=> a.days[0].d===b.days[0].d ? (a.no<b.no?-1:1) : (a.days[0].d<b.days[0].d?-1:1));
      }
      const {error}=await sb.from(T_SET).upsert({ id:MARK, data:{ at:now, ids:[EV.id] }, updated_at:now });
      if(error) throw error;
    } finally { syncBusy=false; }

    try{ renderList(); renderHero(false); renderRev(); if(cur){ renderBEO(); renderPhotos(); renderSend(); } }catch(e){}
    console.info("[Banquet-Event] imported BY 2/12 Thai Talent WMTC");
    return true;
  }

  let tries=0;
  const t=setInterval(async ()=>{
    if(++tries>150){ clearInterval(t); return; }
    try{ if(await run()) clearInterval(t); }
    catch(e){ console.error("[Banquet-Event] import WMTC failed:", e); }
  }, 2500);
})();

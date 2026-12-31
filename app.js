'use strict';
/* เป๋าน้อย – แอปรายรับรายจ่าย เก็บข้อมูลในเครื่อง (localStorage) */

const CATS = {
  out: [
    {id:'food',  name:'อาหาร/เครื่องดื่ม', emo:'🍜', color:'#ffbf9b', kw:['ข้าว','กาแฟ','อาหาร','กิน','ชา','น้ำ','หมูกระทะ','ชาบู','ส้มตำ','ก๋วยเตี๋ยว','ขนม','เบอร์เกอร์','ไก่','ร้านอาหาร','มื้อ','กาแฟ','บุฟเฟ่','cafe','coffee','grab food','lineman','โรตี','ไอติม']},
    {id:'travel',name:'เดินทาง',           emo:'🚌', color:'#8ec9ff', kw:['รถ','แท็กซี่','วิน','bts','mrt','เติมน้ำมัน','น้ำมัน','ค่าทาง','ทางด่วน','grab','bolt','เครื่องบิน','ตั๋ว','จอดรถ','มอไซค์','รถไฟ']},
    {id:'shop',  name:'ช้อปปิ้ง',          emo:'🛍️', color:'#c6b3ff', kw:['เสื้อ','กางเกง','รองเท้า','shopee','lazada','ซื้อของ','ของใช้','กระเป๋า','เครื่องสำอาง','ช้อป','ห้าง']},
    {id:'home',  name:'บ้าน/ค่าน้ำไฟ',     emo:'🏠', color:'#ffe28a', kw:['ค่าเช่า','ค่าน้ำ','ค่าไฟ','อินเทอร์เน็ต','เน็ต','คอนโด','หอ','ค่าส่วนกลาง','แก๊ส']},
    {id:'bill',  name:'บิล/สมาชิก',        emo:'📱', color:'#9ee3d0', kw:['ค่าโทรศัพท์','netflix','youtube','spotify','สมาชิก','รายเดือน','บิล','ประกัน','ค่างวด','บัตรเครดิต','ผ่อน']},
    {id:'health',name:'สุขภาพ',            emo:'💊', color:'#ff9fb5', kw:['ยา','หมอ','โรงพยาบาล','ฟัน','คลินิก','ฟิตเนส','ออกกำลัง','วิตามิน']},
    {id:'fun',   name:'บันเทิง',           emo:'🎮', color:'#ffb3e6', kw:['หนัง','เกม','คอนเสิร์ต','เที่ยว','ปาร์ตี้','เหล้า','เบียร์','ท่องเที่ยว','โรงแรม','ที่พัก']},
    {id:'edu',   name:'เรียน/พัฒนาตัวเอง', emo:'📚', kw:['หนังสือ','คอร์ส','เรียน','ค่าเทอม','อบรม'], color:'#b8e986'},
    {id:'other', name:'อื่นๆ',             emo:'✨', color:'#d0c4cc', kw:[]},
  ],
  in: [
    {id:'salary',name:'เงินเดือน',  emo:'💼', color:'#7fd8b5', kw:['เงินเดือน','salary','โบนัส']},
    {id:'side',  name:'งานเสริม',   emo:'🧑‍💻', color:'#8ec9ff', kw:['ฟรีแลนซ์','งานเสริม','ขายของ','ค่าจ้าง','รายได้','ขาย']},
    {id:'gift',  name:'ของขวัญ/ให้', emo:'🎁', color:'#ffbf9b', kw:['ให้','แม่ให้','พ่อให้','ของขวัญ','อั่งเปา','รางวัล']},
    {id:'invest',name:'ลงทุน',      emo:'📈', color:'#c6b3ff', kw:['ปันผล','ดอกเบี้ย','กำไร']},
    {id:'inother',name:'รับอื่นๆ',  emo:'💰', color:'#ffe28a', kw:['รับ','โอนเข้า','คืนเงิน','ได้เงิน']},
  ],
};
const ICO = {
  mic: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  cam: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>'
};
const customCats = () => db.cats || [];
const hiddenCats = () => db.hiddenCats || [];
const allCats = () => [...CATS.out.map(c=>({...c,type:'out'})), ...CATS.in.map(c=>({...c,type:'in'})), ...customCats()];
const activeCats = type => allCats().filter(c => c.type===type && !hiddenCats().includes(c.id));
const kwOf = c => c.kw || [c.name.toLowerCase()];
const catOf = id => allCats().find(c => c.id === id) || CATS.out[CATS.out.length-1];
const CAT_EMOJIS = ['🧋','🍰','🐶','🐱','💐','💄','👗','☕','🎵','📷','🏋️','🚗','✈️','👶','🎁','💊','💻','💸','💖','⭐'];
const CAT_COLORS = ['#ffb3c7','#b5e5cf','#c9b8ff','#9fd3ff','#ffd98a','#ffc4a3','#a8e6e2','#e2c2ff'];
const WALLET_TYPES = {cash:'💵 เงินสด', bank:'🏦 ธนาคาร', card:'💳 บัตร', other:'👛 อื่นๆ'};
const MONTHS = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const DAYS = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];

/* ---------- ข้อมูล ---------- */
const KEY = 'jodngoen-v1';
let db = load();
function load(){
  try{ const d = JSON.parse(localStorage.getItem(KEY)); if(d && d.wallets) return d; }catch{}
  return {
    wallets:[{id:'w1',name:'เงินสด',type:'cash',init:0},{id:'w2',name:'บัญชีธนาคาร',type:'bank',init:0}],
    tx:[], budgets:{},
  };
}
function save(){ localStorage.setItem(KEY, JSON.stringify(db)); }
const uid = () => Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-3);

/* ---------- ตัวช่วย ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => Number(n).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmt0 = n => Number(n).toLocaleString('th-TH',{maximumFractionDigits:0});
const pad = n => String(n).padStart(2,'0');
const todayStr = () => { const d=new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
let cur = new Date(); cur.setDate(1);
const monthKey = (d=cur) => `${d.getFullYear()}-${pad(d.getMonth()+1)}`;
const inMonth = () => db.tx.filter(t => t.date.startsWith(monthKey()));
const sum = (arr, type) => arr.filter(t => t.type===type).reduce((a,t)=>a+t.amount,0);
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast.id); toast.id=setTimeout(()=>t.classList.remove('show'),2600); }
function walletBalance(w){ return w.init + db.tx.filter(t=>t.wallet===w.id).reduce((a,t)=>a+(t.type==='in'?t.amount:-t.amount),0); }
function dateLabel(s){ const [y,m,d]=s.split('-').map(Number); const dt=new Date(y,m-1,d); return `${DAYS[dt.getDay()]} ${d} ${MONTHS[m-1]}`; }

/* ---------- แยกประโยค -> รายการ ---------- */
function parseText(text){
  const raw = text.trim();
  const t = raw.toLowerCase();
  // ตัวเลขไทย -> อารบิก
  const norm = t.replace(/[๐-๙]/g, c => '๐๑๒๓๔๕๖๗๘๙'.indexOf(c));
  const nums = [...norm.matchAll(/\d[\d,]*(?:\.\d+)?/g)].map(m => parseFloat(m[0].replace(/,/g,'')));
  let amount = nums.length ? nums[nums.length-1] : 0;
  if(/พัน(?!\d)/.test(norm) && !nums.length) amount = 1000;
  let type = 'out';
  if(activeCats('in').some(c => kwOf(c).some(k => t.includes(k))) && !/ซื้อ|จ่าย/.test(t)) type = 'in';
  let cat = null;
  for(const c of activeCats(type)) if(kwOf(c).some(k => k && t.includes(k))){ cat = c.id; break; }
  if(!cat) cat = type==='in' ? 'inother' : 'other';
  const note = raw.replace(/\d[\d,]*(?:\.\d+)?/g,'').replace(/บาท|฿/g,'').replace(/\s+/g,' ').trim();
  return {type, amount, cat, note};
}

/* ---------- ธีมสี ---------- */
const THEMES = [
  {id:'pink', name:'พีชชมพู', emo:'🌸', c:'linear-gradient(135deg,#ffb3cf,#ffd7a8)', bar:'#ffe3ee'},
  {id:'mint', name:'มินต์', emo:'🍃', c:'linear-gradient(135deg,#a8e8c9,#d8f3a8)', bar:'#d9f5e8'},
  {id:'lavender', name:'ลาเวนเดอร์', emo:'💜', c:'linear-gradient(135deg,#cdbcff,#ffc9e6)', bar:'#ece4ff'},
  {id:'sky', name:'ฟ้าครีม', emo:'☁️', c:'linear-gradient(135deg,#a9d6ff,#fff0b8)', bar:'#dcedff'},
  {id:'cocoa', name:'โกโก้มืด', emo:'🌙', c:'linear-gradient(135deg,#4a3d52,#ff9ec4)', bar:'#241d28'},
];
function applyTheme(id){
  if(!THEMES.some(t=>t.id===id)) id='pink';
  if(id==='pink') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme=id;
  localStorage.setItem('paonoi-theme', id==='pink' ? '' : id);
  const m = document.querySelector('meta[name=theme-color]'); if(m) m.content = THEMES.find(t=>t.id===id).bar;
}
const curTheme = () => document.documentElement.dataset.theme || 'pink';
applyTheme(curTheme());

/* ---------- วาดหน้า ---------- */
let tab = 'home';
function render(){
  $('#monthLabel').textContent = `${MONTHS[cur.getMonth()]} ${cur.getFullYear()+543}`;
  document.querySelectorAll('.tabs [data-tab]').forEach(b => {
    const on = b.dataset.tab===tab; b.classList.toggle('on',on); b.toggleAttribute('aria-current',on);
  });
  $('#view').innerHTML = ({home:vHome,list:vList,budget:vBudget,chart:vChart,wallet:vWallet,settings:vSettings})[tab]();
}

function itemHTML(t){
  const c = catOf(t.cat), w = db.wallets.find(w=>w.id===t.wallet);
  return `<button class="item" data-edit="${t.id}">
    <span class="emo" style="background:${c.color}55">${c.emo}</span>
    <span class="t"><b>${esc(t.note || c.name)}</b><small>${esc(c.name)} · ${esc(w?w.name:'-')}</small></span>
    <span class="amt ${t.type}">${t.type==='in'?'+':'−'}${fmt(t.amount)}</span></button>`;
}
const emptyHTML = '<div class="empty"><span>🐣</span>ยังไม่มีรายการ<br>กดปุ่ม ＋ หรือพิมพ์จดด้านบนได้เลย</div>';

function vHome(){
  const m = inMonth(), inc = sum(m,'in'), exp = sum(m,'out');
  const total = db.wallets.reduce((a,w)=>a+walletBalance(w),0);
  const recent = [...m].sort((a,b)=> b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0,6);
  return `
  <section class="card hero">
    <small>ยอดเงินรวมทุกกระเป๋า</small>
    <div class="big">฿${fmt(total)}</div>
    <div class="pair">
      <div class="pill"><small>รายรับเดือนนี้</small><b class="in">+${fmt(inc)}</b></div>
      <div class="pill"><small>รายจ่ายเดือนนี้</small><b class="out">−${fmt(exp)}</b></div>
    </div>
  </section>
  <section class="card">
    <h3>✍️ จดเร็ว</h3>
    <form class="quick" id="quickForm">
      <input id="quickInput" placeholder="เช่น กาแฟ 65" aria-label="พิมพ์จดรายการ" autocomplete="off">
      <button type="button" class="icon-btn" id="micBtn" aria-label="พูดเพื่อจด">${ICO.mic}</button>
      <button type="button" class="icon-btn" id="slipBtn" aria-label="ถ่ายรูปหรืออัปโหลดสลิป">${ICO.cam}</button>
    </form>
    <p class="hint" id="quickHint">กด Enter เพื่อตรวจและบันทึก · 🎤 พูดภาษาไทย · 📷 อ่านยอดจากสลิป</p>
  </section>
  <section class="card"><h3>รายการล่าสุด</h3>${recent.length ? recent.map(itemHTML).join('') : emptyHTML}</section>`;
}

function vList(){
  const m = [...inMonth()].sort((a,b)=> b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if(!m.length) return `<section class="card">${emptyHTML}</section>`;
  let html='', last='';
  for(const t of m){
    if(t.date!==last){ html += `<div class="day">${dateLabel(t.date)}</div>`; last=t.date; }
    html += itemHTML(t);
  }
  return `<section class="card">${html}</section>`;
}

function spentByCat(){
  const map = {}; inMonth().filter(t=>t.type==='out').forEach(t => map[t.cat]=(map[t.cat]||0)+t.amount);
  return map;
}

function vBudget(){
  const spent = spentByCat();
  const rows = activeCats('out').map(c => {
    const b = db.budgets[c.id] || 0, s = spent[c.id] || 0;
    const pct = b ? Math.min(100, s/b*100) : 0;
    const cls = !b ? '' : s>b ? 'over' : s/b>=.8 ? 'warn' : '';
    const status = !b ? 'แตะเพื่อตั้งงบ' : s>b ? `เกินงบ ${fmt(s-b)}` : s/b>=.8 ? `ใกล้เต็มงบ! เหลือ ${fmt(b-s)}` : `เหลือ ${fmt(b-s)}`;
    return `<button class="brow" data-budget="${c.id}">
      <div class="h"><span>${c.emo} ${esc(c.name)}</span><span>${fmt0(s)}${b?` / ${fmt0(b)}`:''}</span></div>
      <div class="bar"><i class="${cls}" style="width:${pct}%"></i></div><small>${status}</small></button>`;
  }).join('');
  const tb = Object.values(db.budgets).reduce((a,b)=>a+b,0), ts = Object.keys(db.budgets).reduce((a,k)=>a+(db.budgets[k]?(spent[k]||0):0),0);
  return `<section class="card"><h3>🎯 งบประมาณรายเดือน</h3>
    ${tb?`<p class="hint" style="margin:-4px 0 8px">รวมที่ตั้งงบ ${fmt0(tb)} · ใช้ไปแล้ว ${fmt0(ts)}</p>`:'<p class="hint" style="margin:-4px 0 8px">แตะหมวดเพื่อกำหนดงบ งบใช้กับทุกเดือน</p>'}
    ${rows}</section>`;
}

function vChart(){
  const spent = spentByCat(), entries = Object.entries(spent).sort((a,b)=>b[1]-a[1]);
  const total = entries.reduce((a,[,v])=>a+v,0);
  let donut = '<div class="empty"><span>📊</span>ยังไม่มีรายจ่ายในเดือนนี้</div>';
  if(total){
    let acc=0; const stops = entries.map(([id,v])=>{ const s=acc/total*100; acc+=v; return `${catOf(id).color} ${s}% ${acc/total*100}%`; });
    donut = `<div class="donut-wrap"><div class="donut" style="background:conic-gradient(${stops.join(',')})" role="img" aria-label="สัดส่วนรายจ่ายตามหมวดหมู่"><div><span>รวม</span><b>${fmt0(total)}</b></div></div>
    <ul class="legend">${entries.map(([id,v])=>`<li><i style="background:${catOf(id).color}"></i>${catOf(id).emo} ${esc(catOf(id).name)}<span>${(v/total*100).toFixed(0)}%</span></li>`).join('')}</ul></div>`;
  }
  const days = new Date(cur.getFullYear(), cur.getMonth()+1, 0).getDate();
  const per = Array(days).fill(0);
  inMonth().filter(t=>t.type==='out').forEach(t => per[+t.date.slice(8)-1]+=t.amount);
  const max = Math.max(...per,1);
  const bars = `<div class="bars" role="img" aria-label="รายจ่ายรายวัน">${per.map((v,i)=>`<div style="height:${v/max*100}%" title="วันที่ ${i+1}: ${fmt(v)}"></div>`).join('')}</div>
    <div class="axis"><span>1</span><span>${Math.ceil(days/2)}</span><span>${days}</span></div>`;
  const m = inMonth(), avg = total/days;
  return `<section class="card"><h3>สัดส่วนรายจ่ายตามหมวด</h3>${donut}</section>
  <section class="card"><h3>รายจ่ายรายวัน</h3>${bars}<p class="hint">เฉลี่ยวันละ ฿${fmt(avg)} · รายรับ ฿${fmt(sum(m,'in'))} · คงเหลือสุทธิ ฿${fmt(sum(m,'in')-sum(m,'out'))}</p></section>`;
}

function vWallet(){
  const total = db.wallets.reduce((a,w)=>a+walletBalance(w),0);
  const rows = db.wallets.map(w=>`<button class="item" data-wallet="${w.id}">
    <span class="emo" style="background:var(--pink-soft)">${WALLET_TYPES[w.type].split(' ')[0]}</span>
    <span class="t"><b>${esc(w.name)}</b><small>${WALLET_TYPES[w.type].split(' ')[1]}</small></span>
    <span class="amt">฿${fmt(walletBalance(w))}</span></button>`).join('');
  return `<section class="card hero"><small>ยอดรวมทั้งหมด</small><div class="big">฿${fmt(total)}</div></section>
  <section class="card"><h3>👛 กระเป๋าเงิน</h3>${rows}
    <div class="set-btns" style="margin-top:12px"><button id="addWallet">＋ เพิ่มกระเป๋า</button></div></section>`;
}

function vSettings(){
  const chips = type => activeCats(type).map(c=>`<button class="chip" data-cat="${c.id}">${c.emo} ${esc(c.name)}</button>`).join('');
  return `<section class="card"><h3>🎨 ธีมสี</h3><div class="theme-grid">${THEMES.map(t=>`<button data-theme="${t.id}" aria-pressed="${curTheme()===t.id}"><i style="background:${t.c}"></i>${t.emo} ${t.name}</button>`).join('')}</div></section>
  <section class="card"><h3>🏷️ จัดการหมวดหมู่</h3>
    <p class="hint" style="margin:-4px 0 8px">แตะชื่อหมวดเพื่อดูรายละเอียดหรือลบ</p>
    <div class="day" style="margin-top:4px">หมวดรายจ่าย</div><div class="chips">${chips('out')}</div>
    <div class="day">หมวดรายรับ</div><div class="chips">${chips('in')}</div>
    <div class="set-btns" style="margin-top:12px"><button id="addCat">＋ เพิ่มหมวดใหม่</button></div></section>
  <section class="card"><h3>📲 ติดตั้งแอป</h3>
    ${isStandalone() ? '<p>✅ ติดตั้งและเปิดใช้งานจากหน้าจอหลักแล้ว</p>' : '<div class="set-btns"><button id="installBtn">📲 เพิ่มไปหน้าจอหลัก</button></div>'}</section>
  <section class="card"><h3>💾 สำรองข้อมูล</h3>
    <p class="hint" style="margin:-4px 0 10px">ข้อมูลเก็บอยู่ในเครื่องนี้เท่านั้น แนะนำให้สำรองเป็นไฟล์เป็นระยะ</p>
    <div class="set-btns"><button id="backupBtn">⬇️ สำรองข้อมูลเป็นไฟล์</button><button id="restoreBtn">⬆️ กู้คืนจากไฟล์</button><button id="csvBtn">📄 ส่งออกเป็น CSV (เปิดใน Excel)</button></div></section>`;
}

/* ---------- ฟอร์มรายการ ---------- */
const txDlg = $('#txDialog'), txForm = $('#txForm');
function fillCatSelect(type, sel){
  const list = activeCats(type); if(sel && !list.some(c=>c.id===sel)) list.push(catOf(sel));
  txForm.cat.innerHTML = list.map(c=>`<option value="${c.id}">${c.emo} ${esc(c.name)}</option>`).join('');
  if(sel) txForm.cat.value = sel;
}
function openTx(t={}){
  const editing = !!t.id;
  $('#txTitle').textContent = editing ? 'แก้ไขรายการ' : 'เพิ่มรายการ';
  $('#txDelete').hidden = !editing;
  txForm.dataset.id = t.id || '';
  txForm.type.value = t.type || 'out';
  fillCatSelect(txForm.type.value, t.cat);
  txForm.wallet.innerHTML = db.wallets.map(w=>`<option value="${w.id}">${esc(w.name)}</option>`).join('');
  txForm.wallet.value = t.wallet || db.wallets[0].id;
  txForm.amount.value = t.amount || '';
  txForm.date.value = t.date || (monthKey()===monthKey(new Date()) ? todayStr() : `${monthKey()}-01`);
  txForm.note.value = t.note || '';
  txDlg.showModal();
  txForm.amount.focus();
}
txForm.addEventListener('change', e => { if(e.target.name==='type') fillCatSelect(txForm.type.value); });
txForm.addEventListener('submit', () => {
  const rec = {
    id: txForm.dataset.id || uid(), type: txForm.type.value, amount: parseFloat(txForm.amount.value)||0,
    cat: txForm.cat.value, wallet: txForm.wallet.value, date: txForm.date.value, note: txForm.note.value.trim(),
  };
  if(!rec.amount) return;
  const i = db.tx.findIndex(t=>t.id===rec.id);
  if(i>=0) db.tx[i]=rec; else db.tx.push(rec);
  save();
  const [y,m] = rec.date.split('-').map(Number); cur = new Date(y,m-1,1);
  render(); toast('บันทึกแล้ว ✓');
});
$('#txCancel').onclick = () => txDlg.close();
$('#txDelete').onclick = () => {
  if(!confirm('ลบรายการนี้ใช่ไหม?')) return;
  db.tx = db.tx.filter(t=>t.id!==txForm.dataset.id); save(); txDlg.close(); render(); toast('ลบแล้ว');
};
txDlg.addEventListener('click', e => { if(e.target===txDlg) txDlg.close(); });

/* ---------- ฟอร์มย่อย (งบ / กระเป๋า) ---------- */
const miniDlg = $('#miniDialog'), miniForm = $('#miniForm');
let miniSave = null, miniDel = null, miniMsg = 'ยืนยันการลบ?';
function openMini(title, fields, onSave, onDelete, msg){
  miniMsg = msg || 'ยืนยันการลบ?';
  $('#miniTitle').textContent = title; $('#miniFields').innerHTML = fields;
  miniSave = onSave; miniDel = onDelete; $('#miniDelete').hidden = !onDelete; miniForm.querySelector('.primary').hidden = !onSave;
  miniDlg.showModal(); const f = miniForm.querySelector('input'); f && f.focus();
}
miniForm.addEventListener('submit', () => { miniSave && miniSave(new FormData(miniForm)); save(); render(); toast('บันทึกแล้ว ✓'); });
$('#miniCancel').onclick = () => miniDlg.close();
$('#miniDelete').onclick = () => { if(confirm(miniMsg)){ miniDel(); save(); miniDlg.close(); render(); } };
miniDlg.addEventListener('click', e => { if(e.target===miniDlg) miniDlg.close(); });

const PROTECTED = ['other','inother'];
function deleteCat(id){
  const c = catOf(id), fb = c.type==='in' ? 'inother' : 'other';
  db.tx.forEach(t => { if(t.cat===id) t.cat = fb; });
  delete db.budgets[id];
  if(customCats().some(x=>x.id===id)) db.cats = db.cats.filter(x=>x.id!==id);
  else (db.hiddenCats ||= []).push(id);
}
const delCatFn = id => PROTECTED.includes(id) || activeCats(catOf(id).type).length<=2 ? null : () => deleteCat(id);
function editBudget(id){
  const c = catOf(id);
  openMini(`งบ ${c.emo} ${c.name}`,
    `<label class="f">งบต่อเดือน (บาท) — ใส่ 0 เพื่อยกเลิกงบ<input name="b" type="number" inputmode="decimal" min="0" value="${db.budgets[id]||''}" placeholder="เช่น 3000"></label>`,
    fd => { const v = parseFloat(fd.get('b'))||0; if(v>0) db.budgets[id]=v; else delete db.budgets[id]; });
}
function editCat(id){
  const c = catOf(id), del = delCatFn(id), fb = c.type==='in' ? 'รับอื่นๆ' : 'อื่นๆ';
  openMini(`${c.emo} ${c.name}`,
    `<p>หมวด${c.type==='in'?'รายรับ':'รายจ่าย'}</p><p class="hint">${del ? `ถ้าลบหมวดนี้ รายการเก่าในหมวดนี้จะย้ายไปหมวด “${fb}” และงบของหมวดนี้จะหายไป` : 'หมวดนี้ลบไม่ได้ (เป็นหมวดหลัก หรือเหลือหมวดน้อยเกินไป)'}</p>`,
    null, del, `ลบหมวด “${c.name}” ใช่ไหม? รายการเก่าจะย้ายไปหมวด “${fb}”`);
}
function addCat(){
  openMini('เพิ่มหมวดใหม่',
    `<label class="f">ชื่อหมวด<input name="name" required maxlength="20" placeholder="เช่น ลูกสุนัข"></label>
     <label class="f">ประเภท<select name="type"><option value="out">รายจ่าย</option><option value="in">รายรับ</option></select></label>
     <label class="f">อิโมจิ<select name="emo">${CAT_EMOJIS.map(e=>`<option>${e}</option>`).join('')}</select></label>`,
    fd => {
      const color = CAT_COLORS[customCats().length % CAT_COLORS.length];
      (db.cats ||= []).push({id:'c'+uid(), name:fd.get('name').trim()||'หมวดใหม่', type:fd.get('type'), emo:fd.get('emo'), color, custom:true});
    });
}
function editWallet(id){
  const w = db.wallets.find(w=>w.id===id) || {name:'',type:'bank',init:0};
  openMini(id ? 'แก้ไขกระเป๋า' : 'เพิ่มกระเป๋า',
    `<label class="f">ชื่อกระเป๋า<input name="name" required maxlength="24" value="${esc(w.name)}" placeholder="เช่น กสิกร"></label>
     <label class="f">ประเภท<select name="type">${Object.entries(WALLET_TYPES).map(([k,v])=>`<option value="${k}" ${k===w.type?'selected':''}>${v}</option>`).join('')}</select></label>
     <label class="f">ยอดเริ่มต้น (บาท)<input name="init" type="number" inputmode="decimal" step="0.01" value="${w.init||0}"></label>`,
    fd => {
      const rec = {id: id||uid(), name: fd.get('name').trim()||'กระเป๋า', type: fd.get('type'), init: parseFloat(fd.get('init'))||0};
      const i = db.wallets.findIndex(x=>x.id===rec.id); if(i>=0) db.wallets[i]=rec; else db.wallets.push(rec);
    },
    id && db.wallets.length>1 ? () => {
      const other = db.wallets.find(x=>x.id!==id).id;
      db.tx.forEach(t=>{ if(t.wallet===id) t.wallet=other; });
      db.wallets = db.wallets.filter(x=>x.id!==id);
    } : null);
}

/* ---------- สำรอง/กู้คืน ---------- */
function download(name, text, type){
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text],{type})); a.download = name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
}
function backup(){ download(`jodngoen-backup-${todayStr()}.json`, JSON.stringify(db,null,2), 'application/json'); toast('สำรองข้อมูลแล้ว'); }
function exportCsv(){
  const rows = [['วันที่','ประเภท','หมวด','จำนวน','กระเป๋า','โน้ต']];
  [...db.tx].sort((a,b)=>a.date.localeCompare(b.date)).forEach(t => rows.push([t.date, t.type==='in'?'รายรับ':'รายจ่าย', catOf(t.cat).name, t.amount, (db.wallets.find(w=>w.id===t.wallet)||{}).name||'', t.note]));
  const csv = '\ufeff' + rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  download(`jodngoen-${todayStr()}.csv`, csv, 'text/csv');
}
$('#restoreFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value=''; if(!f) return;
  try{
    const d = JSON.parse(await f.text());
    if(!Array.isArray(d.wallets) || !Array.isArray(d.tx)) throw 0;
    if(!confirm(`กู้คืนข้อมูล ${d.tx.length} รายการ? ข้อมูลปัจจุบันจะถูกแทนที่`)) return;
    db = {wallets:d.wallets, tx:d.tx, budgets:d.budgets||{}, cats:d.cats||[], hiddenCats:d.hiddenCats||[]}; save(); render(); toast('กู้คืนข้อมูลแล้ว ✓');
  }catch{ toast('ไฟล์ไม่ถูกต้อง'); }
});

/* ---------- พูดเพื่อจด ---------- */
function startVoice(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ toast('เบราว์เซอร์นี้ไม่รองรับการพูด ลองใช้ Chrome/Safari'); return; }
  const btn = $('#micBtn'), r = new SR(); r.lang='th-TH'; r.interimResults=false; r.maxAlternatives=1;
  btn.classList.add('rec'); toast('🎤 กำลังฟัง… พูดได้เลย เช่น "กาแฟ 65 บาท"');
  r.onresult = e => { const text = e.results[0][0].transcript; $('#quickInput').value = text; openFromText(text); };
  r.onerror = e => toast(e.error==='not-allowed' ? 'ยังไม่อนุญาตให้ใช้ไมค์' : 'ฟังไม่ชัด ลองใหม่อีกครั้ง');
  r.onend = () => btn.classList.remove('rec');
  try{ r.start(); }catch{ btn.classList.remove('rec'); }
}
function openFromText(text){
  if(!text.trim()) return;
  const p = parseText(text);
  openTx({type:p.type, amount:p.amount||'', cat:p.cat, note:p.note});
  const q = $('#quickInput'); if(q) q.value='';
}

/* ---------- สลิป (OCR ในเบราว์เซอร์ด้วย Tesseract.js) ---------- */
let tessLoading;
function loadTesseract(){
  if(window.Tesseract) return Promise.resolve();
  return tessLoading ||= new Promise((res,rej)=>{
    const s = document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    s.onload=res; s.onerror=()=>{ tessLoading=null; rej(new Error('load')); }; document.head.appendChild(s);
  });
}
function parseSlip(text){
  const t = text.replace(/[๐-๙]/g, c => '๐๑๒๓๔๕๖๗๘๙'.indexOf(c)).replace(/,/g,'');
  let amount = 0;
  const lab = t.match(/(?:จำนวน(?:เงิน)?|amount|ยอด(?:เงิน)?|total)[^\d]{0,12}(\d+(?:\.\d{1,2})?)/i);
  if(lab) amount = parseFloat(lab[1]);
  if(!amount){
    const decs = [...t.matchAll(/(\d+\.\d{2})(?!\d)/g)].map(m=>parseFloat(m[1])).filter(v=>v>0 && v<10000000);
    if(decs.length) amount = Math.max(...decs.filter(v=>v<1e6).length? decs.filter(v=>v<1e6):decs);
  }
  let date = '';
  const th = t.match(/(\d{1,2})\s*(ม\.?ค\.?|ก\.?พ\.?|มี\.?ค\.?|เม\.?ย\.?|พ\.?ค\.?|มิ\.?ย\.?|ก\.?ค\.?|ส\.?ค\.?|ก\.?ย\.?|ต\.?ค\.?|พ\.?ย\.?|ธ\.?ค\.?)\s*(\d{2,4})/);
  const abbr = ['ม.ค','ก.พ','มี.ค','เม.ย','พ.ค','มิ.ย','ก.ค','ส.ค','ก.ย','ต.ค','พ.ย','ธ.ค'];
  if(th){
    const key = th[2].replace(/\./g,''); const mi = abbr.findIndex(a=>a.replace(/\./g,'')===key);
    let y = +th[3]; if(y<100) y += 2500; if(y>2400) y -= 543;
    if(mi>=0) date = `${y}-${pad(mi+1)}-${pad(+th[1])}`;
  }
  if(!date){
    const n = t.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    if(n){ let y=+n[3]; if(y<100) y+=2500; if(y>2400) y-=543; if(+n[2]<=12) date=`${y}-${pad(+n[2])}-${pad(+n[1])}`; }
  }
  return {amount, date};
}
async function readSlip(file){
  const btn = $('#slipBtn'); btn.innerHTML='<span class="spin">⏳</span>';
  toast('กำลังอ่านสลิป… (ครั้งแรกอาจนาน ต้องใช้อินเทอร์เน็ต)');
  try{
    await loadTesseract();
    const {data} = await Tesseract.recognize(file, 'tha+eng');
    const p = parseSlip(data.text);
    openTx({type:'out', amount:p.amount||'', cat:'other', date:p.date||undefined, note:'สลิป'});
    toast(p.amount ? 'อ่านยอดแล้ว กรุณาตรวจก่อนบันทึก' : 'อ่านยอดไม่ได้ กรุณากรอกเอง');
  }catch{
    toast('อ่านสลิปไม่สำเร็จ (ตรวจอินเทอร์เน็ต) กรอกเองได้เลย');
    openTx({type:'out', note:'สลิป'});
  }finally{ const b=$('#slipBtn'); if(b) b.innerHTML=ICO.cam; }
}
$('#slipFile').addEventListener('change', e => { const f=e.target.files[0]; e.target.value=''; if(f) readSlip(f); });
$('#slipCam').addEventListener('change', e => { const f=e.target.files[0]; e.target.value=''; if(f) readSlip(f); });

/* ---------- ติดตั้งแอป ---------- */
let deferredInstall = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('appinstalled', () => { deferredInstall = null; toast('ติดตั้งแล้ว 🎉'); render(); });
async function installApp(){
  if(isStandalone()){ toast('ติดตั้งแล้ว ✅'); return; }
  if(deferredInstall){ deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  openMini('📲 เพิ่มไปหน้าจอหลัก', ios
    ? '<ol class="steps"><li>เปิดหน้านี้ใน <b>Safari</b></li><li>กดปุ่ม <b>แชร์</b> (สี่เหลี่ยมมีลูกศรชี้ขึ้น)</li><li>เลื่อนแล้วกด <b>เพิ่มไปยังหน้าจอโฮม</b></li><li>กด <b>เพิ่ม</b></li></ol>'
    : '<ol class="steps"><li>เปิดหน้านี้ใน <b>Chrome</b></li><li>กดเมนู <b>⋮</b> มุมขวาบน</li><li>กด <b>ติดตั้งแอป</b> หรือ <b>เพิ่มลงในหน้าจอหลัก</b></li></ol><p class="hint">ถ้าเคยติดตั้งแล้ว ให้เปิดจากไอคอนบนหน้าจอได้เลย</p>', null, null);
}

/* ---------- อีเวนต์ ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if(!t) return;
  if(t.dataset.theme){ applyTheme(t.dataset.theme); render(); toast('เปลี่ยนธีมแล้ว ✨'); }
  else if(t.dataset.tab){ tab=t.dataset.tab; render(); scrollTo(0,0); }
  else if(t.dataset.edit) openTx(db.tx.find(x=>x.id===t.dataset.edit));
  else if(t.dataset.budget) editBudget(t.dataset.budget);
  else if(t.dataset.incat) editCat(t.dataset.incat);
  else if(t.dataset.cat) editCat(t.dataset.cat);
  else if(t.id==='addCat') addCat();
  else if(t.dataset.wallet) editWallet(t.dataset.wallet);
  else if(t.id==='addWallet') editWallet(null);
  else if(t.id==='micBtn') startVoice();
  else if(t.id==='slipBtn') openMini('📷 เลือกรูปสลิป', '<div class="set-btns"><button type="button" data-slip="cam">📸 ถ่ายรูปด้วยกล้อง</button><button type="button" data-slip="gallery">🖼️ เลือกจากรูปในเครื่อง</button></div>', null, null);
  else if(t.dataset.slip){ miniDlg.close(); $(t.dataset.slip==='cam' ? '#slipCam' : '#slipFile').click(); }
  else if(t.id==='installBtn') installApp();
  else if(t.id==='backupBtn') backup();
  else if(t.id==='restoreBtn') $('#restoreFile').click();
  else if(t.id==='csvBtn') exportCsv();
});
document.addEventListener('submit', e => { if(e.target.id==='quickForm'){ e.preventDefault(); openFromText($('#quickInput').value); } });
$('#fab').onclick = () => openTx();
$('#prevMonth').onclick = () => { cur = new Date(cur.getFullYear(), cur.getMonth()-1, 1); render(); };
$('#nextMonth').onclick = () => { cur = new Date(cur.getFullYear(), cur.getMonth()+1, 1); render(); };

render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});






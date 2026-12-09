const $ = (s) => document.querySelector(s);
const money = n => new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB',maximumFractionDigits:0}).format(n);
let products = [
 {id:1,name:'โน้ตบุ๊ก TianBook Air',category:'คอมพิวเตอร์',price:22900,symbol:'▱',tag:'แนะนำ',desc:'โน้ตบุ๊กดีไซน์บางเบา เหมาะสำหรับการเรียน งานเอกสาร และการใช้งานประจำวัน',spec:['หน้าจอ 14 นิ้ว','หน่วยความจำ 16 GB (ตัวอย่าง)','SSD 512 GB (ตัวอย่าง)']},
 {id:2,name:'TianBook Pro',category:'คอมพิวเตอร์',price:35900,symbol:'▰',tag:'ประสิทธิภาพสูง',desc:'คอมพิวเตอร์พกพาสำหรับงานหลายประเภทและการทำงานที่ต้องการประสิทธิภาพ',spec:['หน้าจอ 15.6 นิ้ว','หน่วยความจำ 16 GB (ตัวอย่าง)','SSD 1 TB (ตัวอย่าง)']},
 {id:3,name:'หูฟังไร้สาย TL Sound',category:'อุปกรณ์เสริม',price:1890,symbol:'◖◗',tag:'ยอดนิยม',desc:'หูฟังไร้สายสำหรับฟังเพลง ประชุมออนไลน์ และความบันเทิงในชีวิตประจำวัน',spec:['เชื่อมต่อ Bluetooth (ตัวอย่าง)','ไมโครโฟนในตัว','กล่องชาร์จพกพา']},
 {id:4,name:'เมาส์ไร้สาย TL Move',category:'อุปกรณ์เสริม',price:590,symbol:'◉',tag:'คุ้มค่า',desc:'เมาส์ไร้สายรูปทรงเรียบง่าย ใช้งานสะดวก เหมาะกับโต๊ะทำงานทุกสไตล์',spec:['เชื่อมต่อไร้สาย','ออกแบบตามหลักสรีรศาสตร์','รองรับการใช้งานทั่วไป']},
 {id:5,name:'ชุดซอฟต์แวร์ Tian Office',category:'ดิจิทัล',price:1290,symbol:'✧',tag:'ดิจิทัล',desc:'ชุดเครื่องมือดิจิทัลสำหรับจัดการเอกสาร ตารางงาน และการนำเสนอ',spec:['เครื่องมือเอกสาร','เครื่องมือตารางข้อมูล','เครื่องมือนำเสนอ']},
 {id:6,name:'บริการให้คำปรึกษา IT',category:'ดิจิทัล',price:800,symbol:'⌘',tag:'บริการ',desc:'บริการให้คำแนะนำเบื้องต้นในการเลือกอุปกรณ์และวางแผนการใช้งานเทคโนโลยี',spec:['ปรึกษาการเลือกอุปกรณ์','แนะนำการใช้งาน','นัดหมายล่วงหน้า']}
];
let cart = JSON.parse(localStorage.getItem('tl_cart') || '[]');
let currentUser = null, authMode = 'login';
const overlay = $('#overlay'), drawer = $('#cartDrawer'), toast = $('#toast');
let toastTimer;
function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function openLayer(el){overlay.classList.remove('hidden');el.classList.remove('hidden');document.body.style.overflow='hidden'}
function closeLayers(){overlay.classList.add('hidden');[drawer,$('#productModal'),$('#authModal'),$('#memberModal')].forEach(x=>x.classList.add('hidden'));document.body.style.overflow=''}
overlay.addEventListener('click',closeLayers);
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeLayers));
function renderProducts(category='ทั้งหมด'){
 const list=category==='ทั้งหมด'?products:products.filter(p=>p.category===category);
 $('#productGrid').innerHTML=list.map(p=>`<article class="product-card"><button class="product-art" data-detail="${p.id}" style="width:100%;border:0;cursor:pointer"><span class="tag">${p.tag}</span><span class="symbol">${p.symbol}</span></button><div class="product-info"><small>${p.category.toUpperCase()}</small><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="btn" data-add="${p.id}">เพิ่มลงตะกร้า +</button></div></div></article>`).join('');
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.category)});
$('#productGrid').addEventListener('click',e=>{const add=e.target.closest('[data-add]'),detail=e.target.closest('[data-detail]');if(add){addToCart(+add.dataset.add);return}if(detail)showProduct(+detail.dataset.detail)});
function showProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$('#productDetail').innerHTML=`<div class="detail-grid"><div class="detail-art">${p.symbol}</div><div class="detail-copy"><span class="eyebrow">${p.category.toUpperCase()}</span><h2>${p.name}</h2><p>${p.desc}</p><ul>${p.spec.map(s=>`<li>${s}</li>`).join('')}</ul><strong class="price">${money(p.price)}</strong><button class="btn full" id="detailAdd">เพิ่มลงตะกร้า</button><p class="tiny muted">* รายการและราคาเป็นข้อมูลตัวอย่างสำหรับพัฒนาเว็บไซต์</p></div></div>`;openLayer($('#productModal'));$('#detailAdd').addEventListener('click',()=>{addToCart(id);closeLayers()})}
function saveCart(){localStorage.setItem('tl_cart',JSON.stringify(cart));renderCart()}\nwindow.addEventListener('tl-cart-cleared',()=>{cart=[];saveCart()});
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();notify('เพิ่มสินค้าลงตะกร้าแล้ว')}
function renderCart(){const count=cart.reduce((n,x)=>n+x.qty,0),total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);$('#cartCount').textContent=count;$('#cartTotal').textContent=money(total);$('#cartItems').innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-line"><div class="cart-thumb">${p.symbol}</div><div><h4>${p.name}</h4><small>${money(p.price)} / ชิ้น</small><div class="qty"><button data-qty="-1" data-id="${p.id}">−</button><span>${x.qty}</span><button data-qty="1" data-id="${p.id}">+</button></div></div><button class="remove" data-remove="${p.id}">ลบ</button></div>`}).join(''):'<p class="muted" style="text-align:center;padding:45px 10px">ยังไม่มีสินค้าในตะกร้า<br>เลือกสินค้าที่คุณสนใจได้เลย</p>'}
$('#cartItems').addEventListener('click',e=>{const q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]');if(q){const x=cart.find(a=>a.id===+q.dataset.id);x.qty+=+q.dataset.qty;if(x.qty<=0)cart=cart.filter(a=>a.id!==x.id);saveCart()}if(r){cart=cart.filter(a=>a.id!==+r.dataset.remove);saveCart()}});
$('#cartBtn').addEventListener('click',()=>{renderCart();openLayer(drawer)});
$('#checkoutBtn').addEventListener('click',()=>notify(currentUser?'ระบบชำระเงินจะเปิดใช้งานเมื่อเชื่อมต่อผู้ให้บริการชำระเงิน':'กรุณาเข้าสู่ระบบก่อนดำเนินการสั่งซื้อ'));

function setAuthMode(mode){authMode=mode;const reg=mode==='register';$('#authTitle').textContent=reg?'สมัครสมาชิก':'เข้าสู่ระบบ';$('#authSubtitle').textContent=reg?'สร้างบัญชีเพื่อรับประสบการณ์จาก TIANLONG':'เข้าสู่ระบบเพื่อจัดการบัญชีสมาชิก';$('#nameField').classList.toggle('hidden',!reg);$('#fullName').required=reg;$('#password').autocomplete=reg?'new-password':'current-password';$('#authSubmit').textContent=reg?'สร้างบัญชี':'เข้าสู่ระบบ';$('#authSwitch').innerHTML=reg?'มีบัญชีแล้ว? <button type="button" id="switchAuth">เข้าสู่ระบบ</button>':'ยังไม่มีบัญชี? <button type="button" id="switchAuth">สมัครสมาชิก</button>';$('#authError').textContent='';}
function openAuth(mode){setAuthMode(mode);$('#authForm').reset();openLayer($('#authModal'))}
$('#loginBtn').addEventListener('click',()=>openAuth('login'));$('#registerBtn').addEventListener('click',()=>openAuth('register'));
$('#authSwitch').addEventListener('click',e=>{if(e.target.id==='switchAuth')openAuth(authMode==='login'?'register':'login')});
$('#authForm').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));$('#authSubmit').disabled=true;$('#authError').textContent='';
 try{const endpoint=authMode==='register'?'/api/register':'/api/login';const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const body=await res.json();if(!res.ok)throw new Error(body.error||'เกิดข้อผิดพลาด');currentUser=body.user;updateMemberUI();closeLayers();notify(authMode==='register'?'สมัครสมาชิกสำเร็จ':'เข้าสู่ระบบสำเร็จ')}catch(err){$('#authError').textContent=err.message==='Failed to fetch'?'ยังไม่ได้เปิดเซิร์ฟเวอร์ระบบสมาชิก กรุณาทำตาม README':err.message}finally{$('#authSubmit').disabled=false}});
async function loadSession(){try{const r=await fetch('/api/me');if(r.ok){const d=await r.json();currentUser=d.user||null}}catch{}updateMemberUI()}
function updateMemberUI(){window.currentUser=currentUser;const b=$('#memberBtn');if(currentUser){$('#loginBtn').classList.add('hidden');$('#registerBtn').classList.add('hidden');b.textContent=`สวัสดี ${currentUser.name}`;b.classList.remove('hidden')}else{$('#loginBtn').classList.remove('hidden');$('#registerBtn').classList.remove('hidden');b.classList.add('hidden')}}
$('#memberBtn').addEventListener('click',()=>{if(!currentUser)return;$('#memberProfile').innerHTML=`<strong>${escapeHTML(currentUser.name)}</strong><span>${escapeHTML(currentUser.email)}</span><p class="tiny muted">สมาชิก TIANLONG TECHNOLOGY</p>`;openLayer($('#memberModal'))});
$('#logoutBtn').addEventListener('click',async()=>{try{await fetch('/api/logout',{method:'POST'})}catch{}currentUser=null;updateMemberUI();closeLayers();notify('ออกจากระบบแล้ว')});
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#menuBtn').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));$('#mainNav').addEventListener('click',e=>{if(e.target.closest('a'))$('#mainNav').classList.remove('open')});
$('#year').textContent=new Date().getFullYear();renderProducts();renderCart();loadSession();
fetch('/api/products').then(r=>r.ok?r.json():Promise.reject()).then(({products:rows})=>{products=rows.map(p=>({...p,symbol:({1:'▱',2:'▰',3:'◖◗',4:'◉',5:'✧',6:'⌘'})[p.id]||'◇',tag:p.stock<=5?'ใกล้หมด':'พร้อมจำหน่าย',desc:p.description,spec:[]}));renderProducts();renderCart()}).catch(()=>{});

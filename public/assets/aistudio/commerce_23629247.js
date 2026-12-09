(()=>{
const $=s=>document.querySelector(s), money=n=>new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB',maximumFractionDigits:0}).format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const originalUpdate=window.updateMemberUI;
async function api(url,opts={}){const r=await fetch(url,{...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'เกิดข้อผิดพลาด');return d}
function show(el){$('#overlay').classList.remove('hidden');el.classList.remove('hidden');document.body.style.overflow='hidden'}
function close(){['#checkoutModal','#ordersModal','#noticeModal'].forEach(s=>$(s).classList.add('hidden'));if(['#cartDrawer','#productModal','#authModal','#memberModal'].every(s=>$(s).classList.contains('hidden'))){$('#overlay').classList.add('hidden');document.body.style.overflow=''}}
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>setTimeout(close,0)));
$('#overlay').addEventListener('click',()=>setTimeout(close,0));
function syncAccount(){const u=window.currentUser||null;['#ordersBtn','#noticeBtn'].forEach(s=>$(s).classList.toggle('hidden',!u));$('#adminLink').classList.toggle('hidden',!u||u.role!=='admin')}
const oldLoad=window.loadSession;
const timer=setInterval(()=>{if(window.currentUser!==undefined){syncAccount();clearInterval(timer)}},200);
const oldMeFetch=window.fetch;
window.addEventListener('focus',syncAccount);
document.addEventListener('click',e=>{if(e.target.closest('#memberBtn'))setTimeout(syncAccount,50)});
$('#checkoutBtn').addEventListener('click',()=>{
 if(!window.currentUser){$('#loginBtn').click();return}
 if(!JSON.parse(localStorage.getItem('tl_cart')||'[]').length){notify('กรุณาเลือกสินค้าก่อน');return}
 $('#checkoutError').textContent='';show($('#checkoutModal'));
});
$('#checkoutForm').addEventListener('submit',async e=>{
 e.preventDefault();const f=Object.fromEntries(new FormData(e.currentTarget));const items=JSON.parse(localStorage.getItem('tl_cart')||'[]');
 $('#placeOrderBtn').disabled=true;$('#checkoutError').textContent='';
 try{const d=await api('/api/orders',{method:'POST',body:JSON.stringify({...f,items})});localStorage.setItem('tl_cart','[]');window.dispatchEvent(new Event('tl-cart-cleared'));$('#cartItems').innerHTML='<p class="muted">ตะกร้าว่างแล้ว</p>';$('#cartCount').textContent='0';$('#cartTotal').textContent=money(0);close();notify(`สร้างคำสั่งซื้อ #${d.order.id} แล้ว`);e.currentTarget.reset();openOrders();}
 catch(err){$('#checkoutError').textContent=err.message}
 finally{$('#placeOrderBtn').disabled=false}
});
async function openOrders(){try{const {orders}=await api('/api/orders');$('#ordersList').innerHTML=orders.length?orders.map(o=>`<article class="admin-card"><div class="row-between"><b>คำสั่งซื้อ #${o.id}</b><span class="status-pill">${esc(o.status)}</span></div><p>${new Date(o.created_at+'Z').toLocaleString('th-TH')} · ${money(o.total)}</p><p class="muted">ชำระเงิน: ${esc(o.payment_status)} · ${o.payment_method==='cod'?'เก็บเงินปลายทาง':'โอนเงิน'}</p><ul>${o.items.map(i=>`<li>${esc(i.product_name)} × ${i.quantity}</li>`).join('')}</ul></article>`).join(''):'<p class="muted">ยังไม่มีคำสั่งซื้อ</p>';show($('#ordersModal'))}catch(e){notify(e.message)}}
$('#ordersBtn').addEventListener('click',openOrders);
$('#noticeBtn').addEventListener('click',async()=>{try{const {notifications}=await api('/api/notifications');$('#noticeList').innerHTML=notifications.length?notifications.map(n=>`<article class="admin-card"><b>${esc(n.title)}</b><p>${esc(n.message)}</p><small class="muted">${new Date(n.created_at+'Z').toLocaleString('th-TH')}</small></article>`).join(''):'<p class="muted">ยังไม่มีการแจ้งเตือน</p>';await api('/api/notifications/read',{method:'POST',body:'{}'});$('#noticeCount').textContent='';show($('#noticeModal'))}catch(e){notify(e.message)}});
async function refreshStock(){try{const {products}=await api('/api/products');document.querySelectorAll('[data-add]').forEach(b=>{const p=products.find(x=>x.id===Number(b.dataset.add));if(p){b.disabled=p.stock<1;b.textContent=p.stock<1?'สินค้าหมด':'เพิ่มลงตะกร้า +' }})}catch{}}
setTimeout(()=>{syncAccount();refreshStock()},700);
})();
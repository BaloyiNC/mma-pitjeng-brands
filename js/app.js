/* Mma Pitjeng Brands: data layer, auth, checkout, admin & distributor views */
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=n=>'R'+Number(n||0).toFixed(2);
/* ===== data layer: Firestore, or localStorage demo ===== */
let fdb=null,auth=null;
if(CFG.firebase){firebase.initializeApp(CFG.firebase);fdb=firebase.firestore();auth=firebase.auth();}
const DB={
 async list(c){if(fdb){const s=await fdb.collection(c).get();return s.docs.map(d=>({id:d.id,...d.data()}));}
  return JSON.parse(localStorage.getItem('mp_'+c)||'[]');},
 async add(c,d){d.createdAt=Date.now();if(fdb){const r=await fdb.collection(c).add(d);return r.id;}
  const a=await this.list(c);d.id='l'+Date.now();a.push(d);localStorage.setItem('mp_'+c,JSON.stringify(a));return d.id;},
 async upd(c,id,p){if(fdb)return fdb.collection(c).doc(id).update(p);
  const a=await this.list(c);const i=a.findIndex(x=>x.id==id);Object.assign(a[i],p);localStorage.setItem('mp_'+c,JSON.stringify(a));}
};
let user=null,cart={},products=CFG.products,view='home',filter='All';
async function loadProducts(){try{const p=await DB.list('products');if(p.length)products=p;}catch(e){}}
async function login(email,pw){
 if(auth){const c=await auth.signInWithEmailAndPassword(email,pw);
  const d=await fdb.collection('users').doc(c.user.uid).get();
  if(!d.exists)throw Error('No role assigned. Ask Beyyond Tech to set up your access.');
  user={uid:c.user.uid,email,...d.data()};}
 else user={uid:'demo-'+email,email,name:email.split('@')[0],role:/admin/i.test(email)?'admin':'distributor'};
 go(user.role=='admin'?'admin':'dist');}
function logout(){if(auth)auth.signOut();user=null;go('home');}
function go(v){view=v;render();scrollTo(0,0);}
function render(){
 $('#nav').innerHTML=(user?`<button onclick="go('${user.role=='admin'?'admin':'dist'}')">${user.role=='admin'?'Orders':'My Dashboard'}</button><button onclick="logout()">Log out</button>`
  :`<button class="lk" onclick="jump('shop')">Shop</button><button class="lk" onclick="jump('story')">Our story</button><button class="lk" onclick="jump('distributors')">Distributors</button><button onclick="go('login')">Login</button>`);
 ({home,login:loginV,admin,dist})[view]();}
/* ===== public site ===== */
function lines(){return products.filter(p=>p.price&&cart[p.id]>0).map(p=>({name:p.name,qty:cart[p.id],price:p.price}));}
function tot(){const l=lines(),t=l.reduce((a,x)=>a+x.qty*x.price,0),n=l.reduce((a,x)=>a+x.qty,0),e=$('#tot'),f=$('#fab');
 if(e)e.innerHTML=l.length?l.map(x=>`<div class="ln"><span>${x.qty} × ${esc(x.name)}</span><b>${R(x.qty*x.price)}</b></div>`).join('')+`<div class="ln tt"><span>Total</span><b>${R(t)}</b></div>`:'<p class="sm">Your cart is empty. Pick a bottle above.</p>';
 if(f)f.textContent='Cart: '+n+' · '+R(t);}
async function placeOrder(){
 const it=lines(),n=$('#cn').value.trim(),p=$('#cp').value.trim();
 if(!it.length||!n||!p){$('#res').innerHTML='<div class="msg" style="background:#fdecea">Add items, your name and phone.</div>';return;}
 const total=it.reduce((s,l)=>s+l.qty*l.price,0),ref='MP-'+Date.now().toString(36).toUpperCase().slice(-6);
 await DB.add('orders',{ref,channel:'Website',customer:n,phone:p,address:$('#ca').value,items:it,total,status:'New',pay:'Unpaid',method:'Yoco'});
 cart={};document.querySelectorAll('.qn').forEach(e=>e.textContent=0);tot();if(window.FX)FX.burst();$('#res').innerHTML=`<div class="msg"><b>Order ${ref} received – ${R(total)}.</b><br>
 ${CFG.yocoLink?`<a class="btn" style="display:inline-block;margin-top:8px;text-decoration:none" href="${esc(CFG.yocoLink)}" target="_blank">Pay with Yoco</a> (use reference ${ref})`:'Yoco payment link not configured yet.'}
 <br><a href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent('Hi, I placed order '+ref)}">Confirm on WhatsApp</a></div>`;}
async function applyDist(){
 const d={business:$('#dn').value,phone:$('#dp').value,email:$('#de').value,notes:$('#dm').value,status:'Pending'};
 if(!d.business||!d.phone){return;}await DB.add('distributorRequests',d);$('#dres').innerHTML='<div class="msg">Thank you! We will contact you shortly.</div>';}
function loginV(){$('#app').innerHTML=`<div class="box card"><h2>Log in</h2><label>Email</label><input id="le" type="email"><label>Password</label><input id="lp" type="password">
 <button class="btn" onclick="login($('#le').value,$('#lp').value).catch(e=>$('#lm').textContent=e.message)">Log in</button><p id="lm" style="color:var(--red)"></p>
 ${CFG.firebase?'':'<p style="font-size:12px">Demo mode: any email works; include "admin" for the owner view.</p>'}</div>`;}
/* ===== orders table (shared by admin & distributor) ===== */
function table(os,admin){return `<div class="wrap"><table><tr><th>Ref</th><th>Date</th><th>Channel</th><th>Customer</th><th>Order</th><th>Total</th><th>Status</th><th>Payment</th></tr>${os.map(o=>`<tr>
 <td>${esc(o.ref)}</td><td>${new Date(o.createdAt).toLocaleDateString('en-ZA')}</td><td>${esc(o.channel)}</td><td>${esc(o.customer)}<br>${esc(o.phone)}</td>
 <td>${o.items?o.items.map(i=>esc(i.qty+'× '+i.name)).join('<br>'):esc(o.desc)}</td><td>${R(o.total)}</td>
 <td>${admin?`<select onchange="upd('${o.id}',{status:this.value})">${CFG.statuses.map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select>`:esc(o.status)}</td>
 <td>${admin?`<select onchange="upd('${o.id}',{pay:this.value})">${['Unpaid','Paid – Yoco','Paid – EFT','Paid – Cash'].map(s=>`<option ${s==o.pay?'selected':''}>${s}</option>`).join('')}</select>`:esc(o.pay)}</td></tr>`).join('')}</table></div>`;}
async function upd(id,p){await DB.upd('orders',id,p);render();}
/* ===== admin: tracks every order from every channel ===== */
async function admin(){
 const os=(await DB.list('orders')).sort((a,b)=>b.createdAt-a.createdAt),reqs=(await DB.list('distributorRequests')).filter(r=>r.status=='Pending');
 const shown=filter=='All'?os:os.filter(o=>o.channel==filter),sum=c=>os.filter(o=>c=='All'||o.channel==c);
 $('#app').innerHTML=`<section><h2>Order tracker</h2>
 ${['All',...CFG.channels].map(c=>`<span class="chip ${c==filter?'on':''}" onclick="filter='${c}';render()">${c} (${sum(c).length}) · ${R(sum(c).reduce((s,o)=>s+(+o.total||0),0))}</span>`).join('')}
 <div class="card" style="margin:12px 0"><b>Log an order from any channel</b><div class="row"><div><label>Channel</label><select id="mc">${CFG.channels.map(c=>`<option>${c}</option>`).join('')}</select></div>
 <div><label>Customer</label><input id="mn"></div><div><label>Phone</label><input id="mp"></div><div><label>Amount (R)</label><input id="ma" type="number"></div></div>
 <label>What was ordered</label><input id="md"><button class="btn" onclick="manual()">Add order</button></div>
 ${table(shown,true)}</section>
 <section><h2>Distributor applications (${reqs.length})</h2>${reqs.map(r=>`<div class="card" style="margin-bottom:8px"><b>${esc(r.business)}</b> · ${esc(r.phone)} · ${esc(r.email)}<br>${esc(r.notes)}
 <br><button class="btn alt" onclick="DB.upd('distributorRequests','${r.id}',{status:'Approved'}).then(render)">Mark approved</button>
 <small> then create their login + users/{uid} role doc in Firebase.</small></div>`).join('')||'<p>None pending.</p>'}</section>`;}
async function manual(){
 const c=$('#mc').value,n=$('#mn').value;if(!n)return;
 await DB.add('orders',{ref:'MP-'+Date.now().toString(36).toUpperCase().slice(-6),channel:c,customer:n,phone:$('#mp').value,desc:$('#md').value,total:+$('#ma').value||0,status:'New',pay:'Unpaid'});render();}
/* ===== distributor dashboard ===== */
async function dist(){
 const os=(await DB.list('orders')).filter(o=>o.distributorId==user.uid).sort((a,b)=>b.createdAt-a.createdAt);
 $('#app').innerHTML=`<section><h2>Welcome, ${esc(user.name||user.email)}</h2><h3>Wholesale order</h3><div class="note"><b>Bulk deal:</b> 24 × 250ml for R1,900 (R79 each). Recommended resale R100, so R500 potential profit per case. Orders, confirmation and payment by <b>Tuesday 16:00</b>; delivery Friday/Saturday. Not a consignment deal. Send proof of payment with your name and address to the WhatsApp number.</div><div class="grid">${products.filter(p=>p.price).map(p=>
 `<div class="card"><h3>${esc(p.name)}</h3><b>${R(p.ws||p.price)}</b> <small>wholesale</small><br><input class="qty" type="number" min="0" value="${cart[p.id]||0}" onchange="cart['${p.id}']=+this.value"></div>`).join('')}</div>
 <p><button class="btn" onclick="wsOrder()">Submit order</button></p><h3>My orders</h3>${os.length?table(os,false):'<p>No orders yet.</p>'}</section>`;}
async function wsOrder(){
 const it=products.filter(p=>p.price&&cart[p.id]>0).map(p=>({name:p.name,qty:cart[p.id],price:p.ws||p.price}));if(!it.length)return;
 await DB.add('orders',{ref:'MP-'+Date.now().toString(36).toUpperCase().slice(-6),channel:'Distributor',customer:user.name||user.email,phone:'',items:it,
 total:it.reduce((s,l)=>s+l.qty*l.price,0),status:'New',pay:'Unpaid',method:'Yoco',distributorId:user.uid});cart={};dist();}
async function start(){await loadProducts();render();}

/* Public storefront view */
function words(t){return t.split(' ').map((w,i)=>`<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');}
function step(id,d){
  cart[id]=Math.max(0,(cart[id]||0)+d);
  const e=document.getElementById('q'+id);if(e)e.textContent=cart[id];
  tot();if(d>0&&window.FX)FX.fly(id);
}
function jump(id){
  if(view!='home')go('home');
  setTimeout(()=>{const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth'});},60);
}
function pcard(p,i){
  const ask='https://wa.me/'+CFG.whatsapp+'?text='+encodeURIComponent('Hi, what is the price of the '+p.name+'?');
  return `<article class="pc rv" style="--d:${i*90}ms" data-id="${p.id}">
   <div class="ph ${p.fit||''}"><img loading="lazy" src="${esc(p.img)}" alt="${esc(p.name)}">${p.tag?`<span class="tg">${esc(p.tag)}</span>`:''}</div>
   <div class="bd"><h3>${esc(p.name)}</h3><p class="sm">${esc(p.desc||'')}</p>
   ${p.price?`<div class="pr"><b>${R(p.price)}</b><div class="stp"><button onclick="step('${p.id}',-1)" aria-label="Remove one">−</button><span class="qn" id="q${p.id}">${cart[p.id]||0}</span><button onclick="step('${p.id}',1)" aria-label="Add one">+</button></div></div>`
   :`<div class="pr"><a class="btn alt a" href="${ask}" target="_blank" rel="noopener">Ask for the price</a></div>`}</div></article>`;
}
function home(){
  const m=['Freshly grown from our garden','Homemade &amp; authentic','Made with love &amp; care','Perfect for meat, pap, braai &amp; stews','Proudly South African'].map(t=>`<span>${t}</span><span>✺</span>`).join('');
  $('#app').innerHTML=`
  <div class="band red hero"><canvas id="embers" aria-hidden="true"></canvas>
   <section><div><h1 class="big">${words('How much chilli can you handle?')}</h1>
    <p class="lead rv" style="--d:700ms;margin-top:20px">Homemade chilli sauce made with fresh ingredients from our own garden. Go Bold if you like it hot. Go Fearless if you really mean it.</p>
    <div class="cta rv" style="--d:850ms"><button class="btn sun" onclick="jump('shop')">Shop the sauces</button><a class="btn ghost a" href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">Order on WhatsApp</a></div></div>
    <div class="stage" id="stage"><div class="disc par" data-d="8"></div>
     <div class="bt b500 par" data-d="24"><img src="assets/img/bottle-500.webp" alt="Mma Pitjeng's Chilli Sauce 500ml bottle" style="--r:-7deg"></div>
     <div class="bt b250 par" data-d="36"><img src="assets/img/bottle-250.webp" alt="Mma Pitjeng's Chilli Sauce 250ml bottle" style="--r:6deg;animation-delay:.7s,1.9s"></div>
     <div class="stk s1 par" data-d="-14">Fresh from our garden</div><div class="stk s2 par" data-d="-22">Made with love</div></div></section></div>
  <div class="mq" aria-hidden="true"><div>${m}${m}</div></div>
  <section id="shop"><h2 class="rv">Pick your heat</h2><p class="lead rv" style="margin-bottom:26px;--d:80ms">Shake well before use and keep it refrigerated. Every bottle is homemade in small batches.</p>
   <div class="grid">${products.map(pcard).join('')}</div></section>
  <div class="band warm"><section id="story"><div class="two"><img class="photo rv pop" src="assets/img/owner.jpg" alt="Mma Pitjeng in her garden holding carrots and tomatoes">
   <div><h2 class="rv">From garden to plate</h2><p class="lead rv" style="--d:100ms">Mma Pitjeng's chilli starts in the garden. Every bottle is homemade, made with fresh ingredients and a lot of care, so your food gets a kick that tastes like it was grown for it.</p>
   <div class="vals rv" style="--d:200ms"><span>Fresh garden ingredients</span><span>Homemade &amp; authentic</span><span>Made with love &amp; care</span></div></div></div></section></div>
  <section><h2 class="rv">Put it on everything</h2><div class="tiles"><div class="tile meat rv flip" style="--d:0ms"><b>Meat</b><span>Marinate it before it hits the pan.</span></div><div class="tile pap rv flip" style="--d:100ms"><b>Pap</b><span>Spoon it over a hot plate of pap.</span></div><div class="tile braai rv flip" style="--d:200ms"><b>Braai</b><span>Brush it on at the braai.</span></div><div class="tile stews rv flip" style="--d:300ms"><b>Stews</b><span>Stir a spoonful into the pot.</span></div></div></section>
  <div class="band leaf"><section id="distributors"><div class="deal"><div><h2 class="rv">Sell the heat in your area</h2>
   <p class="lead rv">Mma Pitjeng's Chilli now has distributors across South Africa. Join them and stock up with the bulk deal.</p>
   <div class="stats rv"><div><b data-count="24">24</b><span>× 250ml</span></div><div><b data-count="79" data-pre="R">R79</b><span>each</span></div><div><b data-count="1900" data-pre="R" data-sep="1">R1,900</b><span>per case</span></div></div>
   <p>Resell at R100 a bottle for about R500 profit per case.</p>
   <ul class="terms"><li>Orders, confirmation and payment by Tuesday 16:00</li><li>Send proof of payment with your name and address on WhatsApp</li><li>Delivery to your location by Friday or Saturday</li><li>Not a consignment deal</li></ul>
   <div class="cta"><button class="btn sun" onclick="go('login')">Distributor login</button></div></div>
   <img class="bulk rv pop" src="assets/img/poster-bulk.jpg" alt="Bulk buyers deal: 24 bottles of 250ml chilli for R1,900" loading="lazy"></div>
   <div class="card rv" style="margin-top:34px;max-width:640px"><h3>Apply to become a distributor</h3><div class="row"><div><label>Business name</label><input id="dn"></div><div><label>Phone</label><input id="dp"></div></div>
   <label>Email</label><input id="de" type="email"><label>Your area and a bit about your business</label><textarea id="dm" rows="2"></textarea>
   <button class="btn" onclick="applyDist()">Send application</button><div id="dres"></div></div></section></div>
  <section id="checkout"><h2 class="rv">Your order</h2><div class="card rv" style="max-width:640px"><div id="tot"></div>
   <div class="row" style="margin-top:12px"><div><label>Name</label><input id="cn"></div><div><label>Phone / WhatsApp</label><input id="cp"></div></div>
   <label>Delivery address</label><textarea id="ca" rows="2"></textarea><button class="btn" onclick="placeOrder()">Place order</button><div id="res"></div>
   <p class="sm">After you order, pay securely with Yoco. We confirm delivery details on WhatsApp.</p></div></section>
  <div class="band ink"><section id="follow"><div class="two" style="grid-template-columns:auto 1fr;align-items:start"><iframe class="rv pop" height="578" width="325" style="max-width:100%;border-radius:18px;border:3px solid var(--sun)" src="https://www.tiktok.com/player/v1/7708046008042687765?embed_from=webapp_share&music_info=1&description=1&muted=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" title="Mma Pitjeng Brands distributor announcement on TikTok" allowfullscreen loading="lazy"></iframe>
   <div><img class="flogo rv" src="assets/img/logo.webp" alt="Mma Pitjeng's Chilli badge" loading="lazy"><h2 class="rv">20 distributors. One growing dream.</h2><p class="lead rv">Find your nearest distributor on our TikTok, save their number and send them a WhatsApp. Every bottle supports a growing local business.</p>
   <div class="cta rv"><a class="btn sun a" href="${esc(CFG.tiktok)}" target="_blank" rel="noopener">Follow on TikTok</a><a class="btn ghost a" href="${esc(CFG.instagram)}" target="_blank" rel="noopener">Follow on Instagram</a><a class="btn alt a" href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a></div></div></div></section></div>
  <button class="fab" id="fab" onclick="jump('checkout')">Cart: 0 · R0.00</button>`;
  tot();if(window.FX)FX.init();
}

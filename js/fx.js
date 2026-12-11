/* Motion layer. Everything here is skipped when the visitor prefers reduced motion. */
const FX=(()=>{
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!RM)document.documentElement.classList.add('motion');
  let mqRaf=0,emRaf=0,io=null;
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const fmt=(n,o)=>(o.pre||'')+(o.sep?Math.round(n).toLocaleString('en-ZA').replace(/\s/g,','):Math.round(n));
  function count(el){
    const to=+el.dataset.count,o={pre:el.dataset.pre,sep:el.dataset.sep},t0=performance.now(),dur=1400;
    (function f(t){const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(to*e,o);if(k<1)requestAnimationFrame(f);})(t0);
  }
  function reveal(){
    if(io)io.disconnect();
    io=new IntersectionObserver(es=>es.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target;el.classList.add('in');io.unobserve(el);
      $$('[data-count]',el).forEach(count);
    }),{threshold:.15});
    $$('.rv,.stats').forEach(el=>io.observe(el));
    $$('.stats [data-count]').forEach(c=>{c.textContent=fmt(0,{pre:c.dataset.pre})});
  }
  function embers(){
    const c=document.getElementById('embers');if(!c)return;cancelAnimationFrame(emRaf);
    const x=c.getContext('2d');let w,h,P=[];
    const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;};size();addEventListener('resize',size);
    const mk=(init)=>({x:Math.random()*w,y:init?Math.random()*h:h+10,r:1.5+Math.random()*3.5,v:.3+Math.random()*.9,s:Math.random()*6.28,c:Math.random()<.5?'255,200,61':'255,138,31'});
    for(let i=0;i<46;i++)P.push(mk(true));
    (function loop(){
      if(!c.isConnected)return;
      x.clearRect(0,0,w,h);
      for(const p of P){p.y-=p.v;p.s+=.02;p.x+=Math.sin(p.s)*.5;if(p.y<-10)Object.assign(p,mk(false));
        x.beginPath();x.fillStyle=`rgba(${p.c},${.15+.5*(p.y/h)})`;x.arc(p.x,p.y,p.r,0,6.28);x.fill();}
      emRaf=requestAnimationFrame(loop);
    })();
  }
  function parallax(){
    const hero=document.querySelector('.hero');if(!hero)return;const ps=$$('.par');
    hero.addEventListener('pointermove',e=>{
      const r=hero.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=(e.clientY-r.top)/r.height*2-1;
      ps.forEach(p=>{const d=+p.dataset.d;p.style.setProperty('--px',(nx*d)+'px');p.style.setProperty('--py',(ny*d*.6)+'px');});
    });
    addEventListener('scroll',()=>{if(!hero.isConnected)return;const y=Math.min(scrollY,700);ps.forEach(p=>p.style.setProperty('--sy',(-y*(+p.dataset.d)/160)+'px'));},{passive:true});
  }
  function marquee(){
    const t=document.querySelector('.mq div');if(!t)return;cancelAnimationFrame(mqRaf);
    let pos=0,last=scrollY;
    (function loop(){
      if(!t.isConnected)return;
      const half=t.scrollWidth/2,dy=Math.abs(scrollY-last);last=scrollY;
      pos-=.7+Math.min(dy,50)*.4;if(pos<=-half)pos+=half;
      t.style.transform=`translateX(${pos}px)`;mqRaf=requestAnimationFrame(loop);
    })();
  }
  function tilt(){
    if(!matchMedia('(pointer:fine)').matches)return;
    $$('.pc .ph').forEach(ph=>{
      ph.addEventListener('pointermove',e=>{const r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        ph.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.03)`;});
      ph.addEventListener('pointerleave',()=>{ph.style.transform='';});
    });
  }
  function progress(){
    const p=document.getElementById('prog');if(!p||p.dataset.on)return;p.dataset.on=1;
    addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;p.style.width=(m>0?scrollY/m*100:0)+'%';},{passive:true});
  }
  function init(){progress();if(RM)return;reveal();embers();parallax();marquee();tilt();}
  function fly(id){
    if(RM)return;
    const src=document.querySelector(`.pc[data-id="${id}"] .ph img`),fab=document.getElementById('fab');if(!src||!fab)return;
    const a=src.getBoundingClientRect(),b=fab.getBoundingClientRect(),c=src.cloneNode();
    Object.assign(c.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',objectFit:'cover',zIndex:60,borderRadius:'18px',pointerEvents:'none',margin:0});
    document.body.appendChild(c);
    const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
    c.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.06)`,opacity:.5}],{duration:700,easing:'cubic-bezier(.6,-.15,.7,1)'}).onfinish=()=>{
      c.remove();fab.animate([{transform:'scale(1)'},{transform:'scale(1.25) rotate(-4deg)'},{transform:'scale(1)'}],{duration:380});};
  }
  function burst(){
    if(RM)return;
    for(let i=0;i<22;i++){
      const s=document.createElement('span');s.textContent='🌶️';
      Object.assign(s.style,{position:'fixed',left:'50%',top:'70%',fontSize:(18+Math.random()*22)+'px',zIndex:70,pointerEvents:'none'});
      document.body.appendChild(s);
      const dx=(Math.random()-.5)*window.innerWidth*.9,dy=-(150+Math.random()*window.innerHeight*.5);
      s.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${(Math.random()-.5)*720}deg)`,opacity:0}],{duration:1100+Math.random()*700,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove();
    }
  }
  return{init,fly,burst};
})();

window.FX=FX;

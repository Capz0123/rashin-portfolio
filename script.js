{
const skills=["SEO","SEM","Social media marketing","Content marketing","Performance strategy","Graphic design","Video editing","Motion graphics","AI film making"];
const t=document.getElementById('track');
const row=skills.map(s=>`<span>${s}</span>`).join('');t.innerHTML=row+row;
 
const slides=[["images/slide-1.jpg","About me"],["images/slide-2.jpg","Hello, I am Rashin"],["images/slide-3.jpg","Core expertise"],["images/slide-4.jpg","What I can do"],["images/slide-5.jpg","What followers can expect"]];
const reel=document.getElementById('reel');
reel.innerHTML=slides.map(([src,c],i)=>`<figure><img src="${src}" alt="Carousel slide: ${c}" loading="lazy"><figcaption>${i+1}/6 · ${c}</figcaption></figure>`).join('');
const step=d=>{const f=reel.querySelector('figure');reel.scrollBy({left:d*(f.offsetWidth+14),behavior:'smooth'})};
document.getElementById('prev').onclick=()=>step(-1);
document.getElementById('next').onclick=()=>step(1);
reel.tabIndex=0;reel.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
const tools=[["Ps","Adobe Photoshop",80,"#31a8ff"],["Ai","Adobe Illustrator",80,"#ff9a00"],["Pr","Adobe Premiere Pro",78,"#9999ff"],["Ae","Adobe After Effects",78,"#d291ff"],["Xd","Adobe XD",76,"#ff61f6"],["CC","CapCut",78,"#f3e6d6"],["Dr","DaVinci Resolve",78,"#f5a623"],["G","Google Ads",78,"#4285f4"],["M","Meta Ads",78,"#0866ff"]];
document.getElementById('tools').innerHTML=tools.map(([a,n,v,c])=>`<div class="tool"><span class="lg" style="color:${c}">${a}</span><div><b>${n}</b><div class="bar"><i data-w="${v}"></i></div></div></div>`).join('');
 
const fill=()=>document.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%');
const bars=document.getElementById('tools');
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){fill();io.disconnect()}});io.observe(bars)}else fill();
setTimeout(fill,2500);
 
const seq=[[.4,1.5,.05],[1.7,2.7,.05],[2.9,0,.07]];
document.querySelectorAll('.bigwrap .big').forEach((w,k)=>{const[a,b,s]=seq[k];w.querySelectorAll('i').forEach((l,i)=>{l.style.setProperty('--a',(a+i*s)+'s');if(b)l.style.setProperty('--b',(b+i*.03)+'s')})});
const bgw=document.querySelector('.bgw');
if(bgw&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=requestAnimationFrame(()=>{bgw.style.transform='translateY('+(-scrollY*.35)+'px)';tk=0})},{passive:true})}
}
 
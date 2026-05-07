document.addEventListener('DOMContentLoaded',()=>{
  const h=document.querySelector('.header');
  window.addEventListener('scroll',()=>h.classList.toggle('scrolled',scrollY>50));
  const hb=document.querySelector('.hamburger'),mn=document.querySelector('.mobile-nav');
  hb.addEventListener('click',()=>{hb.classList.toggle('active');mn.classList.toggle('active');document.body.style.overflow=mn.classList.contains('active')?'hidden':''});
  mn.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{hb.classList.remove('active');mn.classList.remove('active');document.body.style.overflow=''}));
  document.querySelectorAll('.menu-tab').forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('.menu-tab').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.menu-grid').forEach(x=>x.classList.remove('active'));t.classList.add('active');document.getElementById(t.dataset.target).classList.add('active')}));
  const ob=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');ob.unobserve(x.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.fade-in').forEach(e=>ob.observe(e));
  const tr=document.querySelector('.reviews-track');if(tr){tr.innerHTML+=tr.innerHTML}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}));
});

document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine) and (hover:hover)');
const visual=document.querySelector('[data-tilt]');let frame=0;
visual.addEventListener('pointermove',e=>{if(!motion.matches)return;const x=e.clientX,y=e.clientY;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=visual.getBoundingClientRect();visual.style.setProperty('--rx',((.5-(y-r.top)/r.height)*8)+'deg');visual.style.setProperty('--ry',(((x-r.left)/r.width-.5)*8)+'deg');});});
const reset=()=>{cancelAnimationFrame(frame);visual.style.removeProperty('--rx');visual.style.removeProperty('--ry');};visual.addEventListener('pointerleave',reset);visual.addEventListener('pointercancel',reset);motion.addEventListener('change',reset);
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target);}});},{threshold:.12});document.querySelectorAll('.section-head,.tile,.contact-panel').forEach(e=>observer.observe(e));}
// Prepare a genuine email draft; never claim a message was sent by this static site.
const enquiryForm=document.getElementById('enquiry-form');
if(enquiryForm){enquiryForm.addEventListener('submit',event=>{event.preventDefault();if(!enquiryForm.reportValidity())return;const data=new FormData(enquiryForm);const name=String(data.get('name')).trim(),email=String(data.get('email')).trim(),subject=String(data.get('subject')).trim(),message=String(data.get('message')).trim();const status=document.getElementById('enquiry-status');if(!name||!email||!subject||!message){status.textContent='Please complete every field.';return;}const body=['Name: '+name,'Email: '+email,'','Message:',message].join('\n');status.textContent='Your email draft is ready. Please send it from your email application.';window.location.href='mailto:rameshtaradi126@gmail.com?subject='+encodeURIComponent(subject.replace(/[\r\n]/g,' '))+'&body='+encodeURIComponent(body);});}

/* V6 navigation: active section tracking, hover pill and reading progress */
(function initNavigationV6(){
 const header=document.querySelector('.header'),links=document.querySelector('.navlinks'),slider=links.querySelector('.nav-slider');
 const items=Array.from(links.querySelectorAll('a')),sections=items.map(a=>document.querySelector(a.hash)).filter(Boolean);
 let active=items[0],pending=false,hovered=null;
 function place(a){if(!a||!a.offsetWidth||innerWidth<=720){links.classList.remove('slider-ready');return;}slider.style.setProperty('--slide-x',a.offsetLeft+'px');slider.style.width=a.offsetWidth+'px';links.classList.add('slider-ready');}
 function update(){pending=false;const threshold=header.getBoundingClientRect().height+80;let current=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<=threshold)current=s;}const max=document.documentElement.scrollHeight-innerHeight;if(max>0&&scrollY>=max-4)current=sections[sections.length-1];active=items.find(a=>a.hash==='#'+current.id)||items[0];items.forEach(a=>{const yes=a===active;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});header.classList.toggle('scrolled',scrollY>20);header.style.setProperty('--scroll-progress',String(max>0?Math.min(1,Math.max(0,scrollY/max)):0));place(hovered||active);}
 function queue(){if(!pending){pending=true;requestAnimationFrame(update);}}
 items.forEach(a=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=a;place(a);}});a.addEventListener('focus',()=>place(a));a.addEventListener('blur',()=>place(hovered||active));a.addEventListener('click',()=>{hovered=null;place(a);});});
 links.addEventListener('pointerleave',()=>{hovered=null;place(active);});
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);if(document.fonts)document.fonts.ready.then(queue);queue();
})();

/* V7: lightweight pointer lighting and one expanded project at a time. */
(function compactProjects(){
 const cards=Array.from(document.querySelectorAll('#projects .project'));
 const details=cards.map(card=>card.querySelector('.case')).filter(Boolean);
 details.forEach(item=>item.addEventListener('toggle',()=>{if(item.open)details.forEach(other=>{if(other!==item)other.open=false;});}));
 if(!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
 cards.forEach(card=>{let raf=0;card.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const x=e.clientX,y=e.clientY;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const r=card.getBoundingClientRect();card.style.setProperty('--px',(x-r.left)+'px');card.style.setProperty('--py',(y-r.top)+'px');});});card.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);card.style.removeProperty('--px');card.style.removeProperty('--py');});});
})();

/* V8: reveal project cards in reading order, once, without changing layout. */
(function projectScrollReveal(){
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const cards=[...document.querySelectorAll('#projects .project')];
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const i=cards.indexOf(entry.target);entry.target.style.setProperty('--enter-delay',innerWidth>720?(i%2)*90+'ms':'0ms');entry.target.classList.add('project-enter');observer.unobserve(entry.target);}}, {threshold:.12});
 cards.forEach(card=>observer.observe(card));
})();

/* V10 — verify PDF before offering direct view/download. */
(function resumeAvailability(){const links=[...document.querySelectorAll('[data-resume-link]')],status=document.getElementById('resume-status'),path='Ramesh_Taradi_Resume.pdf.pdf';if(!links.length)return;function unavailable(){links.forEach(a=>{a.href='#contact';a.removeAttribute('download');a.removeAttribute('target');});if(status){status.hidden=false;status.textContent='Resume available on request. Please get in touch.';}}links.forEach(a=>a.addEventListener('click',()=>{if(a.hash==='#contact')unavailable();}));fetch(path,{method:'HEAD',cache:'no-store'}).then(r=>{if(!r.ok||!((r.headers.get('content-type')||'').includes('application/pdf')))throw Error('PDF unavailable');links.forEach(a=>{a.href=path;if(a.classList.contains('resume-download'))a.download='Ramesh_Taradi_Resume.pdf';else{a.target='_blank';a.rel='noopener noreferrer';}});if(status)status.hidden=true;}).catch(unavailable);})();

/* V12: lightweight canvas network, cursor attraction and visibility-aware animation */
(function heroNetwork(){
 const hero=document.getElementById('hero'),canvas=hero&&hero.querySelector('.hero-network');if(!canvas)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let w=0,h=0,points=[],raf=0,visible=true,last=0;
 const pointer={x:-1000,y:-1000,active:false};
 function resize(){const r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);const dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(85,Math.max(24,Math.round(w*h/10500)));points=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+1,bright:Math.random()>.87}));draw(0,false);}
 function draw(dt,move){ctx.clearRect(0,0,w,h);const reach=w<600?95:145;for(const p of points){if(move){if(pointer.active){const dx=pointer.x-p.x,dy=pointer.y-p.y,d=Math.hypot(dx,dy);if(d<180&&d>1){p.x+=dx/d*(1-d/180)*.48*dt;p.y+=dy/d*(1-d/180)*.48*dt;}}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;p.x=Math.max(0,Math.min(w,p.x));p.y=Math.max(0,Math.min(h,p.y));}}
 for(let i=0;i<points.length;i++){const a=points[i];for(let k=i+1;k<points.length;k++){const b=points[k],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<reach){ctx.strokeStyle='rgba(92,205,190,'+((1-d/reach)*.24)+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}if(pointer.active){const d=Math.hypot(a.x-pointer.x,a.y-pointer.y);if(d<155){ctx.strokeStyle='rgba(167,243,208,'+((1-d/155)*.32)+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}}ctx.fillStyle=a.bright?'#a7f3d0':'rgba(151,190,201,.52)';if(a.bright){ctx.shadowColor='#75e8cc';ctx.shadowBlur=10;}ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}}
 function tick(t){raf=0;if(!visible||document.hidden||reduced.matches)return;const dt=last?Math.min(2,(t-last)/16.67):1;last=t;draw(dt,true);raf=requestAnimationFrame(tick);}
 function sync(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick);else draw(0,false);}
 hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduced.matches)return;const r=hero.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=true;},{passive:true});hero.addEventListener('pointerleave',()=>{pointer.active=false;});hero.addEventListener('pointercancel',()=>{pointer.active=false;});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(hero);else window.addEventListener('resize',resize);if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(hero);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);resize();sync();
})();

/* V13 — reuse the original particle engine for all sections below the hero */
(function extendedNetworks(){document.querySelectorAll('main section:not(#hero), footer.footer').forEach(function sectionNetwork(hero){
 const canvas=document.createElement('canvas');canvas.className='section-network';canvas.setAttribute('aria-hidden','true');hero.classList.add('network-section');hero.prepend(canvas);
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let w=0,h=0,points=[],raf=0,visible=false,last=0;
 const pointer={x:-1000,y:-1000,active:false};
 function resize(){const r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);const dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(85,Math.max(24,Math.round(w*h/10500)));points=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+1,bright:Math.random()>.87}));draw(0,false);}
 function draw(dt,move){ctx.clearRect(0,0,w,h);const reach=w<600?95:145;for(const p of points){if(move){if(pointer.active){const dx=pointer.x-p.x,dy=pointer.y-p.y,d=Math.hypot(dx,dy);if(d<180&&d>1){p.x+=dx/d*(1-d/180)*.48*dt;p.y+=dy/d*(1-d/180)*.48*dt;}}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;p.x=Math.max(0,Math.min(w,p.x));p.y=Math.max(0,Math.min(h,p.y));}}
 for(let i=0;i<points.length;i++){const a=points[i];for(let k=i+1;k<points.length;k++){const b=points[k],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<reach){ctx.strokeStyle='rgba(92,205,190,'+((1-d/reach)*.24)+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}if(pointer.active){const d=Math.hypot(a.x-pointer.x,a.y-pointer.y);if(d<155){ctx.strokeStyle='rgba(167,243,208,'+((1-d/155)*.32)+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}}ctx.fillStyle=a.bright?'#a7f3d0':'rgba(151,190,201,.52)';if(a.bright){ctx.shadowColor='#75e8cc';ctx.shadowBlur=10;}ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}}
 function tick(t){raf=0;if(!visible||document.hidden||reduced.matches)return;const dt=last?Math.min(2,(t-last)/16.67):1;last=t;draw(dt,true);raf=requestAnimationFrame(tick);}
 function sync(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick);else draw(0,false);}
 hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduced.matches)return;const r=hero.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=true;},{passive:true});hero.addEventListener('pointerleave',()=>{pointer.active=false;});hero.addEventListener('pointercancel',()=>{pointer.active=false;});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(hero);else window.addEventListener('resize',resize);if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(hero);else visible=true;document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);resize();sync();

});})();

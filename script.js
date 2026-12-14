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

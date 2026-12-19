(()=>{
const PHONE='254720288096', SHOW='0720 288 096';
const MAP='https://www.google.com/maps/place/Cactus+Eco+Camp+and+Lodge/@-0.4512207,36.2631823,17z';
const wa=text=>`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
document.documentElement.classList.add('js');

/* shared header, footer, WhatsApp button */
const pages=[['index.html','Home'],['accommodation.html','Stay'],['dining.html','Dining'],['experiences.html','Experiences'],['gallery.html','Gallery'],['events.html','Events'],['contact.html','Contact']];
const here=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
const links=pages.map(([h,n])=>`<a href="${h}"${h===here+'.html'?' aria-current="page"':''}>${n}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin',`<header class="site-head"><a class="logo" href="index.html">Cactus<small>Eco Camp &amp; Lodge</small></a><nav aria-label="Main">${links}</nav><a class="btn solid" href="contact.html#book">Reserve</a></header>`);
document.body.insertAdjacentHTML('beforeend',here==='contact'?'':`<iframe class="foot-map" title="Map to Cactus Eco Camp and Lodge" src="https://www.google.com/maps?q=-0.4512207,36.2631823&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="site-foot"><div class="cols"><div><h3>Cactus Eco Camp &amp; Lodge</h3><p style="margin-top:16px;opacity:.75">Lodge rooms, tents and camping beside Lake Elementaita, in the heart of Kenya's Rift Valley.</p></div><div><h4>Explore</h4>${links}<a href="privacy.html">Privacy policy</a></div><div><h4>Reservations</h4><a href="tel:+${PHONE}">Call ${SHOW}</a><a href="${wa('Hello Cactus Eco Camp and Lodge, I have an enquiry.')}" target="_blank" rel="noopener">WhatsApp us</a><a href="${MAP}" target="_blank" rel="noopener">Off the Nairobi–Nakuru Highway, Gilgil</a></div></div><p class="base">© ${new Date().getFullYear()} Cactus Eco Camp and Lodge · Lake Elementaita, Nakuru County, Kenya</p></footer>
<a class="wa" href="${wa('Hello Cactus Eco Camp and Lodge, I would like to make a booking enquiry.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8 8 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.8a11 11 0 0 0 4.2 3.7c1.5.6 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2l-.3-.2Z"/></svg><span>WhatsApp</span></a>`);

/* video reel */
$$('.reel').forEach(r=>{const v=$('video',r),b=$('.reel-btn',r);
 const sync=()=>{b.innerHTML=v.muted?'&#128263;':'&#128266;';b.ariaLabel=v.muted?'Turn sound on':'Turn sound off'};sync();
 new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause()),{threshold:.4}).observe(r);
 b.onclick=()=>{v.muted=!v.muted;sync();if(v.paused)v.play()}});
/* media */
const img=(src,alt,eager)=>`<img src="${src}" alt="${alt}" loading="${eager?'eager':'lazy'}" decoding="async">`;
function fill(el){const src=(window.SLOTS||{})[el.dataset.slot];if(!src)return;el.classList.add('filled');el.innerHTML=img(src,el.dataset.label||'',el.dataset.slot==='hero-1')}
$$('[data-slot]').forEach(fill);

/* hero slideshow */
const slides=$$('.slides .ph');
if(slides.length){let i=0,t;const dots=$('.dots');
 const go=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===i));if(dots)$$('button',dots).forEach((b,k)=>b.classList.toggle('on',k===i))};
 const run=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>go(i+1),6500)};
 if(dots&&slides.length>1)slides.forEach((_,k)=>{const b=document.createElement('button');b.ariaLabel=`Slide ${k+1}`;b.onclick=()=>{go(k);run()};dots.append(b)});
 go(0);if(slides.length>1)run()}

/* reveals + parallax */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$$('.reveal').forEach(el=>io.observe(el));
const para=$$('.band>.ph');
if(para.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('scroll',()=>para.forEach(p=>{const r=p.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)p.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-.08}px)`}),{passive:true});

/* page transitions */
addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.target||!a.getAttribute('href'))return;const u=new URL(a.href);if(u.origin!==location.origin||!u.pathname.endsWith('.html')||u.pathname===location.pathname)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,260)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
const nav=$('.site-head nav'),cur=$('[aria-current]',nav);if(cur)nav.scrollLeft=cur.offsetLeft-nav.offsetLeft-20;

/* gallery + lightbox */
const grid=$('#gallery');
if(grid){const cats={all:'All',stay:'Accommodation',nature:'Nature & landscapes',food:'Restaurant & food',outdoor:'Outdoor spaces',guests:'Guest experiences'};
 let items=[],at=0;
 const frame=(g,i)=>`<div class="ph ${g.shape||'land'}${g.src?' filled':''}" data-label="${g.title}">${g.src?img(g.src,g.title):''}${'video' in g||g.youtube?'<span class="play">▶</span>':''}</div>`;
 const draw=c=>{items=GALLERY.filter(g=>c==='all'||g.cat===c);grid.innerHTML=items.map((g,i)=>`<button type="button" data-i="${i}"><figure>${frame(g,i)}<figcaption>${g.title}</figcaption></figure></button>`).join('')};
 const bar=$('.filters');bar.innerHTML=Object.entries(cats).map(([k,v])=>`<button type="button" data-c="${k}" aria-pressed="${k==='all'}">${v}</button>`).join('');
 bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',bar).forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.c)};
 draw('all');
 document.body.insertAdjacentHTML('beforeend','<dialog class="lightbox"><button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><div class="stage"></div><button class="lb-next" aria-label="Next">›</button></dialog>');
 const box=$('.lightbox'),stage=$('.stage',box);
 const show=i=>{at=(i+items.length)%items.length;const g=items[at];let m;
  if(g.youtube)m=`<iframe src="https://www.youtube-nocookie.com/embed/${g.youtube}" title="${g.title}" allowfullscreen></iframe>`;
  else if(g.video)m=`<div class="ph filled"><video src="${g.video}" controls playsinline autoplay ${g.src?`poster="${g.src}"`:''}></video></div>`;
  else m=`<div class="ph${g.src?' filled':''}" data-label="${'video' in g?'Video coming soon':'Photo coming soon'}">${g.src?img(g.src,g.title,true):''}</div>`;
  stage.innerHTML=m+`<p style="margin:14px auto 0">${g.title}</p>`};
 grid.onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);box.showModal()}};
 $('.lb-close',box).onclick=()=>box.close();$('.lb-prev',box).onclick=()=>show(at-1);$('.lb-next',box).onclick=()=>show(at+1);
 box.onclose=()=>stage.innerHTML='';
 box.onkeydown=e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)};
 let x;box.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
 box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>60)show(at+(d<0?1:-1))})}

/* forms -> WhatsApp */
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$$('form[data-wa]').forEach(f=>{
 const inD=f.elements['Check-in'],outD=f.elements['Check-out'];
 if(inD){const today=iso(new Date());inD.min=today;outD.min=today;
  inD.onchange=()=>{if(!inD.value)return;const n=new Date(inD.value+'T12:00');n.setDate(n.getDate()+1);outD.min=iso(n);if(outD.value&&outD.value<outD.min)outD.value=''}}
 const want=new URLSearchParams(location.search).get('stay'),sel=f.elements['Accommodation'];
 if(want&&sel&&[...sel.options].some(o=>o.value===want))sel.value=want;
 f.onsubmit=e=>{e.preventDefault();
  const lines=[...new FormData(f)].filter(([,v])=>v.trim()).map(([k,v])=>`*${k}:* ${v.trim()}`);
  const url=wa(`${f.dataset.wa}\n\n${lines.join('\n')}`);
  window.open(url,'_blank','noopener');
  $('.sent',f).innerHTML=`Your message is ready. Press <b>send</b> in WhatsApp to reach us. If it did not open, <a href="${url}" target="_blank" rel="noopener">tap here</a> or call ${SHOW}.`}});

/* map + cookies */
const map=$('#map');
const loadMap=()=>{if(map)map.outerHTML='<iframe class="map" title="Map to Cactus Eco Camp and Lodge" src="https://www.google.com/maps?q=-0.4512207,36.2631823&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'};
const choice=store.get('cactus-consent');
if(choice==='all')loadMap();else if(map)$('button',map).onclick=loadMap;
if(!choice){document.body.insertAdjacentHTML('beforeend','<div class="cookie" role="region" aria-label="Cookie notice"><p>We remember your cookie choice on this device. Google Maps may set its own cookies. <a href="privacy.html">Privacy policy</a></p><div class="actions"><button class="btn solid" data-c="all">Accept all</button><button class="btn" data-c="essential">Essential only</button></div></div>');
 $('.cookie').onclick=e=>{const c=e.target.dataset.c;if(!c)return;store.set('cactus-consent',c);if(c==='all')loadMap();$('.cookie').remove()}}
})();

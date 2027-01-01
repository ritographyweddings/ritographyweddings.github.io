(()=>{const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
/* menu */
const menu=q('#menu');
q('#openMenu').onclick=()=>{menu.showModal();document.body.classList.add('lock')};
q('#closeMenu').onclick=()=>menu.close();
menu.addEventListener('close',()=>document.body.classList.remove('lock'));
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});

/* floating tickets: tariffs once the visitor starts scrolling, gallery once Pick a Genre has gone by */
const fab=q('#fab');
if(fab){const hero=q('.hero'),gen=q('#genres');let seen=!gen,tick=0;
 const upd=()=>{tick=0;fab.classList.toggle('on',scrollY>(hero?hero.offsetHeight*.45:140));
  if(!seen&&gen.getBoundingClientRect().bottom<innerHeight*.75)seen=true;fab.classList.toggle('both',seen)};
 addEventListener('scroll',()=>{tick=tick||requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);upd()}

/* photo viewer */
const lb=q('#lb'),shots=qa('[data-full]');let at=0;
if(lb&&shots.length){const im=q('img',lb);
 const show=i=>{at=(i+shots.length)%shots.length;const b=shots[at],t=q('img',b);im.src=b.dataset.full;im.alt=t.alt};
 shots.forEach((b,i)=>b.onclick=()=>{show(i);lb.showModal();document.body.classList.add('lock')});
 q('.x',lb).onclick=()=>lb.close();q('.nx',lb).onclick=()=>show(at+1);q('.pv',lb).onclick=()=>show(at-1);
 lb.addEventListener('close',()=>{document.body.classList.remove('lock');shots[at].focus({preventScroll:true});shots[at].scrollIntoView({block:'nearest'})});
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
 let x0=null;lb.addEventListener('touchstart',e=>x0=e.touches.length===1?e.touches[0].clientX:null,{passive:true});
 lb.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45)show(at+(d<0?1:-1));x0=null});}

/* arrows on the film strips */
qa('.alb').forEach(a=>{const s=q('.strip',a),[b,f]=qa('.ar button',a),go=d=>s.scrollBy({left:d*s.clientWidth*.8,behavior:'smooth'});b.onclick=()=>go(-1);f.onclick=()=>go(1)});

/* embedded YouTube playlists */
const frame=(list,vid,title)=>{const f=document.createElement('iframe');
 f.src='https://www.youtube-nocookie.com/embed/'+(vid||'videoseries')+'?list='+list+'&autoplay=1&rel=0&playsinline=1';
 f.title=title;f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';return f};
qa('.cin').forEach(c=>{const L=JSON.parse(q('script',c).textContent),scr=q('.screen',c),pr=q('.prog',c),tabs=qa('.tabs button',c);let cur;
 const play=(p,v,n)=>scr.replaceChildren(frame(p.id,v,n||p.name));
 const pick=(i)=>{cur=L[i];c.classList.toggle('v',!!cur.v);tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===i));
  scr.innerHTML='<button class="go" aria-label="Play '+cur.name+'">'+'<img src="img/yt-'+cur.pic+'.webp" alt="">'+'<span class="pl"></span></button>';q('.go',scr).onclick=()=>play(cur,cur.start);
  pr.innerHTML='<h3>'+cur.n+' videos in '+cur.name+'</h3><ol>'+cur.list.map(([v,t])=>'<li><button data-v="'+v+'"><img src="img/yt-'+v+'-s.webp" alt="" loading="lazy" decoding="async"><span>'+t.replace('&','&amp;')+'</span></button></li>').join('')+'</ol><a class="tl" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list='+cur.id+'">Open on YouTube</a>';
  qa('button',pr).forEach(b=>b.onclick=()=>{qa('button',pr).forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true');play(cur,b.dataset.v,b.textContent);scr.scrollIntoView({block:'nearest'})})};
 tabs.forEach((t,i)=>t.onclick=()=>pick(i));pick(+c.dataset.first||0)});

/* reel posters */
const rb=q('#rb');
qa('.rp').forEach(b=>{b.onclick=()=>{q('.fr',rb).replaceChildren(frame(b.dataset.list,b.dataset.v,b.innerText));rb.showModal();document.body.classList.add('lock')}});
if(rb){q('.x',rb).onclick=()=>rb.close();rb.addEventListener('close',()=>{q('.fr',rb).replaceChildren();document.body.classList.remove('lock')})}
})();

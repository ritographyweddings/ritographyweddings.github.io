/* ================= RATES (INR) — edit here ================= */
const RATE={photo:7000,video:7000,asst:1500,drone:10000,reel:750,trailer:3500,film:7500,extraFilm:3500,editPhoto:20,album:6000,sheet:50,rawVideo:5000,travel:5000};
const EMAIL_TO='rito.manu@gmail.com';


const day=(name,p,v,a,drone)=>({name,p,v,a,drone:!!drone});
const BASE_DAYS=()=>[day('Wedding',3,2,1),day('Bidaai',1,1,0),day('Reception',2,2,0)];
const BASE_D={photos:300,reels:4,trailer:1,films:1,albums:2,sheets:25,rawVideo:false};
const PACKAGES=[
 {no:'FEATURE I',name:'THE STORY',img:'pk-1',tag:'Wedding, Bidaai and Reception. Three days, filmed and photographed.',
  days:BASE_DAYS(),d:{...BASE_D}},
 {no:'FEATURE II',name:'THE PRELUDE',img:'pk-2',tag:'Everything in The Story, plus a pre-wedding photoshoot and 350 photos.',
  days:[day('Pre-wedding',1,0,1),...BASE_DAYS()],d:{...BASE_D,photos:350}},
 {no:'FEATURE III',name:'THE BLOCKBUSTER',img:'pk-3',star:true,tag:'Everything in The Prelude, plus a pre-wedding film, two more reels and one more film.',
  days:[day('Pre-wedding',1,1,1),...BASE_DAYS()],d:{...BASE_D,photos:350,reels:6,films:2}},
 {no:'FEATURE IV',name:'THE EPIC',img:'pk-4',tag:'Everything in The Blockbuster, with a drone on the wedding and reception days.',
  days:[day('Pre-wedding',1,1,1),day('Wedding',3,2,1,1),day('Bidaai',1,1,0),day('Reception',2,2,0,1)],d:{...BASE_D,photos:350,reels:6,films:2}}];
const EXTRA_DAYS=['Pre-wedding','Ashirbad','Aiburobhat','Gaye Holud','Mehendi','Sangeet','Bou Bhaat','Other day'];
/* =========================================================== */

const $=id=>document.getElementById(id);
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const dayCost=d=>d.p*RATE.photo+d.v*RATE.video+d.a*RATE.asst+(d.drone?RATE.drone:0);
const delivCost=d=>d.photos*RATE.editPhoto+d.reels*RATE.reel+d.trailer*RATE.trailer+(d.films>0?RATE.film+(d.films-1)*RATE.extraFilm:0)+d.albums*(RATE.album+d.sheets*RATE.sheet)+(d.rawVideo?RATE.rawVideo:0);
const total=s=>s.days.reduce((t,d)=>t+dayCost(d),0)+delivCost(s.d)+RATE.travel;
let S=null;


/* ---------- tariff ---------- */
const T=[
 ['CREW · PER DAY',[['Photographer','',RATE.photo],['Cinematographer','',RATE.video],['Assistant','',RATE.asst],['Drone','per day',RATE.drone]]],
 ['EXTRA DAYS · PER SIDE',[['Photo only','1 photographer + 1 assistant',RATE.photo+RATE.asst],['Photo + video','1 photographer, 1 cinematographer, 1 assistant',RATE.photo+RATE.video+RATE.asst],['Both sides','double the per-side price','× 2'],['Pre-wedding','counts as an extra day','As above']]],
 ['PHOTOS & ALBUMS',[['Edited photo','per photo',RATE.editPhoto],['Canvera album','per album',RATE.album],['Album design','per sheet',RATE.sheet],['RAW photos','all photos','FREE']]],
 ['FILMS',[['Reel','per reel',RATE.reel],['Trailer','',RATE.trailer],['Wedding film','first film',RATE.film],['Extra film','each',RATE.extraFilm],['RAW videos','all footage',RATE.rawVideo]]],
 ['TRAVEL',[['Within Kolkata','included in every package',RATE.travel],['Further / outside Kolkata','confirmed when you book','ON REQUEST']]]];
$('tariffGrid').innerHTML=T.map(([h,rows])=>`<div class="rate"><h3>${h}</h3>${rows.map(([n,i,v])=>`<div class="r"><span>${n}${i?`<i>${i}</i>`:''}</span><b>${v===null?'—':typeof v==='number'?inr(v):v}</b></div>`).join('')}</div>`).join('');


/* ---------- package builder ---------- */
const crewTxt=d=>[d.p&&d.p+' photo',d.v&&d.v+' video',d.a&&d.a+' assistant',d.drone&&'drone'].filter(Boolean).join(' · ');
function openPackage(i){
  const p=PACKAGES[i]; if(!S||S.pkg!==i) S={pkg:i,days:clone(p.days),d:clone(p.d)};
  $('pkImg').src='img/'+p.img+'.webp'; $('pkName').textContent=p.name; $('pkTag').textContent=p.tag;
  $('pkCredits').innerHTML=[`${p.days.length} DAYS`,`${p.d.photos} PHOTOS`,`${p.d.reels} REELS`,`${p.d.films} FILM${p.d.films>1?'S':''}`].map(x=>`<span>${x}</span>`).join('');
  const d=p.d;
  $('pkList').innerHTML=[...p.days.map(x=>`<li><b>${esc(x.name)}:</b> ${crewTxt(x)}</li>`),`<li>${d.photos} edited photos</li>`,`<li>${d.reels} reels, 1 trailer, ${d.films} film${d.films>1?'s':''}</li>`,`<li>${d.albums} Canvera albums, ${d.sheets} sheets each</li>`,`<li>All RAW photos, complimentary</li>`,`<li>₹5,000 Kolkata travel</li>`].join('');
  $('pkPrice').textContent=inr(total(p)); document.title=p.name+' · Ritography';
  renderDays(); renderDeliv();
}
function stepper(get,set,step=1){const w=document.createElement('div');w.className='stp';w.innerHTML='<button aria-label="less">−</button><span></span><button aria-label="more">+</button>';const sp=w.children[1];sp.textContent=get();
  w.children[0].onclick=()=>{set(Math.max(0,get()-step));sp.textContent=get()};w.children[2].onclick=()=>{set(get()+step);sp.textContent=get()};return w}
function toggle(get,set){const l=document.createElement('label');l.className='tog';l.innerHTML='<input type="checkbox"><span></span>';const c=l.firstChild;c.checked=get();c.onchange=()=>set(c.checked);return l}
function line(n,p,ctrl){const r=document.createElement('div');r.className='line';r.innerHTML=`<div><div class="n">${n}</div><div class="p">${p}</div></div>`;r.appendChild(ctrl);return r}
function seg(opts,cur,on){const s=document.createElement('div');s.className='seg';opts.forEach(([v,t])=>{const b=document.createElement('button');b.textContent=t;b.className=cur===v?'on':'';b.onclick=()=>on(v);s.appendChild(b)});return s}
function applyMode(d){if(d.mode==='photo'){d.p=d.sides;d.v=0;d.a=d.sides}else if(d.mode==='pv'){d.p=d.sides;d.v=d.sides;d.a=d.sides}}
function renderDays(){
  const box=$('days');box.innerHTML='';
  S.days.forEach((d,i)=>{
    const c=document.createElement('div');c.className='box'+(d.extra?' extra':'');
    c.innerHTML=`<span class="badge${d.extra?' e':''}">${d.extra?'EXTRA DAY':'IN YOUR PACKAGE'}</span><button class="rm" aria-label="Remove day">✕</button><input class="dname" value="${esc(d.name)}" aria-label="Day name">`;
    c.querySelector('.dname').oninput=e=>d.name=e.target.value;
    c.querySelector('.rm').onclick=()=>{S.days.splice(i,1);renderDays();toast('Day removed')};
    if(d.extra){c.appendChild(seg([['photo','Photo only'],['pv','Photo + video'],['custom','Pick crew']],d.mode,m=>{d.mode=m;applyMode(d);renderDays()}));
      if(d.mode!=='custom')c.appendChild(seg([[1,'One side'],[2,'Both sides']],d.sides,n=>{d.sides=n;applyMode(d);renderDays()}))}
    const L=document.createElement('div');L.style.marginTop='4px';const edit=!d.extra||d.mode==='custom';
    [['p','Photographers',RATE.photo],['v','Cinematographers',RATE.video],['a','Assistants',RATE.asst]].forEach(([k,n,pr])=>{
      if(edit)L.appendChild(line(n,inr(pr)+' each',stepper(()=>d[k],x=>d[k]=x)));
      else if(d[k])L.appendChild(line(n,inr(pr)+' each',Object.assign(document.createElement('b'),{textContent:d[k],style:'font:400 1.3rem var(--num);padding-right:14px'})))});
    L.appendChild(line('Drone',inr(RATE.drone)+' for the day',toggle(()=>d.drone,x=>d.drone=x)));
    c.appendChild(L);box.appendChild(c)});
  const ch=$('dayChips');ch.innerHTML='';
  EXTRA_DAYS.forEach(n=>{const b=document.createElement('button');b.className='chip';b.textContent='+ '+n;
    b.onclick=()=>{const d={name:n==='Other day'?'Extra day':n,extra:true,mode:'pv',sides:1,p:0,v:0,a:0,drone:false};applyMode(d);S.days.push(d);renderDays();$('days').lastElementChild.scrollIntoView({behavior:'smooth',block:'center'});toast(d.name+' added!')};ch.appendChild(b)});
}
function renderDeliv(){const b=$('deliv'),d=S.d;b.innerHTML='';
  b.appendChild(line('Edited photos',inr(RATE.editPhoto)+' per photo',stepper(()=>d.photos,x=>d.photos=x,50)));
  b.appendChild(line('Reels',inr(RATE.reel)+' per reel',stepper(()=>d.reels,x=>d.reels=x)));
  b.appendChild(line('Trailer',inr(RATE.trailer),stepper(()=>d.trailer,x=>d.trailer=x)));
  b.appendChild(line('Films',`first ${inr(RATE.film)}, each extra ${inr(RATE.extraFilm)}`,stepper(()=>d.films,x=>d.films=x)));
  b.appendChild(line('Canvera albums',inr(RATE.album)+' each + design',stepper(()=>d.albums,x=>d.albums=x)));
  b.appendChild(line('Sheets per album',inr(RATE.sheet)+' design per sheet',stepper(()=>d.sheets,x=>d.sheets=x,5)));
  b.appendChild(line('RAW videos',inr(RATE.rawVideo)+' for all footage',toggle(()=>d.rawVideo,x=>d.rawVideo=x)))}

/* ---------- result ---------- */
const li=(l,i,v)=>`<div class="li"><span>${l}${i?`<i>${i}</i>`:''}</span><b>${v}</b></div>`;
function lines(){const out=[],d=S.d;
  S.days.forEach(x=>{const r=[];if(x.p)r.push([`Photographers`,`${x.p} × ${inr(RATE.photo)}`,x.p*RATE.photo]);if(x.v)r.push([`Cinematographers`,`${x.v} × ${inr(RATE.video)}`,x.v*RATE.video]);if(x.a)r.push([`Assistants`,`${x.a} × ${inr(RATE.asst)}`,x.a*RATE.asst]);if(x.drone)r.push(['Drone','',RATE.drone]);out.push([x.name+(x.extra?' (extra)':''),r])});
  const k=[];if(d.photos)k.push(['Edited photos',`${d.photos} × ${inr(RATE.editPhoto)}`,d.photos*RATE.editPhoto]);if(d.reels)k.push(['Reels',`${d.reels} × ${inr(RATE.reel)}`,d.reels*RATE.reel]);if(d.trailer)k.push(['Trailer',`${d.trailer} × ${inr(RATE.trailer)}`,d.trailer*RATE.trailer]);
  if(d.films)k.push(['Films',d.films>1?`1 × ${inr(RATE.film)} + ${d.films-1} × ${inr(RATE.extraFilm)}`:'1 film',RATE.film+(d.films-1)*RATE.extraFilm]);
  if(d.albums)k.push([`Canvera albums, ${d.sheets} sheets each`,`${d.albums} × (${inr(RATE.album)} + ${d.sheets} × ${inr(RATE.sheet)} design)`,d.albums*(RATE.album+d.sheets*RATE.sheet)]);
  k.push(['RAW photos','','FREE']);if(d.rawVideo)k.push(['RAW videos','all footage',RATE.rawVideo]);k.push(['Travel within Kolkata','',RATE.travel]);out.push(['Keepsakes',k]);return out}
function calculate(){
  const p=PACKAGES[S.pkg];$('rPkg').textContent=p.name;
  $('rBody').innerHTML=lines().map(([h,r])=>`<h4>${esc(h)}</h4>`+r.map(([a,b,c])=>li(esc(a),b,typeof c==='number'?inr(c):c)).join('')).join('');
  $('rTotal').textContent=inr(total(S));
  $('formBox').classList.remove('hide');$('thanks').classList.add('hide');$('fErr').textContent='';
  $('result').classList.add('on');$('result').scrollTop=0;document.body.classList.add('lock');
}
function closeOverlay(){$('result').classList.remove('on');document.body.classList.remove('lock')}
function summaryText(){return lines().map(([h,r])=>h.toUpperCase()+'\n'+r.map(([a,b,c])=>`  • ${a}${b?' ('+b+')':''}: ${typeof c==='number'?inr(c):c}`).join('\n')).join('\n\n')}
async function submitQuote(){
  const name=$('fName').value.trim(),date=$('fDate').value,venue=$('fVenue').value.trim(),phone=$('fPhone').value.trim(),email=$('fEmail').value.trim(),note=$('fNote').value.trim();
  if(!name||!date||!venue||!phone){$('fErr').textContent='Please fill in names, date, venue and phone.';return}
  if(email&&!/^\S+@\S+\.\S+$/.test(email)){$('fErr').textContent='That email doesn\'t look right.';return}
  const p=PACKAGES[S.pkg], tot=inr(total(S)), when=new Date(date+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  const data={_subject:`New booking request: ${name} · ${p.name} · ${tot}`,_template:'box',_captcha:'false',
    'Bride & groom':name,'Wedding date':when,'Venue':venue,'Phone':phone,'Email':email||'not given','Package':`${p.no}: ${p.name}`,'Final price':tot,
    'Breakdown':summaryText(),'Notes':note||'none'};
  if(email)data._replyto=email;
  const btn=$('sendBtn');btn.disabled=true;btn.textContent='Sending…';$('fErr').textContent='';
  try{const r=await fetch('https://formsubmit.co/ajax/'+EMAIL_TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const j=await r.json().catch(()=>({}));if(!r.ok||String(j.success)==='false')throw new Error(j.message||'send failed');
    $('formBox').classList.add('hide');$('thanks').classList.remove('hide');$('result').scrollTop=0;
  }catch(e){
    $('fErr').innerHTML='We couldn\'t send it just now. <a href="'+mailto(data)+'">Send it by email instead</a> or message us on WhatsApp.';
  }finally{btn.disabled=false;btn.textContent='Submit my package'}
}
function mailto(d){const body=Object.entries(d).filter(([k])=>!k.startsWith('_')).map(([k,v])=>k+': '+v).join('\n\n');return 'mailto:'+EMAIL_TO+'?subject='+encodeURIComponent(d._subject)+'&body='+encodeURIComponent(body)}
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),1500)}


/* ---------- which view ---------- */
function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('hide',v.id!==id))}
function route(){const h=location.hash,m=h.match(/^#package-(\d)$/);
  if(m&&PACKAGES[m[1]-1]){openPackage(m[1]-1);show('pkgPage');scrollTo({top:0,behavior:'instant'});return}
  show('home');document.title='Tariffs & quotes · Ritography';
  if(h==='#tariff')$('tariff').scrollIntoView({behavior:'instant'});else if(h==='#packages')scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('result').classList.contains('on'))closeOverlay()});
route();

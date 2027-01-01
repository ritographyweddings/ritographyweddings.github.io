/* Opening act. Shutter opens on the logo, snaps shut, then the camera zooms through the lens into the page.
   Runs by itself in about two seconds; a tap, key or scroll opens it at once. */
(()=>{const R=document.documentElement,A=document.getElementById('act');if(!A||!R.classList.contains('act')){A&&A.remove();const f=document.getElementById('flash');f&&f.remove();return}
const bl=document.getElementById('bl');
function blades(r,turn,L,n=8){const V=i=>{const a=turn+i*2*Math.PI/n;return[r*Math.cos(a),r*Math.sin(a)]},D=i=>{const a=turn+(i+.5)*2*Math.PI/n+Math.PI/2;return[Math.cos(a),Math.sin(a)]};
 return Array.from({length:n},(_,i)=>{const v=V(i),a=D(i),b=D(i-1);return[v,[v[0]+a[0]*L,v[1]+a[1]*L],[v[0]+b[0]*L,v[1]+b[1]*L]].map(p=>p.map(x=>x.toFixed(1)).join()).join(' ')})}
const s=['#4a423b','#5b5149','#3f3832','#564c44'];
bl.innerHTML=[...s,...s].map(c=>'<polygon fill="'+c+'" stroke="#17100d" stroke-width="2.5" stroke-linejoin="round"/>').join('');
document.getElementById('lrays').innerHTML='<rect x="-70" y="-70" width="140" height="140" fill="#8a1a23"/>'+Array.from({length:20},(_,i)=>'<path transform="rotate('+i*18+')" d="M0 0L90 0L85.6 27.8Z" fill="#70131b"/>').join('');
let now=0,tapped=false,done=false;
const shutter=k=>{now=k;blades(k*76,k*1.3,220).forEach((p,i)=>bl.children[i].setAttribute('points',p));A.classList.toggle('shut',k<.06)};
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,wait=ms=>new Promise(r=>setTimeout(r,ms));
const slide=(from,to,ms,stop)=>new Promise(end=>{const t0=performance.now();(function f(t){if(stop&&stop())return end();const k=Math.min(1,Math.max(0,(t-t0)/ms));shutter(from+(to-from)*ease(k));k<1?requestAnimationFrame(f):end()})(t0);setTimeout(end,ms+400)});
function click(){try{const ac=new(window.AudioContext||webkitAudioContext)();ac.resume();[0,.09].forEach((d,k)=>{const n=ac.sampleRate*.05|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.exp(-i/n*9);const o=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();o.buffer=b;f.type='bandpass';f.frequency.value=k?1700:2900;g.gain.value=.7;o.connect(f).connect(g).connect(ac.destination);o.start(ac.currentTime+d)})}catch(e){}}
async function open(sound){if(done)return;done=true;await slide(now,0,80);if(sound)click();const F=document.getElementById('flash');F.classList.add('on');await slide(0,1,170);A.classList.add('go');R.classList.add('opened');
 await wait(460);R.classList.remove('act');A.remove();await wait(100);F.remove()}
const go=()=>{tapped=true;open(true)};
A.addEventListener('click',go);
const quick=e=>{if(!done){tapped=true;open(e.type==='keydown')}};
addEventListener('keydown',quick,{once:true});addEventListener('wheel',quick,{once:true,passive:true});addEventListener('touchmove',quick,{once:true,passive:true});
shutter(0);
(async()=>{await wait(120);if(!tapped)await slide(0,1,480,()=>tapped);if(!tapped)await wait(750);open(false)})();
})();

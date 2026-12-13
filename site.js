(()=>{
const FR=document.documentElement.lang==='fr';
const T=FR?{err:'Indiquez d’abord où se trouve la maison.',hi:'Bonjour Laura,',n:'Nom : ',h:'Maison : ',s:'Besoin : ',m:'Message : ',subj:'Ma maison à Maurice',base:'Notre base',z:['Nord','Ouest','Est','Sud']}:{err:T.err,hi:'Hello Laura,',n:'Name: ',h:'Home: ',s:'Need: ',m:'Message: ',subj:'My home in Mauritius',base:'Our base',z:['North','West','East','South']};
const nav=document.getElementById('nav'),wa=document.querySelector('.wa-float'),fill=document.getElementById('railfill'),track=document.querySelector('.track');
const onScroll=()=>{const y=scrollY;nav.classList.toggle('solid',y>40);wa.classList.toggle('on',y>innerHeight*.7);
 if(track){const r=track.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/r.height)),v=innerWidth<=860;
  fill.style.right=v?'0':(100-p*100)+'%';fill.style.bottom=v?(100-p*100)+'%':'0';}};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const rv=[...document.querySelectorAll('.reveal')].filter(el=>!el.closest('.hero'));
rv.forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms'});
const check=()=>{const H=innerHeight;for(let k=rv.length-1;k>=0;k--){const r=rv[k].getBoundingClientRect();if(r.top<H*.94&&r.bottom>-40){rv[k].classList.add('in');rv.splice(k,1)}}};
addEventListener('scroll',check,{passive:true});addEventListener('resize',check);check();
document.documentElement.classList.add('rv');
setTimeout(()=>rv.slice().forEach(el=>el.classList.add('in')),9000);
/* hero tilt */
const sw=document.getElementById('swing');
if(sw&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;sw.parentElement.style.transform=`perspective(1200px) rotateY(${x*10}deg) rotateX(${-y*6}deg)`});}
/* tabs */
const tabs=[...document.querySelectorAll('[role=tab]')];
tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(i));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')sel((i+1)%tabs.length,1);if(e.key==='ArrowLeft')sel((i-1+tabs.length)%tabs.length,1)})});
function sel(i,f){tabs.forEach((t,k)=>{const on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});if(f)tabs[i].focus()}
/* map */
const m=document.getElementById('map');
if(m)m.innerHTML=`<path d="M150 40 L210 30 L270 70 L310 130 L330 200 L320 270 L290 330 L230 370 L170 360 L120 320 L90 250 L80 180 L100 110Z" fill="#B08D4F" fill-opacity=".1" stroke="#B08D4F" stroke-width="1.4"/>`+
[[200,80,T.z[0]],[115,215,T.z[1]],[290,170,T.z[2]],[205,330,T.z[3]]].map(([x,y,t])=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Poppins,Arial" font-size="13" letter-spacing="2" fill="#6E665A">${t.toUpperCase()}</text>`).join('')+
`<circle cx="292" cy="292" r="26" fill="none" stroke="#B08D4F" stroke-opacity=".5"><animate attributeName="r" values="10;30;10" dur="3.5s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".7;0;.7" dur="3.5s" repeatCount="indefinite"/></circle><circle cx="292" cy="292" r="7" fill="#7A5C2E"/><text x="292" y="322" text-anchor="middle" font-family="Cinzel,serif" font-size="13" fill="#26221B">${T.base}</text>`;
/* form */
const f=document.getElementById('cf'),err=document.getElementById('f-err'),where=document.getElementById('f-where');let via='wa';
f.querySelectorAll('button[data-via]').forEach(b=>b.addEventListener('click',()=>{via=b.dataset.via}));
where.addEventListener('input',()=>{err.textContent=''});
f.addEventListener('submit',ev=>{ev.preventDefault();const w=where.value.trim();if(!w){err.textContent=T.err;where.focus();return}
 const n=document.getElementById('f-name').value.trim(),s=document.getElementById('f-svc').value,msg=document.getElementById('f-msg').value.trim();
 const t=[T.hi,n&&(T.n+n),T.h+w,T.s+s,msg&&(T.m+msg)].filter(Boolean).join('\n');
 location.href=via==='wa'?'https://wa.me/23058112237?text='+encodeURIComponent(t):'mailto:contact@ilotprive.com?subject='+encodeURIComponent(T.subj)+'&body='+encodeURIComponent(t)});
})();

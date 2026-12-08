const KEY='studentbuddy-taken';
let taken=[],filter='alle',sorteer='id';
try{taken=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){taken=[]}
const lijst=document.getElementById('lijst'),inp=document.getElementById('nieuw'),dl=document.getElementById('deadline'),err=document.getElementById('err');
function bewaar(){try{localStorage.setItem(KEY,JSON.stringify(taken))}catch(e){}}
function vandaag(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function datumTekst(iso){const[y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('nl-BE',{day:'numeric',month:'short',year:'numeric'})}
function verlopen(t){return !t.klaar&&!!t.deadline&&t.deadline<vandaag()}
function render(){
 lijst.innerHTML='';
 let zicht=taken.filter(t=>filter==='alle'||(filter==='open'?!t.klaar:t.klaar));
 if(sorteer==='deadline')zicht=zicht.slice().sort((a,b)=>(a.deadline||'9999')<(b.deadline||'9999')?-1:(a.deadline||'9999')>(b.deadline||'9999')?1:0);
 zicht.forEach(t=>{
  const li=document.createElement('li');if(t.klaar)li.className='done';if(verlopen(t))li.classList.add('overdue');
  const cb=document.createElement('input');cb.type='checkbox';cb.checked=t.klaar;cb.setAttribute('aria-label','Afvinken: '+t.tekst);
  cb.onchange=()=>{t.klaar=cb.checked;bewaar();render()};
  const sp=document.createElement('span');sp.textContent=t.tekst;
  const del=document.createElement('button');del.className='icon-btn';del.textContent='🗑';del.setAttribute('aria-label','Verwijderen: '+t.tekst);
  del.onclick=()=>{taken=taken.filter(x=>x.id!==t.id);bewaar();render()};
  li.append(cb,sp);
  if(t.deadline){const d=document.createElement('span');d.className='deadline';d.textContent=(verlopen(t)?'⚠️ Verlopen: ':'📅 ')+datumTekst(t.deadline);li.appendChild(d)}
  li.appendChild(del);lijst.appendChild(li)});
 if(!zicht.length){const p=document.createElement('li');p.className='empty';p.style.border='0';p.style.background='none';p.textContent=taken.length?'Geen taken in deze weergave.':'Nog geen taken. Voeg je eerste taak toe!';lijst.appendChild(p)}
 const open=taken.filter(t=>!t.klaar).length;
 document.getElementById('teller').textContent=open+(open===1?' open taak':' open taken')+' van '+taken.length;
 document.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('active',b.dataset.f===filter));
 document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('active',b.dataset.s===sorteer));
}
function voegToe(){
 const tekst=inp.value.trim();
 if(!tekst){err.textContent='Vul eerst een taak in.';inp.focus();return}
 err.textContent='';taken.push({id:Date.now(),tekst,klaar:false,deadline:dl.value||''});inp.value='';dl.value='';bewaar();render();inp.focus();
}
document.getElementById('add').onclick=voegToe;
inp.addEventListener('keydown',e=>{if(e.key==='Enter')voegToe()});
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;render()});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sorteer=b.dataset.s;render()});
render();

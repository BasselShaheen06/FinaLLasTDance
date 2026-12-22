const $=i=>document.getElementById(i),KEY=CONFIG.storageKey,E=[...CONFIG.exams].sort((a,b)=>a.date.localeCompare(b.date));
let done=[];try{done=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
done=done.filter(c=>E.some(e=>e.code===c));
document.title=CONFIG.pageTitle;
for(const id of ['title','bannerText','noteText','finishText'])$(id).textContent=CONFIG[id];
const f=(s,o)=>new Date(s+'T12:30').toLocaleDateString('en-GB',o);
E.forEach(({date,name,code,time,hall})=>{
 const l=document.createElement('label');l.className='ex'+(done.includes(code)?' done':'');
 l.innerHTML=`<span class="d">${f(date,{weekday:'short'})}<b>${f(date,{day:'numeric'})}</b>${f(date,{month:'short'})}</span><span><h2>${name}</h2><p>${code}, ${time}${hall?', '+hall:''}</p></span><input type="checkbox" aria-label="${name} done"><svg class="x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 18L98 82"/><path pathLength="1" d="M2 84L98 16"/></svg>`;
 const c=l.querySelector('input');c.checked=done.includes(code);
 c.onchange=()=>{done=c.checked?[...done,code]:done.filter(x=>x!==code);try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}
  l.classList.toggle('done',c.checked);update();
  if(c.checked){const all=done.length===E.length;boom(all?400:150);say(all?'You finished every exam!':code+' is done. '+(E.length-done.length)+' to go.');if(all)setTimeout(()=>$('end').showModal(),1400)}};
 $('list').append(l)});
function update(){
 $('fill').style.width=done.length/E.length*100+'%';$('count').textContent=done.length+' of '+E.length+' done';
 const n=E.find(e=>!done.includes(e.code));
 if(!n){$('next').textContent='Nothing left. Go rest.';return}
 const t=new Date();t.setHours(0,0,0,0);const k=Math.round((new Date(n.date+'T00:00')-t)/864e5);
 $('next').textContent='Next: '+n.name+(k>1?', in '+k+' days':k===1?', tomorrow':k===0?', today':', ready to tick')}
let tm;function say(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),2600)}
const cv=$('c'),g=cv.getContext('2d');let P=[],run=false;
function boom(n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;cv.width=innerWidth;cv.height=innerHeight;
 for(let i=0;i<n;i++)P.push({x:cv.width/2,y:cv.height*.65,vx:(Math.random()-.5)*16,vy:-Math.random()*17-3,c:['#a40e22','#fff','#5c0711','#e8394f'][i%4],r:Math.random()*6,life:130});
 if(!run){run=true;tick()}}
function tick(){g.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.life-->0);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.98;p.r+=.2;g.fillStyle=p.c;g.fillRect(p.x,p.y,9,4+7*Math.abs(Math.sin(p.r)))}
 if(P.length)requestAnimationFrame(tick);else run=false}
update();

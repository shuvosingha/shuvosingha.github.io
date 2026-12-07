(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const B=document.body.dataset.base||'';
const burger=$('.burger'),menu=$('#menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const closeDD=()=>$$('.dd.open').forEach(l=>{l.classList.remove('open');l.firstElementChild.setAttribute('aria-expanded','false')});
$$('.dd>button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const li=b.parentElement,was=li.classList.contains('open');closeDD();if(!was){li.classList.add('open');b.setAttribute('aria-expanded','true')}}));
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))closeDD()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDD()});

// Newsletter (no fake success: only reports what actually happened)
const nf=$('#news'),nm=$('#nmsg'),ep=document.body.dataset.endpoint;
nf.addEventListener('submit',e=>{
  const v=$('#nemail').value.trim();nm.className='';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){e.preventDefault();nm.textContent='Please enter a valid email address.';nm.className='err';return}
  if(!ep){e.preventDefault();nm.textContent='Newsletter is not configured yet. The site owner must add a newsletter_endpoint in _config.yml (see README).';nm.className='err';return}
  nf.action=ep;nm.textContent='Opening the subscription provider in a new tab. Please complete confirmation there.';
});

// Blog
const list=$('#plist');
if(list){
  const items=$$('.post',list),P=8;let shown=P;
  const f={cat:'',year:'',month:'',sort:'new'};
  const sel=id=>$('#'+id);
  [...new Set(items.map(i=>i.dataset.year))].sort().reverse().forEach(y=>sel('fyear').add(new Option(y,y)));
  const qs=new URLSearchParams(location.search);if(qs.get('cat')){f.cat=qs.get('cat');sel('fcat').value=f.cat}
  const render=()=>{
    const active=f.cat||f.year||f.month;
    const m=items.filter(i=>(!f.cat||i.dataset.cat===f.cat)&&(!f.year||i.dataset.year===f.year)&&(!f.month||i.dataset.month===f.month));
    m.sort((a,b)=>f.sort==='new'?b.dataset.ts-a.dataset.ts:a.dataset.ts-b.dataset.ts);
    m.forEach(i=>list.appendChild(i));
    const hideFirst=!active&&f.sort==='new';
    const vis=m.filter(i=>!(hideFirst&&i.dataset.first));
    items.forEach(i=>i.hidden=true);
    vis.slice(0,shown).forEach(i=>i.hidden=false);
    sel('more').hidden=vis.length<=shown;sel('empty').hidden=vis.length>0;
    const ft=$('#featured');if(ft)ft.hidden=!!active;
  };
  ['cat','year','month','sort'].forEach(k=>sel('f'+k).addEventListener('change',e=>{f[k]=e.target.value;shown=P;render()}));
  sel('more').addEventListener('click',()=>{shown+=P;render()});
  $$('.arch').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();f.year=a.dataset.year;f.month=a.dataset.month;sel('fyear').value=f.year;sel('fmonth').value=f.month;shown=P;render();list.scrollIntoView()}));
  $$('.catlink').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();f.cat=a.textContent;sel('fcat').value=f.cat;shown=P;render()}));
  render();

  // Site-wide search
  let idx=null;const q=sel('q'),res=sel('results'),blog=sel('blog'),clr=sel('clear');
  const run=async()=>{
    const t=q.value.trim().toLowerCase();clr.hidden=!t;
    if(!t){res.hidden=true;blog.hidden=false;return}
    if(!idx){try{idx=await (await fetch(B+'/search.json')).json()}catch{res.innerHTML='<p>Search index could not be loaded.</p>';res.hidden=false;return}}
    const w=t.split(/\s+/);
    const hits=idx.filter(d=>{const s=(d.title+' '+d.text).toLowerCase();return w.every(x=>s.includes(x))});
    res.innerHTML=`<h2 class="serif">${hits.length} result${hits.length===1?'':'s'}</h2><ul class="plain">`+hits.map(d=>`<li class="post"><p class="meta">${d.type}</p><h3 class="serif"><a href="${d.url}">${d.title.replace(/</g,'&lt;')}</a></h3></li>`).join('')+'</ul>';
    res.hidden=false;blog.hidden=true;
  };
  sel('sform').addEventListener('submit',e=>{e.preventDefault();run()});
  q.addEventListener('input',()=>{clearTimeout(q._t);q._t=setTimeout(run,200)});
  clr.addEventListener('click',()=>{q.value='';run();q.focus()});
}

// Publications
const pubs=$('#pubs');
if(pubs){
  const it=$$('.pub',pubs),pq=$('#pq'),pt=$('#ptopic'),ps=$('#psort');
  const go=()=>{const t=pq.value.toLowerCase().trim(),tp=pt.value;let n=0;
    it.sort((a,b)=>ps.value==='new'?b.dataset.year-a.dataset.year:a.dataset.year-b.dataset.year).forEach(i=>pubs.appendChild(i));
    it.forEach(i=>{const ok=(!t||t.split(/\s+/).every(x=>i.dataset.text.includes(x)))&&(!tp||i.dataset.topics.split('|').includes(tp));i.hidden=!ok;if(ok)n++});
    $('#pempty').hidden=n>0};
  [pq,pt,ps].forEach(e=>e.addEventListener('input',go));
}
})();

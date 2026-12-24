(async()=>{
const D0=await(await fetch('datos.json?v='+Date.now())).json();

// ---------- Modo de edición (#editar, o 5 toques seguidos al logo) ----------
const corto=n=>{const f=(x,s)=>String(Math.round(x*10)/10)+s;return n>=999950?f(n/1e6,'M'):n>=1000?f(n/1e3,'K'):String(Math.round(n*10)/10)};
const num=t=>{t=String(t).trim().toLowerCase();const m=t.match(/[\d.,]+/);if(!m)return NaN;let v=m[0];const r=t.slice(m.index+v.length).trim(),mult=/^(m\b|mill)/.test(r)?1e6:/^(k|mil\b)/.test(r)?1e3:1;
if(mult===1&&/^\d{1,3}([.,]\d{3})+$/.test(v))v=v.replace(/[.,]/g,'');else v=v.replace(',','.');return parseFloat(v)*mult};
const esc=v=>typeof v==='string'?v.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'):Array.isArray(v)?v.map(esc):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,esc(x)])):v;
const D=esc(D0);
const redes=D.redes.map(x=>({n:x.nombre,u:x.url,s:x.seguidores,l:x.etiqueta,d:x.periodo,m:x.principales,x:x.detalle,g:x.barras})),videos=D.videos,campanas=D.campanas;
const T='https://www.tiktok.com/@kokaagames',q=i=>document.getElementById(i);
const cifras=a=>`<div class="m">${a.map(([v,t])=>`<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>`;
const barras=([t,p])=>`<div><h3>${t}</h3>${p.map(([c,x])=>`<div class="p"><span>${c}</span><span><i style="width:${x/Math.max(...p.map(y=>y[1]))*100}%"></i></span><b>${x}%</b></div>`).join('')}</div>`;
q('tot').textContent=D.seguidores_total;q('vis').textContent=D.vistas_total;q('fecha').textContent=D.fecha;for(const k of['discord','canal','latinos'])q(k).textContent=D.comunidad[k];
q('redes').innerHTML=redes.map(o=>`<details class="card net ${o.n}"><summary><div class="top"><h2>${o.n}</h2><span class="soft">${o.d}</span></div><div class="big">${o.s} <small>${o.l}</small></div>${cifras(o.m)}</summary><div class="mas">${cifras(o.x)}${o.g.map(barras).join('')}<a class="ir" href="${o.u}">Ir a mi ${o.n}</a></div></details>`).join('');
const lista=a=>a.map(([x,t,i,c])=>{const tk=/^\d+$/.test(i);return `<a href="${tk?T+'/video/'+i:'https://www.instagram.com/reel/'+i+'/'}"><span class="cov"><img src="${c||'portada-'+i+'.jpg'}" alt="" loading="lazy"></span><b class="n">${x}</b><p>${t}</p><span class="soft">Ver en ${tk?'TikTok':'Instagram'}</span></a>`}).join('');
q('videos').innerHTML=lista(videos);
// Las 3 campañas con más vistas quedan visibles; las demás salen con "Ver más"
campanas.sort((a,b)=>num(b[0])-num(a[0]));
q('camtot').textContent=campanas.length+' videos, '+corto(campanas.reduce((a,x)=>a+num(x[0]),0))+' vistas en total';
let todas=false;const verC=()=>{q('campanas').innerHTML=lista(todas?campanas:campanas.slice(0,3));q('campanas').classList.toggle('todas',todas);q('mas').hidden=campanas.length<4;q('mas').textContent=todas?'Ver menos':'Ver más'};
q('mas').onclick=()=>{todas=!todas;verC()};verC();
document.querySelectorAll('.copiar').forEach(x=>x.onclick=async()=>{try{await navigator.clipboard.writeText('kokaa.herrera@gmail.com');x.textContent='Copiado'}catch{x.textContent='Copialo del texto'}});
const abre=v=>{q('panel').hidden=!v;q('contacto').setAttribute('aria-expanded',v)};
q('contacto').onclick=()=>abre(q('panel').hidden);
addEventListener('click',e=>{if(!e.target.closest('.ct'))abre(false)});addEventListener('keydown',e=>{if(e.key==='Escape')abre(false)});
// Los números grandes suben desde 0 la primera vez que se ven
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const ojo=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ojo.unobserve(e.target);
const n=e.target.querySelector('span')?.firstChild||e.target.firstChild,fin=n.data,m=fin.match(/^([\d.]+)(.*)$/s);if(!m)return;const d=(m[1].split('.')[1]||'').length;let t0;
const paso=t=>{t0??=t;const k=Math.min(1,(t-t0)/1100);n.data=k<1?(m[1]*(1-(1-k)**3)).toFixed(d)+m[2]:fin;if(k<1)requestAnimationFrame(paso)};requestAnimationFrame(paso)}),{threshold:.4});
document.querySelectorAll('.big').forEach(x=>ojo.observe(x))}
const igual=(nuevo,viejo)=>{const n=num(nuevo);if(isNaN(n))return null;if(/%$/.test(viejo))return Math.round(n*10)/10+'%';if(/ h$/.test(viejo))return Math.round(n)+' h';return(/^\+/.test(viejo)?'+':'')+corto(n)};
const deLink=u=>(u.match(/\/video\/(\d+)/)||u.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)/)||[])[1];
const donde={TikTok:'https://www.tiktok.com/tiktokstudio/analytics',Instagram:'https://www.instagram.com/accounts/insights/?timeframe=30',Twitch:'https://dashboard.twitch.tv/u/kokaagames/analytics',YouTube:'https://studio.youtube.com/channel/UCngK22N9ekOKlZD2r1GwFkA/analytics'};
const el=(t,p={},...h)=>{const e=Object.assign(document.createElement(t),p);e.append(...h);return e};
const val=(r,n)=>[...r.principales,...r.detalle].find(x=>x[1]===n);
const calcular=d=>{
 const tk=d.redes.find(r=>r.nombre==='TikTok'),ig=d.redes.find(r=>r.nombre==='Instagram'),v=(r,n)=>num(val(r,n)[0]);
 val(tk,'interacciones')[0]=corto(v(tk,'me gusta')+v(tk,'comentarios')+v(tk,'compartidos'));
 for(const r of[tk,ig])val(r,'interacciones por visualización')[0]=Math.round(v(r,'interacciones')/v(r,'visualizaciones')*1000)/10+'%';
 d.seguidores_total=corto(Math.round(d.redes.reduce((a,r)=>a+num(r.seguidores),0)/1000)*1000);d.vistas_total=corto(d.redes.reduce((a,r)=>a+v(r,'visualizaciones'),0));
 d.fecha=new Date().toLocaleDateString('es-GT',{day:'numeric',month:'long',year:'numeric'});return d};
const foto=a=>new Promise((ok,mal)=>{const i=new Image,u=URL.createObjectURL(a);i.onload=()=>{const c=el('canvas',{width:420,height:560}),k=Math.max(420/i.width,560/i.height);c.getContext('2d').drawImage(i,(420-i.width*k)/2,(560-i.height*k)/2,i.width*k,i.height*k);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};i.onerror=mal;i.src=u});
let abierto=false;
function editar(){
 if(abierto)return;abierto=true;
 const llave='kit-borrador';let d=JSON.parse(JSON.stringify(D0)),nid=0;
 try{const b=JSON.parse(sessionStorage.getItem(llave));if(b&&b.base===JSON.stringify(D0))d=b.d}catch{}
 const guarda=()=>{try{sessionStorage.setItem(llave,JSON.stringify({base:JSON.stringify(D0),d}))}catch{}};
 const campo=(rot,v,pon,tipo='num')=>{const i=el('input',{id:'e'+nid++,value:v,type:'text',inputMode:tipo==='num'?'text':'',autocomplete:'off'});
  i.oninput=()=>{const n=tipo==='num'?igual(i.value,v):tipo==='pct'?(p=>p>=0&&p<=100?Math.round(p):null)(num(i.value)):i.value.trim()||null;i.classList.toggle('mal',n===null);if(n!==null){pon(n);guarda()}};
  return el('label',{},el('span',{textContent:rot}),i)};
 const caja=el('div',{id:'editor'}),cuerpo=el('div',{className:'ecuerpo'}),aviso=el('p',{className:'aviso',role:'status'});
 const grupo=(t,abre,...h)=>{const s=el('details',{className:'egrupo',open:abre},el('summary',{textContent:t}),...h);cuerpo.append(s);return s};
 const rej=(...h)=>el('div',{className:'erej'},...h);
 const auto=(r,n)=>n==='interacciones por visualización'||r.nombre==='TikTok'&&n==='interacciones';
 d.redes.forEach((r,i)=>{const g=grupo(r.nombre,i===0,el('p',{className:'soft'},'Los números están en ',el('a',{href:donde[r.nombre],textContent:'tus estadísticas de '+r.nombre}),'. Usá '+r.periodo.toLowerCase()+'.'));
  g.append(rej(campo(r.etiqueta,r.seguidores,v=>r.seguidores=v),...[...r.principales,...r.detalle].filter(x=>!auto(r,x[1])).map(x=>campo(x[1],x[0],v=>x[0]=v))));
  r.barras.forEach(([t,f])=>g.append(el('h3',{textContent:t+' (%)'}),t==='Países'?el('div',{className:'epais'},...f.flatMap((x,k)=>[campo('País '+(k+1),x[0],v=>x[0]=v,'txt'),campo('%',x[1],v=>x[1]=v,'pct')])):rej(...f.map(x=>campo(x[0],x[1],v=>x[1]=v,'pct')))))});
 const videos=(t,lista,libre)=>{const g=grupo(t,false),zona=el('div');g.append(zona);
  const pinta=()=>{zona.replaceChildren(...lista.map((x,k)=>{const mini=el('img',{src:x[3]||'portada-'+x[2]+'.jpg',alt:''}),arch=el('input',{type:'file',accept:'image/*',id:'e'+nid++});
   arch.onchange=async()=>{try{x[3]=await foto(arch.files[0]);mini.src=x[3];guarda()}catch{aviso.textContent='No pude leer esa imagen.'}};
   const link=el('input',{id:'e'+nid++,type:'url',value:(/^\d+$/.test(x[2])?T+'/video/'+x[2]:x[2]?'https://www.instagram.com/reel/'+x[2]+'/':''),placeholder:'Pegá el link del video'});
   link.oninput=()=>{const n=deLink(link.value);link.classList.toggle('mal',!n);if(n){x[2]=n;guarda()}};
   const f=el('div',{className:'evid'},mini,el('div',{className:'erej'},campo('Vistas',x[0],v=>x[0]=v),campo('Título',x[1],v=>x[1]=v,'txt'),el('label',{className:'ancho'},el('span',{textContent:'Link del video'}),link),el('label',{className:'ancho'},el('span',{textContent:'Portada (si cambiás el video)'}),arch)));
   if(libre)f.append(el('button',{type:'button',className:'quita',textContent:'Quitar',onclick:()=>{lista.splice(k,1);guarda();pinta()}}));return f}))};pinta();
  if(libre)g.append(el('button',{type:'button',textContent:'Agregar campaña',onclick:()=>{lista.push(['0','Título del video','','']);guarda();pinta()}}))};
 videos('Videos más vistos',d.videos,false);videos('Campañas',d.campanas,true);
 grupo('Comunidad (miembros)',false,rej(campo('Discord',d.comunidad.discord,v=>d.comunidad.discord=v),campo('Canal de difusión',d.comunidad.canal,v=>d.comunidad.canal=v),campo('Latinos RP',d.comunidad.latinos,v=>d.comunidad.latinos=v)));
 const cerrar=()=>{caja.remove();abierto=false;document.body.style.overflow='';if(location.hash==='#editar')history.replaceState(null,'',location.pathname+location.search)};
 const boton=el('button',{type:'button',id:'guardar',textContent:'Copiar datos para guardar'});
 boton.onclick=async()=>{
  if(caja.querySelector('.mal')||d.campanas.some(x=>!x[2])){for(const m of caja.querySelectorAll('.mal'))m.closest('details').open=true;aviso.textContent='Revisá los campos en rojo y que cada campaña tenga su link.';return}
  const t=JSON.stringify(calcular(JSON.parse(JSON.stringify(d))),null,1)+'\n';let ok=true;
  try{await navigator.clipboard.writeText(t)}catch{ok=false}
  aviso.replaceChildren(ok?'Datos copiados. Ahora abrí ':'Copiá todo este texto y abrí ',el('a',{href:'https://github.com/media-kokaagames/media-kokaagames.github.io/edit/main/datos.json',target:'_blank',rel:'noopener',textContent:'el archivo de datos en GitHub'}),', borrá todo lo que tiene, pegá lo copiado y tocá "Commit changes". En unos minutos se ve en la página.');
  if(!ok)aviso.append(el('textarea',{readOnly:true,value:t,onfocus:e=>e.target.select()}))};
 caja.append(el('div',{className:'ecab'},el('h2',{textContent:'Editar datos'}),el('button',{type:'button',className:'suave',textContent:'Cerrar',onclick:cerrar})),el('p',{className:'soft enota',textContent:'Podés escribir 96500, 96.5K o 96,5 mil. Los totales, los porcentajes de interacción y la fecha se calculan solos.'}),cuerpo,el('div',{className:'epie'},aviso,boton));
 document.body.append(caja);document.body.style.overflow='hidden'}
let toques=[];document.querySelector('.kg').addEventListener('click',()=>{const t=Date.now();toques=[...toques.filter(x=>t-x<2500),t];if(toques.length>=5){toques=[];editar()}});
const ruta=()=>{if(location.hash==='#editar')editar()};addEventListener('hashchange',ruta);ruta();

})();

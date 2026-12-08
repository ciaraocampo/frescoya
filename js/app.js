/* Para usar tus imágenes PNG: ponlas en la carpeta img/ con estos nombres (manzana.png, etc.).
   Si no existen, se muestra un emoji temporal. */
const P=[
 {n:"Manzana",c:"Frutas",p:35,u:"kg",d:"Fruta dulce y crujiente, rica en fibra.",us:"Snack, postres, jugos, ensaladas.",ca:"Fuente de vitamina C, se conserva semanas."},
 {n:"Plátano",c:"Frutas",p:25,u:"kg",d:"Fruta suave y energética.",us:"Desayunos, licuados, repostería.",ca:"Rico en potasio, madura rápido."},
 {n:"Fresa",c:"Frutas",p:60,u:"caja",d:"Fruta pequeña, jugosa y aromática.",us:"Postres, mermeladas, smoothies.",ca:"Antioxidantes, delicada y perecedera."},
 {n:"Zanahoria",c:"Verduras",p:18,u:"kg",d:"Raíz naranja, dulce y crujiente.",us:"Ensaladas, sopas, jugos, guisos.",ca:"Vitamina A, buena para la vista."},
 {n:"Brócoli",c:"Verduras",p:40,u:"pza",d:"Verdura verde en forma de árbol.",us:"Al vapor, cremas, salteados.",ca:"Hierro y vitamina K, bajo en calorías."},
 {n:"Jitomate",c:"Verduras",p:28,u:"kg",d:"Fruto rojo muy usado como verdura.",us:"Salsas, ensaladas, sopas, guisos.",ca:"Licopeno, jugoso y versátil."},
 {n:"Aguacate",c:"Frutas",p:55,u:"kg",d:"Fruto cremoso de sabor suave.",us:"Guacamole, tostadas, ensaladas.",ca:"Grasas saludables, madura en días."},
 {n:"Lechuga",c:"Verduras",p:22,u:"pza",d:"Hoja verde fresca y ligera.",us:"Ensaladas, tacos, sándwiches.",ca:"Mucha agua, se consume fresca."}
];
const slug=p=>p.n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const img=p=>`<span class="ph"><img src="img/${slug(p)}.png" data-l="${p.n[0]}" alt="${p.n}" onerror="ie(this)"></span>`;
function ie(el){const x=['png','jpg','jpeg','webp'],i=+(el.dataset.i||0)+1;if(i<x.length){el.dataset.i=i;el.src=el.src.replace(/\.\w+$/,'.'+x[i])}else el.replaceWith(el.dataset.l||'')}
function heroErr(el){if(el.dataset.t)return el.replaceWith('');el.dataset.t=1;el.outerHTML=['manzana','fresa','zanahoria','brocoli'].map(n=>`<img src="img/${n}.png" alt="" style="height:90px;margin:0 6px;mix-blend-mode:multiply" onerror="this.remove()">`).join('')}
const $=id=>document.getElementById(id);
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
async function hash(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return btoa(unescape(encodeURIComponent(t)))}}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cat="Todos",cart=LS.get('fy_cart',{}),tab='login';
function cats(){const c=["Todos","Frutas","Verduras"];document.getElementById('cats').innerHTML=c.map(x=>`<button class="${x==cat?'on':''}" onclick="cat='${x}';cats();grid()">${x}</button>`).join('')}
function grid(){
 const q=($('q')?$('q').value:'').toLowerCase(),o=$('ord')?$('ord').value:'';
 let l=P.map((p,i)=>({p,i})).filter(x=>(cat=="Todos"||x.p.c==cat)&&x.p.n.toLowerCase().includes(q));
 if(o=='asc')l.sort((a,b)=>a.p.p-b.p.p);if(o=='desc')l.sort((a,b)=>b.p.p-a.p.p);if(o=='az')l.sort((a,b)=>a.p.n.localeCompare(b.p.n));
 $('grid').innerHTML=l.map(({p,i})=>`<div class="card"><div onclick="qv(${i})" style="cursor:pointer" title="Ver detalles">${img(p)}<b>${p.n}</b><span>${p.c}</span></div><div class="price">$${p.p} / ${p.u}</div><button onclick="add(${i})">Agregar</button></div>`).join('')||'<p style="grid-column:1/-1;text-align:center">No encontramos productos.</p>'}
function qv(i){const p=P[i];$('qvt').textContent=p.n;$('qvb').innerHTML=`${img(p)}<div class="price">$${p.p} / ${p.u}</div><p><b>Descripción:</b> ${p.d}</p><p><b>Usos:</b> ${p.us}</p><p><b>Características:</b> ${p.ca}</p><button class="pay" onclick="add(${i});qvc()">Agregar al carrito</button>`;$('qvm').classList.add('open');$('ov3').classList.add('open')}
function qvc(){$('qvm').classList.remove('open');$('ov3').classList.remove('open')}
let tt;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),1800)}
function tabla(){document.getElementById('tb').innerHTML=P.slice(0,6).map(p=>`<tr><td><b>${p.n}</b></td><td class="c">${img(p)}</td><td>${p.d}</td><td>${p.us}</td><td>${p.ca}</td></tr>`).join('')}
function toggleCart(){document.getElementById("drawer").classList.toggle("open");document.getElementById("ov").classList.toggle("open")}
function add(i){cart[i]=(cart[i]||0)+1;draw();toast(P[i].n+' agregado al carrito');const b=document.querySelector('.cartbtn:not(.acc)');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function chg(i,d){cart[i]+=d;if(cart[i]<=0)delete cart[i];draw()}
function draw(){LS.set("fy_cart",cart);const k=Object.keys(cart);let t=0,n=0;
 document.getElementById('items').innerHTML=k.length?k.map(i=>{const p=P[i],q=cart[i];t+=p.p*q;n+=q;return `<div class="item">${img(p)}<div class="n"><b>${p.n}</b><br><small>$${p.p} / ${p.u}</small></div><button onclick="chg(${i},-1)">−</button><b>${q}</b><button onclick="chg(${i},1)">+</button><b style="width:70px;text-align:right">$${(p.p*q).toFixed(2)}</b></div>`}).join(''):'<p style="text-align:center">Tu carrito está vacío </p>';
 document.getElementById('tot').textContent='$'+t.toFixed(2);document.getElementById('cnt').textContent=n;document.getElementById('pm').textContent=''}
async function pagar(){
 const k=Object.keys(cart);
 if(!k.length){$('pm').textContent='Agrega productos primero.';return}
 if(!me){toggleCart();tab='login';toggleAcc(true);say('Inicia sesión o regístrate para finalizar tu compra.');return}
 const r=await api('order',{items:k.map(i=>({n:P[i].n,q:cart[i],p:P[i].p}))});
 if(r.error){$('pm').textContent=r.error;return}
 me=r.user;cart={};draw();accView();$('pm').textContent='Pedido realizado y guardado en tu cuenta.'}
let me=null,lang='es';
let local=false;
async function api(a,d){
 if(!local){try{const r=await fetch('api.php?a='+a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d||{})});const j=JSON.parse(await r.text());if(!(j.error&&/base de datos/.test(j.error)))return j}catch(e){}local=true}
 return localApi(a,d||{})}
async function localApi(a,d){
 const users=LS.get('fy_users',[]),cur=()=>users.find(u=>u.email===LS.get('fy_session',null));
 const view=u=>{if(!u)return null;const x={...u};delete x.pass;x.admin=users[0]&&users[0].email===u.email?1:0;if(x.admin){x.todos=users.flatMap(w=>w.pedidos.map(p=>({folio:p.id,total:p.total,fecha:p.fecha,nombre:w.nombre,email:w.email}))).reverse();x.clientes=users.length}return x};
 if(a=='register'){const e=d.email.trim().toLowerCase();if(users.some(u=>u.email==e))return{error:'Ese correo ya está registrado.'};users.push({nombre:d.nombre,email:e,tel:d.tel,dir:d.dir,pass:await hash(d.pass),fecha:new Date().toLocaleDateString('es-MX'),pedidos:[]});LS.set('fy_users',users);LS.set('fy_session',e);return{user:view(cur())}}
 if(a=='login'){const e=d.email.trim().toLowerCase(),u=users.find(x=>x.email==e);if(!u||u.pass!==await hash(d.pass))return{error:'Correo o contraseña incorrectos.'};LS.set('fy_session',e);return{user:view(u)}}
 if(a=='logout'){LS.set('fy_session',null);return{ok:1}}
 if(a=='me')return{user:view(cur())};
 if(a=='order'){const u=cur();if(!u)return{error:'Inicia sesión primero.'};let t=0;d.items.forEach(i=>t+=i.q*i.p);const id='FY-'+Date.now().toString().slice(-6),fe=new Date().toLocaleString('es-MX');u.pedidos.push({id,fecha:fe,items:d.items,total:t});LS.set('fy_users',users);
  const txt=`==== PEDIDO ${id} ====\nFecha: ${fe}\nCliente: ${u.nombre} (${u.email})\nTel: ${u.tel}\nDirección: ${u.dir}\n`+d.items.map(i=>`- ${i.q} x ${i.n} @ $${i.p.toFixed(2)} = $${(i.q*i.p).toFixed(2)}`).join('\n')+`\nTOTAL: $${t.toFixed(2)}\n`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download='pedido-'+id+'.txt';a.click();
  return{user:view(u)}}
 return{error:'Acción no válida.'}}
const note=()=>local?'<p style="font-size:.78rem;text-align:center;color:#6d7f74;margin-top:10px">Modo local: al comprar se descarga un archivo .txt con tu pedido.</p>':'';
function say(t){$('an').textContent=t||''}
function toggleAcc(f){const m=$('modal'),o=$('ov2'),op=f===undefined?!m.classList.contains('open'):f;m.classList.toggle('open',op);o.classList.toggle('open',op);if(op){say('');accView()}}
function setTab(t){tab=t;say('');accView()}
function accView(){
 const u=me;$('accbtn').textContent=u?u.nombre.split(' ')[0]:'Iniciar sesión';
 if(!u){
  $('mt').textContent=tab=='login'?'Iniciar sesión':'Crear cuenta';
  const tabs=`<div class="tabs"><button class="${tab=='login'?'on':''}" onclick="setTab('login')">Iniciar sesión</button><button class="${tab=='reg'?'on':''}" onclick="setTab('reg')">Registrarme</button></div>`;
  $('mbody').innerHTML=tab=='login'?tabs+`<form class="f" onsubmit="login(event)"><label>Correo</label><input name="email" type="email" required><label>Contraseña</label><input name="pass" type="password" required><button class="pay" type="submit">Entrar</button></form>`
  :tabs+`<form class="f" onsubmit="reg(event)"><label>Nombre completo</label><input name="nombre" required><label>Correo</label><input name="email" type="email" required><label>Teléfono</label><input name="tel" type="tel" required><label>Dirección de entrega</label><input name="dir" required><label>Contraseña (mínimo 6 caracteres)</label><input name="pass" type="password" required><label>Confirmar contraseña</label><input name="pass2" type="password" required><button class="pay" type="submit">Crear cuenta</button></form>`+note();
  return}
 $('mt').textContent='Mi cuenta';
 const ped=[...u.pedidos].reverse().map(p=>`<div class="ped"><b>Pedido ${esc(p.id)}</b> <small>${esc(p.fecha)}</small><br>${p.items.map(i=>`${i.q} x ${esc(i.n)}`).join(', ')}<br><b>Total: $${p.total.toFixed(2)}</b></div>`).join('');
 const adm=u.admin?`<h3>Panel de administrador (${u.clientes} clientes)</h3>${u.todos.map(p=>`<div class="ped"><b>${esc(p.folio)}</b> <small>${esc(p.fecha)}</small><br>${esc(p.nombre)} · ${esc(p.email)}<br><b>$${(+p.total).toFixed(2)}</b></div>`).join('')||'<p>Sin pedidos todavía.</p>'}`:'';
 $('mbody').innerHTML=`<div class="perfil"><p><b>Nombre:</b> ${esc(u.nombre)}</p><p><b>Correo:</b> ${esc(u.email)}</p><p><b>Teléfono:</b> ${esc(u.tel)}</p><p><b>Dirección:</b> ${esc(u.dir)}</p><p><b>Cliente desde:</b> ${esc(u.fecha)}</p></div><h3>Mis pedidos (${u.pedidos.length})</h3>${ped||'<p>Aún no has hecho pedidos.</p>'}${adm}<button class="out" onclick="logout()">Cerrar sesión</button>${note()}`}
async function reg(e){e.preventDefault();const f=e.target,v=n=>f[n].value.trim();
 if(f.pass.value!==f.pass2.value)return say('Las contraseñas no coinciden.');
 const r=await api('register',{nombre:v('nombre'),email:v('email'),tel:v('tel'),dir:v('dir'),pass:f.pass.value});
 if(r.error)return say(r.error);me=r.user;say('');accView()}
async function login(e){e.preventDefault();const f=e.target,r=await api('login',{email:f.email.value,pass:f.pass.value});
 if(r.error)return say(r.error);me=r.user;say('');accView()}
async function logout(){await api('logout');me=null;tab='login';accView()}
async function init(){const r=await api('me');me=r.user||null;accView()}
/* Traducción ES/EN */
const EN={"Inicio":"Home","Catálogo":"Catalog","Productos":"Products","Ventajas":"Advantages","Impacto":"Impact","Carrito":"Cart","Encuesta":"Survey","Iniciar sesión":"Log in","Registrarme":"Sign up","Crear cuenta":"Create account","Entrar":"Enter","Cerrar sesión":"Log out","Mi cuenta":"My account","Mi carrito":"My cart","Total":"Total","Finalizar compra":"Checkout","Envío gratis desde $200":"Free shipping over $200","Tu carrito está vacío":"Your cart is empty","Agregar":"Add",
"Frutas y verduras frescas, directo a tu puerta":"Fresh fruits and vegetables, delivered to your door","Ofertas de la semana":"Weekly deals","Todos":"All","Frutas":"Fruits","Verduras":"Vegetables","Elige tus productos favoritos":"Choose your favorite products","Nuestros productos estrella":"Our star products","Conoce sus características":"Learn about their features",
"Nombre":"Name","Icono":"Icon","Descripción":"Description","Usos más comunes":"Common uses","Características":"Features","Ventajas y desventajas":"Pros and cons","Lo bueno y lo que debemos mejorar":"The good and what we must improve","Desventajas":"Disadvantages",
"Compras desde casa sin filas ni traslados.":"Shop from home with no lines or travel.","Productos frescos directo del productor.":"Fresh products straight from the producer.","Precios justos y ofertas de temporada.":"Fair prices and seasonal deals.","Ahorro de tiempo en el día a día.":"Saves time every day.","Fomenta una alimentación más sana.":"Encourages healthier eating.",
"Requiere internet y un teléfono o computadora.":"Requires internet and a phone or computer.","No puedes tocar ni elegir pieza por pieza.":"You can't touch or pick each piece.","La entrega puede retrasarse por clima o tráfico.":"Delivery may be delayed by weather or traffic.","Algunos productos se agotan por temporada.":"Some products sell out seasonally.","Puede generar empaques extra si no se cuida.":"May create extra packaging if not managed.",
"Impacto de FrescoYa":"FrescoYa's impact","En cuatro ámbitos de la vida diaria":"In four areas of daily life","Laboral":"Work","Estudiantil":"Students","Social":"Social","Ecológico":"Ecological",
"Genera empleo para productores, repartidores y personal de empaque, y permite a pequeños agricultores vender sin intermediarios.":"Creates jobs for producers, couriers and packers, and lets small farmers sell without middlemen.","Los estudiantes ahorran tiempo y dinero, y acceden a comida saludable que mejora su energía y concentración.":"Students save time and money and get healthy food that boosts energy and focus.","Acerca el campo a la ciudad, apoya la economía local y facilita el acceso a alimentos nutritivos a más familias.":"Brings the countryside to the city, supports the local economy and gives more families access to nutritious food.","Reduce el desperdicio al vender por pedido, favorece el consumo local y promueve empaques reutilizables.":"Reduces waste by selling on demand, favors local consumption and promotes reusable packaging.",
"Encuesta de satisfacción":"Satisfaction survey","Tu opinión nos ayuda a mejorar":"Your opinion helps us improve","Enviar":"Send","Correo":"Email","Contraseña":"Password","Teléfono":"Phone","Nombre completo":"Full name","Dirección de entrega":"Delivery address"};
function tr(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentNode.closest('script,style'))continue;const t=n.nodeValue.trim();if(!t)continue;let nv=null;
 if(lang=='en'){const k=n._o!==undefined?n._o:t;if(EN[k]){if(n._o===undefined)n._o=t;nv=n.nodeValue.replace(t,EN[k])}}
 else if(n._o!==undefined)nv=n.nodeValue.replace(t,n._o);
 if(nv!==null&&nv!==n.nodeValue)n.nodeValue=nv}}
function setLang(l){lang=l;document.documentElement.lang=l;tr()}
new MutationObserver(tr).observe(document.body,{childList:true,subtree:true,characterData:true});
cats();grid();tabla();draw();init();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.06});
document.querySelectorAll('section').forEach(s=>{s.classList.add('rv');io.observe(s)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){qvc();toggleAcc(false);$('drawer').classList.remove('open');$('ov').classList.remove('open')}});
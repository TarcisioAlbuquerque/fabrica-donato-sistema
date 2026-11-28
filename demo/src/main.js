import './styles.css';

const talitas = [
  ['Queso',50],['Orégano',50],['Original',50],['Calabaza',50],['Mix de semillas',60],
  ['Sésamo',50],['Chía',50],['Lino',50],['Salvado',50],['Pizza',50],
  ['Original sin sal',50],['Salvado sin sal',50],['Cebolla',50],['Jamón',50]
];
const state = {
  view:'dashboard',
  orders:[
    {id:'DN-1048',client:'Almacén La Esquina',kind:'Entrega',address:'Calle 12 845, La Plata',date:'Hoy',status:'En preparación',items:'Queso × 2 cajas · Orégano × 1 caja',units:150},
    {id:'DN-1047',client:'María López',kind:'Retiro',address:'Retira en fábrica',date:'Hoy',status:'Listo',items:'Original × 1 caja · Chía × 20 paquetes',units:70},
    {id:'DN-1046',client:'Distribuidora Norte',kind:'Entrega',address:'Av. 7 2230, La Plata',date:'Mañana',status:'Confirmado',items:'Mix de semillas × 3 cajas',units:180}
  ],
  cart:{},delivery:'Entrega',customer:'Comercial San Martín',selected:new Set(['DN-1047']),routeOrder:['DN-1048','DN-1047']
};
const $ = (s)=>document.querySelector(s);
const fmt = n=>new Intl.NumberFormat('es-AR').format(n);
function shell(){
  $('#app').innerHTML = `
    <aside class="sidebar">
      <div class="brand"><span class="brand-mark">D</span><div><b>DONATTO</b><small>Sistema de gestión</small></div></div>
      <div class="workspace-label">ESPACIO DE TRABAJO</div>
      <nav>
        <button data-view="dashboard" class="nav-item active"><span>▦</span> Resumen</button>
        <button data-view="orders" class="nav-item"><span>▤</span> Pedidos <i>3</i></button>
        <button data-view="preparation" class="nav-item"><span>◫</span> Preparación</button>
        <button data-view="production" class="nav-item"><span>◷</span> Producción</button>
        <button data-view="inventory" class="nav-item"><span>▥</span> Inventario</button>
        <button data-view="delivery" class="nav-item"><span>⌁</span> Entregas</button>
        <button data-view="supplies" class="nav-item"><span>▧</span> Materias primas</button>
      </nav>
      <div class="sidebar-bottom"><div class="avatar">VA</div><div><b>Vani Admin</b><small>Administración</small></div><span class="online"></span></div>
    </aside>
    <main class="main">
      <header class="topbar"><div class="crumb">Donatto <span>/</span> <b id="crumb">Resumen</b></div><div class="top-actions"><span class="demo-pill">● DEMO INTERACTIVA</span><button class="icon-btn" title="Notificaciones">♧</button><div class="avatar small">VA</div></div></header>
      <section id="content" class="content"></section>
    </main>
    <div id="toast" class="toast"></div>`;
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.view)));
  render();
}
function navigate(view){state.view=view;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));$('#crumb').textContent=({dashboard:'Resumen',orders:'Pedidos',preparation:'Preparación',production:'Producción',inventory:'Inventario',delivery:'Entregas',supplies:'Materias primas',client:'Portal del cliente'})[view];render();}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400);}
function heading(kicker,title,desc,action=''){return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`;}
function status(s){let c=s==='Listo'?'green':s==='En preparación'?'amber':s==='Entregado'?'muted':'blue';return `<span class="status ${c}">${s}</span>`;}
function render(){
 const c=$('#content');
 const views={dashboard:dashboard,orders:orders,preparation:preparation,production:production,inventory:inventory,delivery:delivery,supplies:supplies,client:client};
 c.innerHTML=(views[state.view]||dashboard)();
 bind();
}
function dashboard(){return `
 ${heading('SÁBADO · 28 NOVIEMBRE','Buen día, Vani','Este es el estado general de la operación de hoy.', '<button class="btn primary" data-go="orders">Ver pedidos <span>→</span></button>')}
 <div class="metric-grid">
  <article class="metric"><div class="metric-top">Pedidos por revisar <span class="metric-icon">▤</span></div><strong>08</strong><small class="positive">+2 desde ayer</small></article>
  <article class="metric"><div class="metric-top">En preparación <span class="metric-icon">◫</span></div><strong>04</strong><small>Pedidos confirmados</small></article>
  <article class="metric"><div class="metric-top">Listos para salir <span class="metric-icon">✓</span></div><strong>06</strong><small>Entrega o retiro</small></article>
  <article class="metric"><div class="metric-top">Producción de hoy <span class="metric-icon">◷</span></div><strong>3 <em>sabores</em></strong><small>Jornada en marcha</small></article>
 </div>
 <div class="dashboard-grid">
  <section class="panel"><div class="panel-head"><div><h2>Pedidos recientes</h2><p>Seguimiento de los últimos pedidos</p></div><button class="text-btn" data-go="orders">Ver todos →</button></div>
  <div class="table-wrap"><table><thead><tr><th>PEDIDO</th><th>CLIENTE</th><th>MODALIDAD</th><th>ESTADO</th></tr></thead><tbody>${state.orders.map(o=>`<tr><td><b>${o.id}</b><small>${o.date}</small></td><td>${o.client}</td><td>${o.kind}</td><td>${status(o.status)}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="panel production-card"><div class="panel-head"><div><h2>Producción de hoy</h2><p>Plan de la jornada</p></div><span class="live-dot">EN MARCHA</span></div>
   <div class="progress-row"><span>Queso</span><b>6 tandas</b></div><div class="progress"><i style="width:82%"></i></div>
   <div class="progress-row"><span>Orégano</span><b>4 tandas</b></div><div class="progress"><i style="width:55%"></i></div>
   <div class="progress-row"><span>Original</span><b>4 tandas</b></div><div class="progress"><i style="width:35%"></i></div>
   <button class="btn secondary full" data-go="production">Ver producción</button>
  </section>
 </div>
 <div class="quick-strip"><div><span class="quick-icon">✦</span><div><b>Portal de pedidos para clientes</b><small>Probá la experiencia de compra desde el otro lado.</small></div></div><button class="btn dark" data-go="client">Abrir portal cliente ↗</button></div>`;}
function orders(){return `
 ${heading('GESTIÓN COMERCIAL','Pedidos','Revisá los pedidos recibidos y confirmá cuáles pasan a preparación.', '<button class="btn primary" data-go="client">＋ Simular pedido</button>')}
 <div class="filter-row"><button class="filter active">Todos <b>${state.orders.length}</b></button><button class="filter">Pendientes</button><button class="filter">Confirmados</button><button class="filter">En preparación</button><button class="filter">Listos</button></div>
 <section class="panel"><div class="table-wrap"><table><thead><tr><th>PEDIDO</th><th>CLIENTE</th><th>DETALLE</th><th>MODALIDAD</th><th>ESTADO</th><th></th></tr></thead><tbody>${state.orders.map(o=>`<tr><td><b>${o.id}</b><small>${o.date}</small></td><td>${o.client}</td><td>${o.items}</td><td>${o.kind}</td><td>${status(o.status)}</td><td><button class="mini-btn" data-order="${o.id}">Ver</button></td></tr>`).join('')}</tbody></table></div></section>`;}
function preparation(){const arr=state.orders.filter(o=>['Confirmado','En preparación','Listo'].includes(o.status));return `
 ${heading('OPERACIÓN','Preparación de pedidos','El pedido se prepara completo. Solo cuando está armado se marca como listo.')}
 <div class="notice"><span>ⓘ</span><div><b>Regla de preparación</b><p>Si falta algún producto o cantidad, el pedido permanece en preparación hasta poder completarlo íntegramente.</p></div></div>
 <div class="prep-grid">${arr.map(o=>`<article class="panel prep-card"><div class="prep-top"><b>${o.id}</b>${status(o.status)}</div><h3>${o.client}</h3><p class="muted-text">${o.items}</p><div class="prep-meta"><span>▦ ${o.units} paquetes</span><span>⌖ ${o.kind}</span></div>${o.status==='Listo'?'<div class="done-note">✓ Pedido completo y listo</div>':`<button class="btn primary full" data-ready="${o.id}">Marcar como listo</button>`}</article>`).join('')}</div>`;}
function production(){return `
 ${heading('FABRICACIÓN','Producción','Planificá la jornada y registrá los resultados reales al finalizar.','<button class="btn primary" data-action="plan">＋ Ajustar planificación</button>')}
 <div class="two-col"><section class="panel"><div class="panel-head"><div><h2>Producción de hoy</h2><p>Plan de trabajo · Jornada en marcha</p></div><span class="live-dot">EN MARCHA</span></div>
 ${[['Queso','6 tandas','3 carros'],['Orégano','4 tandas','2 carros'],['Original','4 tandas','2 carros']].map(x=>`<div class="plan-line"><div><b>${x[0]}</b><small>${x[2]}</small></div><strong>${x[1]}</strong><span class="tag">En marcha</span></div>`).join('')}
 <button class="btn secondary full" data-action="close-production">Registrar cierre de jornada</button></section>
 <section class="panel"><div class="panel-head"><div><h2>Sugerencia para mañana</h2><p>Según pedidos y mínimos de stock</p></div></div><div class="suggestion"><span class="suggestion-icon">✦</span><div><b>Queso · 6 tandas</b><small>Prioridad: pedidos confirmados</small></div></div><div class="suggestion"><span class="suggestion-icon">✦</span><div><b>Mix de semillas · 4 tandas</b><small>Prioridad: reposición de stock</small></div></div><button class="btn secondary full" data-action="accept-plan">Aceptar sugerencia</button></section></div>
 <div class="notice subtle"><span>↗</span><div><b>La producción en marcha no es stock disponible.</b><p>El inventario se actualiza únicamente al registrar el cierre completo de la jornada.</p></div></div>`;}
function inventory(){return `
 ${heading('CONTROL DE EXISTENCIAS','Inventario','Productos terminados expresados en paquetes, cajas cerradas y unidades sueltas.')}
 <div class="metric-grid compact"><article class="metric"><div class="metric-top">Paquetes en stock</div><strong>4.280</strong><small>Stock físico registrado</small></article><article class="metric"><div class="metric-top">Reservados</div><strong>630</strong><small>Pedidos confirmados</small></article><article class="metric"><div class="metric-top">Disponibles</div><strong>3.650</strong><small>Físico menos reservado</small></article></div>
 <section class="panel"><div class="panel-head"><div><h2>Existencias por sabor</h2><p>Valores de muestra para la presentación</p></div><button class="btn secondary" data-action="stock-count">＋ Nuevo conteo</button></div><div class="table-wrap"><table><thead><tr><th>SABOR</th><th>CAJAS CERRADAS</th><th>SUELTOS</th><th>TOTAL PAQUETES</th><th>ESTADO</th></tr></thead><tbody>${[['Queso',18,12,912],['Orégano',12,8,608],['Original',20,0,1000],['Calabaza',8,15,415],['Mix de semillas',5,10,310],['Sésamo',7,5,355]].map((x,i)=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${x[2]}</td><td><b>${fmt(x[3])}</b></td><td>${i===3?'<span class="status amber">Stock bajo</span>':'<span class="status green">Disponible</span>'}</td></tr>`).join('')}</tbody></table></div></section>`;}
function delivery(){const selected=state.orders.filter(o=>state.selected.has(o.id));return `
 ${heading('LOGÍSTICA','Entregas y retiros','Seleccioná los pedidos listos que saldrán a reparto y organizá el recorrido.')}
 <div class="delivery-layout"><section class="panel"><div class="panel-head"><div><h2>Pedidos listos</h2><p>Seleccioná los pedidos que llevará el repartidor</p></div><span class="status green">Disponibles</span></div>
 ${state.orders.filter(o=>o.status==='Listo'||o.status==='En preparación').map(o=>`<label class="delivery-item"><input type="checkbox" data-select="${o.id}" ${state.selected.has(o.id)?'checked':''} ${o.status!=='Listo'?'disabled':''}><span class="check-ui"></span><span class="delivery-copy"><b>${o.client}</b><small>${o.id} · ${o.address}</small></span><span class="units">${o.units} paq.</span>${status(o.status)}</label>`).join('')}
 <button class="btn primary full" data-action="build-route">Organizar ruta (${selected.length}) →</button></section>
 <section class="panel route-panel"><div class="panel-head"><div><h2>Ruta sugerida</h2><p>Orden optimizado editable</p></div><span class="route-icon">⌁</span></div>
 <div class="route-map"><div class="map-grid"></div><svg viewBox="0 0 340 180" aria-label="Vista ilustrativa del recorrido"><path d="M44 130 L115 95 L190 115 L275 42" fill="none" stroke="#a5b94d" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 6"/><circle cx="44" cy="130" r="9" fill="#20231c"/><circle cx="115" cy="95" r="9" fill="#a5b94d"/><circle cx="190" cy="115" r="9" fill="#a5b94d"/><circle cx="275" cy="42" r="9" fill="#a5b94d"/></svg><span class="map-label">LA PLATA · RECORRIDO ILUSTRATIVO</span></div>
 <div id="route-stops">${selected.map((o,i)=>`<div class="stop"><span class="stop-num">${i+1}</span><div><b>${o.client}</b><small>${o.address}</small></div><span class="drag">↕</span></div>`).join('')||'<p class="muted-text">Seleccioná pedidos listos para armar una ruta.</p>'}</div>
 <button class="btn dark full" data-action="maps" ${selected.length?'':'disabled'}>Abrir ruta en Google Maps ↗</button><small class="helper">La ruta se puede ajustar antes de abrir Maps. El pedido no se marca como entregado al crear la ruta.</small></section></div>`;}
function supplies(){return `
 ${heading('ABASTECIMIENTO','Materias primas','Consulta de consumos estimados y necesidades de reposición.')}
 <div class="notice"><span>ⓘ</span><div><b>Estimaciones, no movimientos de stock</b><p>En esta etapa, el consumo estimado no descuenta automáticamente el inventario de materias primas.</p></div></div>
 <section class="panel"><div class="panel-head"><div><h2>Necesidades estimadas</h2><p>Según la planificación de producción de muestra</p></div><span class="status blue">Proyección</span></div><div class="supply-list">${[['Harina','144 kg','Producción planificada'],['Aceite','26.400 g','Producción planificada'],['Malta','4.000 g','Producción planificada'],['Sal','3.280 g','Producción planificada'],['Agua','42.000 g','Receta base estimada']].map(x=>`<div class="supply-row"><div><b>${x[0]}</b><small>${x[2]}</small></div><strong>${x[1]}</strong></div>`).join('')}</div><button class="btn secondary" data-action="purchase">Ver sugerencias de compra</button></section>`;}
function client(){return `
 <div class="client-header"><button class="back-link" data-go="dashboard">← Volver al panel</button><span class="demo-pill">VISTA DE CLIENTE · DEMO</span></div>
 <div class="client-wrap"><div class="client-brand"><span class="brand-mark">D</span><b>DONATTO</b><small>Talitas para compartir</small></div>
 <div class="client-title"><div class="eyebrow">PEDIDOS ONLINE</div><h1>Hola, ${state.customer}</h1><p>Elegí tus sabores y armá tu pedido.</p></div>
 <div class="client-products"><div class="client-section-head"><div><h2>Nuestras talitas</h2><p>Seleccioná cajas o paquetes sueltos.</p></div><span class="status green">14 sabores</span></div>
 <div class="product-grid">${talitas.map(([name,pack])=>`<article class="product"><div class="product-art"><span> D </span><small>DONATTO</small></div><b>${name}</b><small>${pack} paquetes por caja</small><div class="quantity"><label>Cajas</label><input type="number" min="0" value="${state.cart[name]?.boxes||0}" data-cart-box="${name}"><label>Sueltos</label><input type="number" min="0" value="${state.cart[name]?.loose||0}" data-cart-loose="${name}"></div></article>`).join('')}</div></div>
 <section class="client-checkout"><div><h2>Tu pedido</h2><p id="cart-summary">${cartSummary()}</p></div><div class="delivery-choice"><label><input type="radio" name="delivery" value="Entrega" ${state.delivery==='Entrega'?'checked':''}> Entrega</label><label><input type="radio" name="delivery" value="Retiro" ${state.delivery==='Retiro'?'checked':''}> Retiro en fábrica</label></div><button class="btn primary" data-action="send-order">Enviar pedido de muestra →</button><small>La fecha y disponibilidad quedan sujetas a confirmación de Donatto.</small></section></div>`;}
function cartSummary(){let count=Object.values(state.cart).reduce((s,v)=>s+v.boxes+v.loose,0);return count?`${count} unidades/cajas seleccionadas · sin importes`:'Todavía no agregaste productos.';}
function bind(){
 document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.go)));
 document.querySelectorAll('[data-ready]').forEach(b=>b.addEventListener('click',()=>{const o=state.orders.find(x=>x.id===b.dataset.ready);if(o){o.status='Listo';toast(o.id+' marcado como listo');render();}}));
 document.querySelectorAll('[data-select]').forEach(el=>el.addEventListener('change',()=>{el.checked?state.selected.add(el.dataset.select):state.selected.delete(el.dataset.select);render();}));
 document.querySelectorAll('[data-cart-box],[data-cart-loose]').forEach(el=>el.addEventListener('change',()=>{const name=el.dataset.cartBox||el.dataset.cartLoose;state.cart[name]??={boxes:0,loose:0};if(el.dataset.cartBox)state.cart[name].boxes=Math.max(0,Number(el.value)||0);else state.cart[name].loose=Math.max(0,Number(el.value)||0);$('#cart-summary').textContent=cartSummary();}));
 document.querySelectorAll('input[name="delivery"]').forEach(el=>el.addEventListener('change',()=>state.delivery=el.value));
 document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
 document.querySelectorAll('[data-order]').forEach(b=>b.addEventListener('click',()=>{const o=state.orders.find(x=>x.id===b.dataset.order);toast(o.id+' · '+o.client+' · '+o.status);}));
 document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');}));
}
function action(a){
 if(a==='send-order'){const id='DN-'+(1049+state.orders.length);const lines=Object.entries(state.cart).filter(([,v])=>v.boxes||v.loose).map(([n,v])=>n+' × '+v.boxes+' cajas + '+v.loose+' sueltos');if(!lines.length){toast('Agregá al menos un producto.');return;}state.orders.unshift({id,client:state.customer,kind:state.delivery,address:state.delivery==='Retiro'?'Retira en fábrica':'Dirección de muestra, La Plata',date:'A confirmar',status:'Recibido',items:lines.join(' · '),units:lines.length*50});state.cart={};toast('Pedido '+id+' enviado. Sin pagos ni importes.');navigate('orders');}
 if(a==='build-route'){const ids=[...state.selected];state.routeOrder=ids;toast(ids.length+' pedidos incluidos en la ruta.');render();}
 if(a==='maps'){const stops=state.orders.filter(o=>state.selected.has(o.id));if(!stops.length){toast('Seleccioná pedidos listos.');return;}const origin=encodeURIComponent('Fábrica Donatto, La Plata, Buenos Aires');const waypoints=stops.map(o=>encodeURIComponent(o.address));window.open('https://www.google.com/maps/dir/'+[origin,...waypoints].join('/'),'_blank','noopener');}
 if(a==='close-production')toast('Demo: cierre de jornada disponible para mostrar. No se modificó el stock.');
 if(a==='accept-plan')toast('Sugerencia aceptada en esta simulación.');
 if(a==='plan')toast('Demo: planificación editable próximamente en el recorrido.');
 if(a==='stock-count')toast('Demo: conteo físico ilustrativo.');
 if(a==='purchase')toast('Demo: sugerencias de compra ilustrativas.');
}
shell();

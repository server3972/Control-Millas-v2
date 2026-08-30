[index-1.html](https://github.com/user-attachments/files/31607742/index-1.html)
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#0b1220" />
  <title>Control de Millas V2</title>
  <style>
    :root{
      --bg:#08111f;--panel:#0f1b2d;--panel2:#132238;--border:#263a55;
      --text:#e8eef7;--muted:#9fb0c5;--accent:#22c55e;--accent2:#16a34a;
      --warn:#f59e0b;--danger:#ef4444;--blue:#38bdf8;--input:#0a1526;
    }
    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{margin:0;background:linear-gradient(180deg,#07101d,#0b1423 35%,#08111f);color:var(--text);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;min-height:100vh}
    .wrap{width:min(1100px,94%);margin:auto;padding:18px 0 60px}
    .hero{padding:20px;border:1px solid var(--border);border-radius:20px;background:linear-gradient(135deg,#0e1d31,#13283e);box-shadow:0 14px 35px rgba(0,0,0,.25);margin-bottom:16px}
    .hero h1{margin:0;font-size:clamp(1.7rem,5vw,2.5rem)}
    .hero p{margin:7px 0 0;color:var(--muted)}
    .badge{display:inline-block;margin-top:10px;padding:6px 10px;border-radius:999px;border:1px solid #1e7a43;background:#0c2b1b;color:#a7f3d0;font-size:.85rem}
    .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px}
    .stat{background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:15px}
    .stat small{color:var(--muted)}.stat strong{display:block;font-size:1.45rem;margin-top:4px}
    .card{background:var(--panel);border:1px solid var(--border);border-radius:18px;padding:16px;margin-bottom:16px;box-shadow:0 8px 25px rgba(0,0,0,.18)}
    .card h2{margin:0 0 14px;font-size:1.25rem}
    .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
    .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
    label{display:block;color:#cbd8e8;font-size:.9rem;margin-bottom:6px}
    input,select,textarea{width:100%;border:1px solid #304763;background:var(--input);color:var(--text);border-radius:12px;padding:12px;font-size:16px;outline:none}
    input:focus,select:focus,textarea:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(56,189,248,.12)}
    textarea{min-height:90px;resize:vertical}
    .result{display:none;margin-top:12px;border:1px solid;border-radius:12px;padding:12px;font-weight:700}
    .buttons{display:flex;flex-wrap:wrap;gap:9px;margin-top:14px}
    button,.file-label{border:none;border-radius:12px;padding:11px 14px;font-size:.95rem;font-weight:700;cursor:pointer;color:white;background:#26384f}
    button:hover,.file-label:hover{filter:brightness(1.12)}
    .primary{background:var(--accent2)}.secondary{background:#24547a}.warning{background:#a16207}.danger{background:#991b1b}.dark{background:#243248}.share{background:#075985}
    .file-label input{display:none}
    .section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}
    .hint{color:var(--muted);font-size:.9rem;line-height:1.45}
    .segment{border:1px solid #324965;background:#0b1728;border-radius:15px;padding:13px;margin:10px 0}
    .segment-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.segment-title{font-weight:800;color:#bae6fd}
    .segment-grid{display:grid;grid-template-columns:1.3fr 1.3fr 1fr 1fr auto;gap:9px;align-items:end}
    .segment-total{padding:12px 8px;border:1px solid #29415d;border-radius:11px;text-align:center;background:#101e31;min-width:92px;font-weight:800}
    .route-presets{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 3px}.route-presets button{font-size:.83rem;padding:8px 10px;background:#1d3a55}
    .toolbar{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.toolbar input{flex:1;min-width:180px}
    .trip{border:1px solid var(--border);background:#0b1728;border-radius:15px;padding:14px;margin-top:11px}
    .trip-top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.trip-title{font-size:1.05rem;font-weight:850}.trip-miles{font-size:1.05rem;font-weight:900;color:#86efac;white-space:nowrap}
    .trip-details{margin-top:9px;color:#c6d3e4;line-height:1.55;font-size:.92rem}.trip-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:11px}.trip-actions button{font-size:.83rem;padding:8px 10px}
    .legs-list{margin:8px 0 0;padding-left:20px}.legs-list li{margin:3px 0}.empty{text-align:center;color:var(--muted);padding:28px 10px;border:1px dashed #34506d;border-radius:14px;margin-top:10px}
    .notice{background:#12243a;border:1px solid #2e4b68;border-radius:12px;padding:11px;color:#cfe5ff;margin-bottom:12px}
    .footer{text-align:center;color:#70849c;font-size:.85rem;margin-top:20px}
    @media(max-width:780px){.stats{grid-template-columns:repeat(2,1fr)}.grid,.grid-3{grid-template-columns:1fr}.segment-grid{grid-template-columns:1fr 1fr}.segment-total{grid-column:span 1}.segment-remove{grid-column:span 1}.trip-top{flex-direction:column}.trip-miles{white-space:normal}}
    @media(max-width:480px){.wrap{width:96%}.hero,.card{border-radius:14px}.segment-grid{grid-template-columns:1fr}.segment-total,.segment-remove{grid-column:auto}.buttons button,.buttons .file-label{width:100%;text-align:center}}
  </style>
</head>
<body>
<div class="wrap">
  <section class="hero">
    <h1>🚛 Control de Millas V2</h1>
    <p>Arizona ↔ California · viajes completos, tramos editables, pendientes y respaldos.</p>
    <span class="badge">Funciona sin internet y guarda en este navegador</span>
  </section>

  <section class="stats">
    <div class="stat"><small>Viajes</small><strong id="totalViajes">0</strong></div>
    <div class="stat"><small>Millas totales</small><strong id="totalMillas">0</strong></div>
    <div class="stat"><small>Último viaje</small><strong id="ultimaMilla">0</strong></div>
    <div class="stat"><small>Pendientes</small><strong id="totalPendientes">0</strong></div>
  </section>

  <section class="card" id="formCard">
    <h2 id="formTitle">➕ Nuevo viaje</h2>
    <input type="hidden" id="editId" />

    <div class="grid">
      <div><label>Fecha de inicio</label><input type="date" id="fechaInicio" /></div>
      <div><label>Fecha final</label><input type="date" id="fechaFin" /></div>
      <div><label>Tipo de viaje</label><select id="tipoViaje"><option>Trabajo</option><option>Regreso</option><option>Reposición</option><option>Otro</option></select></div>
      <div><label>Referencia / carga (opcional)</label><input id="referencia" placeholder="Ej. Load 2541, broker, cliente..." /></div>
    </div>

    <div class="section-head" style="margin-top:18px">
      <div>
        <h2 style="margin:0">🛣️ Tramos del viaje</h2>
        <div class="hint">Cada tramo puede cambiar de ciudad. El odómetro final de un tramo se usa como inicio sugerido del siguiente.</div>
      </div>
      <button class="secondary" type="button" onclick="agregarTramo()">＋ Agregar tramo</button>
    </div>

    <div class="route-presets">
      <button type="button" onclick="cargarRutaBase()">Nogales → Fresno → destino CA → regreso AZ</button>
      <button type="button" onclick="cargarRutaDirecta()">Nogales → Fresno</button>
      <button type="button" onclick="limpiarTramos()">Limpiar tramos</button>
    </div>

    <div id="tramos"></div>

    <div class="result" id="resultado"></div>

    <div style="margin-top:13px"><label>Notas</label><textarea id="notas" placeholder="Tráfico, cliente, entrega, observaciones, etc."></textarea></div>

    <div class="buttons">
      <button class="primary" onclick="guardarViaje()">💾 Guardar viaje</button>
      <button class="dark" onclick="nuevoViaje()">🧹 Nuevo / limpiar</button>
    </div>
  </section>

  <section class="card">
    <div class="section-head"><h2 style="margin:0">📦 Respaldo y seguridad</h2></div>
    <div class="notice">La V2 mantiene respaldo automático en el navegador y también puede importar tus datos antiguos de <b>control_millas_v1</b>.</div>
    <div class="buttons">
      <button class="secondary" onclick="exportarDatos()">⬇️ Descargar backup JSON</button>
      <label class="file-label">⬆️ Importar backup JSON<input type="file" id="archivoImportar" accept="application/json,.json" onchange="importarDatos(event)" /></label>
      <button class="warning" onclick="restaurarAutoBackup()">↩️ Restaurar copia anterior</button>
      <button class="share" onclick="compartirReporte()">📲 Compartir reporte</button>
    </div>
  </section>

  <section class="card">
    <div class="section-head"><h2 style="margin:0">📋 Historial</h2></div>
    <div class="toolbar">
      <input id="buscar" placeholder="Buscar ciudad, fecha, notas, referencia..." oninput="mostrarViajes()" />
      <button onclick="ordenarPorFecha()">📅 Fecha</button>
      <button onclick="ordenarPorMillas()">🔢 Millas</button>
      <button class="danger" onclick="borrarTodo()">🗑️ Borrar todo</button>
    </div>
    <div id="listaViajes"></div>
  </section>

  <div class="footer">Control de Millas V2 · datos guardados localmente</div>
</div>

<script>
const STORAGE_KEY = "control_millas_v2";
const LEGACY_KEY = "control_millas_v1";
const BACKUP_KEY = "control_millas_v2_backup";
const BACKUP2_KEY = "control_millas_v2_backup_2";
const LIMITE_MILLAS_GRANDE = 1800;
let viajes = [];
let ordenActual = "fecha";
let tramoSeq = 0;

function iniciarApp(){
  migrarV1SiHaceFalta();
  cargarDatos();
  ponerFechasDeHoy();
  cargarRutaBase();
  mostrarViajes();
  actualizarTotales();
  avisarViajesPendientes();
}

function uid(){
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return "id-" + Date.now() + "-" + Math.random().toString(16).slice(2);
}

function migrarV1SiHaceFalta(){
  if(localStorage.getItem(STORAGE_KEY)) return;
  const legacy = localStorage.getItem(LEGACY_KEY);
  if(!legacy) return;
  try{
    const viejos = JSON.parse(legacy);
    if(!Array.isArray(viejos) || !viejos.length) return;
    const convertidos = viejos.map(v=>{
      const tramo = {
        id:uid(),
        origen:v.origen || "",
        destino:v.destino || "",
        millasInicio:Number(v.millasInicio)||0,
        millasFin:Number(v.millasFin)||0
      };
      return {...v,id:v.id||uid(),referencia:v.referencia||"",tramos:[tramo],version:2};
    });
    localStorage.setItem(STORAGE_KEY,JSON.stringify(convertidos));
  }catch(e){console.warn("No se pudo migrar V1",e)}
}

function cargarDatos(){
  try{viajes=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");if(!Array.isArray(viajes))viajes=[]}catch(e){viajes=[];alert("Hubo un problema leyendo los datos guardados.")}
}

function guardarDatos(){
  const actual=localStorage.getItem(STORAGE_KEY);
  const anterior=localStorage.getItem(BACKUP_KEY);
  if(anterior)localStorage.setItem(BACKUP2_KEY,anterior);
  if(actual)localStorage.setItem(BACKUP_KEY,actual);
  localStorage.setItem(STORAGE_KEY,JSON.stringify(viajes));
}

function restaurarAutoBackup(){
  const copia=localStorage.getItem(BACKUP_KEY)||localStorage.getItem(BACKUP2_KEY);
  if(!copia){alert("Todavía no hay una copia automática anterior.");return}
  if(!confirm("Esto reemplazará el historial actual por la copia automática anterior. ¿Continuar?"))return;
  try{viajes=JSON.parse(copia);localStorage.setItem(STORAGE_KEY,copia);mostrarViajes();actualizarTotales();alert("Copia anterior restaurada ✅")}catch(e){alert("No se pudo restaurar la copia.")}
}

function ponerFechasDeHoy(){
  const hoy=new Date().toISOString().slice(0,10);
  document.getElementById("fechaInicio").value=hoy;
  document.getElementById("fechaFin").value=hoy;
}

function obtenerUltimoOdometro(){
  const finales=[];
  viajes.forEach(v=>{
    if(Array.isArray(v.tramos))v.tramos.forEach(t=>{if(Number(t.millasFin)>0)finales.push({valor:Number(t.millasFin),fecha:v.actualizado||v.creado||v.fechaFin||v.fechaInicio})});
    else if(Number(v.millasFin)>0)finales.push({valor:Number(v.millasFin),fecha:v.actualizado||v.fechaFin||v.fechaInicio});
  });
  finales.sort((a,b)=>new Date(b.fecha)-new Date(a.fecha));
  return finales[0]?.valor||"";
}

function agregarTramo(datos={}){
  tramoSeq++;
  const id="tramo-"+tramoSeq;
  const cont=document.getElementById("tramos");
  const div=document.createElement("div");
  div.className="segment";div.dataset.id=id;
  div.innerHTML=`
    <div class="segment-head"><div class="segment-title">Tramo <span class="num"></span></div></div>
    <div class="segment-grid">
      <div><label>Origen</label><input class="seg-origen" value="${attr(datos.origen||"")}" placeholder="Ej. Nogales, AZ"></div>
      <div><label>Destino</label><input class="seg-destino" value="${attr(datos.destino||"")}" placeholder="Ej. Fresno, CA"></div>
      <div><label>Odómetro inicial</label><input class="seg-inicio" type="number" inputmode="numeric" value="${datos.millasInicio||""}" placeholder="125300"></div>
      <div><label>Odómetro final</label><input class="seg-fin" type="number" inputmode="numeric" value="${datos.millasFin||""}" placeholder="126050"></div>
      <div class="segment-remove"><label>Total</label><div class="segment-total">—</div><button type="button" class="danger" style="width:100%;margin-top:7px" onclick="quitarTramo(this)">Quitar</button></div>
    </div>`;
  cont.appendChild(div);
  div.querySelectorAll("input").forEach(i=>i.addEventListener("input",()=>{sincronizarTramos(div);calcularTotalesFormulario()}));
  renumerarTramos();
  sugerirInicioTramo(div);
  calcularTotalesFormulario();
}

function quitarTramo(btn){
  const todos=document.querySelectorAll(".segment");
  if(todos.length<=1){alert("Debe quedar al menos un tramo.");return}
  btn.closest(".segment").remove();renumerarTramos();calcularTotalesFormulario();
}
function renumerarTramos(){document.querySelectorAll(".segment").forEach((s,i)=>s.querySelector(".num").textContent=i+1)}
function limpiarTramos(){document.getElementById("tramos").innerHTML="";agregarTramo()}
function cargarRutaDirecta(){document.getElementById("tramos").innerHTML="";agregarTramo({origen:"Nogales, AZ",destino:"Fresno, CA"});aplicarUltimoOdometroAlPrimero()}
function cargarRutaBase(){
  document.getElementById("tramos").innerHTML="";
  agregarTramo({origen:"Nogales, AZ",destino:"Fresno, CA"});
  agregarTramo({origen:"Fresno, CA",destino:""});
  agregarTramo({origen:"",destino:""});
  agregarTramo({origen:"",destino:"Nogales, AZ"});
  aplicarUltimoOdometroAlPrimero();
}
function aplicarUltimoOdometroAlPrimero(){const p=document.querySelector(".segment .seg-inicio");if(p&&!p.value){const u=obtenerUltimoOdometro();if(u)p.value=u}}
function sugerirInicioTramo(div){
  const segmentos=[...document.querySelectorAll(".segment")];const idx=segmentos.indexOf(div);if(idx<0)return;
  const inicio=div.querySelector(".seg-inicio");if(inicio.value)return;
  if(idx===0){const u=obtenerUltimoOdometro();if(u)inicio.value=u;return}
  const finPrev=segmentos[idx-1].querySelector(".seg-fin").value;if(finPrev)inicio.value=finPrev;
}
function sincronizarTramos(div){
  const segmentos=[...document.querySelectorAll(".segment")];const idx=segmentos.indexOf(div);if(idx<0||idx===segmentos.length-1)return;
  const fin=div.querySelector(".seg-fin").value;const sig=segmentos[idx+1].querySelector(".seg-inicio");if(fin&&(!sig.value||sig.dataset.auto==="1")){sig.value=fin;sig.dataset.auto="1"}
}

function leerTramos(){
  return [...document.querySelectorAll(".segment")].map(s=>({
    id:s.dataset.id||uid(),origen:s.querySelector(".seg-origen").value.trim(),destino:s.querySelector(".seg-destino").value.trim(),
    millasInicio:Number(s.querySelector(".seg-inicio").value)||0,millasFin:Number(s.querySelector(".seg-fin").value)||0
  }));
}
function calcularTramo(t){if(!t.millasInicio||!t.millasFin)return null;return t.millasFin-t.millasInicio}
function calcularTotalesFormulario(){
  const tramos=leerTramos();let total=0,pendientes=0,error=false,grande=false;
  document.querySelectorAll(".segment").forEach((s,i)=>{
    const t=tramos[i],r=calcularTramo(t),box=s.querySelector(".segment-total");
    if(r===null){box.textContent="—";if(t.millasInicio&&!t.millasFin)pendientes++}
    else if(r<0){box.textContent="ERROR";error=true}
    else{box.textContent=r.toLocaleString("en-US")+" mi";total+=r;if(r>LIMITE_MILLAS_GRANDE)grande=true}
  });
  const res=document.getElementById("resultado");res.style.display="block";
  if(error){setRes(res,"#450a0a","#ef4444","#fecaca","⚠️ Hay un tramo con odómetro final menor que el inicial.");return}
  if(grande){setRes(res,"#451a03","#f59e0b","#fde68a","⚠️ Hay un tramo de más de 1,800 millas. Revísalo antes de guardar.");return}
  if(pendientes){setRes(res,"#451a03","#f59e0b","#fde68a",`🚛 Total capturado: ${total.toLocaleString("en-US")} mi · ${pendientes} tramo(s) pendiente(s).`);return}
  setRes(res,"#052e16","#16a34a","#bbf7d0",`✅ Total del viaje: ${total.toLocaleString("en-US")} millas`);
}
function setRes(el,bg,border,color,text){el.style.background=bg;el.style.borderColor=border;el.style.color=color;el.textContent=text}

function validarTramos(tramos){
  if(!tramos.length){alert("Agrega al menos un tramo.");return false}
  for(let i=0;i<tramos.length;i++){
    const t=tramos[i];
    if(!t.origen&&!t.destino&&!t.millasInicio&&!t.millasFin)continue;
    if(!t.millasInicio||t.millasInicio<=0){alert(`Pon el odómetro inicial del tramo ${i+1}.`);return false}
    if(t.millasFin&&t.millasFin<t.millasInicio){alert(`El odómetro final del tramo ${i+1} no puede ser menor.`);return false}
    if(t.millasFin&&(t.millasFin-t.millasInicio)>LIMITE_MILLAS_GRANDE&&!confirm(`El tramo ${i+1} marca más de ${LIMITE_MILLAS_GRANDE} millas. ¿Guardar de todos modos?`))return false;
  }
  const utiles=tramos.filter(t=>t.origen||t.destino||t.millasInicio||t.millasFin);
  const pendientes=utiles.filter(t=>t.millasInicio&&!t.millasFin).length;
  if(pendientes&&!confirm(`🚛 Quedarán ${pendientes} tramo(s) pendientes sin odómetro final. ¿Guardar así?`))return false;
  return true;
}

function guardarViaje(){
  const editId=document.getElementById("editId").value;
  const fechaInicio=document.getElementById("fechaInicio").value,fechaFin=document.getElementById("fechaFin").value;
  if(!fechaInicio||!fechaFin){alert("Pon la fecha de inicio y final.");return}
  const tramos=leerTramos().filter(t=>t.origen||t.destino||t.millasInicio||t.millasFin);
  if(!validarTramos(tramos))return;
  let millasTotal=0;tramos.forEach(t=>{const r=calcularTramo(t);if(r!==null&&r>=0)millasTotal+=r});
  const pendiente=tramos.some(t=>t.millasInicio&&!t.millasFin);
  const origen=tramos[0]?.origen||"";const destino=tramos[tramos.length-1]?.destino||"";
  const viaje={id:editId||uid(),version:2,fechaInicio,fechaFin,origen,destino,tramos,millasInicio:tramos[0]?.millasInicio||0,millasFin:tramos[tramos.length-1]?.millasFin||0,millasTotal,pendiente,
    tipoViaje:document.getElementById("tipoViaje").value,referencia:document.getElementById("referencia").value.trim(),notas:document.getElementById("notas").value.trim(),
    creado:editId?(viajes.find(v=>v.id===editId)?.creado||new Date().toISOString()):new Date().toISOString(),actualizado:new Date().toISOString()};
  if(editId)viajes=viajes.map(v=>v.id===editId?viaje:v);else viajes.push(viaje);
  guardarDatos();mostrarViajes();actualizarTotales();nuevoViaje(false);alert(pendiente?"Viaje guardado con tramos pendientes 🚛":"Viaje guardado correctamente ✅");
}

function nuevoViaje(scroll=true){
  document.getElementById("editId").value="";document.getElementById("formTitle").textContent="➕ Nuevo viaje";document.getElementById("referencia").value="";document.getElementById("notas").value="";document.getElementById("tipoViaje").value="Trabajo";ponerFechasDeHoy();cargarRutaBase();if(scroll)document.getElementById("formCard").scrollIntoView({behavior:"smooth"});
}

function tramosDe(v){
  if(Array.isArray(v.tramos)&&v.tramos.length)return v.tramos;
  return [{id:uid(),origen:v.origen||"",destino:v.destino||"",millasInicio:Number(v.millasInicio)||0,millasFin:Number(v.millasFin)||0}];
}
function mostrarViajes(){
  const lista=document.getElementById("listaViajes"),q=document.getElementById("buscar").value.toLowerCase().trim();
  let arr=viajes.filter(v=>JSON.stringify(v).toLowerCase().includes(q));
  if(ordenActual==="fecha")arr.sort((a,b)=>new Date(b.fechaFin||b.fechaInicio)-new Date(a.fechaFin||a.fechaInicio));
  if(ordenActual==="millas")arr.sort((a,b)=>Number(b.millasTotal||0)-Number(a.millasTotal||0));
  if(!arr.length){lista.innerHTML='<div class="empty">Todavía no hay viajes guardados.</div>';return}
  lista.innerHTML=arr.map(v=>{
    const ts=tramosDe(v),pend=v.pendiente||ts.some(t=>t.millasInicio&&!t.millasFin);
    const ruta=ts.map(t=>`<li>${esc(t.origen||"?")} → ${esc(t.destino||"?")} · ${t.millasFin?Math.max(0,Number(t.millasFin)-Number(t.millasInicio)).toLocaleString("en-US")+" mi":"Pendiente"}</li>`).join("");
    return `<div class="trip" style="${pend?'border-color:#f59e0b':''}"><div class="trip-top"><div class="trip-title">${pend?'⚠️ ':''}${esc(v.origen||ts[0]?.origen||'Sin origen')} → ${esc(v.destino||ts.at(-1)?.destino||'Sin destino')}</div><div class="trip-miles" style="${pend?'color:#f59e0b':''}">${pend?'Pendiente · ':''}${Number(v.millasTotal||0).toLocaleString('en-US')} mi</div></div>
      <div class="trip-details">📅 ${formatearFecha(v.fechaInicio)} → ${formatearFecha(v.fechaFin)} · 🚛 ${esc(v.tipoViaje||'Trabajo')}${v.referencia?`<br>📦 ${esc(v.referencia)}`:''}<ol class="legs-list">${ruta}</ol>${v.notas?`📝 ${esc(v.notas)}`:''}</div>
      <div class="trip-actions"><button class="dark" onclick="editarViaje('${v.id}')">✏️ Editar</button><button class="share" onclick="compartirUnViaje('${v.id}')">📲 Compartir</button><button class="danger" onclick="borrarViaje('${v.id}')">🗑️ Borrar</button></div></div>`;
  }).join("");
}
function editarViaje(id){
  const v=viajes.find(x=>x.id===id);if(!v)return;
  document.getElementById("editId").value=v.id;document.getElementById("formTitle").textContent="✏️ Editando viaje";document.getElementById("fechaInicio").value=v.fechaInicio;document.getElementById("fechaFin").value=v.fechaFin;document.getElementById("tipoViaje").value=v.tipoViaje||"Trabajo";document.getElementById("referencia").value=v.referencia||"";document.getElementById("notas").value=v.notas||"";
  document.getElementById("tramos").innerHTML="";tramosDe(v).forEach(t=>agregarTramo(t));calcularTotalesFormulario();document.getElementById("formCard").scrollIntoView({behavior:"smooth"});
}
function borrarViaje(id){if(!confirm("¿Seguro que quieres borrar este viaje?"))return;viajes=viajes.filter(v=>v.id!==id);guardarDatos();mostrarViajes();actualizarTotales()}
function borrarTodo(){if(!viajes.length){alert("No hay viajes para borrar.");return}if(!confirm("¿Seguro que quieres borrar TODO el historial? Se conservará una copia automática anterior."))return;viajes=[];guardarDatos();mostrarViajes();actualizarTotales();nuevoViaje(false)}
function actualizarTotales(){
  document.getElementById("totalViajes").textContent=viajes.length.toLocaleString("en-US");
  document.getElementById("totalMillas").textContent=viajes.reduce((a,v)=>a+Number(v.millasTotal||0),0).toLocaleString("en-US");
  const ord=[...viajes].sort((a,b)=>new Date(b.fechaFin||b.fechaInicio)-new Date(a.fechaFin||a.fechaInicio));document.getElementById("ultimaMilla").textContent=Number(ord[0]?.millasTotal||0).toLocaleString("en-US");
  document.getElementById("totalPendientes").textContent=viajes.filter(v=>v.pendiente||tramosDe(v).some(t=>t.millasInicio&&!t.millasFin)).length;
}
function avisarViajesPendientes(){const n=viajes.filter(v=>v.pendiente||tramosDe(v).some(t=>t.millasInicio&&!t.millasFin)).length;if(n)setTimeout(()=>alert(`🚛 Tienes ${n} viaje(s) pendiente(s).`),700)}
function ordenarPorFecha(){ordenActual="fecha";mostrarViajes()}function ordenarPorMillas(){ordenActual="millas";mostrarViajes()}

function crearReporteDeViaje(v){
  let r=`🚛 Reporte de viaje\n\nFecha: ${v.fechaInicio} a ${v.fechaFin}\nTipo: ${v.tipoViaje||'Trabajo'}\n`;
  if(v.referencia)r+=`Referencia: ${v.referencia}\n`;r+="\nTramos:\n";
  tramosDe(v).forEach((t,i)=>{const m=calcularTramo(t);r+=`${i+1}. ${t.origen||'?'} → ${t.destino||'?'}\n   Inicial: ${Number(t.millasInicio||0).toLocaleString('en-US')}\n   Final: ${t.millasFin?Number(t.millasFin).toLocaleString('en-US'):'PENDIENTE'}\n   Total: ${m===null?'PENDIENTE':Math.max(0,m).toLocaleString('en-US')+' mi'}\n`});
  r+=`\nTotal del viaje: ${Number(v.millasTotal||0).toLocaleString('en-US')} mi\n`;if(v.notas)r+=`Notas: ${v.notas}\n`;return r;
}
function crearReporteGeneral(){if(!viajes.length)return"Reporte de millas\n\nNo hay viajes guardados.";let r=`🚛 Reporte de millas\n\nViajes: ${viajes.length}\nMillas totales: ${viajes.reduce((a,v)=>a+Number(v.millasTotal||0),0).toLocaleString('en-US')} mi\n\n`;[...viajes].sort((a,b)=>new Date(b.fechaFin)-new Date(a.fechaFin)).forEach((v,i)=>{r+=`${i+1}. ${v.origen||'?'} → ${v.destino||'?'} · ${Number(v.millasTotal||0).toLocaleString('en-US')} mi${v.pendiente?' · PENDIENTE':''}\n`});return r}
async function compartirReporte(){compartirTexto("Reporte de millas",crearReporteGeneral())}async function compartirUnViaje(id){const v=viajes.find(x=>x.id===id);if(v)compartirTexto("Reporte de viaje",crearReporteDeViaje(v))}
async function compartirTexto(titulo,texto){if(navigator.share){try{await navigator.share({title:titulo,text:texto});return}catch(e){}}copiarTexto(texto)}
function copiarTexto(texto){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(texto).then(()=>alert("Reporte copiado ✅")).catch(()=>prompt("Copia el reporte:",texto))}else prompt("Copia el reporte:",texto)}

function exportarDatos(){
  const backup={app:"Control de Millas",version:"2.0",fechaBackup:new Date().toISOString(),viajes};const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`backup-millas-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function importarDatos(event){const f=event.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=e=>{try{const c=JSON.parse(e.target.result);let imp=Array.isArray(c)?c:c.viajes;if(!Array.isArray(imp))throw new Error();if(!confirm(`Se encontraron ${imp.length} viajes. ¿Agregarlos al historial actual?`))return;imp=imp.map(v=>({...v,id:v.id||uid(),tramos:tramosDe(v)}));viajes=[...viajes,...imp];guardarDatos();mostrarViajes();actualizarTotales();alert("Backup importado ✅")}catch(err){alert("No se pudo leer ese JSON.")}finally{event.target.value=""}};reader.readAsText(f)}

function formatearFecha(f){if(!f)return"";const p=f.split("-");return p.length===3?`${p[1]}/${p[2]}/${p[0]}`:f}
function esc(x){return String(x??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}
function attr(x){return esc(x)}

iniciarApp();
</script>
</body>
</html>

const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('app.js','utf8'),batch=fs.readFileSync('lista-productos.js','utf8')
const pick=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)}
let perfilActual,eliminados=[],surtidos=[],cancelarEscuchaSurtidos,solicitudesWhatsapp=[{estado:'cancelado'},{estado:'finalizado'}],filtroPagadosPendientesActivo=false
const els={},$=id=>els[id]??={value:'',classList:{add(){},remove(){},toggle(){},contains(){return true}},remove(){this.removed=true}},window={},db={},collection=()=>1,where=(...x)=>x,query=(base,x)=>x,noop=()=>{},renderLista=noop,renderInicioUnificado=noop,renderSolicitudesWhatsapp=noop,renderPantallaClientes=noop,actualizarCajaSiEstaAbierta=noop,cancelarApartadosVencidos=noop
const prepararPedidosAnteriores=()=>sincronizar()
let sincronizar=noop
const data=[{estado:'FINALIZADO',cancelado:true,estadoWhatsapp:'confirmar',canalVenta:'WHATSAPP'},{estado:'CANCELADO'},{estado:'FINALIZADO'},{estado:'EN_PROCESO'},{estado:'CANCELADO',eliminado:true}].map(p=>({eliminado:false,...p}));data.push({estado:'EN_PROCESO'})
function onSnapshot(q,f){
 if(perfilActual.rol!=='admin') assert.deepEqual(q,['eliminado','==',false])
 f({docs:data.map((p,i)=>({data:()=>p,id:String(i)})).filter(d=>q===1||d.data().eliminado===false)})
}
eval(pick(src,'function marcaAnteriorActiva','let preparandoPedidos =')+pick(src,'function iniciarEscuchaPedidos()', 'async function cerrarSesion')+
pick(src,'function transicionesPermitidas','function aplicarPermisos')+
pick(src,'function esPedidoCanalWhatsapp','function tarjetaCanalWhatsapp')+
pick(src,'function esCancelado','function tarjetaInicio')+
pick(src,'function normalizarEstadoWhatsapp','function solicitudWhatsappEstaCancelada')+
pick(src,'function renderLista()', '  actualizarAlertaPagadosPendientes();').replace('renderLista','filtrar')+'return filtrados;}'+
pick(src,'function prioridadEstadoListado','function actualizarAlertaPagadosPendientes')+
pick(batch,'function tienePermiso','function renderResumenSeleccion'))
for(const rol of ['admin','vendor','vendedor']){
 perfilActual={rol,permisos:{cambiarEstado:true}}
 iniciarEscuchaPedidos()
 const admin=rol==='admin'
 assert.equal(surtidos.length,admin?5:4)
 assert.equal(eliminados.length,admin?1:0)
 assert.equal(transicionesPermitidas('EN_PROCESO').includes('CANCELADO'),admin)
 assert(transicionesPermitidas('EN_PROCESO').includes('ENVIADO'))
 aplicarPermisos()
 assert.equal(!!$('#nuevoEstadoMasivo option[value=CANCELADO]').removed,!admin)
 $('#filtroEstado').value='CANCELADO'
 window.__noventiaFiltradosInicio=filtrar()
 assert.equal(window.__noventiaFiltradosInicio.length,2)
 assert.equal(pedidosInicioUnificados().length,3)
 assert(pedidosInicioUnificados().every(p=>estadoColumnaInicio(p)===4))
 assert.equal(estadoCanalWhatsapp(data[0]),'cancelado')
 $('#filtroEstado').value='FINALIZADO'
 assert.equal(filtrar().length,1)
 console.log('OK',rol)
}
const document={createElement:()=>({children:[],append(...xs){this.children.push(...xs)},addEventListener(name,f){this[name]=f},querySelector(){return {}}})}
const moneda=String,textoEstado=String,pagosPedido=p=>p.pagos||[]
eval(pick(src,'function normalizarTexto','function puedeAgregarClientes')+pick(src,'function escapeHtml','document.addEventListener')+pick(src,'function fechaBaja','$("#btnEliminados").addEventListener'))
const lista=$('#listaEliminados')
lista.replaceChildren=()=>lista.children=[]
lista.append=x=>lista.children.push(x)
eliminados=[{folio:'Baja',motivoEliminacion:'Dúplicado',productos:[],historial:[],eliminado:true}]
renderEliminados()
assert.equal(lista.children.length,0)
perfilActual={rol:'admin'}
$('#buscarEliminados').value='duplicado'
renderEliminados()
assert.equal(lista.children.length,1)
const ficha=lista.children[0]
ficha.open=true
ficha.toggle()
assert.match(ficha.children[0].children[0].textContent,/Dúplicado/)
assert.doesNotMatch(pick(src,'function renderEliminados','// Completar la marca'),/updateDoc|addDoc|writeBatch|deleteDoc|setDoc/)
console.log('OK lectura, búsqueda y detalle')

const alert=noop, catalogoCargado=true, catalogoProductos=new Map([['001',{costo:150}]])
const doc=(_,c,id)=>Number(id)
const runTransaction=async (_,fn)=>fn({
  get:async ref=>({ref,exists:()=>true,data:()=>data[ref]}),
  update:(ref,patch)=>{assert.deepEqual(patch,{eliminado:false});assert(marcaAnteriorActiva(data[ref]));Object.assign(data[ref],patch)}
})
eval(pick(src,'function limpiarClaveProducto','function valorCampoProducto')+
     pick(src,'function validarPreciosVenta','function aplicarPermisos')+
     pick(src,'let preparandoPedidos =','$("#btnPrepararPedidos").addEventListener').replace('function prepararPedidosAnteriores','function ejecutarPrueba')+
     'sincronizar=ejecutarPrueba;')
async function probarVentas(){
  const marcas=[null,0,'false','0',' FALSE ']
  for (const eliminado of marcas) data.push({eliminado,estado:'EN_PROCESO',vendedor:'otra cuenta'})
  const dudosos=[{eliminado:'true'},{eliminado:1},{eliminado:null,eliminadoEn:123},{historial:[{tipo:'PEDIDO_ELIMINADO'}]}]
  data.push(...dudosos)
  const copia=JSON.stringify(dudosos)
  const borrado=data.find(p=>p.eliminado)
  const previo=JSON.stringify(borrado)
  assert(validarPreciosVenta([{clave:'001',costo:99}]))
  perfilActual={rol:'admin'}
  iniciarEscuchaPedidos()
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(JSON.stringify(borrado),previo)
  assert.equal(JSON.stringify(dudosos),copia)
  iniciarEscuchaPedidos()
  assert.match($('#estadoConexion').textContent,/10 de 10/)
  assert.match($('#estadoConexion').textContent,/Revisar marca de eliminación/)
  const foliosAdmin=surtidos.map(p=>p.idFirestore)
  assert.equal(foliosAdmin.length,10)
  for(const rol of ['vendedor','vendor']){
    perfilActual={rol}
    iniciarEscuchaPedidos()
    assert.equal(surtidos.length,10)
    assert.match($("#estadoConexion").textContent,/recibidos · 10/)
    assert.deepEqual(surtidos.map(p=>p.idFirestore),foliosAdmin)
    assert(surtidos.every(p=>p.eliminado===false))
    assert(tienePermiso('agregarPagos'))
    assert(validarPreciosVenta([{clave:'001',costo:150}]))
    assert(!validarPreciosVenta([{clave:'001',costo:99}]))
    assert(!validarPreciosVenta([{idProducto:'001',precio:90}]))
    assert(!validarPreciosVenta([{clave:'sin-catalogo',costo:99}]))
  }
  errorLecturaPedidos('#estadoConexion','surtidos',{code:'permission-denied'})
  assert.match($('#estadoConexion').textContent,/permission-denied/)
  console.log('OK sincronización, acceso, permisos de pago y precios')
}
probarVentas().catch(e=>{console.error(e);process.exitCode=1})

async function probarPago(){
  let cambios, surtidoActual={idFirestore:"1",estado:"EN_PROCESO",total:200,montoApartado:50}
  const surtidos=[surtidoActual], saldoPendiente=()=>150,totalAjustadoPedido=p=>p.total,
    fechaSoloDia=()=>"2026-12-26",establecerCargaModal=noop,modalPago={close:noop},
    arrayUnion=(...items)=>items,serverTimestamp=noop,metodoPagoTexto=String,textoPago=String,
    updateDoc=async (ref,datos)=>{cambios=datos}
  $('#nuevoMontoPago').value='30'
  $('#nuevoMetodoPago').value='EFECTIVO'
  $('#formPago').reset=noop
  await eval('(async()=>{'+pick(src,'function pagosPedido(s)','function pagosSolicitudWhatsapp')+
    pick(src,'async function guardarNuevoPago','function abrirDevolucion')+
    'await guardarNuevoPago({preventDefault:noop})})()')
  assert.equal(cambios.montoApartado,80)
  assert.deepEqual(cambios.pagos.map(x=>x.monto),[50,30])
  assert.deepEqual(Object.keys(cambios).sort(),['actualizadoEn','estatusPago','fechaPago','historial','metodoPago','montoApartado','pagos'])
  console.log('OK abono, anticipo anterior y precio intacto')
}
probarPago().catch(e=>{console.error(e);process.exitCode=1})

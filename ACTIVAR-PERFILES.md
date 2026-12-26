# Pedidos · Activación de perfiles

La aplicación usa el campo rol de usuarios/{UID} con los valores admin, vendedor y vendor. Mantén activo en true para cuentas habilitadas. Solo admin puede editar pedidos, cancelarlos o eliminarlos. Vendedor y vendor conservan las operaciones habituales de cobro, avance de estatus y devolución. Los permisos de operaciones masivas siguen aplicando, excepto para cancelar.

## Instalación

1. Guarda una copia de las reglas publicadas en Firebase y verifica el proyecto de firebase-config.js. Compara las reglas vigentes con firestore.rules. Integra las funciones agregaUno, registraPago y operacionVenta y sustituye el bloque de surtidos. Revisa también solicitudes_whatsapp, que faltaba en las reglas del ZIP original. Conserva las restricciones adicionales de tu instalación y las reglas de otras colecciones, en particular las de gestión de usuarios. Elimina permisos generales que también autoricen escribir estos pedidos. Verifica que solo personas autorizadas puedan asignar roles.
2. Durante una pausa de captura publica las reglas integradas en Firestore Database → Reglas y actualiza juntos index.html, app.js, styles.css, lista-productos.html y lista-productos.js en el sitio. Las versiones antiguas de vendedor hacen una consulta sin filtro que las reglas nuevas rechazan.
3. Abre el panel principal con una cuenta admin y espera el aviso de que los pedidos anteriores quedaron habilitados. Si no hay pendientes no se muestra el aviso. El sistema comprueba en transacciones de hasta 40 pedidos los registros sin marca, con marca nula o con un valor antiguo equivalente a falso (0, "0" o "false") sin indicios de eliminación y agrega únicamente eliminado=false. Esto genera lecturas y escrituras en Firestore. Los eliminados con marca true no se modifican. Si falla, usa Reintentar sincronización. Los sistemas externos que crean pedidos deben incluir eliminado=false.
4. Recarga las sesiones de vendedores. Comprueba que vean los pedidos anteriores y los nuevos. El filtro Cancelado incluye tanto estado CANCELADO como FINALIZADO con cancelado=true. El menú Pedidos eliminados permite consultar el motivo, la fecha, el responsable, los productos, pagos e historial. Solo incluye documentos conservados en surtidos con eliminado=true. No se pueden restaurar ni modificar desde la aplicación.

## Comparar la vista de administrador y vendedor

1. En Lista de pedidos, verifica la línea Pedidos habilitados para ventas. Espera a que el número de pendientes llegue a cero. El contador compara registros de surtidos antes de aplicar filtros. Si indica datos locales, espera a que haya conexión con Firebase.
2. Entra como vendedor y abre Lista de pedidos para quitar búsquedas y filtros. Compara Pedidos recibidos con el primer número del administrador y compara por separado Solicitudes de WhatsApp. El contador administrativo indica documentos que cumplen la condición de consulta. No garantiza que Firebase haya concedido permiso al vendedor.
3. Si ves permission-denied en surtidos o solicitudes_whatsapp, revisa la colección indicada en las reglas publicadas en el proyecto noventia-1b329. Verifica el documento usuarios del UID autenticado y los campos rol (vendedor o vendor en minúsculas) y activo (booleano true). No asignes admin para resolver una lectura. El archivo firestore.rules conserva las reglas de la versión 39. Si ya están publicadas, no hace falta volver a publicarlas. Las reglas del ZIP no sustituyen otras reglas personalizadas.
4. Si el panel indica marcas por revisar, busca los folios señalados en surtidos. Confirma el historial antes de modificar un registro ambiguo. Un pedido con eliminado=true sigue siendo de solo lectura para el administrador. No actives registros con señales de baja.
5. Si solo ves tarjetas de un canal, revisa el mensaje de la otra colección. Si hay un error, corrige el acceso y selecciona Volver a conectar. Si continúa la diferencia, comparte los dos contadores y el código de error sin datos de clientes.

## Ventas

Los perfiles vendedor y vendor pueden consultar pedidos de todos los vendedores y registrar pagos individuales y múltiples en pedidos abiertos con saldo. Los pagos masivos están disponibles para ambos perfiles incluso si su permiso anterior agregarPagos era false. Se conserva el anticipo de pedidos antiguos que solo tenían montoApartado.

En capturas nuevas la interfaz requiere un precio de catálogo de Supabase y lo muestra de solo lectura para ventas, también en WhatsApp. Si falta el precio, se requiere administración. Los descuentos conservan su funcionamiento anterior. Las reglas de Firestore protegen los precios de pedidos existentes. Para validar en el servidor los precios de altas nuevas contra Supabase se necesita un servicio que consulte ese catálogo. La validación de catálogo al crear se realiza en la aplicación.

## Validación

Desde esta carpeta ejecuta `node probar-perfiles.cjs` con Node.js. Usa datos simulados y no se conecta a Firebase.

En el simulador de reglas de Firestore comprueba con cuentas de prueba activas que un vendedor no pueda cambiar nombreCliente, productos, total, cancelado, estado a CANCELADO o eliminado. Verifica que un admin pueda marcar eliminado=true en un pedido activo y que en uno ya eliminado solo admin pueda leer. Comprueba que ninguna cuenta de la aplicación pueda actualizar o borrar físicamente ese registro. Valida pagos, devoluciones y cambios normales de estado en un proyecto de prueba antes de usarlo en producción.

Referencias de Firebase
- https://firebase.google.com/docs/firestore/security/rules-query
- https://firebase.google.com/docs/firestore/security/rules-fields

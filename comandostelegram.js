// Procesar comandos de Telegram
const message = $json.message || $json.callback_query?.message;
const text = $json.message?.text || $json.callback_query?.data;
const chatId = message?.chat.id;
const userId = $json.message?.from.id || $json.callback_query?.from.id;

// Detectar tipo de comando
let accion = 'desconocido';
let parametros = '';

if (text) {
  // Comandos de texto
  if (text.startsWith('/')) {
    // Comandos básicos
    if (text.includes('/ventas')) accion = 'consultar_ventas';
    if (text.includes('/inventario')) accion = 'consultar_inventario';
    if (text.includes('/stock')) accion = 'consultar_stock';
    if (text.includes('/ingresos')) accion = 'consultar_ingresos';
    if (text.includes('/egresos')) accion = 'consultar_egresos';
    if (text.includes('/clientes')) accion = 'consultar_clientes';
    if (text.includes('/proveedores')) accion = 'consultar_proveedores';
    if (text.includes('/pedido')) accion = 'crear_pedido';
    if (text.includes('/actualizar')) accion = 'actualizar_producto';
    
    // Extraer parámetros
    parametros = text.split(' ').slice(1).join(' ');
  } else {
    // Procesamiento de lenguaje natural
    const texto = text.toLowerCase();
    
    if (texto.includes('venta') || texto.includes('vender') || texto.includes('vendí')) {
      accion = 'registrar_venta';
    } else if (texto.includes('stock') || texto.includes('inventario') || texto.includes('existencias')) {
      accion = 'consultar_stock';
    } else if (texto.includes('compra') || texto.includes('comprar') || texto.includes('pedido')) {
      accion = 'crear_pedido';
    } else if (texto.includes('cliente') || texto.includes('clientes')) {
      accion = 'consultar_clientes';
    } else if (texto.includes('proveedor') || texto.includes('proveedores')) {
      accion = 'consultar_proveedores';
    } else {
      accion = 'procesar_mensaje_libre';
    }
    
    parametros = text;
  }
}

// Preparar salida para próximos nodos
return [{
  json: {
    accion,
    parametros,
    chatId,
    userId,
    timestamp: new Date().toISOString(),
    plataforma: 'telegram',
    mensajeOriginal: text
  }
}];

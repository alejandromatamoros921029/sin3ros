# Plan Sin3ros: comprador, comercio y primera entrega

## 1. Lo que hoy existe en el proyecto (reutilizable)

| Pieza actual | Estado | Uso en el plan |
|---|---|---|
| Portada `/` (cabecera fija con buscador y chips, Tendencias, Mayoristas, Ofertas del día, Más buscados, Inteligencia comercial, Categorías, Confianza) | Funciona con datos fijos en código | Se conserva; sus secciones pasan a leer señales por zona y ofertas vigentes |
| Ficha de producto `/producto/$slug` | Tiene selector de cantidad y botones "Comprar ahora" / "Añadir al pedido" sin acción | "Añadir al pedido" pasa a "Agregar a Mi lista"; se añade botón WhatsApp |
| Perfil de negocio `/negocio/$slug` | Funciona con datos fijos | Se añade listado de sucursales y acceso al panel |
| Tarjeta de producto, encabezado de sección, insignias de verificación | Reutilizables tal cual | Base de las nuevas pantallas |
| Datos de prueba (8 productos, 8 negocios, categorías) | En un archivo de código, sin sucursales, presentaciones ni zonas | Se migran a tablas y se marcan como demostración |
| Hero, TopNav, Ticker | Ya no se usan en la portada | Ticker puede volver para señales de zona; Hero y TopNav se retiran |

No hay hoy: base de datos, cuentas, Mi lista, sucursales, zonas, solicitudes, registro de eventos ni panel de comercio.

## 2. Línea de trabajo A — Comprador

### Pantallas
1. **Portada (existente)**: selector de zona en la cabecera; bloques "Ofertas nuevas", "Bajadas de precio" y "Tendencias en tu zona". Una tendencia solo se muestra si supera un umbral mínimo de señal; si no, se oculta el bloque.
2. **Ficha de producto (existente)**: elegir presentación (unidad / caja), "Agregar a Mi lista", sucursales con oferta vigente, botón WhatsApp.
3. **Mi lista (nueva, `/mi-lista`)**: por producto: presentación, cantidad ideal, cantidad mínima opcional, precio objetivo, tope opcional por unidad o caja. Zona y modo (recogida / domicilio).
4. **Recomendación (nueva, `/mi-lista/opciones`)**: dos opciones — "Menos paradas" y "Menor costo". Cada una muestra por sucursal: cuánto surte, precio, lo que supera el tope y lo que queda pendiente; cobertura total (%) y faltantes visibles. En domicilio, disponibilidad y costo de envío por negocio.
5. **Enviar solicitud (nueva)**: a una sucursal elegida, o abrir WhatsApp con productos, cantidades y folio prellenados.
6. **Mis solicitudes (nueva, `/solicitudes`)**: folio, sucursal, canal y estado (Enviada, Vista, Confirmada, Rechazada / Contacto WhatsApp, Pedido confirmado).

### Dependencias de datos
Catálogo con presentación, sucursales con zona y modos de entrega, ofertas con vigencia y existencia, Mi lista del comprador, solicitudes con folio, costo de envío por sucursal.

### Criterios de aceptación
- La portada solo muestra ofertas con vigencia activa y existencia > 0 en la zona elegida.
- Un renglón con tope nunca se asigna a un precio mayor; aparece como "supera el tope".
- Si la cantidad posible es menor que la mínima, el renglón se marca pendiente.
- Ambas opciones muestran cobertura y faltantes, aun cuando la cobertura sea 100%.
- Cada solicitud tiene un folio único visible para comprador y comercio.

## 3. Línea de trabajo B — Comercio

### Pantallas
1. **Panel por comercio y sucursal (nuevo, `/panel` y `/panel/$sucursal`)**: vistas de ficha, aperturas de WhatsApp, pedidos directos recibidos, pedidos confirmados por canal, ventas atribuidas (separando "confirmada por comercio" y "con factura"), compradores nuevos verificables.
2. **Solicitudes recibidas (nueva)**: lista con folio, canal y estado; acciones confirmar, rechazar y marcar venta.
3. **Confirmar folio WhatsApp (nueva)**: el comercio introduce el folio para pasar de "interés" a "pedido".
4. **Mis productos**: tendencias de productos propios y "se busca sin disponibilidad" en su zona.

### Registro común de eventos
Cada evento: tipo (vista, apertura WhatsApp, solicitud, pedido confirmado, venta), producto, sucursal, fecha, canal, folio, comprador opcional, marca de demostración.

### Criterios de aceptación
- Una vista se cuenta una vez por comprador/dispositivo, producto y día; una solicitud una vez por folio.
- Abrir WhatsApp nunca cuenta como pedido; solo la confirmación del folio por el comercio.
- Venta = factura vinculada o confirmación explícita, mostradas como niveles distintos.
- "Comprador nuevo" solo aparece cuando la identidad está vinculada; si no, "sin verificar".
- Un negocio no puede ver datos de otro (comprobado con dos cuentas).
- Los datos de prueba se rotulan "Demostración".

## 4. Primera entrega — prueba móvil que une ambas líneas

```text
Portada -> Oferta -> Ficha -> Agregar a Mi lista (x3)
   -> Opciones: [1 sucursal] vs [2 sucursales]  (cobertura, faltantes)
   -> Enviar solicitud a Sucursal A  -> folio
   -> Panel Sucursal A: solicitud recibida, canal "Directo", estado
Caso 2: Ficha -> WhatsApp -> evento "interés" -> comercio confirma folio -> "pedido"
```

Incluye: zonas, 3–4 sucursales de prueba con precios y existencias que garanticen un faltante, cuentas de comprador y de comercio, Mi lista, cálculo de dos opciones, solicitudes, registro de eventos, panel básico de sucursal.

Persistencia necesaria: catálogo y presentaciones, sucursales, ofertas, Mi lista, solicitudes, eventos, cuentas y pertenencia comercio–sucursal. Puede quedar fijo en código: tendencias de portada (calculadas sobre eventos de prueba), costo de envío plano.

Aceptación de la entrega: el flujo completo se recorre en móvil en menos de 2 minutos; la solicitud aparece en el panel de la sucursal correcta y no en otra; el caso WhatsApp queda como "interés" hasta que el comercio confirma.

## 5. Integraciones futuras (no disponibles hoy)
- Catálogo, inventario y facturas de Tecopos: validar presentaciones, existencias reales y vínculo factura–folio para ventas.
- Servicio de rutas: orden de paradas con tiempos reales de traslado y horarios (fase posterior, solo recogida).
- WhatsApp Business: hoy solo enlace con mensaje prellenado; luego confirmación desde el chat.
- Identidad del comprador vinculada a Tecopos para verificar compradores nuevos.

## 6. Decisiones pendientes (producto)
1. Regla exacta de optimización: ¿cuánto sobrecosto se acepta para ahorrar una parada? ¿desempate por cobertura o por precio?
2. Interpretación del margen de reventa (precio objetivo vs. precio de oferta para el revendedor).
3. Umbral mínimo de señal para mostrar una tendencia.
4. Definición de zona (municipio, provincia o radio).
5. Si Mi lista exige cuenta o se permite como invitado.
6. Estados y plazos de una solicitud sin respuesta.

## Detalles técnicos
- Lovable Cloud para tablas: zones, businesses, branches, products, presentations, offers, shopping_lists, list_items, requests (folio único), events, business_members; reglas por fila para que cada negocio vea solo sus sucursales.
- Deduplicación con índices únicos (vista: comprador/dispositivo+producto+día; solicitud: folio).
- Cálculo de opciones en una función de servidor pura y probada: "menos paradas" = mínimo de sucursales que maximiza cobertura; "menor costo" = asignación por renglón al menor precio bajo tope, incluido envío. Tests con los datos de prueba.
- Rutas nuevas: /mi-lista, /mi-lista/opciones, /solicitudes, /panel, /panel/$sucursal. Los datos fijos actuales se cargan como semilla con marca is_demo.

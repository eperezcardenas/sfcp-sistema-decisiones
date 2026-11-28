# Diccionario de datos y fórmulas

## Relación entre las tablas

```
Clientes (1.000)            Ventas (45.900)              Productos (44)
ClienteID  ─────────1:N───  ClienteID
                            ProductoID  ───N:1─────────  ProductoID
```

La ciudad y la sucursal vienen como columnas de Ventas; no hay una tabla de sucursales aparte.

El tablero reconoce las columnas por su nombre, sin importar el orden, las mayúsculas ni las tildes, y acepta sinónimos habituales (por ejemplo «Local» por Sucursal o «Método de pago» por FormaPago). Si no las reconoce, permite asignarlas a mano.

## Ventas · una fila por transacción

| Columna | Tipo | Descripción | Uso en el tablero |
|---|---|---|---|
| VentaID | Texto | Identificador único de la transacción (llave) | Elimina ventas repetidas en las cargas |
| Fecha * | Fecha | Día de la venta (sin hora) | Filtro de fechas, tendencias, día de la semana, mapa de calor |
| Hora | Hora (opcional) | No viene en la base actual | Si existe, el mapa de calor pasa a día × hora |
| Año, Mes, Trimestre | Entero | Derivados de la fecha | No se usan: se recalculan desde Fecha |
| Ciudad | Texto | Austin, Dallas, Houston, San Antonio | Filtro y ventas por ciudad |
| Sucursal | Texto | 8 sucursales, 2 por ciudad | Filtro en cascada y ventas por sucursal |
| ClienteID | Texto | Llave hacia Clientes | Clientes únicos, segmento, Pareto, frecuencia |
| ProductoID | Texto | Llave hacia Productos | Producto, categoría, productos no vendidos |
| Cantidad | Entero | Unidades vendidas (1 a 3) | Unidades |
| PrecioUnitario | Decimal | Precio cobrado por unidad (US$) | Ventas si falta VentaNeta; control contra el catálogo |
| CostoUnitario | Decimal | Costo por unidad (US$) | Utilidad si falta CostoTotal |
| DescuentoPct | Entero | Descuento aplicado (0, 5, 10, 15 o 20 %) | Política de descuentos, promociones |
| VentaNeta * | Decimal | Cantidad × precio × (1 − descuento) | Ventas totales |
| CostoTotal | Decimal | Cantidad × costo unitario | Costo de ventas |
| UtilidadBruta | Decimal | VentaNeta − CostoTotal | Utilidad bruta (si falta, se calcula) |
| Canal | Texto | Restaurante, Pickup (recoger), Delivery (a domicilio) | Filtro y ventas por canal |
| FormaPago | Texto | Apple Pay, Google Pay, Tarjeta, Efectivo | Filtro y ventas por método de pago |
| TiempoEntregaMin | Entero | Minutos de entrega (0 si no es a domicilio) | Operación: entrega por ciudad |
| TiempoPreparacionMin | Entero | Minutos de preparación | Operación: preparación por sucursal |

\* Obligatorias. En lugar de VentaNeta se aceptan Cantidad y PrecioUnitario.

## Productos

| Columna | Tipo | Uso en el tablero |
|---|---|---|
| ProductoID * | Texto (llave) | Relación con Ventas; productos no vendidos |
| Producto * | Texto | Nombre (filtro «Producto», que agrupa los tamaños) |
| Categoria | Texto: Pizzas, Entradas, Bebidas, Postres | Filtro y análisis por categoría |
| Tamaño | Texto: M, L, Único | Detalle por producto y tamaño |
| CostoUSD, PrecioVentaUSD | Decimal | Precio de lista; respaldo del costo si una carga no lo trae |
| MargenBrutoUSD, MargenPorcentaje | Decimal | Informativos (el tablero usa el margen real de las ventas) |
| Activo | Sí / No | Productos inactivos que siguen vendiéndose |

## Clientes

| Columna | Tipo | Uso en el tablero |
|---|---|---|
| ClienteID * | Texto (llave) | Relación con Ventas |
| Segmento | Profesional, Familiar, Estudiante, Corporativo | Filtro y ventas por segmento |
| Ciudad | Texto | Inactividad por ciudad (ver advertencia en el diagnóstico) |
| ClienteActivo | Sí / No | % de clientes activos |
| NPS | Entero de 3 a 10 | Satisfacción media e índice NPS |
| MotivoPerdida | Texto (vacío si está activo) | Motivos de pérdida |
| TicketPromedioUSD, GastoAcumuladoUSD | Decimal | Perfil del segmento (no coinciden con las ventas; ver diagnóstico) |
| UltimaCompra | Fecha | Control de la fecha de corte |
| Nombre, Sexo, Edad, FechaRegistro, TotalCompras, CanalFavorito, FrecuenciaCompraMensual | Varios | Se leen, pero no se usan en indicadores |

## Fórmulas de los KPI

Todos los indicadores se calculan sobre las ventas que cumplen los filtros aplicados.

| KPI | Fórmula |
|---|---|
| Ventas totales | Σ cantidad × precio unitario × (1 − descuento %) = Σ VentaNeta. Se descuenta el descuento para que cuadre con la utilidad. |
| Costo de ventas | Σ CostoTotal |
| Utilidad bruta | Ventas totales − costo de ventas |
| Margen bruto (%) | Utilidad bruta ÷ ventas totales × 100 |
| Ticket promedio | Ventas totales ÷ número de transacciones |
| Número de transacciones | Número de ventas (filas válidas, sin VentaID repetidos) |
| Clientes únicos | Clientes distintos (ClienteID) con al menos una venta |
| Unidades vendidas | Σ cantidad |
| Productos no vendidos | Productos del catálogo (respetando los filtros de categoría y producto) sin ventas en el periodo filtrado |
| Ventas por ciudad, sucursal, segmento, categoría, canal y pago | Σ VentaNeta agrupada por cada dimensión. El segmento se toma de la ficha del cliente de cada venta. |
| Top 10 de productos | Productos ordenados por venta, utilidad, margen % o unidades (en margen solo cuentan productos con al menos 10 ventas) |
| Variación (%) | (valor actual ÷ valor anterior − 1) × 100. Con todo el periodo o un año completo, se compara el último año con el anterior en los mismos meses. Con cualquier otro rango, se compara con el periodo anterior de igual duración. |
| Variación del margen | Margen actual − margen anterior, en puntos porcentuales |
| Venta promedio por día de la semana | Ventas de ese día de la semana ÷ número de días de ese tipo en el rango de fechas |
| Mapa de calor | Ventas de cada combinación día de la semana × mes ÷ número de días de esa combinación en el rango (día × hora si la base trae hora) |
| Pareto 80/20 | Clientes ordenados de mayor a menor compra; % de clientes necesario para acumular el 80 % de la venta |
| Frecuencia de compra | Número de transacciones de cada cliente en el periodo, agrupado en tramos |
| Tiempo de entrega | Promedio de TiempoEntregaMin en pedidos a domicilio (mayor que 0); % de entregas por encima de 45 minutos |
| Clientes activos | Clientes con ClienteActivo = Sí ÷ clientes con dato |
| Índice NPS | (% de promotores con 9–10) − (% de detractores con 0–6), sobre la base de clientes filtrada |
| Impactos de las recomendaciones | Estimaciones simples, con los demás factores constantes: por ejemplo, la mitad de la brecha de utilidad con el promedio de sucursales, o el ahorro de reducir al 10 % los descuentos de 15 % y 20 % |
| Comparativo de sucursales (semáforo) | Cada indicador del local frente al promedio simple de las sucursales. Verde si es mejor y rojo si es peor más allá de una tolerancia: 3 % en ventas, transacciones y ticket; 1 punto en margen; 5 puntos en descuentos y entregas tardías; 10 % en minutos de entrega |
| Pedidos con descuento por sucursal | Transacciones con descuento mayor que 0 ÷ transacciones del local; «Descuento 15–20 %» cuenta solo los de 15 % y 20 % |
| Compras por cliente | Transacciones del local ÷ clientes distintos que compraron en él en el periodo |
| Recompra | Clientes que compraron en el local en el periodo anterior y volvieron a comprar en el actual ÷ clientes del periodo anterior |
| Brecha frente a la meta | Venta actual − venta del periodo anterior × (1 + meta de crecimiento %) |
| Impacto de las acciones por sucursal | Descuentos: utilidad que se recupera si los descuentos de 15 % y 20 % pasan al 10 %. Reparto: 10 % de la venta a domicilio del local. Ventas: diferencia con la variación promedio × venta anterior. Ticket: mitad de la diferencia con el ticket del resto × transacciones |

# Diagnóstico de las bases de datos

Revisión hecha antes de construir el tablero, con las tres bases entregadas por la empresa.

## Archivos recibidos

- Cada base se recibió dos veces, con contenido idéntico (misma huella MD5). Se trabajó con una sola copia de cada una.
- El planteamiento menciona una base de sucursales que no se entregó. Las 8 sucursales y sus 4 ciudades salen de la base de ventas.

## Estructura y llaves

| Base | Filas | Columnas | Llave | Relación |
|---|---|---|---|---|
| Ventas | 45.900 | 20 | VentaID (sin repetidos) | ProductoID → Productos; ClienteID → Clientes |
| Productos | 44 | 9 | ProductoID (sin repetidos) | 1 producto : N ventas |
| Clientes | 1.000 | 16 | ClienteID (sin repetidos) | 1 cliente : N ventas |

- Todas las ventas encuentran su producto y su cliente: no hay códigos huérfanos.
- Periodo de ventas: del 1 de enero de 2024 al 28 de diciembre de 2025.
- Tipos de datos: las fechas vienen como fecha de Excel; los importes, como decimales; los códigos, como texto.

## Calidad de los datos

| Revisión | Resultado |
|---|---|
| Nulos | Ninguno en Ventas ni en Productos. En Clientes, `MotivoPerdida` está vacío solo en los 675 clientes activos, como corresponde. |
| Filas duplicadas | Ninguna, ni con ni sin `VentaID`. |
| Formatos de fecha | Coherentes. `Año`, `Mes` y `Trimestre` coinciden con `Fecha` en el 100 % de las filas. |
| Fórmulas internas | `VentaNeta = Cantidad × PrecioUnitario × (1 − Descuento)`, `CostoTotal = Cantidad × CostoUnitario` y `UtilidadBruta = VentaNeta − CostoTotal` cuadran en las 45.900 filas. |
| Catálogo | `MargenBrutoUSD = PrecioVentaUSD − CostoUSD` cuadra en los 44 productos. |

## Problemas detectados

1. **Precio cobrado distinto al de catálogo.** En ninguna venta el precio unitario coincide con el del catálogo (promedio cobrado de US$ 15,21 frente a US$ 12,50 de lista). Decisión: la rentabilidad se calcula con lo realmente cobrado y costeado en cada venta, y el catálogo se usa solo para nombres, categorías y estado.
2. **Ciudad del cliente distinta a la de compra.** El 75 % de las compras se hizo en una ciudad diferente a la registrada en la ficha del cliente. Decisión: las ventas por ciudad usan la ciudad de la venta.
3. **Base de clientes con otra fecha de corte.** 675 clientes tienen una «última compra» posterior al último registro de ventas (hasta agosto de 2026). Además, `TotalCompras` no se correlaciona con las transacciones reales, y `TicketPromedioUSD` solo coincide con gasto ÷ compras en el 26 % de los casos. Decisión: los indicadores de venta se calculan desde la base de ventas; los atributos de clientes (segmento, actividad, NPS, motivo) se usan con esta advertencia.
4. **Fechas incoherentes.** 24 clientes figuran registrados después de su última compra.
5. **Productos inactivos que se venden.** Buffalo L, Refresco M y Cookie Gigante están marcados como inactivos y siguen vendiéndose.
6. **Valores atípicos.** Hay 497 entregas a domicilio de más de 60 minutos, concentradas en Dallas en 2025 (promedio de 55 minutos frente a 30 en el resto). Se mantienen porque son un hallazgo de negocio, no un error.
7. **Sin hora de venta.** La base solo trae la fecha. El mapa de calor «día × hora» se adapta a «día de la semana × mes». Si una carga futura incluye una columna `Hora`, el tablero la usa automáticamente.

El tablero recalcula este diagnóstico con cada carga nueva (pestaña *Cargar datos → Diagnóstico de calidad*).

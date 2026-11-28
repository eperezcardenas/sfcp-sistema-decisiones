# Verificación

## Contra el documento de la actividad

| Requisito del documento | Dónde se cumple | Estado |
|---|---|---|
| Dashboard ejecutivo: ventas totales, utilidad bruta, margen bruto, ticket promedio, número de clientes y de transacciones | Pestaña *Resumen ejecutivo*: tarjetas con su variación | Cumple |
| Productos más vendidos | *Resumen* (top 10) y *Productos* (ranking por venta, utilidad, margen o unidades) | Cumple |
| Ventas por ciudad, por sucursal y por segmento de clientes | *Resumen*: barras por ciudad y sucursal, dona por segmento | Cumple |
| Diferentes gráficas | Línea, barras, dona, dispersión, Pareto, histograma y mapa de calor | Cumple |
| Filtros por fecha, ciudad, sucursal, segmento y producto | Barra superior, más periodo rápido, categoría, canal y método de pago | Cumple |
| Cargar una nueva base de ventas sin modificar el código, con actualización automática | *Cargar datos* (Excel o CSV), o sustituir `data/ventas.xlsx` en el sitio publicado | Cumple |
| Asistente de IA con recomendaciones a partir del dashboard | *Asistente IA*: Claude por función protegida o dentro de Claude, con motor de reglas de respaldo | Cumple |
| Análisis de sucursales: mejor y peor desempeño, prácticas a corregir en cada local | Pestaña *Sucursales*: comparativo con semáforos, qué diferencia a los locales, plan de acción priorizado y ficha por sucursal con metas | Cumple |
| Análisis crítico de las recomendaciones antes de las conclusiones | *Análisis del caso*, apartado 6: cada recomendación con su valoración (viable, viable con condiciones o no viable) | Borrador para completar por el equipo |
| Preguntas del caso (5 hallazgos, mejor y peor sucursal, productos, segmento, 5 decisiones) | *Análisis del caso*, apartados 1 a 5, recalculados con los filtros | Borrador para completar por el equipo |
| Enlace público sin permisos adicionales | Publicación en Netlify (ver README) | Pendiente de publicar |
| Documento ejecutivo (máximo 5 páginas), presentación (7 diapositivas), vídeo (10 minutos) y hoja de control | Fuera de la aplicación | A cargo del equipo |

## Contra el prompt de desarrollo

| Requisito | Estado | Nota |
|---|---|---|
| Diagnóstico de los datos antes de construir | Cumple | `DIAGNOSTICO.md`; el tablero lo recalcula con cada carga |
| KPI mínimos, incluidos productos no vendidos | Cumple | |
| Variación contra el periodo anterior | Cumple | Año contra año (mismos meses) o periodo anterior de igual duración |
| Unidades, top 10 por ventas y por margen, ventas por categoría, frecuencia de compra, Pareto 80/20 | Cumple | |
| Ventas por día de la semana y por hora; mapa de calor día × hora | **Adaptado** | La base no tiene hora: el mapa es día de la semana × mes. Si una carga futura trae `Hora`, el mapa pasa a día × hora sin tocar el código. |
| Tarjetas con variación, línea de ventas y utilidad, barras por ciudad y sucursal, dona por segmento, ranking, tabla de no vendidos, dispersión ventas vs. margen | Cumple | |
| Filtros globales que afectan a todo; sucursal en cascada; botón de limpiar | Cumple | Sucursal depende de ciudad; producto depende de categoría |
| Carga de ventas con validación, limpieza, recálculo y mensaje claro o mapeo de columnas | Cumple | Descarta filas sin fecha o importe, importes no válidos y VentaID repetidos; *Asignar columnas* para nombres distintos |
| Abre con los datos originales precargados | Cumple | |
| 5 a 8 recomendaciones con hallazgo y dato, acción, prioridad e impacto esperado | Cumple | Cubre promociones, productos a impulsar y a retirar, sucursales, segmentos, días de baja demanda, precios y servicio a domicilio |
| Chat en lenguaje natural | Cumple | Con IA; sin IA responde el motor de reglas (métricas por ciudad, sucursal, producto, segmento, canal, día, mes y año) |
| Llave no expuesta y motor de reglas de respaldo | Cumple | La llave vive en Netlify; dentro de Claude no hace falta llave |
| Apartado de análisis: resumen, análisis crítico, limitaciones, conclusiones | Cumple | Con notas del equipo que se guardan en el navegador y botón para copiar |
| Diseño limpio, paleta consistente, computador y celular | Cumple | Probado a 1.300 px y 390 px, en modo claro y oscuro |
| Código comentado, instrucciones de despliegue, diccionario, plantilla y esta lista | Cumple | `fuente/template.html`, `README.md`, `DICCIONARIO.md`, `data/plantilla_ventas.*` |
| Ventas totales = Σ cantidad × precio | **Ajustado** | Se resta el descuento aplicado (Σ VentaNeta), para que cuadre con la utilidad bruta |

## Cuadre de los KPI con un cálculo manual

Cálculo independiente en Python (pandas) sobre las bases originales, comparado con lo que muestra el tablero con los mismos filtros.

| Caso | KPI | Cálculo manual | Tablero |
|---|---|---|---|
| Toda la base (1 ene 2024 – 28 dic 2025) | Ventas totales | US$ 1.357.881,66 | US$ 1,36 M |
|  | Utilidad bruta | US$ 813.713,76 | US$ 813,7 mil |
|  | Margen bruto | 59,93 % | 59,9 % |
|  | Ticket promedio | US$ 29,58 | US$ 29,58 |
|  | Transacciones | 45.900 | 45.900 |
|  | Clientes únicos | 1.000 | 1.000 |
|  | Unidades vendidas | 91.449 | 91.449 |
|  | Productos no vendidos | 0 | 0 |
| Austin South, enero 2025 | Ventas totales | US$ 6.743,76 | US$ 6.744 |
|  | Utilidad bruta | US$ 4.057,03 | US$ 4.057 |
|  | Margen bruto | 60,16 % | 60,2 % |
|  | Ticket promedio | US$ 31,08 | US$ 31,08 |
|  | Transacciones | 217 | 217 |
|  | Clientes únicos | 190 | 190 |
|  | Unidades vendidas | 427 | 427 |
|  | Productos no vendidos | 0 | 0 |
| Dallas, segmento Corporativo | Ventas totales | US$ 32.426,48 | US$ 32,4 mil |
|  | Utilidad bruta | US$ 19.088,17 | US$ 19,1 mil |
|  | Margen bruto | 58,87 % | 58,9 % |
|  | Ticket promedio | US$ 28,57 | US$ 28,57 |
|  | Transacciones | 1.135 | 1.135 |
|  | Clientes únicos | 95 | 95 |
|  | Unidades vendidas | 2.260 | 2.260 |
|  | Productos no vendidos | 0 | 0 |
| Pepperoni pagado en efectivo, marzo 2025 | Ventas totales | US$ 826,45 | US$ 826 |
|  | Utilidad bruta | US$ 477,33 | US$ 477 |
|  | Margen bruto | 57,76 % | 57,8 % |
|  | Ticket promedio | US$ 41,32 | US$ 41,32 |
|  | Transacciones | 20 | 20 |
|  | Clientes únicos | 20 | 20 |
|  | Unidades vendidas | 46 | 46 |
|  | Productos no vendidos | 0 | 0 |
| Un solo día: 28 dic 2025 | Ventas totales | US$ 1.639,24 | US$ 1.639 |
|  | Utilidad bruta | US$ 969,05 | US$ 969 |
|  | Margen bruto | 59,12 % | 59,1 % |
|  | Ticket promedio | US$ 26,02 | US$ 26,02 |
|  | Transacciones | 63 | 63 |
|  | Clientes únicos | 62 | 62 |
|  | Unidades vendidas | 110 | 110 |
|  | Productos no vendidos | 9 | 9 |

Todas las cifras cuadran; las diferencias son solo de redondeo en la presentación.

## Revisión crítica del tablero (versión 2)

Se revisó el tablero sucursal por sucursal y se corrigieron cuatro mensajes que podían llevar a conclusiones equivocadas:

| Antes | Ahora |
|---|---|
| «Los pedidos con descuento subieron de 20 % a 34 %» (parecía un problema de toda la cadena) | Dallas Downtown y Dallas North concentran los descuentos: 80 % de sus pedidos frente a 19 % en el resto |
| Entrega a domicilio por ciudad | Entrega por sucursal, con las dos de Dallas señaladas |
| «Descenso sostenido mes a mes» | Caída de golpe en enero de 2025 en todas las sucursales: causa común, no de gestión local |
| «Reactivar clientes inactivos» | Los clientes no se fueron (recompra del 91 % por local): compran con menos frecuencia |

También se añadió un control de calidad: solo hay ventas entre los días 1 y 28 de cada mes.

## Otras pruebas realizadas

- Carga de una base solo de 2025 con columnas renombradas («Dia de venta», «Importe cobrado», «Local») y 3 filas repetidas. El tablero no la reconoció, avisó con un mensaje claro, permitió asignar las columnas y descartó las 3 repetidas.
- Un archivo de ventas con ProductoID y ClienteID no se confunde con la base de clientes.
- Archivo sin columnas válidas: mensaje claro y el tablero conserva los datos anteriores.
- Sitio publicado con un `data/ventas.xlsx` distinto: el tablero lo lee al abrirse y recalcula todo.
- Asistente con una función de IA simulada: genera recomendaciones con su valoración crítica y responde el chat; sin función, usa el motor de reglas.
- Doce preguntas al chat sin IA: ranking de sucursales, margen de Dallas, top 5 por utilidad, día de menor venta, ventas de Houston en 2025, comparación entre ciudades, pregunta por horario (explica que no hay hora), productos no vendidos y clientes únicos de una sucursal.
- Vuelta a los datos originales, modo oscuro y pantalla de celular sin desbordes.

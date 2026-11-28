# San Francisco Crust Pizza · Sistema inteligente de apoyo a la toma de decisiones

Tablero comercial interactivo con indicadores, vista comparativa por sucursal con plan de acción, filtros globales, carga de nuevas bases de datos, asistente de IA (recomendaciones y chat) y análisis del caso.

Máster en Dirección Comercial y Ventas · Sistemas de Información para la Toma de Decisiones Comerciales · Lote 5, grupo 8 (Adriana Duran, Lisi La Rosa y Érika Pérez).

## Contenido del paquete

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | La aplicación completa en un solo archivo: datos originales, librerías y código. Abre con doble clic, sin servidor ni inicio de sesión. |
| `data/ventas.xlsx`, `data/productos.xlsx`, `data/clientes.xlsx` | Bases que el tablero lee al abrirse cuando está publicado. Sustituir `data/ventas.xlsx` por una base nueva actualiza el tablero sin tocar el código. |
| `data/plantilla_ventas.csv` y `.xlsx` | Plantilla de ejemplo para cargas futuras de ventas. |
| `netlify/functions/ia.mjs` | Función protegida que consulta a la IA (Claude, de Anthropic) sin exponer la llave. |
| `netlify.toml` | Configuración de Netlify. |
| `fuente/` | Código fuente legible y comentado (`template.html`), librerías y los dos scripts que generan `index.html`. |
| `DIAGNOSTICO.md` | Diagnóstico de las bases: estructura, llaves y problemas de calidad. |
| `DICCIONARIO.md` | Diccionario de datos y fórmula de cada KPI. |
| `VERIFICACION.md` | Lista de verificación contra los requisitos y cuadre de los KPI con un cálculo manual. |

## Arquitectura

- **Una sola página web (HTML, CSS y JavaScript)**. Los cálculos se hacen en el navegador con los datos filtrados. Gráficas con Chart.js 4.4.1 y lectura de Excel y CSV con SheetJS 0.18.5, ambas incluidas en el archivo.
- **Datos:** el archivo trae incrustadas las bases originales, por eso abre al instante. Si está publicado junto a la carpeta `data/`, usa esos archivos en su lugar. Además, cualquier persona puede cargar una base nueva desde la pestaña *Cargar datos*.
- **Asistente de IA en tres niveles:**
  1. Abierto dentro de Claude, usa Claude directamente, sin llave.
  2. Publicado en Netlify, usa la función `netlify/functions/ia.mjs`. La llave `ANTHROPIC_API_KEY` vive en las variables de entorno de Netlify y nunca llega al navegador.
  3. Si no hay IA disponible, responde el motor de reglas del tablero: recomendaciones y chat calculados directamente sobre los datos.

## Plataforma recomendada: Netlify

| Opción | Enlace público gratis | Protege la llave de la IA | Se suspende por inactividad | Comentario |
|---|---|---|---|---|
| **Netlify** | Sí | **Sí, con su función** | No | Sitio y función de IA en el mismo lugar. Se actualiza solo al subir cambios a GitHub. |
| GitHub Pages | Sí | No | No | Funciona, pero el asistente solo usa el motor de reglas (no admite funciones de servidor). |
| Vercel | Sí | Sí | No | Equivalente a Netlify, pero habría que adaptar la función a su formato. |
| Streamlit Community Cloud | Sí | Sí | **Sí** | Exige reescribir la aplicación en Python, y la app se suspende si nadie la usa: el profesor podría encontrarla dormida. |

Se recomienda **Netlify** porque es la única opción que cumple a la vez, sin cambiar el código, los tres requisitos: enlace público sin inicio de sesión, IA con la llave protegida y disponibilidad permanente.

## Publicar paso a paso (Netlify + GitHub)

1. **Subir el código a GitHub.** En github.com, crear un repositorio público (por ejemplo `sfcp-tablero`). Con *Add file → Upload files*, arrastrar todo el contenido de esta carpeta respetando las subcarpetas, y confirmar con *Commit changes*.
2. **Crear la cuenta en Netlify.** Entrar a app.netlify.com con *Sign up with GitHub*.
3. **Importar el proyecto.** *Add new site → Import an existing project → GitHub* y elegir el repositorio. No hay comando de compilación: Netlify toma la configuración de `netlify.toml`. Pulsar *Deploy*.
4. **Conectar la IA** (opcional, pero recomendado):
   - Crear una llave en console.anthropic.com (*API Keys*) y fijar un límite de gasto mensual bajo en *Limits*.
   - En Netlify: *Site configuration → Environment variables → Add a variable*, con nombre `ANTHROPIC_API_KEY` y la llave como valor. Marcarla como secreta.
   - Pulsar *Deploys → Trigger deploy* para que la función tome la llave.
5. **Elegir el nombre del enlace.** En *Site configuration → Change site name* (por ejemplo `sfcp-grupo8`) queda el enlace `https://sfcp-grupo8.netlify.app`.
6. **Probar en una ventana de incógnito.** Comprobar que el enlace abre sin pedir inicio de sesión, que los filtros responden y que la pestaña *Asistente IA* indica «IA conectada».

Sin el paso 4 el tablero funciona igual, y el asistente usa el motor de reglas.

**Opción más rápida, sin GitHub:** en app.netlify.com, *Add new site → Deploy manually* y arrastrar esta carpeta completa. Se obtiene el enlace en segundos. Para la IA, se sigue el paso 4 igual.

### Alternativa: GitHub Pages

En el repositorio: *Settings → Pages → Deploy from a branch → main / (root)*. El enlace queda en `https://<usuario>.github.io/<repositorio>/`. El asistente funcionará solo con el motor de reglas.

## Actualizar los datos

- **Desde el tablero:** pestaña *Cargar datos*. Se pueden subir uno, dos o los tres archivos (Excel o CSV). La aplicación reconoce cada archivo por sus columnas, valida, descarta filas sin fecha o importe y ventas repetidas, y recalcula todos los indicadores, gráficas, filtros, recomendaciones y el análisis. Si una columna tiene otro nombre o falta, el botón *Asignar columnas* permite indicar cuál corresponde.
- **De forma permanente:** sustituir `data/ventas.xlsx` en GitHub por la base nueva, con el mismo nombre (también se acepta `data/ventas.csv`). Netlify publica el cambio en uno o dos minutos y el tablero lo lee al abrirse. No hay que tocar el código.
- **Reconstruir el archivo único** (opcional, para que la copia sin servidor también lleve los datos nuevos): dentro de `fuente/`, ejecutar `python3 embed.py` y después `python3 assemble.py`.

Usar `data/plantilla_ventas.csv` como guía de columnas.

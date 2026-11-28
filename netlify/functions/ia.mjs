// Función protegida de Netlify que conecta el tablero con la IA generativa (Claude, de Anthropic).
// La llave de la API se guarda como variable de entorno en Netlify (ANTHROPIC_API_KEY):
// nunca aparece en el código público ni en el navegador.
// Ruta pública: /.netlify/functions/ia  (la usa config.js → iaEndpoint)

const MODELO = "claude-haiku-5-5";

const SISTEMA = [
  "Eres consultor de inteligencia comercial de San Francisco Crust Pizza, una cadena regional de pizzerías en EE. UU.",
  "Responde en español, en tono profesional, claro y breve.",
  "Usa exclusivamente los datos del tablero que se te entregan; cita las cifras que sustentan cada idea.",
  "No inventes datos. Si la información no alcanza para responder, dilo."
].join(" ");

const PIDE_RECOS = [
  "Genera entre 5 y 8 recomendaciones comerciales accionables a partir de los datos.",
  "Cubre: promociones, productos a impulsar o retirar, sucursales con bajo desempeño, segmentos a fidelizar, días u horarios de baja demanda y precios (la base no registra la hora de venta).",
  "Responde SOLO con un arreglo JSON, sin texto adicional, con objetos de esta forma:",
  '{"area": "...", "prioridad": "Alta|Media|Baja", "hallazgo": "dato que lo sustenta", "accion": "acción concreta", "impacto": "impacto esperado, cuantificado si es posible"}'
].join(" ");

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const llave = (globalThis.Netlify?.env?.get?.("ANTHROPIC_API_KEY")) || process.env.ANTHROPIC_API_KEY;
  // Sin llave configurada respondemos 404 para que el tablero use su motor de reglas.
  if (!llave) return json({ error: "IA no configurada" }, 404);

  let datos;
  try { datos = await req.json(); } catch { return json({ error: "Solicitud no válida" }, 400); }

  const contexto = String(datos.contexto || "").slice(0, 15000);
  const esRecos = datos.tipo === "recomendaciones";
  const pregunta = esRecos ? PIDE_RECOS : String(datos.pregunta || "").slice(0, 1500);
  if (!pregunta) return json({ error: "Falta la pregunta" }, 400);

  // Historial corto del chat para mantener el hilo de la conversación
  const mensajes = [];
  for (const h of (Array.isArray(datos.historial) ? datos.historial.slice(-6) : [])) {
    mensajes.push({ role: "user", content: String(h.q || "").slice(0, 1500) });
    mensajes.push({ role: "assistant", content: String(h.a || "").slice(0, 3000) });
  }
  mensajes.push({ role: "user", content: `Datos del tablero (con los filtros aplicados):\n${contexto}\n\n${pregunta}` });

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": llave, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODELO, max_tokens: esRecos ? 2000 : 1000, system: SISTEMA, messages: mensajes })
    });
    const j = await r.json();
    if (!r.ok) return json({ error: j?.error?.message || "Error de la IA" }, 502);
    const texto = (j.content || []).filter(b => b.type === "text").map(b => b.text).join("\n");
    return json({ texto });
  } catch (e) {
    return json({ error: "No se pudo contactar a la IA" }, 502);
  }
};

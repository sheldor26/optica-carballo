
- 2026-11-10: si el founder dice dónde está un dato (ej. 'en el selector de variantes'), reproducir ese camino en el navegador antes de decir que no existe; un 404 por URL directa no prueba nada en sitios que cargan por JavaScript. Ver MISTAKES.md.
- 2026-12-02: antes de decir que no hay acceso a una PC de la red local, probar ping al .local y mount_smbfs -N -o rdonly //guest@IP/recurso (solo lectura); recién si falla, pedirle la acción al founder. Me corrigió con "si siempre lo hacemos por red".

## 2026-12-24 — ML multivariante: una sola descripción
En publicaciones con varias variantes, mandar el mismo texto a todos los ítems, hablando del modelo en general y sin mencionar colores.

## 2026-12-24 — Títulos de ML: 60 de 60
Completar siempre los 60 caracteres con las formas de búsqueda (anteojos, lentes, gafas, modelo, forma, unisex, polarizados). Contar con código antes de publicar. Orden: "Anteojos Lentes De Sol" + Polarizados (si lo es) + Marca Modelo + lo genérico al final.

## 2026-12-24 — ML: mirar la competencia antes de publicar
SERP previo (título, portada, precio, cuotas, envío). Comparar versiones cambiando una cosa por vez en la misma publicación, sin duplicarla.

- 2026-12-28 — «Auditar» sin apellido es ambiguo: decir en la primera línea qué se va a mirar (estructura, datos, seguridad) antes de profundizar. Juan pedía estructura y audité datos.
- 2026-12-28: la ventana de demo que se le deja a Juan no se maneja por script; capturas en otra instancia de Electron (otro perfil y puerto) y destino elegido por id.

- 2026-12-28: antes de afirmar que algo «se pierde» o «no existe» en el programa, abrir el archivo que lo implementa (no alcanza un grep). Caso: el borrador de la receta ya vivía en localStorage.

- (2026-12-28) Nunca reiniciar un servicio si otro proceso escucha su puerto en cualquier pila IP: un socket doble pila (next dev ajeno en IPv6) toma IPv4+IPv6 apenas el servicio suelta el puerto, y el servicio queda caído con EADDRINUSE. Resolver al ocupante ANTES de reiniciar.

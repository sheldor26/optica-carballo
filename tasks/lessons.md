
- 2026-11-10: si el founder dice dónde está un dato (ej. 'en el selector de variantes'), reproducir ese camino en el navegador antes de decir que no existe; un 404 por URL directa no prueba nada en sitios que cargan por JavaScript. Ver MISTAKES.md.
- 2026-12-02: antes de decir que no hay acceso a una PC de la red local, probar ping al .local y mount_smbfs -N -o rdonly //guest@IP/recurso (solo lectura); recién si falla, pedirle la acción al founder. Me corrigió con "si siempre lo hacemos por red".

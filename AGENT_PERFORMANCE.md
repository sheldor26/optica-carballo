# Óptica Carballo — Agent Performance

## Qué es este archivo

Tracker de uso, performance y evolución de cada agente del sistema. Usado por `agent-manager` para identificar:
- Agentes subutilizados (mal definidos)
- Agentes sobreutilizados (alcance demasiado amplio)
- Solapamientos
- Necesidad de versiones nuevas

## Cómo se actualiza

- **El founder o el sistema principal** apunta cuándo invoca a un agente y para qué (informal).
- **El agent-manager** consolida en este archivo en cada `/agent-review`.
- **Versiones**: cada vez que se modifica el prompt de un agente, su versión sube (1.0 → 1.1).

## Estados del agente

- 🟢 Activo y bien definido
- 🟡 Activo pero requiere revisión
- 🔴 Problemas detectados, atención inmediata
- ⚪ Definido pero no invocado todavía (early stage normal)

---

# Estado actual de cada agente

## optical-expert

- **Versión**: 1.1
- **Estado**: ⚪ Definido, sin invocaciones aún
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 0
- **Casos de éxito**: -
- **Casos donde requirió corrección**: -
- **Notas**: Conocimiento técnico profundo cargado. Validar precisión cuando empiece a usarse en contenido real.

## seo-strategist

- **Versión**: 1.1
- **Estado**: ⚪ Definido, sin invocaciones aún
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 0
- **Casos de éxito**: -
- **Casos donde requirió corrección**: -
- **Notas**: Keyword research del proyecto cargado en el prompt. Validar que datos sigan vigentes (Ubersuggest puede actualizar volúmenes).

## content-writer-medical

- **Versión**: 1.1
- **Estado**: ⚪ Definido, sin invocaciones aún
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 0
- **Casos de éxito**: -
- **Casos donde requirió corrección**: -
- **Notas**: Coordinación con optical-expert para validar precisión técnica. Validar tono argentino.

## optical-expert

- **Versión**: 1.1
- **Estado**: 🟢 Invocado con buen resultado
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 1+
- **Casos de éxito**: 2026-06-01 — brief técnico de los 4 defectos refractivos (miopía/hipermetropía/astigmatismo/presbicia) para validar antes de redactar. Output excelente: mecanismo óptico correcto, signos de graduación, latente vs manifiesta, regular vs irregular, mitos a desmentir, terminología AR ("vista cansada" para SEO), banderas rojas YMYL, y la sección pedida "lo más importante para ratificar" (12 puntos, 7 marcados 🩺 para firma de regente). Honestidad sobre limitaciones (multifocales, láser). Flag honesto: marcó "−6.00 / 40-45 años" como rangos de consenso a confirmar, no cifras rígidas.
- **Casos de éxito (2026-06-11, simulador de visión)**: validación del modelo físico ANTES de codear, formato "validá/corregí punto por punto". Detectó 3 errores que el typecheck jamás vería: σ transpuesta (astigmatismo girado 90°), falta de zona muerta 0.25D (emétrope habría visto borroso), y propuso modelo de acomodación unificado A\*=clamp(SE+D,0,U) más simple y correcto que mis fórmulas ad-hoc. Bonus no pedidos de altísimo valor: gaussian blur apaga las luces nocturnas (separar en blend screen), ghost image como EL efecto reconocible del astígmata, binocular = mejor ojo (mi propuesta "peor ojo" era deshonesta en la dirección que conviene vender — lo marcó él). Disclaimer YMYL usable textual. Mejor invocación hasta ahora.
- **Casos donde requirió corrección**: -
- **Notas**: Encaja perfecto en el workflow YMYL: optical-expert valida → founder ratifica → regente firma lo clínico. Brief guardado en `content/briefs/defectos-refractivos.md` como fuente de verdad para content-writer-medical. Confirmado 2026-06-11: el trigger "validar ANTES de publicar" rinde máximo aplicado a MODELOS/fórmulas en fase de diseño, no solo a texto (ver LEARNINGS 2026-06-11).

## seo-strategist

- **Versión**: 1.1
- **Estado**: 🟢 Invocado con buen resultado
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 1+
- **Casos de éxito**: 2026-06-01 — diseño de roadmap de 4 clusters técnicos de lente (diseño/materiales/tratamientos/sol). Output excelente: arquitectura pillar+satélites con slugs y títulos AR, 7 puentes cross-cluster anti-canibalización, secuencia priorizada justificada (D primero por volumen+catálogo+keyword validada), y un hallazgo técnico valioso no pedido explícito: el prerequisito de agregar los clusters al `type ArticleCluster` antes de escribir (si no, breadcrumb/schema rotos). Marcó explícito qué volúmenes son estimación vs research real, y respetó regla 14 (no estimó horas sin audit).
- **Casos donde requirió corrección**: -
- **Notas**: ⚠️ Tuvo un bloqueo de I/O de herramientas en su sesión (no pudo releer SEO_STRATEGY.md) → trabajó sobre el contexto que le pasé (que era exacto y auditado). El output fue sólido igual. Para próximas invocaciones, pasarle el contexto auditado en el prompt mitiga el riesgo si el I/O falla.
- **Casos de éxito (2026-06-11, simulador de visión)**: ruta nueva consultada ANTES de crearla (trigger automático). Slug `/simulador-de-vision` decidido con data real de los CSVs (descartó `/simulador-de-miopia` por encierro mono-condición y `/como-ves-sin-anteojos` por no matchear fraseología "[condición] como ven" ~480/mes); title/meta exactos para `buildInfoPageMetadata`, H2s mapeados a keywords, WebApplication+FAQPage sin MedicalWebPage, internal links verificados contra guías EXISTENTES. Esta vez el I/O funcionó (leyó CSVs y pages reales) y hasta detectó proactivamente el riesgo de copiar el `force-dynamic` del lector a la página nueva. Sin confabulación detectada (verifiqué los slugs de guías contra `content/guias/` igual, por la regla de abajo).
- **⚠️ Caso con confabulación (2026-06-01, 2da invocación — estándar SEO master-class)**: el output ESTRATÉGICO fue excelente (estándar SEO completo, accionable). PERO con I/O fallando confabuló estado del código: dijo que `ArticleJsonLd` hace `return null` (FALSO — renderiza Article completo), citó `lib/guides`/`getGuideBySlug`/`guide.seoTitle`/`guide.excerpt` (NO existen — es `lib/content/`, `getArticle`, `title`/`description`), e inventó componentes `GuideTableOfContents`/`GuideAuthorBox`. Tuve que corregir TODO el grounding contra mi audit real antes de persistir. **Patrón confirmado (2/2 invocaciones)**: seo-strategist tiene I/O no confiable en este entorno y, cuando falla, CONFABULA contenido de archivos con seguridad. Regla: NUNCA persistir las afirmaciones del agente sobre código sin verificarlas yo contra los archivos reales. El valor del agente es la estrategia, no el estado del repo.

## argentine-ecom

- **Versión**: 1.1
- **Estado**: 🟢 Invocado con buen resultado
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 3
- **Casos de éxito**: (3) 2026-06-08 — investigación del endpoint de alta de envío MiCorreo (`/shipping/import`) para la Fase 3. **Muy buena disciplina de confianza**: marcó explícitamente qué sabía con alta/media/baja confianza y qué había que verificar contra el manual real, en vez de inventar nombres de campos (respetó la regla "no inventar"). Recomendación de flujo (alta MANUAL desde panel, no auto al pago, por armado post-pago + cancelación incierta) acertada y bien argumentada. No tocó código (como se le pidió). El contrato exacto lo cerré yo después leyendo el PDF del manual — el agente acertó la estructura conceptual. (1) 2026-06-01 — consulta sobre extracción de cuotas de MP. Respuesta excelente: endpoint correcto (`/v1/payment_methods/installments`), distinción honesta entre lo que sabe con certeza vs lo que pidió verificar con llamada real, flagueó el riesgo legal del hardcode "3 cuotas sin interés" (Ley 24.240), recomendación de arquitectura escalonada. Cero alucinación de endpoints. (2) 2026-06-08 — paso a paso para conseguir/configurar credenciales MP Checkout Pro (crear app, TEST vs PROD, usuarios+tarjetas de prueba, webhook + signature secret, checklist de prod, gotchas argentinos cuotas/MODO/fiscal). El procedimiento de credenciales fue muy bueno y útil.
- **Casos donde requirió corrección**: 2026-06-08 — el agente intentó "auditar el código MP" pero su shell se reinició a mitad de ejecución y **alucinó el estado del codebase**: reportó rutas inexistentes (`lib/mercadopago/`, `app/api/checkout/route.ts`) y afirmó que el webhook era un "stub con `void payload` que no confirma pagos". FALSO — el código real está en `lib/mp/` y el webhook procesa pagos completos (verificado por mí con grep antes de pasarle nada al founder). Si no lo verificaba, le pasaba al founder un "heads-up" alarmante y falso. Lección: el agente NO debería afirmar estado de código tras un fallo de entorno; y el orquestador debe verificar afirmaciones de subagente sobre el código que contradicen conocimiento directo.
- **Notas**: Conocimiento de MP, AFIP, Andreani cargado. Fuerte en procedimientos/trámites de proveedores argentinos (su fortaleza real, vía web). Debilidad detectada: las herramientas de FS pueden darle output errático tras reboot → sus lecturas de archivos son menos confiables que su conocimiento de dominio. Preferir usarlo para el "cómo del trámite", y verificar localmente cualquier afirmación suya sobre el código.

## ai-features-engineer

- **Versión**: 1.1
- **Estado**: 🟢 Invocado con buen resultado
- **Creado**: 2026-05-27
- **Última revisión**: 2026-11-19
- **Invocaciones estimadas (último período)**: 1 (2026-11-19, revisión de diseño del bot de WhatsApp)
- **Casos de éxito**: leyó el chat web existente y devolvió 5 cambios priorizados que se adoptaron (guardar antes del 200, ignorar `history`, tope de salientes, ráfagas, derivación por herramienta) + filtro de salida y límites. Detectó además que el prompt web mezcla el contexto del catálogo con la consulta del cliente (falsificable).
- **Casos donde requirió corrección**: sugirió sumar el precio a las respuestas; se dejó fuera de V1 porque `match_products` no trae precio y hay que leerlo de la tabla viva (decisión registrada en ADR-028).
- **Notas**: Stack de modelos IA definido. Validar costos reales vs estimados. Funciona mejor con el diseño en prosa y preguntas concretas (a–h) que con "revisá esto".

## conversion-optimizer

- **Versión**: 1.1
- **Estado**: 🟢 Invocado con buen resultado
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 1 (2026-06-11 — check de CRO del parallax en CategoriesSection, disparado por el trigger automático "superficie de venta")
- **Casos de éxito**: GO con condiciones precisas y accionables (transform puro fuera del main thread, overscan en wrapper separado del hover-scale para no pisar transforms, reduced-motion off, CLS 0) + métrica de rollback concreta (CTR home→categorías en GA4 + INP <200ms mobile). Todas las condiciones se aplicaron en la implementación.
- **Casos donde requirió corrección**: -
- **Notas**: Sin datos reales de conversión todavía. Útil desde diseño inicial de páginas críticas.

## data-analyst

- **Versión**: 1.1
- **Estado**: ⚪ Definido, sin invocaciones aún (esperado en pre-launch)
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 0
- **Casos de éxito**: -
- **Casos donde requirió corrección**: -
- **Notas**: Empieza a ser útil cuando haya 4-8 semanas de tráfico real post-launch. Antes, sólo para definir tracking de eventos.

## agent-manager

- **Versión**: 1.1 (Versión A — Auditor Sistemático)
- **Estado**: ⚪ Definido, sin invocaciones aún
- **Creado**: 2026-05-27
- **Última revisión**: 2026-06-11
- **Invocaciones estimadas (último período)**: 0
- **Casos de éxito**: -
- **Casos donde requirió corrección**: -
- **Notas**: Reminder en memoria para evaluar migración a Versión B en septiembre 2026.

---

# Cobertura del sistema (gaps potenciales)

Revisión periódica: ¿hay tareas que se hacen seguido pero no encajan claramente en ningún agente?

## Tareas cubiertas con claridad

- Decisiones técnicas ópticas → `optical-expert`
- SEO estructural y on-page → `seo-strategist`
- Redacción larga (artículos, descripciones, categorías) → `content-writer-medical`
- Pagos, envíos, facturación → `argentine-ecom`
- Features de IA → `ai-features-engineer`
- Optimización de conversión → `conversion-optimizer`
- Análisis de datos → `data-analyst`
- Mejora del sistema → `agent-manager`

## Tareas posiblemente sin cubrir (a monitorear)

- **Branding visual / identidad gráfica**: no hay agente específico. Por ahora cae en frontend-design (skill global) y en decisiones del founder. Si se vuelve recurrente, considerar agente `brand-designer`.
- **Operaciones logísticas día a día** (impresiones de etiquetas, manejo de devoluciones): no es tarea de IA, es tarea operativa. No requiere agente.
- **Atención al cliente real (no IA)**: el WhatsApp lo maneja el equipo humano. Si se quiere asistir con IA al equipo, considerar agente `support-assistant` en V2+.
- **Compliance legal** (términos y condiciones, política de privacidad, defensa del consumidor): cae parcialmente en argentine-ecom. Si crece la complejidad, considerar agente `legal-compliance`.

---

# Métricas a empezar a trackear

Una vez que el sistema esté operando:

| Métrica | Cómo se mide | Frecuencia |
|---------|--------------|------------|
| Invocaciones por agente | Conteo manual en sesiones / log del sistema | Mensual |
| Tasa de corrección | % de outputs que el founder tuvo que rehacer | Mensual |
| Tiempo de respuesta promedio | Latencia + revisión humana | Mensual |
| Solapamientos detectados | Sesiones donde se duda qué agente invocar | Mensual |
| Versiones por agente | Cuántas iteraciones tuvo cada uno | Trimestral |

---

## nextjs-performance

- **Versión**: 1.0
- **Estado**: ⚪ Definido, sin invocaciones aún
- **Creado**: 2026-06-11
- **Última revisión**: 2026-06-11
- **Notas**: Nace del bug de los 13 días sin cache (MISTAKES 2026-06-11). Codifica los learnings de ISR/cookies, bundle y cache de imágenes. Único agente con líneas base numéricas (TTFB, First Load JS) — exigir que las defienda.

## catalog-loader

- **Versión**: 1.0
- **Estado**: ⚪ Definido, sin invocaciones aún
- **Creado**: 2026-06-11
- **Última revisión**: 2026-06-11
- **Notas**: Codifica el playbook de carga (50+ productos de historia): stock=ML, primaria=perfil, scale vs grid (regla 15), ml-item.ts, CCCP, SKU único. Cuando exista el admin UI de carga (item 3 del plan), su rol pasa a validar que el admin aplique estas reglas.
- **2026-11-30 (Reef 5280, seed 221)**: `catalog-loader`, `seo-strategist` (en paralelo) y `optical-expert`: bien. catalog-loader detectó que `frame_material: aluminio` no tiene etiqueta y que el polarizado va dentro de `clip_on`; seo-strategist repartió keywords con Hover y Swap; optical-expert corrigió "reflejos de los vidrios" y "aluminio polarizado".

## ui-motion-designer

- **Versión**: 1.0
- **Estado**: 🟢 Invocado con buen resultado
- **Creado**: 2026-06-11
- **Última revisión**: 2026-06-11
- **Invocaciones**: 1 (2026-06-11, parallax para la home — mismo día de su creación, disparado por el trigger automático nuevo)
- **Casos de éxito**: leyó la home real con sus tools de lectura (detectó el parallax framer existente del hero), devolvió 4 direcciones con wow honesto 5-10, técnica exacta, costo en bytes y trade-offs mobile; recomendó la combinación que el founder eligió ("A través del lente" + "Ventanas con vida"). Implementación resultó 100% CSS, 0 JS, dentro del presupuesto.
- **Notas**: Pedido directo del founder ("diseños de vanguardia / animaciones / cosas espectaculares"). Presupuesto de performance grabado (CSS-first, framer solo en chunks de ruta, prefers-reduced-motion) y mapa de calor de audacia por superficie. Veto técnico de nextjs-performance; en superficies de venta manda conversion-optimizer. Su proceso "3-4 direcciones antes de codear" funcionó perfecto en el estreno.

# Historial de cambios al sistema de agentes

| Fecha | Cambio | ADR / Justificación |
|-------|--------|---------------------|
| 2026-12-09 | Carga de Rusty Blion: `seo-strategist` y `catalog-loader` bien (sin bloqueantes; el segundo marcó la posible lente espejada). | Regla CLAUDE.md de registrar cada invocación |
| 2026-12-14 | Carga de Vulk Brocg: `catalog-loader` y `seo-strategist` bien (valores exactos, label faltante, riesgo de canibalización con My Crew y Blica). El primero pidió evitar "liviano"; con 17,5 g el producto queda entre el 15 % más liviano del catálogo (14 de 92), así que se mantuvo con el dato. | Regla CLAUDE.md de registrar cada invocación |
| 2026-12-15 | Carga de Vulk Activist: `catalog-loader` y `seo-strategist` bien (categoría de filtro mixta sólo por variante, `hinge_system` estandar, labels, título de Way Back pasado de largo). Desacuerdo menor entre ambos sobre "Hecho en Italia" en la web; se resolvió con una mención en el cuerpo y un callout, nada en title/meta. | Regla CLAUDE.md de registrar cada invocación |
| 2026-12-15 | Carga de Vulk Cratur y Vulk Banyin (receta): `catalog-loader` bien (attributes y precedentes correctos: Cratur `hinge_system` integrada sin "flex" en el copy, variaciones de ML mixtas, labels que faltaban, no inventó GTIN); `seo-strategist` bien (corrigió los dos titles provisorios: el de Banyin era gemelo del de Netaglio; trajo la regla de BUSINESS_POLICIES §5 de aclarar que el precio es del armazón y los cristales aparte, y detectó que `/guias/anteojos-segun-forma-de-cara` no existe). Los dos tardaron ~4 min; conviene no escribir metas provisorias antes de su informe. |
| 2026-12-16 | Carga de Vulk While (receta): `catalog-loader` y `seo-strategist` bien y rápidos (~1,5 y 2 min) con briefs cortos y datos de ML ya leídos. `catalog-loader` detectó que el `marron-mate` del Rusty Invig se mostraba sin tilde; `seo-strategist` verificó los links contra producción. |
| 2026-12-16 | 4º color del Rusty Darlin: encargos cortos (~10-25 s cada uno). `catalog-loader` encontró que la página de polarizados por marca omite modelos mixtos; `seo-strategist` sólo pidió pasar una frase a plural. |
| 2026-12-16 | Carga de Vulk Saints receta: `catalog-loader` detectó que el GTIN de 7790394234664 ya figuraba repetido en el Banyin y que Vulk publica 25 g contra 16,6 g del founder. `seo-strategist` propuso `size_fit: grande`, que el código no admite. |
| 2026-12-16 | Filtro de polarizados por marca: `nextjs-performance` bien (~1 min, sin bloqueantes; marcó el egress y el chequeo de `x-vercel-cache` post-deploy). Su nota sobre fotos distintas entre marca y general no se ve en pantalla: `ProductCard` usa siempre la primera variante (lo corrigió solo en la segunda revisión, del default con stock: sin bloqueantes, ~20 s). | Regla CLAUDE.md de registrar cada invocación |
| 2026-12-21 | Carga de la 4ª variante del Rusty Zaedit (REVO BLUE sin polarizar, 127064): `catalog-loader` (~2 min) bien, devolvió el seed 236 como patrón, el número libre y la trampa de `model_code` con "POL" suelta (el detector la cuenta como polarizada), más el hecho de que el seed 38 tiene precios viejos y no se puede volver a correr. `seo-strategist` (~2,5 min) bien: detectó que el copy viejo ya violaba reglas ("termoplástico flexible", "elimina reflejos") y que había dos REVO BLUE espejadas, y dio los textos listos; sugirió scale 1.15/1.0 y nombres de foto que no coincidían con lo que genera `fotos:subir`, se corrigió midiendo la ocupación real del anteojo. `optical-expert` ya había validado la frase del antirreflejo interno. |
| 2026-12-22 | Carga del Rusty Valley (3 colores, uno fotocromático): `catalog-loader` bien (patrón 230 + 238, número 239, labels que faltaban, que no había ningún fotocromático previo y que la banda no sale en "Lo que incluye"). `seo-strategist` bien: textos, callouts, alt y aviso de publicar la fotocromática aparte porque la publicación actual dice "Polarizados". `optical-expert` bien y en 14 s: frases publicables y qué callar (noche, auto, dentro del parabrisas). Los reportes de `catalog-loader` y `seo-strategist` llegaron varios turnos después de terminar. |
| 2026-12-24 | Alta del Vulk Pretend | seo-strategist + catalog-loader | ✅ Ambos en ~1 min: copy y título de ML listos, plantilla 205 y ON CONFLICT correctos; avisó del riesgo de sembrar antes de tener los ids de ML. |
| 2026-12-23 | Revisión del cambio de grillas y orden | nextjs-performance | ✅ Útil: ~80 s, sin falsos bloqueantes; detectó que el filtro de precio quedaba con otro criterio y sugirió `useLayoutEffect` para volver atrás. Ambos aplicados y probados. |
| 2026-12-23 | Carga del Rusty Jackie 23 | seo-strategist + catalog-loader | ✅ Funcionó bien. Rápidos (~30 s): slug/meta/enlaces verificados y el modo de cargar el antirreflejo por variante. catalog-loader avisó de `/polarizados` mirando la copia local atrasada. |
| 2026-12-09 | Uso en cargas de Rusty Darlin y Vulk Let Di (sin cambio de agentes): `seo-strategist` bien (corrigió el title de Vulk a "lentes de sol" con volumen real); `catalog-loader` bien (detectó `hide_prescription_faq` mal puesto, que ya estaba en producción en Darlin). | Regla CLAUDE.md de registrar cada invocación |
| 2026-12-24 | Alta The Trial celeste | seo-strategist + catalog-loader + optical-expert | ✅ seo: meta sin cambios; loader: categoría por variante y claves de color; óptico: sacó la mención de manejo y ajustó la frase de sol fuerte. |
| 2026-05-27 | Creación de 7 agentes core + agent-manager | Setup inicial del proyecto |
| 2026-06-11 | **Invocación automática activada** (addendum del mismo ciclo de review — sin re-bump de versiones): (1) descripciones de 9 agentes reescritas con "USAR PROACTIVAMENTE cuando..." — es el mecanismo nativo de Claude Code para auto-delegación por matching de descripción (data-analyst queda pasivo hasta post-launch; agent-manager sigue vía /agent-review); (2) bloque "Triggers AUTOMÁTICOS" en CLAUDE.md con 7 disparadores obligatorios (link ML→catalog-loader, cambio en layout/queries→nextjs-performance antes de cerrar, texto legal→argentine-ecom antes de publicar, claim óptico→optical-expert, ruta/contenido nuevo→seo-strategist, superficie visual→ui-motion-designer+conversion-optimizer, cambio IA→ai-features-engineer+smoke). Pendiente ofrecido al founder: cron quincenal del /agent-review. | Founder 2026-06-11 ("¿hay forma de que se invoquen automáticamente?") |
| 2026-06-11 | **Creación de 3 agentes nuevos** (aprobados por el founder: "vamos con todos" + pedido propio del tercero): `nextjs-performance` (hueco con evidencia — el bug de cache de 13 días no tenía agente dueño), `catalog-loader` (playbook de carga codificado; se vuelve validador cuando exista el admin UI), `ui-motion-designer` (pedido del founder: diseños de vanguardia/animaciones — nace con presupuesto de perf innegociable y jerarquía: veto de nextjs-performance, prioridad de conversion-optimizer en superficies de venta). Total: 11 agentes. | Founder 2026-06-11 |
| 2026-06-11 | **Review completo de los 8 agentes → todos a v1.1** (pedido directo del founder). (1) **Fix sistémico de tools**: los 8 declaraban `web_search, web_fetch` (nombres inválidos) y NINGUNO podía leer archivos del repo pese a que sus instrucciones lo exigen → `Read, Grep, Glob, WebFetch, WebSearch` (solo lectura + web; sin Edit/Bash) — aprobado explícitamente por el founder. (2) **argentine-ecom**: logística Andreani→Correo único (ADR-026), marco legal de consumo verificado 2026 (garantía 1 año, Res. 424/2020 derogada, gastos devolución=vendedor, CCyC 1116.a), estado real del checkout (flag + Fase 2), regla dura de verificar normas con WebSearch. (3) **ai-features-engineer**: stack real de modelos por endpoint (Opus 4.8/Sonnet 4.6/Haiku 4.5), adaptive thinking obligatorio (budget_tokens deprecado/400), patrón fetch+tool use+Zod, features marcadas como YA implementadas, rx:smoke obligatorio. (4) **content-writer + seo-strategist + conversion-optimizer**: SIN número de matrícula (decisión founder 2026-06-09), logo logística solo Correo, flag de checkout, aclaración /marcas hub, lección ISR/cookies, ejemplos con marcas reales. (5) **optical-expert**: puntero a BRANDS.md. (6) **data-analyst**: puntero a lib/analytics/track.ts. Causa raíz del drift en MISTAKES.md 2026-06-11. |

(Cada futuro cambio aprobado por el founder se loguea acá con referencia al ADR correspondiente)

## 2026-12-29 — Reef 161 Pulse C28 y C29
- **catalog-loader** (control de sólo lectura): útil; encontró el "6 cuotas" que había quedado escrito en el seed y en la nota de publicación. ~68k tokens, 27 s.
- **seo-strategist** (control de meta y alt): sin cambios. ~49k tokens, 7 s. Para variantes sin copy nuevo aporta poco.

## 2026-12-29 — Reef 177 Aerial C17
- **seo-strategist** (control de alt y meta): sin cambios obligatorios; avisó que re-correr el seed 158 pisa la descripción corregida. ~50k tokens, 13 s.
- **catalog-loader**: detenido antes de entregar resultado para no dejar el cierre abierto; la revisión de ficha, seed y texto la hizo el asistente principal.
- **catalog-loader** (segunda corrida, acotada a 4 usos): sin errores, ~48k tokens, 16 s. Con alcance corto y tope de herramientas termina enseguida.

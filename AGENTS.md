Basándome en los procedimientos reales de enfermería en UTI, quiero crear una página de Calculadoras Clínicas de Guardia (100% client-side, sin dependencias externas para evitar fallos de red) con diseño limpio en Tailwind CSS.

Estructura actual relevante:
- `src/components/Layout.tsx`
- `src/components/MedicalDisclaimer.tsx`
- `src/components/Callout.tsx`
- `src/components/Navbar.tsx`
- `src/pages/`

Tareas a realizar:
1. Crea `src/components/IcuCalculators.tsx` con 3 calculadoras en pestañas:
   - **Balance Hidroelectrolítico por Turno:** Permite cargar múltiples ingresos (goteos en ml/h × horas del turno, alimentación enteral, expansiones, medicación) y egresos (diuresis, drenajes, SNG, pérdidas insensibles), calculando el subtotal de ingresos, egresos y el balance neto (+ o -) listo para copiar en la hoja de evolución de enfermería.
   - **Tensión Arterial Media (TAM):** Inputs para PAS y PAD con fórmula `TAM = (PAS + 2 * PAD) / 3`, mostrando el resultado en mmHg e indicando si está dentro del rango habitual de referencia (70–105 mmHg) usando `<Callout>`.
   - **Infusión y Goteo:** Cálculo de velocidad en ml/h a partir de volumen total y horas, y conversión a gotas/minuto (macrogotero 20 gts/ml y microgotero 60 mcgts/ml).
2. Incluye un botón "Copiar resumen para evolución" en el balance hídrico y muestra siempre `<MedicalDisclaimer />` recordando que son herramientas de apoyo educativo y deben validarse con el protocolo institucional.
3. Crea la página `src/pages/calculadoras.tsx` usando `<Layout>` y agrega el enlace en `src/components/Navbar.tsx`.
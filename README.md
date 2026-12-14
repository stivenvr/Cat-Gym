# Cat-Gym 3D

Visor 3D interactivo y paramétrico para diseñar y construir un gimnasio para **2 a 3 gatos** en MDF de 15 mm, desarrollado con **HTML, CSS y JavaScript nativo (ES Modules + Three.js)** listo para desplegar directamente en **GitHub Pages** sin pasos de compilación.

## Versiones incluidas

- **V1 · Clásico (Reutilizado)**: Aprovecha tus 7 tablas (une `T1+T2` como base `86.4×65`, `T4+T5` como plataforma central `90×40`, `T3` para N1 izq. + escalera, `T7` y `T6` para camas) y 10 postes de tus tubos reales (`Ø 9.0`, `8.3` y `8.5 cm`). Solo requiere ~`0.72 m²` de retal MDF nuevo para balcón derecho y cueva.
- **V2 · Domo Acrílico (Reutilizado)**: Base `T1+T2`, central `T4+T5`, **domo acrílico transparente Ø 32 cm** empotrado en tu tabla `T3` (`50×45`) sobre 3 postes gruesos `Ø 9.0`, cama mirador `T7` (`41.2×36.7`) y 12 postes de tus tubos reales. Solo requiere el domo acrílico y ~`0.78 m²` de retal MDF nuevo.
- **V3 · Solo Tus Materiales (2–3 gatos)**: Diseñado 100% con tus 7 tablas existentes sin ningún corte ni calado y solo 11 postes de tus tubos reales (Ø 9.0, 8.3 y 8.5 cm, sobrándote 1 tubo entero), con 2 rascadores largos de 72 cm, patas de 10 cm y doble anclaje a pared.

## Vistas y herramientas

- **Armado**: Vista completa con 0 a 3 gatos a escala (incluyendo un gato acurrucado dentro del domo acrílico en V2).
- **Catálogo (F1–F7)**: Familias de piezas acotadas con tabla de medidas y notas de armado.
- **Acabados**: *Tapizado*, *MDF Crudo* y *Rayos X* (muestra refuerzos de pino, tapones, espárragos y escuadras).
- **Parámetros en vivo**: Fondo de base/balcón, diámetro de tubos y altura de postes medios con recálculo automático de materiales.
- **Regla 3D**: Medición punto a punto sobre cualquier pieza.

## Estructura del proyecto

```text
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── main.js
    ├── config/
    │   └── designs.js
    ├── scene/
    │   ├── setup.js
    │   ├── materials.js
    │   ├── primitives.js
    │   ├── builders.js
    │   ├── builderV3.js
    │   ├── cats.js
    │   └── measure.js
    └── ui/
        ├── controls.js
        └── infoCard.js
```

# Cat-Gym 3D

Visor 3D interactivo y paramétrico para diseñar y construir un gimnasio para **2 a 3 gatos** en MDF de 15 mm, desarrollado con **HTML, CSS y JavaScript nativo (ES Modules + Three.js)** listo para desplegar directamente en **GitHub Pages** sin pasos de compilación.

## Versiones incluidas

- **V1 · Clásico (Tubos Pasantes)**: Aprovecha tus 7 tablas (`T1+T2` base, `T4+T5` central, `T3`, `T6`, `T7`) y baja a **solo 5 tubos** (4 cortes, tubo trasero derecho de `99.5 cm` entero, 10 tapones, 0 espárragos doble rosca, sobran 2 tubos completos). Solo requiere ~`0.72 m²` de retal MDF nuevo.
- **V2 · Domo Acrílico (Tubos Pasantes)**: Base `T1+T2`, central `T4+T5`, **domo acrílico Ø 32 cm** en `T3` (`50×45`) y **solo 7 tramos** (5 cortes, tubo de `99.5 cm` entero hasta el domo, 14 tapones, 0 espárragos, sobran los 2 tubos largos de `152` y `148 cm` enteros).
- **V3 · Solo Tus Materiales (Cero Cortes de Tubo)**: Usa **4 tubos 100% ENTEROS (`0` cortes)**: `150.5`, `152.0` y `2 × 99.5 cm` atravesando tus 7 tablas enteras con pasadores tope ocultos de `1/4"`, solo **8 tapones**, `0 m²` de madera nueva y te sobran 2 tubos completos (`148` y `99.5 cm`).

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

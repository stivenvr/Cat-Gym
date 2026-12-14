# Cat-Gym 3D

Visor 3D interactivo y paramétrico para diseñar y construir un gimnasio para **2 a 3 gatos** en MDF de 15 mm, desarrollado con **HTML, CSS y JavaScript nativo (ES Modules + Three.js)** listo para desplegar directamente en **GitHub Pages** sin pasos de compilación.

## Versiones incluidas

- **V1 · Clásico (2–3 gatos)**: Diseño escalonado con base elevada de 10 cm + anclaje a pared, hamaca central amplia, escalera integrada, cueva reforzada y dos camas superiores ("U" y "L").
- **V2 · Domo Acrílico (2–3 gatos)**: Incorpora una **cama cápsula de acrílico transparente (Ø 32 cm)** empotrada en un tablero MDF apoyado sobre 3 postes en triángulo (cero balanceo), cueva con ventana lateral circular, hamaca XL de 44 cm y cama mirador superior en "U".
- **V3 · Tus Materiales (2–3 gatos)**: Diseñado 100% con tus 7 tablas existentes sin cortes rectos y tus 6 tubos de cartón reales (Ø 9.0, 8.3 y 8.5 cm), con escalones zig-zag, refugio bajo, doble anclaje a pared, columna rascadora larga de 60.5 cm, domo acrílico Ø 32 cm en la tabla 50×45, litera N3 y trono superior XL.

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

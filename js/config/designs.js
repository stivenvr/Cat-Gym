/**
 * Declarative specifications, live metric calculations, and technical catalog data
 * for all 3 cat gym versions using PASS-THROUGH WHOLE TUBES ("tubos pasantes")
 * to minimize cuts, wood plugs, and threaded-stud joints:
 *  - V1: Clásico (5 tubes, 4 cuts total, 10 plugs, 0 threaded studs, 2 spare whole tubes)
 *  - V2: Domo Acrílico (7 tubes, 5 cuts total, 14 plugs, 0 threaded studs, 2 spare whole tubes)
 *  - V3: Solo Tus Materiales (4 WHOLE tubes, 0 CUTS, 8 plugs, 0 threaded studs, 2 spare whole tubes)
 * All linear units are in centimeters (cm).
 */

export const DESIGNS = {
  v1: {
    id: 'v1',
    badge: 'V1',
    name: 'Gimnasio Felino 3D — V1 Clásico (Tubos Pasantes)',
    shortName: 'V1 · Clásico',
    subtitle: 'Solo 5 tubos pasantes (1 entero, 4 cortes) · 10 tapones · ~0.72 m² MDF nuevo',
    summary:
      'Versión clásica optimizada con tubos pasantes (fijados con taco interno de madera + escuadras en L ocultas para cero juego): baja de 10 a solo 5 tubos (el derecho trasero de 99.5 cm va 100% entero), cueva con ojo de buey circular hacia las camas y 2 tubos completos de repuesto.',
    spots: ['Hamaca 42 cm N1', 'Cueva ojo de buey Ø14', 'Cama "L" T6 (35×35)', 'Cama "U" T7 (41.2×36.7)'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Escalera T3',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Camas T7+T6',
      F7: 'F7 5 Tubos'
    },
    mdf: 1.5,
    legH: 10.0,
    width: 86.4,
    baseLeftW: 45.0,
    baseRightW: 41.4,
    baseRightD: 64.5,
    centralW: 90.0,
    centralDepth: 40.0,
    platLeftW: 22.0,
    platLeftD: 40.0,
    platRightW: 22.0,
    lowPostH: 30.0,
    rightWholeTubeH: 99.5, // Tubo B1 99.5 cm ENTERO (0 cortes!)
    topPostH: 40.0,
    diamLeft: 9.0,  // Tubo 150.5 cm (int 7.2) -> 2 × pass-through Base->N2
    diamRight: 8.3, // Tubos 99.5 cm (int 7.0) -> 1 entero (99.5) + 1 corte Base->N2
    diamTop: 8.5,   // Tubo 148.0 cm (int 7.5) -> 1 × 40 cm sobre cueva
    caveW: 34.0,
    caveD: 32.0,
    caveH: 30.0,
    caveX: 18.0,
    caveZ: 20.0,
    bedLeftW: 41.2,
    bedLeftD: 36.7,
    bedRightW: 35.0,
    bedRightD: 35.0,
    bedRightX: 73.0,
    bedRightZ: 17.5,
    bedBorderH: 8.0,
    axesX: [11.0, 75.4],
    axesZ: [10.0, 31.0]
  },

  v2: {
    id: 'v2',
    badge: 'V2',
    name: 'Gimnasio Felino 3D — V2 Domo Acrílico (Tubos Pasantes)',
    shortName: 'V2 · Domo Acrílico',
    subtitle: 'Solo 7 tramos (1 tubo 99.5 entero, 5 cortes) · 0 espárragos · Sobran 2 tubos enteros',
    summary:
      'Versión con domo acrílico en tu tabla T3 (50×45) usando tubos pasantes fijados con tacos internos + escuadras en L de 2" debajo de cada tabla flotante (cero cabeceo): el tubo trasero derecho de 99.5 cm va 100% entero hasta el domo y te sobran los tubos de 152 y 148 cm enteros.',
    spots: ['Hamaca XL 42 cm', 'Cueva ventana Ø14', 'Domo Ø 32 en T3', 'Cama Mirador T7'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Escalera',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Domo T3 + T7',
      F7: 'F7 7 Tubos'
    },
    mdf: 1.5,
    legH: 10.0,
    width: 86.4,
    baseLeftW: 45.0,
    baseRightW: 41.4,
    baseRightD: 64.5,
    centralW: 90.0,
    centralDepth: 40.0,
    platLeftW: 22.0,
    platLeftD: 45.0,
    platRightW: 22.0,
    lowPostH: 30.0,
    rightWholeTubeH: 99.5, // Tubo B1 99.5 cm ENTERO (Base -> N1 -> N2 -> Domo T3!)
    topPostH: 35.5,        // Sale del sobrante del Tubo B3 (99.5 - 2×31.5 = 36.5 -> 35.5)
    diamLeft: 9.0,         // Tubo 150.5 cm -> 2 × Base->N2
    diamRight: 8.3,        // 3 × Tubo 99.5 cm -> 1 entero + 1 Base->N2 + 2 domo izq + 1 alto cueva
    diamTop: 8.3,
    caveW: 32.0,
    caveD: 34.0,
    caveH: 30.0,
    caveX: 17.0,
    caveZ: 20.0,
    domePlatW: 50.0,
    domePlatD: 45.0,
    domePlatX: 60.0,  // X: 35.0 .. 85.0
    domePlatZ: 22.5,
    domeCenterX: 61.0,
    domeCenterZ: 24.0,
    domeInnerDiam: 32.0,
    domeFlangeDiam: 36.4,
    domeDepth: 16.0,
    domeLeftPosts: [
      { x: 40.5, z: 8.0, label: 'Poste Domo Tras. Izq.' },
      { x: 40.5, z: 34.0, label: 'Poste Domo Front. Izq.' }
    ],
    bedLeftW: 41.2,
    bedLeftD: 36.7,
    bedBorderH: 8.0,
    axesX: [11.0, 78.0],
    axesZ: [8.0, 32.0]
  },

  v3: {
    id: 'v3',
    badge: 'V3',
    name: 'Gimnasio Felino 3D — V3 Cero Cortes de Tubo',
    shortName: 'V3 · Solo Tus Materiales',
    subtitle: '4 tubos 100% ENTEROS (0 cortes) + 7 tablas enteras · Solo 8 tapones · Patas 10 cm',
    summary:
      'Máximo ahorro y mínima carpintería: 4 tubos 100% ENTEROS (0 cortes: 150.5, 152.0 y 2×99.5 cm) pasando por huecos ajustados en tus 7 tablas, fijadas sin juego con tacos internos de madera (7 cm) + 3 escuadras en L ocultas debajo y cabuya apretada. Sobran 2 tubos enteros.',
    spots: ['Escalón T6 (45×35)', 'Central T2 (64.5×41.4)', 'Plat. T3 (50×45)', 'Mirador T4 (45×40)', 'Cama T5 (163 cm)', 'Cama T7 (165 cm)'],
    dockLabels: {
      F1: 'F1 Base T1',
      F2: 'F2 Nivel 1 T6',
      F3: 'F3 Central T2',
      F4: 'F4 Plat. T3',
      F5: 'F5 Mirador T4',
      F6: 'F6 Camas T5+T7',
      F7: 'F7 4 Tubos Enteros'
    },
    mdf: 1.5,
    legH: 10.0,
    width: 97,
    depth: 45,
    originX: -37.75,
    originZ: -22.5,
    // Exact 7 user boards (cm) — zero straight cuts, only pass-through holes
    t1: { w: 65.0, d: 45.0, x: 32.5, z: 22.5 },  // X: 0..65, Z: 0..45 (Base)
    t6: { w: 45.0, d: 35.0, x: 18.5, z: 24.5 },  // X: -4..41, Z: 7..42 (N1 Izq, 2 pass-through holes)
    t2: { w: 64.5, d: 41.4, x: 32.25, z: 20.7 }, // X: 0..64.5, Z: 0..41.4 (N2 Central, 4 pass-through holes)
    t4: { w: 45.0, d: 40.0, x: 12.0, z: 20.0 },  // X: -10.5..34.5, Z: 0..40 (N3 Izq, rests on B1 + 1 hole)
    t3: { w: 50.0, d: 45.0, x: 61.0, z: 22.5 },  // X: 36..86, Z: 0..45 (N3 Der, rests on B2 + 1 hole)
    t5: { w: 45.0, d: 40.0, x: 12.0, z: 20.0 },  // X: -10.5..34.5, Z: 0..40 (N4 Izq, rests on C 150.5)
    t7: { w: 41.2, d: 36.7, x: 59.6, z: 18.35 }, // X: 39..80.2, Z: 0..36.7 (N4 Der, rests on D 152.0)
    // 4 WHOLE UNCUT TUBES
    tubeRearLeftH: 150.5,  // Tubo C (Ø 9.0 / 7.2) ENTERO
    tubeRearRightH: 152.0, // Tubo D (Ø 9.0 / 7.2) ENTERO
    tubeFrontH: 99.5,      // Tubos B1 & B2 (Ø 8.3 / 7.0) ENTEROS
    lowLeftH: 32.0,
    diamRear: 9.0,
    diamFront: 8.3,
    axesX: [10.0, 55.0],
    axesZ: [16.0, 33.0]
  }
};

export function computeMetrics(state) {
  const cfg = DESIGNS[state.version];
  const mdf = cfg.mdf;

  if (cfg.id === 'v3') {
    const D = cfg.depth;
    const yBaseTop = cfg.legH + mdf; // 11.5
    const yT6Bot = yBaseTop + cfg.lowLeftH; // 43.5
    const yT6Top = yT6Bot + mdf; // 45.0

    // N2 floats on the 4 whole tubes (height adjustable via midPostH slider!)
    const yN2Bot = yT6Top + state.midPostH; // 80.0 at default 35
    const yN2Top = yN2Bot + mdf; // 81.5

    // N3 rests directly on top of the two 99.5 cm WHOLE front tubes!
    const yN3Bot = yBaseTop + cfg.tubeFrontH; // 111.0
    const yN3Top = yN3Bot + mdf; // 112.5

    // N4 top beds rest directly on top of the 150.5 and 152.0 cm WHOLE rear tubes!
    const yT5Bot = yBaseTop + cfg.tubeRearLeftH; // 162.0
    const yT5Top = yT5Bot + mdf; // 163.5
    const yT7Bot = yBaseTop + cfg.tubeRearRightH; // 163.5
    const yT7Top = yT7Bot + mdf; // 165.0
    const totalH = Math.max(yT5Top, yT7Top);

    const reusedMdfM2 = 1.45;
    const newMdfM2 = 0;

    const lenRear = cfg.tubeRearLeftH + cfg.tubeRearRightH; // 302.5
    const lenFront = 2 * cfg.tubeFrontH; // 199.0
    const totalPostLenCm = lenRear + lenFront; // 501.5 cm (4 whole tubes!)
    const postCount = 4;
    const cutCount = 0;

    // Exclude 1.5 cm bands where boards pass through when estimating rope
    const exposedRear = lenRear - 5 * mdf;
    const exposedFront = lenFront - 3 * mdf;
    const pitch = 0.6;
    const ropeMeters =
      (((exposedRear / pitch) * Math.PI * (cfg.diamRear + pitch) +
        (exposedFront / pitch) * Math.PI * (cfg.diamFront + pitch)) /
        100) *
      1.1;

    return {
      cfg,
      D,
      yBaseTop,
      yT6Bot,
      yT6Top,
      yN1Top: yT6Top,
      yN2Bot,
      yN2Top,
      yT3Bot: yN3Bot,
      yT3Top: yN3Top,
      yT4Bot: yN3Bot,
      yT4Top: yN3Top,
      yT5Bot,
      yT5Top,
      yT7Bot,
      yT7Top,
      totalH,
      reusedMdfM2,
      newMdfM2,
      totalMdfM2: reusedMdfM2,
      totalPostLenCm,
      postCount,
      cutCount,
      ropeMeters
    };
  }

  // V1 & V2 with pass-through tubes
  const D = state.balconyDepth;
  const lowH = cfg.lowPostH;
  const midH = state.midPostH;
  const topH = cfg.topPostH;

  const yBaseTop = cfg.legH + mdf; // 11.5
  const yN1Bot = yBaseTop + lowH;  // 41.5
  const yN1Top = yN1Bot + mdf;     // 43.0
  const yN2Bot = yN1Top + midH;    // 78.0
  const yN2Top = yN2Bot + mdf;     // 79.5
  const baseToN2H = yN2Bot - yBaseTop; // 66.5 cm continuous pass-through!

  const yCaveTop = yN2Top + cfg.caveH + mdf; // 111.0
  const yBedLBot = yCaveTop + topH;
  const yBedLTop = yBedLBot + mdf;
  const totalH = yBedLTop + cfg.bedBorderH;

  // Right upper module rests directly on the WHOLE 99.5 cm rear-right tube!
  const yRightBot = yBaseTop + cfg.rightWholeTubeH; // 111.0 cm!
  const yRightTop = yRightBot + mdf;                // 112.5 cm!
  const domeLeftPostH = Math.max(20, yRightBot - yN2Top); // 31.5 cm at default midH=35

  const hammockSpan = cfg.width - cfg.platLeftW - cfg.platRightW;
  const balconyFree = D - cfg.centralDepth;
  const stairRise = midH + mdf;
  const stairRun = balconyFree - 1.5;
  const stairLen = Math.hypot(stairRise, stairRun);
  const stairAngleDeg = (Math.atan2(stairRise, stairRun) * 180) / Math.PI;

  const caveArea =
    cfg.caveW * cfg.caveD +
    2 * (cfg.caveD * cfg.caveH) +
    2 * ((cfg.caveW - 2 * mdf) * cfg.caveH);

  let newMdfCm2;
  let totalPostLenCm;
  let postCount;
  let cutCount;
  let ropeMeters;
  const pitch = 0.6;

  if (cfg.id === 'v1') {
    const leftBedBorders = 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH;
    newMdfCm2 = cfg.platRightW * D + caveArea + leftBedBorders;

    // 5 tubes total: 2×baseToN2H (Ø9.0) + 1×99.5 WHOLE (Ø8.3) + 1×baseToN2H (Ø8.3) + 1×40 (Ø8.5)
    const len90 = 2 * baseToN2H;
    const len83 = cfg.rightWholeTubeH + baseToN2H;
    const len85 = topH;
    totalPostLenCm = len90 + len83 + len85;
    postCount = 5;
    cutCount = 4;
    ropeMeters =
      ((((len90 - 2 * mdf) / pitch) * Math.PI * (cfg.diamLeft + pitch) +
        ((len83 - 3 * mdf) / pitch) * Math.PI * (cfg.diamRight + pitch) +
        (len85 / pitch) * Math.PI * (cfg.diamTop + pitch)) /
        100) *
      1.1;
  } else {
    const stairsArea = stairLen * 16 + 4 * (16 * 3);
    const sideBorders = 2 * (cfg.bedLeftD * cfg.bedBorderH);
    newMdfCm2 = cfg.platRightW * D + stairsArea + caveArea + sideBorders;

    // 7 tubes total: 2×baseToN2H (Ø9.0) + 1×99.5 WHOLE (Ø8.3) + 1×baseToN2H (Ø8.3) + 2×domeLeftPostH (Ø8.3) + 1×topH (Ø8.3)
    const len90 = 2 * baseToN2H;
    const len83 = cfg.rightWholeTubeH + baseToN2H + 2 * domeLeftPostH + topH;
    totalPostLenCm = len90 + len83;
    postCount = 7;
    cutCount = 5;
    ropeMeters =
      ((((len90 - 2 * mdf) / pitch) * Math.PI * (cfg.diamLeft + pitch) +
        ((len83 - 3 * mdf) / pitch) * Math.PI * (cfg.diamRight + pitch)) /
        100) *
      1.1;
  }

  const reusedMdfM2 = 1.45;
  const newMdfM2 = newMdfCm2 / 10000;

  return {
    cfg,
    D,
    yBaseTop,
    yN1Bot,
    yN1Top,
    yN2Bot,
    yN2Top,
    baseToN2H,
    yCaveTop,
    yRightBot,
    yRightTop,
    domeLeftPostH,
    yBedLBot,
    yBedLTop,
    totalH,
    hammockSpan,
    balconyFree,
    stairRise,
    stairRun,
    stairLen,
    stairAngleDeg,
    reusedMdfM2,
    newMdfM2,
    totalMdfM2: reusedMdfM2 + newMdfM2,
    totalPostLenCm,
    postCount,
    cutCount,
    ropeMeters
  };
}

export function getFamilyCatalogData(state, M) {
  const { cfg, D } = M;

  if (cfg.id === 'v3') {
    return {
      F1: {
        title: 'F1 — Base Elevada (Tabla T1 sin huecos)',
        sub: 'Tu tabla 65.0 × 45.0 cm · Patas de 10 cm + anclaje a pared',
        note: 'Los 4 tubos enteros nacen encima de T1 fijados con tapones y tornillos desde abajo. No lleva huecos pasantes.',
        cuts: [
          ['Base [TU TABLA T1]', '1', '65.0 × 45.0 cm (0 huecos)'],
          ['Patas elevadoras', '4', 'Alto 10.0 cm'],
          ['Escuadras + chazos pared', '2', 'En L (borde trasero)']
        ]
      },
      F2: {
        title: 'F2 — Escalón Flotante N1 (Tabla T6 pasante)',
        sub: `Altura ${M.yT6Top.toFixed(0)} cm · 2 huecos (Ø9.2 y Ø8.5) · Tacos internos + escuadras L`,
        note: 'Truco cero juego: hueco 2–3 mm mayor al tubo (la tela peluche doblada hacia adentro ajusta a presión), taco de madera interno de 7 cm fijado con 4 tornillos por fuera y 3 escuadras en L de 2" bajo la tabla.',
        cuts: [
          ['Escalón N1 [TU TABLA T6]', '1', '45.0 × 35.0 cm'],
          ['Tacos internos + escuadras L 2"', '2 + 6', 'Ø7.2 / Ø7.0 × 7 cm']
        ]
      },
      F3: {
        title: 'F3 — Plataforma Central Flotante N2 (Tabla T2)',
        sub: `Altura ${M.yN2Top.toFixed(0)} cm · 4 huecos pasantes + tacos internos + anclaje pared`,
        note: 'Los 4 tubos paralelos bloquean el cabeceo. Cada hueco lleva taco interno de 7 cm + escuadras L ocultas debajo, cabuya apretada arriba/abajo y 2 escuadras traseras a la pared.',
        cuts: [
          ['Plataforma Central [TU TABLA T2]', '1', '64.5 × 41.4 cm'],
          ['Tacos internos + escuadras L 2"', '4 + 12', '2×Ø7.2 · 2×Ø7.0 × 7 cm'],
          ['Escuadras anclaje pared N2', '2', 'En L (borde trasero)']
        ]
      },
      F4: {
        title: 'F4 — Plataforma N3 Der. (Tabla T3: 50×45)',
        sub: `Altura ${M.yT3Top.toFixed(0)} cm · Apoya en tubo 99.5 + taco interno trasero Ø7.2`,
        note: 'Al frente atornilla al tapón superior del tubo de 99.5 cm; atrás usa taco interno de 7 cm + 3 escuadras en L de 2" bajo la tabla (ver modo Rayos X).',
        cuts: [
          ['Plataforma Der. [TU TABLA T3]', '1', '50.0 × 45.0 cm'],
          ['Hueco trasero + taco interno', '1', 'Ø 9.2 · taco Ø7.2×7 + 3 L']
        ]
      },
      F5: {
        title: 'F5 — Mirador N3 Izq. (Tabla T4: 45×40)',
        sub: `Altura ${M.yT4Top.toFixed(0)} cm · Apoya en tubo 99.5 + taco interno trasero Ø7.2`,
        note: 'Al frente atornilla al tapón superior del tubo de 99.5 cm; atrás usa taco interno de 7 cm + 3 escuadras en L de 2" bajo la tabla para cero cabeceo.',
        cuts: [
          ['Mirador N3 [TU TABLA T4]', '1', '45.0 × 40.0 cm'],
          ['Hueco trasero + taco interno', '1', 'Ø 9.2 · taco Ø7.2×7 + 3 L']
        ]
      },
      F6: {
        title: 'F6 — Camas Altas (Tablas T5 y T7 sin huecos)',
        sub: `T5: ${M.yT5Top.toFixed(0)} cm (sobre tubo 150.5) · T7: ${M.yT7Top.toFixed(0)} cm (sobre tubo 152)`,
        note: 'Rematan las puntas de tus dos tubos largos enteros de Ø 9.0 cm (fijadas con 3 tornillos en triángulo al tapón superior; opcional escuadra atrás a la pared).',
        cuts: [
          ['Cama Alta Izq. [TU TABLA T5]', '1', '45.0 × 40.0 cm (0 huecos)'],
          ['Cama Alta Der. [TU TABLA T7]', '1', '41.2 × 36.7 cm (0 huecos)']
        ]
      },
      F7: {
        title: 'F7 — 4 Tubos 100% ENTEROS (¡0 cortes!)',
        sub: '5.01 m usados · 8 tapones extremos + 8 tacos internos · Sobran 2 tubos',
        note: 'Fijación ultra firme (ver modo Rayos X): cada tabla flotante se apoya en un taco interno de 7 cm (bajado con colbón y palo de escoba + 4 tornillos por fuera) + 3 escuadras en L de 2" debajo + tela peluche a presión en el hueco + cabuya apretada arriba y abajo.',
        cuts: [
          ['Tubo 150.5 (Ø9.0/7.2) Izq-Atrás', '1', 'ENTERO (0 cortes)'],
          ['Tubo 152.0 (Ø9.0/7.2) Der-Atrás', '1', 'ENTERO (0 cortes)'],
          ['2× Tubo 99.5 (Ø8.3/7.0) Frente', '2', 'ENTEROS (0 cortes)'],
          ['Tubos 148.0 + 99.5 #3', '0', '¡Sobran 2 tubos ENTEROS!'],
          ['Tapones extremos + Tacos internos', '8 + 8', 'Tacos de 7 cm + escuadras L 2"']
        ]
      }
    };
  }

  const sLen = M.stairLen.toFixed(1);
  const sAng = M.stairAngleDeg.toFixed(0);
  const isV2 = cfg.id === 'v2';

  return {
    F1: {
      title: 'F1 — Base Unida (Tus Tablas T1 + T2 sin huecos)',
      sub: `86.4 × ${D} cm (T1 45×65 + T2 41.4×64.5) · Patas 10 cm + anclaje`,
      note: 'T1 y T2 unidas por debajo con 3 listones de pino. Los 4 tubos principales nacen encima atornillados desde abajo a sus tapones.',
      cuts: [
        ['Base Izq. [TU TABLA T1]', '1', '45.0 × 65.0 cm'],
        ['Base Der. [TU TABLA T2]', '1', '41.4 × 64.5 cm'],
        ['Listones unión pino (bajo junta)', '3', '26.0 × 5.0 × 2.0 cm'],
        ['Patas 10 cm + escuadras pared', '4 + 2', 'Alto 10 cm + L atrás']
      ]
    },
    F2: {
      title: 'F2 — Nivel 1 Flotante (Tacos internos + Escuadras L)',
      sub: `Altura ${M.yN1Top.toFixed(0)} cm · 4 huecos pasantes + 4 tacos internos (7 cm) + escuadras L`,
      note: 'Las 4 columnas suben enteras atravesando N1. Debajo de cada hueco va un taco de madera interno (7 cm) fijado con 4 tornillos por fuera + 3 escuadras en L de 2" atornilladas a la tabla y al taco (cero juego; ver Rayos X).',
      cuts: [
        [isV2 ? 'Plat. Izq. [DE TU T6] (2 huecos Ø9.2)' : 'Plat. Izq. [DE TU T3] (2 huecos Ø9.2)', '1', `22.0 × ${cfg.platLeftD}.0 cm`],
        ['Balcón Der. [MDF NUEVO] (2 huecos Ø8.5)', '1', `22.0 × ${D}.0 cm`],
        ['Hamaca tela doble', '1', '50.0 × 38.0 cm']
      ]
    },
    F3: {
      title: isV2 ? 'F3 — Escalera N1 → N2 [MDF Nuevo]' : 'F3 — Escalera N1 → N2 [De tu Tabla T3]',
      sub: `Sube ${M.stairRise.toFixed(1)} cm · Largo ${sLen} cm · Inclinación ${sAng}°`,
      note: isV2
        ? 'Sale del retal de MDF nuevo; se fija con escuadras en L bajo N2 y sobre el balcón.'
        : 'Tanto la rampa como los 4 peldaños salen del resto de tu tabla T3 (50×45 cm).',
      cuts: [
        [isV2 ? 'Tabla rampa [MDF NUEVO]' : 'Tabla rampa [DE TU T3]', '1', `${sLen} × 16.0 cm`],
        [isV2 ? 'Peldaños [MDF NUEVO]' : 'Peldaños [DE TU T3]', '4', '16.0 × 3.0 cm']
      ]
    },
    F4: {
      title: 'F4 — Plataforma Central N2 (T4 + T5 · 1 hueco pasante)',
      sub: `90.0 × 40.0 cm · T5 lleva taco interno (Ø7.0×7 cm) + 3 escuadras L bajo el tubo entero`,
      note: 'Tres columnas terminan atornilladas bajo T4+T5; el tubo trasero derecho (99.5 cm ENTERO) atraviesa T5 fijado con taco interno de 7 cm + 3 escuadras en L de 2" debajo y cabuya a tope arriba/abajo.',
      cuts: [
        ['Central Izq. [TU TABLA T4]', '1', '45.0 × 40.0 cm (0 huecos)'],
        ['Central Der. [TU TABLA T5]', '1', '45.0 × 40.0 cm (1 hueco Ø8.5)'],
        ['Listones unión pino (bajo junta)', '2', '24.0 × 5.0 × 2.0 cm']
      ]
    },
    F5: {
      title: 'F5 — Cueva con Ojo de Buey Ø 14 cm [MDF Nuevo]',
      sub: `${cfg.caveW} × ${cfg.caveD} × ${cfg.caveH} cm · Arco 18×20 + ojo de buey lateral Ø 14 cm`,
      note: isV2
        ? 'Ojo de buey circular de Ø 14 cm en la pared derecha mirando al domo acrílico y escalera. Interior 100% libre de tubos.'
        : 'Ojo de buey circular de Ø 14 cm en la pared derecha mirando hacia la cama derecha y la escalera para ventilación y juego. Interior 100% libre de tubos.',
      cuts: [
        ['Techo cueva [MDF NUEVO]', '1', `${cfg.caveW}.0 × ${cfg.caveD}.0 cm`],
        ['Lateral izq. + Lateral ojo de buey', '2', `${cfg.caveD}.0 × ${cfg.caveH}.0 cm`],
        ['Trasera + Frontal arco [MDF NUEVO]', '2', `${(cfg.caveW - 3).toFixed(1)} × ${cfg.caveH}.0 cm`],
        ['Listones pino esquinas', '4', '2.0 × 2.0 × 30.0 cm']
      ]
    },
    F6: isV2
      ? {
          title: 'F6 — Domo en T3 (50×45) + Cama en T7 (41.2×36.7)',
          sub: `Domo a ${M.yRightTop.toFixed(0)} cm (apoya en tubo 99.5 entero + 2 izq.) · Cama T7 arriba`,
          note: 'Tu tabla T3 con calado Ø 32 cm apoya atrás a la derecha sobre la punta del tubo entero de 99.5 cm y a la izquierda sobre 2 postes cortos. T7 va entera arriba.',
          cuts: [
            ['Tablero Domo [TU TABLA T3]', '1', '50.0 × 45.0 cm (calado Ø 32)'],
            ['Domo acrílico transparente', '1', 'Ø 32 / 36.4 × 16 cm'],
            ['Base Cama "U" [TU TABLA T7]', '1', '41.2 × 36.7 cm'],
            ['Borde trasero [RETAZO T6]', '1', '38.2 × 8.0 cm'],
            ['Bordes laterales [MDF NUEVO]', '2', '36.7 × 8.0 cm']
          ]
        }
      : {
          title: 'F6 — Camas Superiores (T7 y T6)',
          sub: `Cama Der. T6 a ${M.yRightTop.toFixed(0)} cm sobre tubo 99.5 entero · Cama Izq. T7 arriba`,
          note: 'La cama derecha (T6 35×35) remata el tubo continuo de 99.5 cm (súper rígido porque está sujeto en Base, N1 y N2!).',
          cuts: [
            ['Base Cama Izq. [TU TABLA T7]', '1', '41.2 × 36.7 cm'],
            ['Base Cama Der. [DE TU T6]', '1', '35.0 × 35.0 cm'],
            ['Borde Tras. Der. [RETAZO T6]', '1', '33.5 × 8.0 cm'],
            ['Bordes restantes [MDF NUEVO]', '4', '36.7×8 (×2), 38.2×8, 35×8']
          ]
        },
    F7: {
      title: isV2 ? 'F7 — Solo 7 Tramos (5 cortes · 0 espárragos)' : 'F7 — Solo 5 Tramos (4 cortes · 0 espárragos)',
      sub: `${(M.totalPostLenCm / 100).toFixed(2)} m usados · ${M.postCount * 2} tapones · Sobran 2 tubos enteros`,
      note: isV2
        ? 'El tubo 99.5 #1 va ENTERO desde la base hasta el domo; el 99.5 #3 te da los 2 postes izquierdos del domo + el poste de la cama alta! Los tubos largos de 152 y 148 cm te quedan enteros.'
        : 'El tubo 99.5 #1 va ENTERO desde la base hasta la cama derecha; baja de 20 a solo 10 tapones y 0 espárragos doble rosca. Sobran 2 tubos completos (152 y 99.5 cm).',
      cuts: isV2
        ? [
            ['Tubo 99.5 #1 (Ø8.3) Der-Atrás', '1', 'ENTERO Base→Domo (0 cortes)'],
            ['Tubo 99.5 #2 (Ø8.3) Der-Frente', '1', `${M.baseToN2H.toFixed(1)} cm Base→N2 (1 corte)`],
            ['Tubo 99.5 #3 (Ø8.3) Domo + Alto', '3', `2×${M.domeLeftPostH.toFixed(1)} + ${cfg.topPostH} cm (2 cortes)`],
            ['Tubo 150.5 (Ø9.0) Izq. ×2', '2', `2×${M.baseToN2H.toFixed(1)} cm Base→N2 (2 cortes)`],
            ['Tubos 152.0 + 148.0 cm', '0', '¡Sobran 2 tubos ENTEROS!'],
            ['Tapones + Tacos internos (7 cm)', '14 + 5', 'Escuadras L 2" bajo tablas']
          ]
        : [
            ['Tubo 99.5 #1 (Ø8.3) Der-Atrás', '1', 'ENTERO Base→Cama T6 (0 cortes)'],
            ['Tubo 99.5 #2 (Ø8.3) Der-Frente', '1', `${M.baseToN2H.toFixed(1)} cm Base→N2 (1 corte)`],
            ['Tubo 150.5 (Ø9.0) Izq. ×2', '2', `2×${M.baseToN2H.toFixed(1)} cm Base→N2 (2 cortes)`],
            ['Tubo 148.0 (Ø8.5) Sobre Cueva', '1', '40.0 cm (1 corte, sobra 108 cm)'],
            ['Tubos 152.0 + 99.5 #3', '0', '¡Sobran 2 tubos ENTEROS!'],
            ['Tapones + Tacos internos (7 cm)', '10 + 5', 'Escuadras L 2" bajo tablas']
          ]
    }
  };
}

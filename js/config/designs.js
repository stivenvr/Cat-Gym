/**
 * Declarative specifications, live metric calculations, and technical catalog data
 * for all 3 cat gym versions:
 *  - V1: Clásico (reuses all 7 user boards + 4 of 6 real tubes; only ~0.60 m² new MDF)
 *  - V2: Domo Acrílico (reuses all 7 user boards + 5 of 6 real tubes; only ~0.68 m² new MDF)
 *  - V3: Solo Tus Materiales (100% user's 7 intact boards + 11 posts, 0 new wood)
 * All linear units are in centimeters (cm).
 */

export const DESIGNS = {
  v1: {
    id: 'v1',
    badge: 'V1',
    name: 'Gimnasio Felino 3D — V1 Clásico (Reutilizado)',
    shortName: 'V1 · Clásico',
    subtitle: 'Reusa tus 7 tablas + 4 tubos reales · Solo ~0.72 m² de MDF nuevo',
    summary:
      'Versión clásica adaptada para aprovechar tus 7 tablas y tus tubos reales: une T1+T2 como base (86.4×65 cm) y T4+T5 como plataforma central (90×40 cm), usa T3 para N1 izq. + escalera, T7 y T6 como camas superiores y 10 postes de tus tubos (Ø 9.0, 8.3 y 8.5 cm). Solo compras retal para el balcón derecho y la cueva.',
    spots: ['Hamaca 42 cm N1', 'Cueva reforzada N2', 'Cama "L" T6 (35×35)', 'Cama "U" T7 (41.2×36.7)'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Escalera T3',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Camas T7+T6',
      F7: 'F7 Tus Tubos'
    },
    mdf: 1.5,
    legH: 10.0,
    // Joined base T1 (45.0×65.0) + T2 (41.4×64.5) = 86.4 cm wide
    width: 86.4,
    baseLeftW: 45.0,
    baseRightW: 41.4,
    baseRightD: 64.5,
    // Joined central N2 T4 (45.0×40.0) + T5 (45.0×40.0) = 90.0 cm wide
    centralW: 90.0,
    centralDepth: 40.0,
    platLeftW: 22.0,
    platLeftD: 40.0,
    platRightW: 22.0,
    lowPostH: 30.0,
    topPostH: 40.0,
    // Real tube outer diameters (cm)
    diamLow: 9.0, // Tubo 150.5 cm (int 7.2) -> 4 × 30 cm
    diamMid: 8.3, // 2 × Tubo 99.5 cm (int 7.0) -> 4 × midPostH
    diamTop: 8.5, // Tubo 148.0 cm (int 7.5) -> 2 × 40 cm
    caveW: 34.0,
    caveD: 32.0,
    caveH: 30.0,
    caveX: 18.0,
    caveZ: 20.0,
    // T7 intact (41.2 × 36.7) and T6 trimmed once (35 × 35)
    bedLeftW: 41.2,
    bedLeftD: 36.7,
    bedRightW: 35.0,
    bedRightD: 35.0,
    bedRightX: 66.0,
    bedRightZ: 17.5,
    bedBorderH: 8.0,
    axesX: [11.0, 75.4],
    axesZ: [8.0, 32.0]
  },

  v2: {
    id: 'v2',
    badge: 'V2',
    name: 'Gimnasio Felino 3D — V2 Domo Acrílico (Reutilizado)',
    shortName: 'V2 · Domo Acrílico',
    subtitle: 'Reusa tus 7 tablas + 5 tubos reales · Domo en T3 (50×45) · ~0.78 m² MDF nuevo',
    summary:
      'Versión con domo acrílico transparente adaptada a tus materiales: base T1+T2 (86.4×65 cm), plataforma central T4+T5 (90×40 cm), domo Ø 32 cm empotrado en tu tabla T3 (50×45 cm) sobre 3 postes gruesos Ø 9.0, cama mirador con T7 (41.2×36.7) y N1 izq. con T6. Solo compras el domo acrílico y ~0.78 m² de retal MDF para balcón, escalera y cueva.',
    spots: ['Hamaca XL 42 cm', 'Cueva ventana Ø14', 'Domo Ø 32 en T3', 'Cama Mirador T7'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Escalera',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Domo T3 + T7',
      F7: 'F7 Tus Tubos'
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
    platLeftD: 45.0, // from T6 (45×35 -> 22×45 + 13×45)
    platRightW: 22.0,
    lowPostH: 30.0,
    domePostH: 36.0,
    topPostH: 38.0,
    // Real tube outer diameters (cm)
    diamLow: 9.0,  // Tubo 150.5 cm (int 7.2) -> 4 × 30 cm
    diamMid: 8.3,  // 2 × Tubo 99.5 cm (int 7.0) -> 4 × midPostH
    diamDome: 9.0, // Tubo 152.0 cm (int 7.2) -> 3 × 36 cm (extra rigid!)
    diamTop: 8.5,  // Tubo 148.0 cm (int 7.5) -> 1 × 38 cm
    caveW: 32.0,
    caveD: 34.0,
    caveH: 30.0,
    caveX: 17.0,
    caveZ: 20.0,
    // T3 intact (50.0 × 45.0) for the Acrylic Dome
    domePlatW: 50.0,
    domePlatD: 45.0,
    domePlatX: 64.2, // X: 39.2 .. 89.2
    domePlatZ: 22.5,
    domeCenterX: 65.5,
    domeCenterZ: 22.5,
    domeInnerDiam: 32.0,
    domeFlangeDiam: 36.4,
    domeDepth: 16.0,
    domePosts: [
      { x: 45.5, z: 7.0, label: 'Poste Domo Tras. Izq.' },
      { x: 84.0, z: 7.0, label: 'Poste Domo Tras. Der.' },
      { x: 45.5, z: 34.0, label: 'Poste Domo Front. Izq.' }
    ],
    // T7 intact (41.2 × 36.7) for top mirador bed
    bedLeftW: 41.2,
    bedLeftD: 36.7,
    bedBorderH: 8.0,
    axesX: [11.0, 75.4],
    axesZ: [8.0, 32.0]
  },

  v3: {
    id: 'v3',
    badge: 'V3',
    name: 'Gimnasio Felino 3D — V3 Solo Tus Materiales',
    shortName: 'V3 · Solo Tus Materiales',
    subtitle: 'Solo tus 7 tablas intactas (0 cortes) + 11 postes de tus tubos · Patas 10 cm',
    summary:
      'Versión limpia hecha 100% con lo que ya tienes: tus 7 tablas enteras sin ningún corte ni calado, 11 postes sacados de tus tubos (incluyendo 2 rascadores largos de 72 cm), patas de 10 cm y doble anclaje a pared. Sin domo acrílico ni piezas inventadas.',
    spots: ['Escalón T6 (45×35)', 'Central T2 (64.5×41.4)', 'Plataforma T3 (50×45)', 'Mirador T4 (45×40)', 'Cama T7 (41.2×36.7)', 'Trono T5 (45×40)'],
    dockLabels: {
      F1: 'F1 Base T1',
      F2: 'F2 Nivel 1 T6',
      F3: 'F3 Central T2',
      F4: 'F4 Plat. T3',
      F5: 'F5 Mirador T4',
      F6: 'F6 Camas T5+T7',
      F7: 'F7 11 Postes'
    },
    mdf: 1.5,
    legH: 10.0,
    width: 97,
    depth: 45,
    originX: -37.75,
    originZ: -22.5,
    t1: { w: 65.0, d: 45.0, x: 32.5, z: 22.5 },
    t6: { w: 45.0, d: 35.0, x: 18.5, z: 22.5 },
    t2: { w: 64.5, d: 41.4, x: 32.25, z: 20.7 },
    t3: { w: 50.0, d: 45.0, x: 61.0, z: 22.5 },
    t4: { w: 45.0, d: 40.0, x: 12.0, z: 20.0 },
    t7: { w: 41.2, d: 36.7, x: 62.0, z: 22.0 },
    t5: { w: 45.0, d: 40.0, x: 12.0, z: 20.0 },
    lowLeftH: 32.0,
    n25RightH: 30.5,
    n3LeftH: 35.5,
    topRightH: 36.0,
    topLeftH: 38.0,
    diamHeavy: 9.0,
    diamMid: 8.3,
    diamTop: 8.5,
    axesX: [10, 55],
    axesZ: [11, 32]
  }
};

export function computeMetrics(state) {
  const cfg = DESIGNS[state.version];
  const mdf = cfg.mdf;

  if (cfg.id === 'v3') {
    const D = cfg.depth;
    const yBaseTop = cfg.legH + mdf;
    const yT6Bot = yBaseTop + cfg.lowLeftH;
    const yT6Top = yT6Bot + mdf;

    const midLeftH = state.midPostH + 3.5;
    const yN2Bot = yT6Top + midLeftH;
    const yN2Top = yN2Bot + mdf;
    const longRightH = yN2Bot - yBaseTop;

    const yT3Bot = yN2Top + cfg.n25RightH;
    const yT3Top = yT3Bot + mdf;
    const yT4Bot = yN2Top + cfg.n3LeftH;
    const yT4Top = yT4Bot + mdf;
    const yT7Bot = yT3Top + cfg.topRightH;
    const yT7Top = yT7Bot + mdf;
    const yT5Bot = yT4Top + cfg.topLeftH;
    const yT5Top = yT5Bot + mdf;
    const totalH = yT5Top;

    const reusedMdfM2 = 1.45;
    const newMdfM2 = 0;

    const lenHeavy = 2 * cfg.lowLeftH + 2 * longRightH;
    const lenMid = 2 * midLeftH + 2 * cfg.n25RightH + cfg.n3LeftH;
    const lenTop = cfg.topLeftH + cfg.topRightH;
    const totalPostLenCm = lenHeavy + lenMid + lenTop;
    const postCount = 11;

    const pitch = 0.6;
    const ropeMeters =
      (((lenHeavy / pitch) * Math.PI * (cfg.diamHeavy + pitch) +
        (lenMid / pitch) * Math.PI * (cfg.diamMid + pitch) +
        (lenTop / pitch) * Math.PI * (cfg.diamTop + pitch)) /
        100) *
      1.1;

    return {
      cfg,
      D,
      yBaseTop,
      yT6Bot,
      yT6Top,
      midLeftH,
      longRightH,
      yN1Top: yT6Top,
      yN2Bot,
      yN2Top,
      yT3Bot,
      yT3Top,
      yT4Bot,
      yT4Top,
      yT7Bot,
      yT7Top,
      yT5Bot,
      yT5Top,
      totalH,
      reusedMdfM2,
      newMdfM2,
      totalMdfM2: reusedMdfM2,
      totalPostLenCm,
      postCount,
      ropeMeters
    };
  }

  // V1 & V2 with reused user boards + real tube diameters
  const D = state.balconyDepth;
  const lowH = cfg.lowPostH;
  const midH = state.midPostH;
  const topH = cfg.topPostH;

  const yBaseTop = cfg.legH + mdf;
  const yN1Bot = yBaseTop + lowH;
  const yN1Top = yN1Bot + mdf;
  const yN2Bot = yN1Top + midH;
  const yN2Top = yN2Bot + mdf;
  const yCaveTop = yN2Top + cfg.caveH + mdf;

  const yBedLBot = yCaveTop + topH;
  const yBedLTop = yBedLBot + mdf;
  const totalH = yBedLTop + cfg.bedBorderH;

  const rightPostH = cfg.id === 'v2' ? cfg.domePostH : cfg.topPostH;
  const yRightBot = yN2Top + rightPostH;
  const yRightTop = yRightBot + mdf;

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
  let ropeMeters;
  const pitch = 0.6;

  if (cfg.id === 'v1') {
    // New MDF needed in V1: right balcony + cave + left bed borders (3 strips)
    const leftBedBorders = 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH;
    newMdfCm2 = cfg.platRightW * D + caveArea + leftBedBorders;

    const lenLow = 4 * lowH;
    const lenMid = 4 * midH;
    const lenTop = 2 * topH;
    totalPostLenCm = lenLow + lenMid + lenTop;
    postCount = 10;
    ropeMeters =
      (((lenLow / pitch) * Math.PI * (cfg.diamLow + pitch) +
        (lenMid / pitch) * Math.PI * (cfg.diamMid + pitch) +
        (lenTop / pitch) * Math.PI * (cfg.diamTop + pitch)) /
        100) *
      1.1;
  } else {
    // New MDF needed in V2: right balcony + stairs & rungs + cave + 2 side borders of T7 bed
    const stairsArea = stairLen * 16 + 4 * (16 * 3);
    const sideBorders = 2 * (cfg.bedLeftD * cfg.bedBorderH);
    newMdfCm2 = cfg.platRightW * D + stairsArea + caveArea + sideBorders;

    const lenLow = 4 * lowH;
    const lenMid = 4 * midH;
    const lenDome = 3 * cfg.domePostH;
    const lenTop = topH;
    totalPostLenCm = lenLow + lenMid + lenDome + lenTop;
    postCount = 12;
    ropeMeters =
      ((((lenLow + lenDome) / pitch) * Math.PI * (cfg.diamLow + pitch) +
        (lenMid / pitch) * Math.PI * (cfg.diamMid + pitch) +
        (lenTop / pitch) * Math.PI * (cfg.diamTop + pitch)) /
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
    yCaveTop,
    yRightBot,
    yRightTop,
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
    ropeMeters
  };
}

export function getFamilyCatalogData(state, M) {
  const { cfg, D } = M;

  if (cfg.id === 'v3') {
    return {
      F1: {
        title: 'F1 — Base Elevada (Tabla T1 intacta)',
        sub: 'Tu tabla 65.0 × 45.0 cm · Patas de 10 cm + anclaje a pared trasera',
        note: 'Se usa tu tabla más grande entera sin cortar. Las 4 patas despejan 10 cm para limpiar debajo y las 2 escuadras traseras la anclan a la pared.',
        cuts: [
          ['Base [TU TABLA T1]', '1', '65.0 × 45.0 cm'],
          ['Patas elevadoras', '4', 'Alto 10.0 cm'],
          ['Escuadras + chazos pared', '2', 'En L (borde trasero)']
        ]
      },
      F2: {
        title: 'F2 — Escalón Nivel 1 (Tabla T6 intacta)',
        sub: `Altura ${M.yT6Top.toFixed(0)} cm · Tu tabla 45.0 × 35.0 cm`,
        note: 'Primer descanso y escalón de acceso a la izquierda. Apoya en 2 postes gruesos de 32 cm desde la base.',
        cuts: [['Escalón N1 [TU TABLA T6]', '1', '45.0 × 35.0 cm']]
      },
      F3: {
        title: 'F3 — Plataforma Central N2 (Tabla T2 intacta)',
        sub: `Altura ${M.yN2Top.toFixed(0)} cm · 64.5 × 41.4 cm + 2do anclaje a pared`,
        note: 'Alineada sobre la base T1. A la derecha se apoya sobre 2 postes rascadores largos continuos de 72 cm (ideales para estiramiento completo).',
        cuts: [
          ['Plataforma Central [TU TABLA T2]', '1', '64.5 × 41.4 cm'],
          ['Escuadras anclaje pared N2', '2', 'En L (borde trasero)']
        ]
      },
      F4: {
        title: 'F4 — Plataforma Amplia N2.5 Der. (Tabla T3 intacta)',
        sub: `Altura ${M.yT3Top.toFixed(0)} cm · Tu tabla 50.0 × 45.0 cm (sin calar)`,
        note: 'Tu tabla de 50 × 45 cm queda entera como cama/descanso amplio sobre los 2 ejes derechos continuos.',
        cuts: [['Plataforma Der. [TU TABLA T3]', '1', '50.0 × 45.0 cm']]
      },
      F5: {
        title: 'F5 — Mirador N3 Izq. (Tabla T4 intacta)',
        sub: `Altura ${M.yT4Top.toFixed(0)} cm · Tu tabla 45.0 × 40.0 cm`,
        note: 'Plataforma intermedia izquierda despejada (sin chocar con T3), con 38 cm libres hasta la cama superior T5.',
        cuts: [['Mirador N3 [TU TABLA T4]', '1', '45.0 × 40.0 cm']]
      },
      F6: {
        title: 'F6 — Camas Superiores (Tablas T5 y T7 intactas)',
        sub: `Izq T5: ${M.yT5Top.toFixed(0)} cm (45×40) · Der T7: ${M.yT7Top.toFixed(0)} cm (41.2×36.7)`,
        note: 'Dos camas independientes en lo más alto para evitar peleas por jerarquía entre 2–3 gatos.',
        cuts: [
          ['Cama Alta Izq. [TU TABLA T5]', '1', '45.0 × 40.0 cm'],
          ['Cama Alta Der. [TU TABLA T7]', '1', '41.2 × 36.7 cm']
        ]
      },
      F7: {
        title: 'F7 — Solo 11 Postes (sobra 1 tubo entero + retazos)',
        sub: `${(M.totalPostLenCm / 100).toFixed(2)} m usados de 7.49 m · Solo 22 tapones`,
        note: 'Mismo diámetro en cada nivel. Usas 5 de tus 6 tubos (el 3er tubo de 99.5 cm te queda 100% entero de repuesto).',
        cuts: [
          ['Tubo 150.5 (Ø9.0/7.2)', '2', `${M.longRightH.toFixed(0)} + 32.0 cm`],
          ['Tubo 152.0 (Ø9.0/7.2)', '2', `${M.longRightH.toFixed(0)} + 32.0 cm`],
          ['Tubo 99.5 #1 (Ø8.3/7.0)', '2', `2 × ${M.midLeftH.toFixed(1)} cm (T6 → T2)`],
          ['Tubo 99.5 #2 (Ø8.3/7.0)', '3', '2×30.5 (T2→T3) + 35.5 (T2→T4)'],
          ['Tubo 148.0 (Ø8.5/7.5)', '2', '38.0 + 36.0 cm (sobra 74 cm)'],
          ['Tubo 99.5 #3 (Ø8.3)', '0', '¡Te queda ENTERO de repuesto!']
        ]
      }
    };
  }

  const sLen = M.stairLen.toFixed(1);
  const sAng = M.stairAngleDeg.toFixed(0);
  const isV2 = cfg.id === 'v2';

  return {
    F1: {
      title: 'F1 — Base Unida (Tus Tablas T1 + T2 intactas)',
      sub: `86.4 × ${D} cm (T1 45×65 + T2 41.4×64.5) · Patas 10 cm + anclaje`,
      note: 'Juntas tus dos tablas más grandes lado a lado con 3 listones de pino (5×2×26 cm) atornillados por debajo cruzando la unión. Al tapizar y anclar atrás a la pared queda como una sola base ultra firme con 0 cortes.',
      cuts: [
        ['Base Izq. [TU TABLA T1]', '1', '45.0 × 65.0 cm (0 cortes)'],
        ['Base Der. [TU TABLA T2]', '1', '41.4 × 64.5 cm (0 cortes)'],
        ['Listones unión pino (bajo junta)', '3', '26.0 × 5.0 × 2.0 cm'],
        ['Patas 10 cm + escuadras pared', '4 + 2', 'Alto 10 cm + L atrás']
      ]
    },
    F2: {
      title: 'F2 — Nivel 1: Plataformas y Hamaca XL (42.4 cm)',
      sub: isV2
        ? `Plat. Izq. sale de TU TABLA T6 · Balcón Der. es MDF nuevo (22 × ${D} cm)`
        : `Plat. Izq. sale de TU TABLA T3 · Balcón Der. es MDF nuevo (22 × ${D} cm)`,
      note: isV2
        ? 'Cortas tu tabla T6 (45×35) en 22×45 cm para la Plat. Izq. (y el sobrante de 13×45 te sirve para el borde trasero de la cama superior!). Solo compras MDF nuevo para el balcón derecho.'
        : 'De tu tabla T3 (50×45) sacas la Plat. Izq. (22×40), la rampa de escalera y los 4 peldaños. Solo compras MDF nuevo para el balcón derecho.',
      cuts: [
        [isV2 ? 'Plat. Izq. N1 [DE TU T6]' : 'Plat. Izq. N1 [DE TU T3]', '1', `22.0 × ${cfg.platLeftD}.0 cm`],
        ['Plat. Der. / Balcón [MDF NUEVO]', '1', `22.0 × ${D}.0 cm`],
        ['Hamaca tela doble', '1', '50.0 × 38.0 cm']
      ]
    },
    F3: {
      title: isV2 ? 'F3 — Escalera N1 → N2 [MDF Nuevo]' : 'F3 — Escalera N1 → N2 [De tu Tabla T3]',
      sub: `Sube ${M.stairRise.toFixed(1)} cm · Largo ${sLen} cm · Inclinación ${sAng}°`,
      note: isV2
        ? 'Como tu tabla T3 (50×45) se usa entera para el Domo Acrílico, la rampa y sus 4 peldaños salen del retal de MDF nuevo.'
        : 'Tanto la tabla de la rampa como los 4 peldaños salen de la parte restante de tu tabla T3 (50×45 cm) después de cortar la Plat. Izq. de 22 cm.',
      cuts: [
        [isV2 ? 'Tabla rampa [MDF NUEVO]' : 'Tabla rampa [DE TU T3]', '1', `${sLen} × 16.0 cm`],
        [isV2 ? 'Peldaños [MDF NUEVO]' : 'Peldaños [DE TU T3]', '4', '16.0 × 3.0 cm']
      ]
    },
    F4: {
      title: 'F4 — Plataforma Central N2 (Tus Tablas T4 + T5 intactas)',
      sub: `90.0 × 40.0 cm (T4 45×40 + T5 45×40) · Altura ${M.yN2Top.toFixed(1)} cm`,
      note: 'Juntas tus dos tablas idénticas de 45×40 cm con 2 listones de pino por debajo cruzando la unión central. Sobresale 1.8 cm por cada lado sobre la base con 0 cortes.',
      cuts: [
        ['Central Izq. [TU TABLA T4]', '1', '45.0 × 40.0 cm (0 cortes)'],
        ['Central Der. [TU TABLA T5]', '1', '45.0 × 40.0 cm (0 cortes)'],
        ['Listones unión pino (bajo junta)', '2', '24.0 × 5.0 × 2.0 cm']
      ]
    },
    F5: {
      title: isV2 ? 'F5 — Cueva con Ventana [MDF Nuevo]' : 'F5 — Cueva Reforzada [MDF Nuevo]',
      sub: isV2
        ? `${cfg.caveW} × ${cfg.caveD} × ${cfg.caveH} cm · Arco 18×20 + ojo de buey Ø 14 cm`
        : `${cfg.caveW} × ${cfg.caveD} × ${cfg.caveH} cm · Arco simple 18×20 cm`,
      note: 'La cueva apoya 100% sobre tu tabla T4 sin cruzar la junta central. Es la única pieza grande que compras en retal de MDF (~0.42 m²).',
      cuts: [
        ['Techo cueva [MDF NUEVO]', '1', `${cfg.caveW}.0 × ${cfg.caveD}.0 cm`],
        ['Laterales [MDF NUEVO]', '2', `${cfg.caveD}.0 × ${cfg.caveH}.0 cm`],
        ['Trasera + Frontal [MDF NUEVO]', '2', `${(cfg.caveW - 3).toFixed(1)} × ${cfg.caveH}.0 cm`],
        ['Listones pino esquinas', '4', '2.0 × 2.0 × 30.0 cm']
      ]
    },
    F6: isV2
      ? {
          title: 'F6 — Domo en tu T3 (50×45) + Cama en tu T7 (41.2×36.7)',
          sub: `Domo Ø 32 cm en T3 entera · Cama Mirador "U" en T7 entera`,
          note: 'Reutilizas tus tablas T3 y T7 sin cortes rectos: T3 (50×45) lleva solo el calado circular Ø 32 cm y apoya en 3 postes gruesos Ø 9.0 sobre T5; T7 (41.2×36.7) es la cama superior (su borde trasero sale del retazo de T6).',
          cuts: [
            ['Tablero Domo [TU TABLA T3]', '1', '50.0 × 45.0 cm (calado Ø 32)'],
            ['Domo acrílico transparente', '1', 'Ø 32 / 36.4 × 16 cm'],
            ['Base Cama "U" [TU TABLA T7]', '1', '41.2 × 36.7 cm (0 cortes)'],
            ['Borde trasero [DE TU T6]', '1', '38.2 × 8.0 cm'],
            ['Bordes laterales [MDF NUEVO]', '2', '36.7 × 8.0 cm']
          ]
        }
      : {
          title: 'F6 — Camas Superiores (Tus Tablas T7 y T6)',
          sub: `Izq T7: 41.2×36.7 ("U") · Der T6: 35×35 ("L")`,
          note: 'T7 (41.2×36.7) va entera como cama alta izquierda. T6 (45×35) se despunta 10 cm para quedar de 35×35 como cama derecha, y esos 10×35 cm sobrantes sirven para el borde trasero de la cama derecha.',
          cuts: [
            ['Base Cama Izq. [TU TABLA T7]', '1', '41.2 × 36.7 cm (0 cortes)'],
            ['Base Cama Der. [DE TU T6]', '1', '35.0 × 35.0 cm (1 corte)'],
            ['Borde Tras. Der. [RETAZO T6]', '1', '33.5 × 8.0 cm'],
            ['Bordes cama restantes [MDF NUEVO]', '4', '36.7×8 (×2), 38.2×8, 35×8']
          ]
        },
    F7: {
      title: isV2 ? 'F7 — 12 Postes (100% de tus tubos reales)' : 'F7 — 10 Postes (100% de tus tubos reales)',
      sub: `${(M.totalPostLenCm / 100).toFixed(2)} m usados de 7.49 m · ${isV2 ? 'Sobra 1 tubo entero' : 'Sobran 2 tubos enteros'}`,
      note: isV2
        ? 'Los 4 postes bajos y los 3 del domo salen de tus 2 tubos ultra gruesos Ø 9.0 cm (pared 9 mm). Los 4 medios de dos tubos Ø 8.3 cm (el 3ro queda entero) y el alto del de Ø 8.5 cm.'
        : 'Usas solo 4 de tus 6 tubos: los 4 bajos salen del tubo Ø 9.0 (150.5 cm), los 4 medios de dos tubos Ø 8.3 (99.5 cm) y los 2 altos del tubo Ø 8.5 (148 cm). El tubo de 152 cm y un tubo de 99.5 cm te quedan 100% enteros.',
      cuts: isV2
        ? [
            ['Tubo 150.5 (Ø9.0/7.2) → Bajos', '4', '4 × 30.0 cm (sobran 30 cm)'],
            ['Tubo 152.0 (Ø9.0/7.2) → Domo', '3', '3 × 36.0 cm (sobran 44 cm)'],
            ['2× Tubo 99.5 (Ø8.3/7.0) → Medios', '4', `4 × ${state.midPostH}.0 cm`],
            ['Tubo 148.0 (Ø8.5/7.5) → Alto', '1', '1 × 38.0 cm (sobran 110 cm)'],
            ['Tubo 99.5 #3 (Ø8.3)', '0', '¡Te queda ENTERO de repuesto!']
          ]
        : [
            ['Tubo 150.5 (Ø9.0/7.2) → Bajos', '4', '4 × 30.0 cm (sobran 30 cm)'],
            ['2× Tubo 99.5 (Ø8.3/7.0) → Medios', '4', `4 × ${state.midPostH}.0 cm`],
            ['Tubo 148.0 (Ø8.5/7.5) → Altos', '2', '2 × 40.0 cm (sobran 68 cm)'],
            ['Tubos 152.0 + 99.5 #3', '0', '¡Te quedan 2 tubos ENTEROS!']
          ]
    }
  };
}

/**
 * Declarative specifications, live metric calculations, and technical catalog data
 * for all 3 cat gym versions (V1: Clásico, V2: Domo Acrílico, V3: Tus Materiales).
 * All linear units are in centimeters (cm).
 */

export const DESIGNS = {
  v1: {
    id: 'v1',
    badge: 'V1',
    name: 'Gimnasio Felino 3D — V1 Clásico',
    shortName: 'V1 · Clásico',
    subtitle: 'Para 2–3 gatos · MDF 15 mm · 4 zonas de descanso',
    summary:
      'Versión clásica mejorada para 2 a 3 gatos: base elevada con anclaje a pared, hamaca central amplia, escalera integrada, cueva reforzada y dos camas superiores escalonadas ("L" y "U") con paso cómodo sin tropiezos.',
    spots: ['Hamaca central N1', 'Cueva reforzada N2', 'Cama "L" derecha', 'Cama "U" mirador'],
    dockLabels: {
      F1: 'F1 Base',
      F2: 'F2 Nivel 1',
      F3: 'F3 Escalera',
      F4: 'F4 Central',
      F5: 'F5 Cueva',
      F6: 'F6 Camas',
      F7: 'F7 Postes'
    },
    mdf: 1.5,
    legH: 10.0,
    width: 82,
    centralDepth: 40,
    platLeftW: 22,
    platRightW: 22,
    lowPostH: 30,
    topPostH: 40,
    caveW: 34,
    caveD: 32,
    caveH: 30,
    caveX: 20,
    caveZ: 20,
    bedLeftW: 36,
    bedLeftD: 36,
    bedRightW: 34,
    bedRightD: 34,
    bedRightX: 64,
    bedRightZ: 17,
    bedBorderH: 8,
    axesX: [11, 71],
    axesZ: [8, 32]
  },

  v2: {
    id: 'v2',
    badge: 'V2',
    name: 'Gimnasio Felino 3D — V2 Domo Acrílico',
    shortName: 'V2 · Domo Acrílico',
    subtitle: 'Para 2–3 gatos · Cápsula acrílica Ø 32 cm · 4 zonas de descanso',
    summary:
      'Versión con cama cápsula de acrílico transparente empotrada sobre una plataforma triangular de 3 postes (cero balanceo), cueva con ventana lateral circular, hamaca XL de 44 cm y cama mirador superior en "U" de 38 × 36 cm.',
    spots: ['Hamaca XL N1', 'Cueva con ventana N2', 'Domo acrílico Ø 32 cm', 'Cama mirador XL'],
    dockLabels: {
      F1: 'F1 Base',
      F2: 'F2 Nivel 1',
      F3: 'F3 Escalera',
      F4: 'F4 Central',
      F5: 'F5 Cueva',
      F6: 'F6 Domo + Cama',
      F7: 'F7 Postes'
    },
    mdf: 1.5,
    legH: 10.0,
    width: 88,
    centralDepth: 40,
    platLeftW: 22,
    platRightW: 22,
    lowPostH: 30,
    domePostH: 36,
    topPostH: 38,
    caveW: 32,
    caveD: 34,
    caveH: 30,
    caveX: 18,
    caveZ: 20,
    domePlatW: 52,
    domePlatD: 40,
    domePlatX: 62,
    domePlatZ: 20,
    domeInnerDiam: 32,
    domeFlangeDiam: 36.4,
    domeDepth: 16,
    domePosts: [
      { x: 41, z: 7, label: 'Poste Domo Tras. Izq.' },
      { x: 83, z: 7, label: 'Poste Domo Tras. Der.' },
      { x: 41, z: 33, label: 'Poste Domo Front. Izq.' }
    ],
    bedLeftW: 38,
    bedLeftD: 36,
    bedBorderH: 8,
    axesX: [11, 77],
    axesZ: [8, 32]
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
    // Total bounding envelope X: -10.5..86 (96.5 cm), Z: 0..45 (45 cm)
    width: 97,
    depth: 45,
    originX: -37.75,
    originZ: -22.5,
    // Exact 7 user boards (cm), zero cuts
    t1: { w: 65.0, d: 45.0, x: 32.5, z: 22.5 },  // X: 0..65, Z: 0..45 (Base)
    t6: { w: 45.0, d: 35.0, x: 18.5, z: 22.5 },  // X: -4..41, Z: 5..40 (N1 Izq)
    t2: { w: 64.5, d: 41.4, x: 32.25, z: 20.7 }, // X: 0..64.5, Z: 0..41.4 (N2 Central)
    t3: { w: 50.0, d: 45.0, x: 61.0, z: 22.5 },  // X: 36..86, Z: 0..45 (N2.5 Der)
    t4: { w: 45.0, d: 40.0, x: 12.0, z: 20.0 },  // X: -10.5..34.5, Z: 0..40 (N3 Izq)
    t7: { w: 41.2, d: 36.7, x: 62.0, z: 22.0 },  // X: 41.4..82.6, Z: 3.65..40.35 (N4 Der)
    t5: { w: 45.0, d: 40.0, x: 12.0, z: 20.0 },  // X: -10.5..34.5, Z: 0..40 (N4 Izq)
    lowLeftH: 32.0,
    n25RightH: 30.5,
    n3LeftH: 35.5,
    topRightH: 36.0,
    topLeftH: 38.0,
    // Exact real tube outer diameters (cm)
    diamHeavy: 9.0, // 150.5 & 152.0 cm (int 7.2)
    diamMid: 8.3,   // 3 × 99.5 cm (int 7.0)
    diamTop: 8.5,   // 148.0 cm (int 7.5)
    axesX: [10, 55],
    axesZ: [11, 32]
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

    // Responsive mid-level height driven by midPostH slider (default 35 -> 38.5 left, 72.0 right)
    const midLeftH = state.midPostH + 3.5;
    const yN2Bot = yT6Top + midLeftH; // 83.5
    const yN2Top = yN2Bot + mdf; // 85.0
    const longRightH = yN2Bot - yBaseTop; // 72.0 (continuous Base -> T2)

    const yT3Bot = yN2Top + cfg.n25RightH; // 115.5
    const yT3Top = yT3Bot + mdf; // 117.0

    const yT4Bot = yN2Top + cfg.n3LeftH; // 120.5
    const yT4Top = yT4Bot + mdf; // 122.0

    const yT7Bot = yT3Top + cfg.topRightH; // 153.0
    const yT7Top = yT7Bot + mdf; // 154.5

    const yT5Bot = yT4Top + cfg.topLeftH; // 160.0
    const yT5Top = yT5Bot + mdf; // 161.5
    const totalH = yT5Top;

    // Exact area of the 7 user boards (0 cuts)
    const totalBoardsCm2 =
      cfg.t1.w * cfg.t1.d +
      cfg.t2.w * cfg.t2.d +
      cfg.t3.w * cfg.t3.d +
      cfg.t4.w * cfg.t4.d +
      cfg.t5.w * cfg.t5.d +
      cfg.t6.w * cfg.t6.d +
      cfg.t7.w * cfg.t7.d;
    const totalMdfM2 = totalBoardsCm2 / 10000;

    // 11 posts total length grouped by actual tube diameter
    const lenHeavy = 2 * cfg.lowLeftH + 2 * longRightH; // 208 cm (from 150.5 & 152.0)
    const lenMid = 2 * midLeftH + 2 * cfg.n25RightH + cfg.n3LeftH; // 173.5 cm (from 2 of 3 × 99.5)
    const lenTop = cfg.topLeftH + cfg.topRightH; // 74 cm (from 148.0)
    const totalPostLenCm = lenHeavy + lenMid + lenTop;
    const postCount = 11;

    // Sisal rope 6 mm wrapped along all 11 posts (+10% margin)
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
      totalMdfM2,
      totalPostLenCm,
      postCount,
      ropeMeters
    };
  }

  // V1 & V2 standard metrics
  const D = state.balconyDepth;
  const lowH = cfg.lowPostH;
  const midH = state.midPostH;
  const topH = cfg.topPostH;
  const rDiam = state.tubeDiam;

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

  let areasCm2;
  let totalPostLenCm;
  let postCount;

  if (cfg.id === 'v1') {
    areasCm2 = [
      cfg.width * D,
      cfg.platLeftW * cfg.centralDepth,
      cfg.platRightW * D,
      stairLen * 16 + 4 * (16 * 3),
      cfg.width * cfg.centralDepth,
      cfg.caveW * cfg.caveD + 2 * (cfg.caveD * cfg.caveH) + 2 * ((cfg.caveW - 2 * mdf) * cfg.caveH),
      cfg.bedLeftW * cfg.bedLeftD + 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH,
      cfg.bedRightW * cfg.bedRightD + cfg.bedRightD * cfg.bedBorderH + (cfg.bedRightW - mdf) * cfg.bedBorderH
    ];
    totalPostLenCm = 4 * lowH + 4 * midH + 2 * topH;
    postCount = 10;
  } else {
    const domeHoleArea = Math.PI * Math.pow(cfg.domeInnerDiam / 2, 2);
    areasCm2 = [
      cfg.width * D,
      cfg.platLeftW * cfg.centralDepth,
      cfg.platRightW * D,
      stairLen * 16 + 4 * (16 * 3),
      cfg.width * cfg.centralDepth,
      cfg.caveW * cfg.caveD + 2 * (cfg.caveD * cfg.caveH) + 2 * ((cfg.caveW - 2 * mdf) * cfg.caveH),
      cfg.domePlatW * cfg.domePlatD - domeHoleArea,
      cfg.bedLeftW * cfg.bedLeftD + 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH
    ];
    totalPostLenCm = 4 * lowH + 4 * midH + 3 * cfg.domePostH + topH;
    postCount = 12;
  }

  const totalMdfM2 = areasCm2.reduce((a, b) => a + b, 0) / 10000;

  const ropePitch = 0.6;
  const turns = totalPostLenCm / ropePitch;
  const circPerTurn = Math.PI * (rDiam + ropePitch);
  const ropeMeters = ((turns * circPerTurn) / 100) * 1.1;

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
    totalMdfM2,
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
          ['Base (Tabla T1 entera)', '1', '65.0 × 45.0 cm'],
          ['Patas elevadoras', '4', 'Alto 10.0 cm'],
          ['Escuadras + chazos pared', '2', 'En L (borde trasero)']
        ]
      },
      F2: {
        title: 'F2 — Escalón Nivel 1 (Tabla T6 intacta)',
        sub: `Altura ${M.yT6Top.toFixed(0)} cm · Tu tabla 45.0 × 35.0 cm`,
        note: 'Primer descanso y escalón de acceso a la izquierda. Apoya en 2 postes gruesos de 32 cm desde la base.',
        cuts: [['Escalón N1 (Tabla T6 entera)', '1', '45.0 × 35.0 cm']]
      },
      F3: {
        title: 'F3 — Plataforma Central N2 (Tabla T2 intacta)',
        sub: `Altura ${M.yN2Top.toFixed(0)} cm · 64.5 × 41.4 cm + 2do anclaje a pared`,
        note: 'Alineada sobre la base T1. A la derecha se apoya sobre 2 postes rascadores largos continuos de 72 cm (ideales para estiramiento completo).',
        cuts: [
          ['Plataforma Central (Tabla T2)', '1', '64.5 × 41.4 cm'],
          ['Escuadras anclaje pared N2', '2', 'En L (borde trasero)']
        ]
      },
      F4: {
        title: 'F4 — Plataforma Amplia N2.5 Der. (Tabla T3 intacta)',
        sub: `Altura ${M.yT3Top.toFixed(0)} cm · Tu tabla 50.0 × 45.0 cm (sin calar)`,
        note: 'Tu tabla de 50 × 45 cm queda entera como cama/descanso amplio sobre los 2 ejes derechos continuos. Cabe incluso una pareja de gatos acurrucados.',
        cuts: [['Plataforma Der. (Tabla T3 entera)', '1', '50.0 × 45.0 cm']]
      },
      F5: {
        title: 'F5 — Mirador N3 Izq. (Tabla T4 intacta)',
        sub: `Altura ${M.yT4Top.toFixed(0)} cm · Tu tabla 45.0 × 40.0 cm`,
        note: 'Plataforma intermedia izquierda despejada (sin chocar con T3), con 38 cm libres hasta la cama superior T5.',
        cuts: [['Mirador N3 (Tabla T4 entera)', '1', '45.0 × 40.0 cm']]
      },
      F6: {
        title: 'F6 — Camas Superiores (Tablas T5 y T7 intactas)',
        sub: `Izq T5: ${M.yT5Top.toFixed(0)} cm (45×40) · Der T7: ${M.yT7Top.toFixed(0)} cm (41.2×36.7)`,
        note: 'Dos camas independientes en lo más alto para evitar peleas por jerarquía entre 2–3 gatos. Fijar cada una al poste con 3 tornillos en triángulo.',
        cuts: [
          ['Cama Alta Izq. (Tabla T5 entera)', '1', '45.0 × 40.0 cm'],
          ['Cama Alta Der. (Tabla T7 entera)', '1', '41.2 × 36.7 cm']
        ]
      },
      F7: {
        title: 'F7 — Solo 11 Postes (sobra 1 tubo entero + retazos)',
        sub: `${(M.totalPostLenCm / 100).toFixed(2)} m usados de 7.49 m · Solo 22 tapones`,
        note: 'Mismo diámetro en cada nivel. Usas 5 de tus 6 tubos (el 3er tubo de 99.5 cm te queda 100% entero de repuesto, más 74 cm del de 148 cm y casi 1 m de los de Ø 9.0).',
        cuts: [
          ['Tubo 150.5 (Ø9.0/7.2)', '2', `${M.longRightH.toFixed(0)} + 32.0 cm (sobra ${(150.5 - M.longRightH - 32).toFixed(0)} cm)`],
          ['Tubo 152.0 (Ø9.0/7.2)', '2', `${M.longRightH.toFixed(0)} + 32.0 cm (sobra ${(152 - M.longRightH - 32).toFixed(0)} cm)`],
          ['Tubo 99.5 #1 (Ø8.3/7.0)', '2', `2 × ${M.midLeftH.toFixed(1)} cm (T6 → T2)`],
          ['Tubo 99.5 #2 (Ø8.3/7.0)', '3', '2×30.5 (T2→T3) + 35.5 (T2→T4)'],
          ['Tubo 148.0 (Ø8.5/7.5)', '2', '38.0 + 36.0 cm (sobra 74 cm)'],
          ['Tubo 99.5 #3 (Ø8.3)', '0', '¡Te queda ENTERO de repuesto!']
        ]
      }
    };
  }

  const dTube = state.tubeDiam.toFixed(1);
  const sLen = M.stairLen.toFixed(1);
  const sAng = M.stairAngleDeg.toFixed(0);
  const isV2 = cfg.id === 'v2';

  return {
    F1: {
      title: 'F1 — Base Elevada con Patas y Anclaje',
      sub: `1 tablero MDF 15 mm (${cfg.width} × ${D} cm) · Patas de 10 cm + anclaje a pared`,
      note: 'Las 4 patas de 10 cm permiten barrer y trapear debajo sin mover el mueble. Las 2 escuadras traseras anclan la base a la pared para absorber saltos simultáneos de 2 o 3 gatos.',
      cuts: [
        ['Base simple (MDF 15 mm)', '1', `${cfg.width}.0 × ${D}.0 cm`],
        ['Patas elevadoras', '4', 'Alto 10.0 cm'],
        ['Escuadras + chazos pared', '2', 'En L (borde trasero)']
      ]
    },
    F2: {
      title: isV2 ? 'F2 — Nivel 1: Plataformas y Hamaca XL' : 'F2 — Nivel 1: Plataformas y Hamaca',
      sub: `Altura ${M.yN1Top.toFixed(1)} cm · Vano hamaca ${M.hammockSpan} × 40 cm · Balcón ${M.balconyFree} cm`,
      note: `La hamaca ocupa un vano libre de ${M.hammockSpan} cm (cómodo para gatos adultos) y el balcón derecho sobresale ${M.balconyFree} cm al frente sin techo para arrancar la escalera.`,
      cuts: [
        ['Plat. Izquierda N1', '1', `${cfg.platLeftW}.0 × 40.0 cm`],
        ['Plat. Derecha (Balcón)', '1', `${cfg.platRightW}.0 × ${D}.0 cm`],
        ['Hamaca (tela doble)', '1', `${M.hammockSpan + 8}.0 × 38.0 cm`]
      ]
    },
    F3: {
      title: 'F3 — Escalera N1 → N2',
      sub: `Sube ${M.stairRise.toFixed(1)} cm al nivel central · Inclinación ${sAng}°`,
      note: 'Se fija con 2 escuadras en L bajo el borde frontal de la plataforma central y 2 escuadras en el balcón derecho. Los 4 peldaños facilitan la subida a gatos grandes o cachorros.',
      cuts: [
        ['Tabla rampa / escalera', '1', `${sLen} × 16.0 cm`],
        ['Peldaños antideslizantes', '4', '16.0 × 3.0 cm']
      ]
    },
    F4: {
      title: 'F4 — Nivel 2: Plataforma Central',
      sub: `Altura ${M.yN2Top.toFixed(1)} cm · ${cfg.width} × 40 cm alineada atrás`,
      note: isV2
        ? 'Sostiene la cueva reforzada a la izquierda y los 3 postes en triángulo que soportan la plataforma del domo acrílico, dejando libre la esquina frontal derecha para subir desde la escalera.'
        : 'Atornillar primero a los 4 postes medios antes de montar la cueva. El poste derecho va retrasado (Z = 17 cm) para despejar la llegada desde la escalera.',
      cuts: [['Plataforma Central', '1', `${cfg.width}.0 × 40.0 cm`]]
    },
    F5: {
      title: isV2 ? 'F5 — Cueva Reforzada con Ventana' : 'F5 — Cueva / Casita Reforzada',
      sub: isV2
        ? `${cfg.caveW} × ${cfg.caveD} × ${cfg.caveH} cm · Arco 18 × 20 cm + ojo de buey Ø 14 cm`
        : `${cfg.caveW} × ${cfg.caveD} × ${cfg.caveH} cm · Arco simple 18 × 20 cm`,
      note: isV2
        ? 'Incluye una ventana circular lateral de Ø 14 cm para ventilación y juego entre gatos. Los 4 listones de pino (2 × 2 cm) refuerzan las esquinas para sostener el poste superior.'
        : 'Los 4 listones internos de pino (2 × 2 cm) absorben la palanca del poste superior izquierdo. No lleva piso propio (apoya directo sobre F4).',
      cuts: [
        ['Techo de cueva', '1', `${cfg.caveW}.0 × ${cfg.caveD}.0 cm`],
        ['Paredes laterales', '2', `${cfg.caveD}.0 × ${cfg.caveH}.0 cm`],
        ['Pared trasera', '1', `${(cfg.caveW - 3).toFixed(1)} × ${cfg.caveH}.0 cm`],
        ['Pared frontal (arco)', '1', `${(cfg.caveW - 3).toFixed(1)} × ${cfg.caveH}.0 cm`],
        ['Listones pino esquinas', '4', `2.0 × 2.0 × ${cfg.caveH} cm`]
      ]
    },
    F6: isV2
      ? {
          title: 'F6 — Domo Acrílico + Cama Mirador XL',
          sub: `Domo Ø ${cfg.domeInnerDiam} cm (N2.5: ${M.yRightTop.toFixed(0)} cm) · Cama "U" (${M.totalH.toFixed(0)} cm)`,
          note: `La cápsula acrílica transparente (Ø ${cfg.domeInnerDiam} cm interior, pestaña Ø ${cfg.domeFlangeDiam} cm) encaja en un calado circular sobre tablero MDF de 52 × 40 cm apoyado en 3 postes (cero balanceo). El techo de la cueva queda 6 cm abajo como escalón natural.`,
          cuts: [
            ['Tablero soporte Domo (calado Ø 32)', '1', `${cfg.domePlatW}.0 × ${cfg.domePlatD}.0 cm`],
            ['Domo acrílico transparente', '1', `Ø ${cfg.domeInnerDiam} / ${cfg.domeFlangeDiam} × ${cfg.domeDepth} cm`],
            ['Base Cama Mirador ("U")', '1', `${cfg.bedLeftW}.0 × ${cfg.bedLeftD}.0 cm`],
            ['Bordes Lat. Cama Mirador', '2', `${cfg.bedLeftD}.0 × 8.0 cm`],
            ['Borde Tras. Cama Mirador', '1', `${(cfg.bedLeftW - 3).toFixed(1)} × 8.0 cm`]
          ]
        }
      : {
          title: 'F6 — Camas Superiores ("U" y "L")',
          sub: `Izq: ${M.totalH.toFixed(0)} cm máx · Der: ${(M.yRightTop + 8).toFixed(0)} cm (borde en "L")`,
          note: 'Ambas camas amplias permiten que 2 gatos descansen arriba al mismo tiempo. La cama derecha deja abiertos frente y costado izquierdo para cruzar sin tropiezos hacia la cama más alta.',
          cuts: [
            ['Base Cama Izquierda ("U")', '1', `${cfg.bedLeftW}.0 × ${cfg.bedLeftD}.0 cm`],
            ['Bordes Lat. Cama Izq.', '2', `${cfg.bedLeftD}.0 × 8.0 cm`],
            ['Borde Tras. Cama Izq.', '1', `${(cfg.bedLeftW - 3).toFixed(1)} × 8.0 cm`],
            ['Base Cama Derecha ("L")', '1', `${cfg.bedRightW}.0 × ${cfg.bedRightD}.0 cm`],
            ['Borde Lat. Der. ("L")', '1', `${cfg.bedRightD}.0 × 8.0 cm`],
            ['Borde Tras. Der. ("L")', '1', `${(cfg.bedRightW - 1.5).toFixed(1)} × 8.0 cm`]
          ]
        },
    F7: {
      title: 'F7 — Postes Rascadores, Tapones y Herrajes',
      sub: `${M.postCount} tubos Ø ${dTube} cm · ~${Math.ceil(M.ropeMeters)} m de cabuya 6 mm`,
      note: isV2
        ? 'Los 3 postes en triángulo del domo acrílico reparten el peso del gato de forma uniforme y añaden más superficie rascadora para 2–3 gatos. Usar espárragos 5/16" con T-nuts en los 4 ejes pasantes de N1.'
        : 'En los 4 ejes pasantes de N1 usar espárragos doble rosca 5/16" con 8 tuercas de uña (T-nuts) embutidas en los tapones de madera.',
      cuts: isV2
        ? [
            ['Postes Bajos (N0 → N1)', '4', `Ø ${dTube} × ${cfg.lowPostH}.0 cm`],
            ['Postes Medios (N1 → N2)', '4', `Ø ${dTube} × ${state.midPostH}.0 cm`],
            ['Postes Soporte Domo (×3)', '3', `Ø ${dTube} × ${cfg.domePostH}.0 cm`],
            ['Poste Alto Cama Mirador', '1', `Ø ${dTube} × ${cfg.topPostH}.0 cm`],
            ['Tapones de madera', '24', 'Según Ø interno'],
            ['Espárragos + T-nuts', '4 + 8', '5/16" × 12 cm']
          ]
        : [
            ['Postes Bajos (N0 → N1)', '4', `Ø ${dTube} × ${cfg.lowPostH}.0 cm`],
            ['Postes Medios (N1 → N2)', '4', `Ø ${dTube} × ${state.midPostH}.0 cm`],
            ['Postes Altos (Camas)', '2', `Ø ${dTube} × ${cfg.topPostH}.0 cm`],
            ['Tapones de madera', '20', 'Según Ø interno'],
            ['Espárragos + T-nuts', '4 + 8', '5/16" × 12 cm']
          ]
    }
  };
}

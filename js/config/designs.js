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
    name: 'Gimnasio Felino 3D — V3 Tus Materiales',
    shortName: 'V3 · Tus Materiales',
    subtitle: '100% con tus 7 tablas y 6 tubos · 0 cortes rectos · Domo acrílico Ø 32 cm',
    summary:
      'Diseñado exactamente con tus 7 tablas sin cortes rectos y tus 6 tubos reales (Ø 9.0, 8.3 y 8.5 cm). Sube en zig-zag sin escalera, incluye refugio bajo acolchado, anclaje doble a pared, columna rascadora larga de 60.5 cm, domo acrílico Ø 32 cm, litera N3 y trono superior XL.',
    spots: ['Refugio bajo N0', 'Escalones zig-zag N1', 'Domo acrílico Ø 32 cm', 'Litera N3', 'Trono XL N4'],
    dockLabels: {
      F1: 'F1 Base 65×45',
      F2: 'F2 Escalones',
      F3: 'F3 Refugio Bajo',
      F4: 'F4 Central',
      F5: 'F5 Litera N3',
      F6: 'F6 Domo + Trono',
      F7: 'F7 Tus 6 Tubos'
    },
    mdf: 1.5,
    legH: 10.0,
    // Total bounding envelope X: -5..84 (89 cm), Z: 0..45 (45 cm)
    width: 89,
    depth: 45,
    originX: -39.5, // centers X=-5..84 around 0
    originZ: -22.5, // centers Z=0..45 around 0
    // Exact user boards (cm)
    t1: { w: 65.0, d: 45.0, x: 32.5, z: 22.5 }, // X: 0..65, Z: 0..45
    t4: { w: 45.0, d: 40.0, x: 22.5, z: 20.0 }, // X: 0..45, Z: 0..40
    t6: { w: 35.0, d: 45.0, x: 65.5, z: 22.5 }, // X: 48..83, Z: 0..45 (45x35 rotated)
    t2: { w: 64.5, d: 41.4, x: 32.25, z: 20.7 }, // X: 0..64.5, Z: 0..41.4
    t7: { w: 36.7, d: 41.2, x: 14.35, z: 20.6 }, // X: -4..32.7, Z: 0..41.2 (41.2x36.7 rotated)
    t3: { w: 50.0, d: 45.0, x: 59.0, z: 22.5 }, // X: 34..84, Z: 0..45 (Domo)
    t5: { w: 45.0, d: 40.0, x: 17.5, z: 20.0 }, // X: -5..40, Z: 0..40 (Trono N4)
    domeCenterX: 60.0,
    domeCenterZ: 22.5,
    domeInnerDiam: 32,
    domeFlangeDiam: 36.4,
    domeDepth: 16,
    lowLeftH: 32.0,
    lowRightH: 46.0,
    n3PostH: 34.5,
    n4PostH: 38.5,
    // Exact real tube outer diameters (cm)
    diamHeavy: 9.0, // 150.5 & 152.0 cm (int 7.2)
    diamMid: 8.3,   // 3 × 99.5 cm (int 7.0)
    diamTop: 8.5,   // 148.0 cm (int 7.5)
    axesX: [8, 57],
    axesZ: [8, 33]
  }
};

export function computeMetrics(state) {
  const cfg = DESIGNS[state.version];
  const mdf = cfg.mdf;

  if (cfg.id === 'v3') {
    const D = cfg.depth;
    const yBaseTop = cfg.legH + mdf; // 11.5
    const yT4Bot = yBaseTop + cfg.lowLeftH; // 43.5
    const yT4Top = yT4Bot + mdf; // 45.0
    const yT6Bot = yBaseTop + cfg.lowRightH; // 57.5
    const yT6Top = yT6Bot + mdf; // 59.0

    // Responsive mid-level height driven by midPostH slider (default 35 -> 38.5 left / 24.5 right)
    const midLeftH = state.midPostH + 3.5;
    const midRightH = midLeftH - 14.0;
    const yN2Bot = yT4Top + midLeftH; // 83.5
    const yN2Top = yN2Bot + mdf; // 85.0

    const yN3Bot = yN2Top + cfg.n3PostH; // 119.5
    const yN3Top = yN3Bot + mdf; // 121.0
    const longPostH = yN3Bot - yT6Top; // 60.5

    const yN4Bot = yN3Top + cfg.n4PostH; // 159.5
    const yN4Top = yN4Bot + mdf; // 161.0
    const totalH = yN4Top + 2.5; // +2.5 cm top cushion

    // Exact area of the 7 user boards (minus Ø 32 cm dome cutout)
    const domeHoleArea = Math.PI * Math.pow(cfg.domeInnerDiam / 2, 2);
    const totalBoardsCm2 =
      cfg.t1.w * cfg.t1.d +
      cfg.t2.w * cfg.t2.d +
      cfg.t3.w * cfg.t3.d -
      domeHoleArea +
      cfg.t4.w * cfg.t4.d +
      cfg.t5.w * cfg.t5.d +
      cfg.t6.w * cfg.t6.d +
      cfg.t7.w * cfg.t7.d;
    const totalMdfM2 = totalBoardsCm2 / 10000;

    // 16 posts total length grouped by actual tube diameter
    const lenHeavy = 3 * cfg.lowLeftH + 2 * cfg.lowRightH + 2 * midRightH + longPostH;
    const lenMid = 2 * midLeftH + 4 * cfg.n3PostH;
    const lenTop = 2 * cfg.n4PostH;
    const totalPostLenCm = lenHeavy + lenMid + lenTop;
    const postCount = 16;

    // Sisal rope 6 mm wrapped along all 16 posts (+10% margin)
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
      yT4Bot,
      yT4Top,
      yT6Bot,
      yT6Top,
      midLeftH,
      midRightH,
      yN1Top: yT4Top,
      yN2Bot,
      yN2Top,
      yN3Bot,
      yN3Top,
      yRightBot: yN3Bot,
      yRightTop: yN3Top,
      longPostH,
      yN4Bot,
      yN4Top,
      yBedLBot: yN4Bot,
      yBedLTop: yN4Top,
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
        note: 'Se usa tu tabla más grande sin ningún corte. Las 4 patas despejan 10 cm para barrer/trapear y las 2 escuadras traseras fijan la torre a la pared.',
        cuts: [
          ['Base (Tabla T1 intacta)', '1', '65.0 × 45.0 cm'],
          ['Patas elevadoras', '4', 'Alto 10.0 cm'],
          ['Escuadras + chazos pared', '2', 'En L (borde trasero)']
        ]
      },
      F2: {
        title: 'F2 — Escalones Zig-Zag (Tablas T4 y T6 intactas)',
        sub: `T4 a ${M.yT4Top.toFixed(0)} cm · T6 a ${M.yT6Top.toFixed(0)} cm · Cero cortes rectos`,
        note: 'Al escalonar T4 (izquierda) y T6 rotada a 35 × 45 cm (derecha), los gatos suben con saltos suaves de 14 a 33 cm sin necesidad de escalera.',
        cuts: [
          ['Escalón N1 Izq. (Tabla T4)', '1', '45.0 × 40.0 cm'],
          ['Balcón N1.5 Der. (Tabla T6 rotada)', '1', '35.0 × 45.0 cm']
        ]
      },
      F3: {
        title: 'F3 — Refugio Bajo Acolchado (Sin madera extra)',
        sub: 'Espacio cubierto de 45 × 40 × 32 cm bajo T4',
        note: 'Aprovecha el hueco entre la base T1 y la tabla T4: basta con un cojín de espuma y tela tensada en los costados trasero e izquierdo para crear una cueva acogedora sin cortar madera.',
        cuts: [
          ['Cojín espuma fondo', '1', '40.0 × 36.0 × 2.5 cm'],
          ['Tela lateral / trasera (opcional)', '2', 'Tapizado tipo cortina']
        ]
      },
      F4: {
        title: 'F4 — Plataforma Central N2 (Tabla T2 intacta)',
        sub: `Altura ${M.yN2Top.toFixed(0)} cm · 64.5 × 41.4 cm + 2do anclaje a pared`,
        note: 'Tu tabla T2 calza casi exacto sobre la base T1 (64.5 vs 65 cm). Anclarla también atrás con 2 escuadras vuelve toda la torre completamente inamovible.',
        cuts: [
          ['Plataforma Central (Tabla T2)', '1', '64.5 × 41.4 cm'],
          ['Escuadras anclaje pared N2', '2', 'En L (borde trasero)']
        ]
      },
      F5: {
        title: 'F5 — Litera / Mirador N3 Izq. (Tabla T7 intacta)',
        sub: `Altura ${M.yN3Top.toFixed(0)} cm · 36.7 × 41.2 cm al nivel del domo`,
        note: 'Rotada a 36.7 × 41.2 cm deja espacio libre junto a los postes izquierdos para que un gato duerma al lado de quien esté en el domo acrílico.',
        cuts: [
          ['Litera N3 (Tabla T7 rotada)', '1', '36.7 × 41.2 cm'],
          ['Cojín espuma acolchado', '1', '22.0 × 36.0 × 2.0 cm']
        ]
      },
      F6: {
        title: 'F6 — Domo Acrílico (T3) + Trono Superior XL (T5)',
        sub: `Domo Ø 32 cm en T3 (50×45) · Trono T5 (45×40) a ${M.yN4Top.toFixed(0)} cm`,
        note: 'Tu tabla T3 (50 × 45 cm) tiene márgenes sobrados alrededor del calado Ø 32 cm y se apoya en 3 postes (incluyendo el rascador largo de 60.5 cm). T5 corona la torre como cama XL para 1–2 gatos.',
        cuts: [
          ['Tablero Domo (T3, calado Ø 32)', '1', '50.0 × 45.0 cm'],
          ['Domo acrílico transparente', '1', 'Ø 32 / 36.4 × 16 cm'],
          ['Trono Superior XL (Tabla T5)', '1', '45.0 × 40.0 cm'],
          ['Espuma acolchada Trono', '1', '42.0 × 37.0 × 2.5 cm']
        ]
      },
      F7: {
        title: 'F7 — Plan de Corte Exacto de Tus 6 Tubos',
        sub: `16 postes (${(M.totalPostLenCm / 100).toFixed(2)} m usados de 7.49 m disponibles)`,
        note: 'Cada nivel usa exactamente el mismo diámetro de tubo. Los más gruesos (Ø 9.0, pared 9 mm) van abajo y en la columna larga; los medianos (Ø 8.3) al centro y el de Ø 8.5 arriba (te sobran 71 cm intactos).',
        cuts: [
          ['Tubo 150.5 (Ø9.0/7.2)', '4', `2×46 + 32 + ${M.midRightH.toFixed(1)} cm`],
          ['Tubo 152.0 (Ø9.0/7.2)', '4', `${M.longPostH.toFixed(1)} + 2×32 + ${M.midRightH.toFixed(1)} cm`],
          ['Tubo 99.5 #1 (Ø8.3/7.0)', '2', `2 × ${M.midLeftH.toFixed(1)} cm (N1→N2)`],
          ['Tubo 99.5 #2 y #3 (Ø8.3)', '4', '4 × 34.5 cm (N2→N3)'],
          ['Tubo 148.0 (Ø8.5/7.5)', '2', '2 × 38.5 cm (N3→N4, sobra 71 cm)'],
          ['Tapones madera (3 Ø int)', '32', '16×Ø7.2 · 12×Ø7.0 · 4×Ø7.5']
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

/**
 * Declarative specifications, live metric calculations, and technical catalog data
 * for both 2-3 cat gym versions (V1: Clásico, V2: Domo Acrílico).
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
    f6Label: 'F6 Camas',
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
    f6Label: 'F6 Domo + Cama',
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
    domePlatX: 62, // 36..88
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
  }
};

export function computeMetrics(state) {
  const cfg = DESIGNS[state.version];
  const D = state.balconyDepth;
  const mdf = cfg.mdf;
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

  // Right upper module height (Bed R in V1, Acrylic Dome Platform in V2)
  const rightPostH = cfg.id === 'v2' ? cfg.domePostH : cfg.topPostH;
  const yRightBot = yN2Top + rightPostH;
  const yRightTop = yRightBot + mdf;

  // Hammock clear span between N1 left and right platforms
  const hammockSpan = cfg.width - cfg.platLeftW - cfg.platRightW;

  // Stairs geometry from front balcony up to front edge of N2
  const balconyFree = D - cfg.centralDepth;
  const stairRise = midH + mdf;
  const stairRun = balconyFree - 1.5;
  const stairLen = Math.hypot(stairRise, stairRun);
  const stairAngleDeg = (Math.atan2(stairRise, stairRun) * 180) / Math.PI;

  // Net MDF area (m²)
  let areasCm2;
  let totalPostLenCm;
  let postCount;

  if (cfg.id === 'v1') {
    areasCm2 = [
      cfg.width * D, // F1 base
      cfg.platLeftW * cfg.centralDepth, // F2 left
      cfg.platRightW * D, // F2 right balcony
      stairLen * 16 + 4 * (16 * 3), // F3 stairs + rungs
      cfg.width * cfg.centralDepth, // F4 central
      cfg.caveW * cfg.caveD + 2 * (cfg.caveD * cfg.caveH) + 2 * ((cfg.caveW - 2 * mdf) * cfg.caveH), // F5 cave
      cfg.bedLeftW * cfg.bedLeftD + 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH, // F6 left
      cfg.bedRightW * cfg.bedRightD + cfg.bedRightD * cfg.bedBorderH + (cfg.bedRightW - mdf) * cfg.bedBorderH // F6 right
    ];
    totalPostLenCm = 4 * lowH + 4 * midH + 2 * topH;
    postCount = 10;
  } else {
    const domeHoleArea = Math.PI * Math.pow(cfg.domeInnerDiam / 2, 2);
    areasCm2 = [
      cfg.width * D, // F1 base
      cfg.platLeftW * cfg.centralDepth, // F2 left
      cfg.platRightW * D, // F2 right balcony
      stairLen * 16 + 4 * (16 * 3), // F3 stairs + rungs
      cfg.width * cfg.centralDepth, // F4 central
      cfg.caveW * cfg.caveD + 2 * (cfg.caveD * cfg.caveH) + 2 * ((cfg.caveW - 2 * mdf) * cfg.caveH), // F5 cave
      cfg.domePlatW * cfg.domePlatD - domeHoleArea, // F6 acrylic dome board (net)
      cfg.bedLeftW * cfg.bedLeftD + 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH // F6 top bed
    ];
    totalPostLenCm = 4 * lowH + 4 * midH + 3 * cfg.domePostH + topH;
    postCount = 12;
  }

  const totalMdfM2 = areasCm2.reduce((a, b) => a + b, 0) / 10000;

  // Sisal rope 6 mm wrapped along all posts + 10% safety allowance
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

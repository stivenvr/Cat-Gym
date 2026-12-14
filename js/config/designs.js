/**
 * Declarative specifications, live metric calculations, and technical catalog data
 * for the 3 left-side / T1 stair proposals built on the reused-materials classic gym
 * (all 7 user boards + 5 pass-through tubes, internal wood plugs + L-brackets,
 * cave with Ø 14 cm circular porthole, and 2 upper beds T7 + T6):
 *  - p1: Rampa larga desde la puerta de la cueva (N2) hasta el piso delante de T1 (~59°)
 *  - p2: Rampa corta y suave de Base T1 → Plat. Izq. N1 (~53°, sale de tu tabla T3)
 *  - p3: Balcón espejado a la izquierda (N1 Izq → Puerta Cueva N2, ~57°, sale de tu tabla T3)
 * All linear units are in centimeters (cm).
 */

const SHARED_FRAME = {
  mdf: 1.5,
  legH: 10.0,
  width: 86.4,
  baseLeftW: 45.0,
  baseRightW: 41.4,
  baseRightD: 64.5,
  centralW: 90.0,
  centralDepth: 40.0,
  platLeftW: 22.0,
  platRightW: 22.0,
  lowPostH: 30.0,
  rightWholeTubeH: 99.5, // Tubo 99.5 cm ENTERO (0 cortes!)
  topPostH: 40.0,
  diamLeft: 9.0,         // Tubo 150.5 cm (int 7.2) -> 2 × Base->N2
  diamRight: 8.3,        // Tubos 99.5 cm (int 7.0) -> 1 entero + 1 Base->N2
  diamTop: 8.5,          // Tubo 148.0 cm (int 7.5) -> 1 × 40 cm sobre cueva
  caveW: 34.0,
  caveD: 32.0,
  caveH: 30.0,
  caveX: 18.0,
  caveZ: 20.0,
  bedLeftW: 41.2,        // T7 entera
  bedLeftD: 36.7,
  bedRightW: 35.0,       // T6 con 1 corte (35×35)
  bedRightD: 35.0,
  bedRightX: 73.0,
  bedRightZ: 17.5,
  bedBorderH: 8.0,
  axesX: [11.0, 75.4],
  axesZ: [10.0, 31.0]
};

export const DESIGNS = {
  p1: {
    ...SHARED_FRAME,
    id: 'p1',
    badge: 'P1',
    accentClass: '',
    stairMode: 'n2_to_floor',
    name: 'Gimnasio Felino 3D — P1 Rampa al Piso (59°)',
    shortName: 'P1 · Rampa al Piso',
    subtitle: 'Puerta cueva (N2) → Piso delante de T1 · 59° · 6 peldaños · Lado der. libre',
    summary:
      'Propuesta 1: Rampa larga directa desde la puerta de la cueva (N2) bajando hasta el piso unos 23 cm por delante de T1 (inclinación cómoda de ~59° con 6 peldaños). Despeja todo el lado derecho y achica la Plat. Der. N1 a 22×40 cm.',
    spots: ['Rampa directa a cueva', 'Hamaca 42 cm N1', 'Cueva ojo de buey Ø14', 'Camas T7 + T6'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Rampa Piso',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Camas T7+T6',
      F7: 'F7 5 Tubos'
    },
    stairReused: false, // ~93 cm -> MDF nuevo
    leftBalcony: false,
    rightBalcony: false
  },

  p2: {
    ...SHARED_FRAME,
    id: 'p2',
    badge: 'P2',
    accentClass: 'v2',
    stairMode: 't1_to_n1',
    name: 'Gimnasio Felino 3D — P2 Rampa T1 → N1 (53°)',
    shortName: 'P2 · T1 → N1 (53°)',
    subtitle: 'Base T1 → Plat. Izq. N1 · 53° (la más suave) · Rampa sale de T3 · Mínimo MDF nuevo',
    summary:
      'Propuesta 2 (la más compacta y económica): Escalera corta y súper suave (53°) desde la base T1 hasta la Plat. Izq. N1 — sale entera de tu tabla T3 junto con N1 izq. y los 4 peldaños. No sobresale de la base y de N1 el gato da un saltico fácil de 36.5 cm a la puerta de la cueva.',
    spots: ['Escalera suave 53°', 'Hamaca 42 cm N1', 'Cueva ojo de buey Ø14', 'Camas T7 + T6'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Rampa T1→N1',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Camas T7+T6',
      F7: 'F7 5 Tubos'
    },
    stairReused: true, // ~39.3 cm -> cabe en T3!
    leftBalcony: false,
    rightBalcony: false
  },

  p3: {
    ...SHARED_FRAME,
    id: 'p3',
    badge: 'P3',
    accentClass: 'v3',
    stairMode: 'balcony_left',
    name: 'Gimnasio Felino 3D — P3 Balcón Izquierdo (57°)',
    shortName: 'P3 · Balcón Izq.',
    subtitle: 'Balcón Izq. N1 → Puerta cueva (N2) · 57° · Rampa + Plat. Der. salen de T3',
    summary:
      'Propuesta 3: Espeja el balcón de N1 al lado izquierdo (22×65 cm) para subir desde N1 Izq. directo a la puerta de la cueva a 57° sin sobresalir de la base. Tu tabla T3 da la Plat. Der. N1 (22×40) + rampa + 4 peldaños, y todo el frente derecho queda libre.',
    spots: ['Balcón izq. + rampa 57°', 'Hamaca 42 cm N1', 'Cueva ojo de buey Ø14', 'Camas T7 + T6'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Balcón Izq.',
      F3: 'F3 Rampa N1→N2',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Camas T7+T6',
      F7: 'F7 5 Tubos'
    },
    stairReused: true, // ~43.4 cm -> cabe en T3!
    leftBalcony: true,
    rightBalcony: false
  },

  p4: {
    ...SHARED_FRAME,
    id: 'p4',
    badge: 'P4',
    accentClass: 'v4',
    stairMode: 'n2_to_t1',
    name: 'Gimnasio Felino 3D — P4 Directa T4 → T1 (71°)',
    shortName: 'P4 · Directa T4 → T1',
    subtitle: 'Borde de T4 (puerta cueva) → Base T1 · 71° · 71.9 cm · 5 peldaños · No sobresale',
    summary:
      'Propuesta 4: Escalera directa desde el borde frontal de T4 (frente a la puerta de la cueva) bajando directo sobre la base T1 sin sobresalir del mueble (65 cm de fondo total). Queda empinada (~71°, tipo rampa rascadora para trepar) y deja todo el lado derecho libre.',
    spots: ['Rampa directa T4→T1 (71°)', 'Hamaca 42 cm N1', 'Cueva ojo de buey Ø14', 'Camas T7 + T6'],
    dockLabels: {
      F1: 'F1 Base T1+T2',
      F2: 'F2 Nivel 1',
      F3: 'F3 Rampa T4→T1',
      F4: 'F4 Central T4+T5',
      F5: 'F5 Cueva',
      F6: 'F6 Camas T7+T6',
      F7: 'F7 5 Tubos'
    },
    stairReused: false, // 71.9 cm -> MDF nuevo
    leftBalcony: false,
    rightBalcony: false
  }
};

export function computeMetrics(state) {
  const cfg = DESIGNS[state.version] || DESIGNS.p1;
  const D = state.balconyDepth;
  const mdf = cfg.mdf;
  const lowH = cfg.lowPostH;
  const midH = state.midPostH;
  const topH = cfg.topPostH;

  const yBaseTop = cfg.legH + mdf;       // 11.5
  const yN1Bot = yBaseTop + lowH;        // 41.5
  const yN1Top = yN1Bot + mdf;           // 43.0
  const yN2Bot = yN1Top + midH;          // 78.0
  const yN2Top = yN2Bot + mdf;           // 79.5
  const baseToN2H = yN2Bot - yBaseTop;   // 66.5

  const yCaveTop = yN2Top + cfg.caveH + mdf; // 111.0
  const yBedLBot = yCaveTop + topH;          // 151.0
  const yBedLTop = yBedLBot + mdf;           // 152.5
  const totalH = yBedLTop + cfg.bedBorderH;  // 160.5

  const yRightBot = yBaseTop + cfg.rightWholeTubeH; // 111.0 (whole 99.5 cm tube!)
  const yRightTop = yRightBot + mdf;                // 112.5

  const hammockSpan = cfg.width - cfg.platLeftW - cfg.platRightW; // 42.4 cm
  const balconyFree = D - cfg.centralDepth; // 25 cm at D=65

  // Proposal-specific stair geometry
  let stairRise;
  let stairRun;
  let stairYBot;
  let stairYTop;
  let stairZTop = cfg.centralDepth; // 40.0
  let stairX;
  let stairRungs = 4;
  let totalDepthFootprint = D;

  if (cfg.stairMode === 'n2_to_floor') {
    stairYBot = 0;
    stairYTop = yN2Top;
    stairRise = stairYTop - stairYBot; // 79.5 cm
    stairRun = 48.0; // Z = 40 -> 88 (23 cm past T1 front edge at D=65)
    stairX = cfg.caveX; // 18.0 (aligned with cave arched door!)
    stairRungs = 6;
    totalDepthFootprint = Math.max(D, stairZTop + stairRun); // 88 cm
  } else if (cfg.stairMode === 't1_to_n1') {
    stairYBot = yBaseTop;
    stairYTop = yN1Top;
    stairRise = stairYTop - stairYBot; // 31.5 cm
    stairRun = balconyFree - 1.5;      // 23.5 cm at D=65
    stairX = cfg.axesX[0];             // 11.0 (centered on Plat. Izq. N1)
    stairRungs = 4;
  } else if (cfg.stairMode === 'n2_to_t1') {
    stairYBot = yBaseTop;              // 11.5 (lands directly on T1!)
    stairYTop = yN2Top;                // 79.5 (front edge of T4 by cave door!)
    stairRise = stairYTop - stairYBot; // 68.0 cm
    stairRun = balconyFree - 1.5;      // 23.5 cm at D=65 (Z = 40 -> 63.5)
    stairX = cfg.caveX;                // 18.0 (aligned with cave arched door!)
    stairRungs = 5;
  } else {
    // balcony_left: Balcón Izq N1 -> N2 front edge near cave door
    stairYBot = yN1Top;
    stairYTop = yN2Top;
    stairRise = stairYTop - stairYBot; // 36.5 cm
    stairRun = balconyFree - 1.5;      // 23.5 cm at D=65
    stairX = cfg.axesX[0];             // 11.0 (centered on Balcón Izq. N1)
    stairRungs = 4;
  }

  const stairLen = Math.hypot(stairRise, stairRun);
  const stairAngleDeg = (Math.atan2(stairRise, stairRun) * 180) / Math.PI;

  // New MDF needed (all 3 reuse 100% of user's 7 boards = 1.45 m²)
  const caveArea =
    cfg.caveW * cfg.caveD +
    2 * (cfg.caveD * cfg.caveH) +
    2 * ((cfg.caveW - 2 * mdf) * cfg.caveH);
  const leftBedBorders = 2 * (cfg.bedLeftD * cfg.bedBorderH) + (cfg.bedLeftW - 2 * mdf) * cfg.bedBorderH;
  const rightBedSideBorder = cfg.bedRightD * cfg.bedBorderH;

  let newN1BoardCm2;
  let newStairCm2 = 0;
  if (cfg.stairMode === 'n2_to_floor' || cfg.stairMode === 'n2_to_t1') {
    newN1BoardCm2 = cfg.platRightW * cfg.centralDepth; // 22×40 (shrunk!)
    newStairCm2 = stairLen * 16 + stairRungs * (16 * 3);
  } else if (cfg.stairMode === 't1_to_n1') {
    newN1BoardCm2 = cfg.platRightW * cfg.centralDepth; // 22×40 (shrunk! T3 makes left N1 + stairs)
  } else {
    newN1BoardCm2 = cfg.platLeftW * D; // 22×65 left balcony (T3 makes right N1 22×40 + stairs)
  }

  const newMdfM2 = (newN1BoardCm2 + newStairCm2 + caveArea + leftBedBorders + rightBedSideBorder) / 10000;
  const reusedMdfM2 = 1.45;

  // 5 pass-through tubes (4 cuts total, 10 plugs, 0 threaded studs)
  const len90 = 2 * baseToN2H;
  const len83 = cfg.rightWholeTubeH + baseToN2H;
  const len85 = topH;
  const totalPostLenCm = len90 + len83 + len85;
  const postCount = 5;
  const cutCount = 4;
  const pitch = 0.6;
  const ropeMeters =
    ((((len90 - 2 * mdf) / pitch) * Math.PI * (cfg.diamLeft + pitch) +
      ((len83 - 3 * mdf) / pitch) * Math.PI * (cfg.diamRight + pitch) +
      (len85 / pitch) * Math.PI * (cfg.diamTop + pitch)) /
      100) *
    1.1;

  return {
    cfg,
    D,
    totalDepthFootprint,
    yBaseTop,
    yN1Bot,
    yN1Top,
    yN2Bot,
    yN2Top,
    baseToN2H,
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
    stairYBot,
    stairYTop,
    stairZTop,
    stairX,
    stairRungs,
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
  const sLen = M.stairLen.toFixed(1);
  const sAng = M.stairAngleDeg.toFixed(0);
  const isP1 = cfg.id === 'p1';
  const isP2 = cfg.id === 'p2';
  const isP3 = cfg.id === 'p3';
  const isP4 = cfg.id === 'p4';

  return {
    F1: {
      title: 'F1 — Base Unida (Tus Tablas T1 + T2 sin huecos)',
      sub: `86.4 × ${D} cm (T1 45×65 + T2 41.4×64.5) · Patas 10 cm + anclaje`,
      note: 'T1 y T2 unidas por debajo con 3 listones de pino. Los 4 tubos principales nacen encima atornillados desde abajo a sus tapones.',
      cuts: [
        ['Base Izq. [TU TABLA T1]', '1', '45.0 × 65.0 cm'],
        ['Base Der. [TU TABLA T2]', '1', '41.4 × 64.5 cm'],
        ['Listones unión pino', '3', '26.0 × 5.0 × 2.0 cm'],
        ['Patas 10 cm + escuadras pared', '4 + 2', 'Alto 10 cm + L atrás']
      ]
    },
    F2: {
      title: isP3 ? 'F2 — Nivel 1: Balcón Izq. + Plat. Der. + Hamaca' : 'F2 — Nivel 1 Compacto + Hamaca XL',
      sub: isP3
        ? `Balcón Izq. [MDF NUEVO] 22×${D} · Plat. Der. [DE TU T3] 22×40 · Tacos internos + L`
        : 'Plat. Izq. [DE TU T3] 22×40 · Plat. Der. [MDF NUEVO] 22×40 (sin balcón largo)',
      note: isP3
        ? 'El balcón se espeja a la izquierda para arrancar la escalera hacia la puerta de la cueva, dejando el frente derecho libre. Ambas tablas llevan tacos internos de 7 cm + 3 escuadras L debajo.'
        : 'Como la escalera ya no va a la derecha, ambas plataformas de N1 miden solo 22×40 cm (ahorras MDF nuevo). Fijadas con tacos internos de 7 cm + 3 escuadras L debajo.',
      cuts: isP3
        ? [
            ['Balcón Izq. N1 [MDF NUEVO] (2 huecos)', '1', `22.0 × ${D}.0 cm`],
            ['Plat. Der. N1 [DE TU T3] (2 huecos)', '1', '22.0 × 40.0 cm'],
            ['Hamaca tela doble', '1', '50.0 × 38.0 cm']
          ]
        : [
            ['Plat. Izq. N1 [DE TU T3] (2 huecos)', '1', '22.0 × 40.0 cm'],
            ['Plat. Der. N1 [MDF NUEVO] (2 huecos)', '1', '22.0 × 40.0 cm'],
            ['Hamaca tela doble', '1', '50.0 × 38.0 cm']
          ]
    },
    F3: isP1
      ? {
          title: 'F3 — Rampa Larga al Piso (Puerta Cueva → Piso)',
          sub: `Sube ${M.stairRise.toFixed(1)} cm · Largo ${sLen} cm · ${sAng}° · 6 peldaños`,
          note: 'Alineada con el arco de la cueva. Apoya en el piso ~23 cm delante de T1 para lograr una pendiente cómoda de ~59° sin chocar con N1 ni T1. Por su largo (~93 cm) sale de MDF nuevo.',
          cuts: [
            ['Tabla rampa larga [MDF NUEVO]', '1', `${sLen} × 16.0 cm`],
            ['Peldaños antideslizantes [MDF NUEVO]', '6', '16.0 × 3.0 cm']
          ]
        }
      : isP2
        ? {
            title: 'F3 — Escalera Suave T1 → N1 Izq. [De tu Tabla T3]',
            sub: `Sube ${M.stairRise.toFixed(1)} cm · Largo ${sLen} cm · ${sAng}° (la más suave)`,
            note: 'Arranca en el frente de T1 y llega a Plat. Izq. N1 sin sobresalir de la base. Sale completa de tu tabla T3 (50×45) junto con N1 Izq. y los 4 peldaños.',
            cuts: [
              ['Tabla rampa [DE TU T3]', '1', `${sLen} × 16.0 cm`],
              ['Peldaños antideslizantes [DE TU T3]', '4', '16.0 × 3.0 cm']
            ]
          }
        : isP4
          ? {
              title: 'F3 — Rampa Directa T4 → T1 [MDF Nuevo]',
              sub: `Sube ${M.stairRise.toFixed(1)} cm · Largo ${sLen} cm · ${sAng}° · 5 peldaños`,
              note: 'Baja directo desde el borde frontal de T4 (puerta de la cueva) hasta la base T1 sin sobresalir del mueble. A ~71° funciona como rampa rascadora vertical (pasa 12.6 cm por delante de N1 Izq. sin chocar).',
              cuts: [
                ['Tabla rampa T4→T1 [MDF NUEVO]', '1', `${sLen} × 16.0 cm`],
                ['Peldaños antideslizantes [MDF NUEVO]', '5', '16.0 × 3.0 cm']
              ]
            }
          : {
              title: 'F3 — Escalera Balcón Izq. → Puerta Cueva [De tu T3]',
            sub: `Sube ${M.stairRise.toFixed(1)} cm · Largo ${sLen} cm · ${sAng}° · No sobresale`,
            note: 'Sube desde el balcón izquierdo de N1 hasta el borde de T4 frente a la cueva. Sale de tu tabla T3 (50×45) junto con Plat. Der. N1 (22×40) y los 4 peldaños.',
            cuts: [
              ['Tabla rampa [DE TU T3]', '1', `${sLen} × 16.0 cm`],
              ['Peldaños antideslizantes [DE TU T3]', '4', '16.0 × 3.0 cm']
            ]
          },
    F4: {
      title: 'F4 — Plataforma Central N2 (T4 + T5 · 1 hueco pasante)',
      sub: `90.0 × 40.0 cm · T5 lleva taco interno (Ø7.0×7 cm) + 3 escuadras L bajo el tubo entero`,
      note: 'T4 y T5 unidas por debajo con 2 listones de pino. El tubo trasero derecho (99.5 cm ENTERO) atraviesa T5 fijado con taco interno de 7 cm + escuadras L.',
      cuts: [
        ['Central Izq. [TU TABLA T4]', '1', '45.0 × 40.0 cm (0 huecos)'],
        ['Central Der. [TU TABLA T5]', '1', '45.0 × 40.0 cm (1 hueco Ø8.5)'],
        ['Listones unión pino', '2', '24.0 × 5.0 × 2.0 cm']
      ]
    },
    F5: {
      title: 'F5 — Cueva con Ojo de Buey Ø 14 cm [MDF Nuevo]',
      sub: `${cfg.caveW} × ${cfg.caveD} × ${cfg.caveH} cm · Arco 18×20 + ojo de buey lateral Ø 14 cm`,
      note: 'Ojo de buey circular de Ø 14 cm en la pared derecha mirando hacia la cama derecha. Interior 100% libre de tubos.',
      cuts: [
        ['Techo cueva [MDF NUEVO]', '1', `${cfg.caveW}.0 × ${cfg.caveD}.0 cm`],
        ['Lateral izq. + Lateral ojo de buey', '2', `${cfg.caveD}.0 × ${cfg.caveH}.0 cm`],
        ['Trasera + Frontal arco [MDF NUEVO]', '2', `${(cfg.caveW - 3).toFixed(1)} × ${cfg.caveH}.0 cm`],
        ['Listones pino esquinas', '4', '2.0 × 2.0 × 30.0 cm']
      ]
    },
    F6: {
      title: 'F6 — Camas Superiores (Tus Tablas T7 y T6)',
      sub: `Cama Izq. T7: 41.2×36.7 ("U") · Cama Der. T6: 35×35 ("L") sobre tubo 99.5 entero`,
      note: 'T7 (41.2×36.7) va entera arriba de la cueva. T6 (45×35) lleva 1 corte a 35×35 para la cama derecha (y el retazo 10×35 sirve para su borde trasero).',
      cuts: [
        ['Base Cama Izq. [TU TABLA T7]', '1', '41.2 × 36.7 cm (0 cortes)'],
        ['Base Cama Der. [DE TU T6]', '1', '35.0 × 35.0 cm (1 corte)'],
        ['Borde Tras. Der. [RETAZO T6]', '1', '33.5 × 8.0 cm'],
        ['Bordes restantes [MDF NUEVO]', '4', '36.7×8 (×2), 38.2×8, 35×8']
      ]
    },
    F7: {
      title: 'F7 — Solo 5 Tubos Pasantes (4 cortes · 0 espárragos)',
      sub: `${(M.totalPostLenCm / 100).toFixed(2)} m usados · 10 tapones + 5 tacos internos · Sobran 2 tubos`,
      note: 'El tubo 99.5 #1 va ENTERO desde la base hasta la cama derecha; los dos izquierdos y el frontal derecho suben en una pieza hasta N2. Sobran 2 tubos completos (152 y 99.5 cm).',
      cuts: [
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

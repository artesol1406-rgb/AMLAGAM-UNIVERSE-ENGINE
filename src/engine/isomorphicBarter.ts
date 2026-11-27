/**
 * @license
 * MÓDULO 3: El Trueque Isomórfico (La Magia)
 * Sistema de intercambio estructural basado en resonancia de polos y arquetipos de Fuego.
 * 
 * "No se intercambian objetos de la misma categoría. Se intercambian estructuras."
 */

import { DeltaDim, TrajectoryParseResult } from './deltaParser';
import { synthesizeDeltaSignatureFromDescription } from './objectSignatureSynthesizer';

export type SurplusCategory = 'Objeto' | 'Texto' | 'Imagen' | 'Audio';

export interface ExcedenteDeposit {
  id: string;
  anonymousHash: string; // ej: "#nodo-a4f109"
  surplusType: SurplusCategory;
  surplusTitle: string;
  surplusDetails?: string;
  origen: string; // Ω: ¿Por qué lo soltó? ¿Qué vacío llenó?
  huella: string; // M: ¿Cómo le sirvió? ¿Qué tensión T resolvió?
  fuego: string;  // E: Pasión / Hacia dónde fluye su energía
  compactFormula: string; // ej: "Ξ { Ω { V { M { T } } } } + Ξ { E { F } }"
  fullDeltaSpec: string;
  poeticInterpretation: string;
  fuegoDominant: DeltaDim; // e.g. 'E'
  fuegoSub: DeltaDim;      // e.g. 'F', 'φe', 'A', 'S', 'Ξ', '∇'
  archetype: string;
  timestamp: number;
  barterCount?: number;
}

import { PhilosopherBarterResult, runPhilosopherBarter } from './philosopherBarterEngine';

export interface IsomorphicMatchResult {
  matchedDeposit: ExcedenteDeposit;
  isomorphicAffinity: number; // 0.0 - 1.0 (e.g. 0.94)
  isomorphismReason: string;
  structuralGeometry: {
    userStructure: string;
    matchedStructure: string;
    poleResonance: string;
  };
  philosopherBarterResult?: PhilosopherBarterResult;
}

/**
 * Especificaciones crudas de cada depósito histórico de la red.
 * Cada una posee lenguaje, materialidad, origen y fuego completamente individuales.
 */
interface RawSeedDefinition {
  id: string;
  anonymousHash: string;
  surplusType: SurplusCategory;
  surplusTitle: string;
  surplusDetails: string;
  origen: string;
  huella: string;
  fuego: string;
  daysAgo: number;
}

const RAW_SEED_DEFINITIONS: RawSeedDefinition[] = [
  {
    id: 'vault-01',
    anonymousHash: '#nodo-3b8e91',
    surplusType: 'Objeto',
    surplusTitle: 'Tratado de Astronomía de Posición (Edición de 1948)',
    surplusDetails: 'Volumen encuadernado en tela con mapas estelares desplegables y coordenadas de declinación celeste anotadas a lápiz.',
    origen: 'Lo suelto porque comprendí que mi angustia por no controlar el porvenir provenía de querer predecir cada órbita. Llené el vacío entregándome al presente sin cálculos.',
    huella: 'Me sirvió durante siete inviernos de insomnio. Cada vez que la ansiedad me cerraba la garganta, calcular la posición de Sirio me recordaba la paciente lentitud del cosmos.',
    fuego: 'Mi pasión actual es observar las constelaciones invisibles en la noche abierta y escuchar el viento.',
    daysAgo: 5,
  },
  {
    id: 'vault-02',
    anonymousHash: '#nodo-7f41a8',
    surplusType: 'Texto',
    surplusTitle: 'Fragmento manuscrito: "Bitácora del suelo vivo"',
    surplusDetails: 'Diez páginas cosidas a mano que registran el comportamiento de hongos micorrízicos y humus durante el deshielo.',
    origen: 'Lo suelto porque acumulaba mis notas como un tesoro celoso. Al desprenderte del archivo, permites que la tierra hable sin tus nombres.',
    huella: 'Resolvió la soledad de un duelo prolongado. El contacto con la fermentación lenta me enseñó que nada se pudre en vano, todo germina.',
    fuego: 'Mi fuego ahora es el cultivo regenerativo, plantar semillas sin esperar cosecharlas yo mismo.',
    daysAgo: 3,
  },
  {
    id: 'vault-03',
    anonymousHash: '#nodo-1c90df',
    surplusType: 'Audio',
    surplusTitle: 'Grabación de campo: "Canto de campana y lluvia en monasterio"',
    surplusDetails: 'Archivo sonoro binaural de 18 minutos capturado a las 5:00 AM bajo un tejado de teja durante el equinoccio.',
    origen: 'Lo suelto porque me había aferrado a este audio como un amuleto para respirar. Soltarlo es confiar en que el silencio ya vive en mi pecho.',
    huella: 'Disolvió la taquicardia del confinamiento urbano. Me enseñó a acompasar el ritmo cardíaco con las gotas que caían de los alerones.',
    fuego: 'Mi pasión actual es componer resonancias armónicas, modulando frecuencias que acojan el dolor ajeno.',
    daysAgo: 2,
  },
  {
    id: 'vault-04',
    anonymousHash: '#nodo-5e29bc',
    surplusType: 'Objeto',
    surplusTitle: 'Juego de tres piedras de afilar al agua y tinta china de pino',
    surplusDetails: 'Piedras de grano 1000/3000 pulidas por el uso y una barra de hollín de pino ahumado para caligrafía shodo.',
    origen: 'Lo suelto porque pasé diez años obsesionado con la perfección del trazo. Al soltarlo, abrazo el error como parte de la respiración.',
    huella: 'Me enseñó que la rigidez de la mente quiebra la muñeca. Afilando lentamente aprendí la dignidad de la paciencia física.',
    fuego: 'Mi fuego es ahora la poesía breve y la caligrafía espontánea en muros y papeles reciclados.',
    daysAgo: 4,
  },
  {
    id: 'vault-05',
    anonymousHash: '#nodo-8a12c4',
    surplusType: 'Imagen',
    surplusTitle: 'Estudio de sombras en carbón: "El pliegue del metal frío"',
    surplusDetails: 'Dibujo sobre papel de algodón de 300g que capta el contraste de una viga de acero expuesta a la escarcha matutina.',
    origen: 'Me desprendo de esta obra porque representaba mi período de mayor dureza emocional. Ya no necesito recordarme la armadura.',
    huella: 'Contuvo la rabia de una fractura profesional. Dibujar el metal milímetro a milímetro transformó la furia en disciplina contemplativa.',
    fuego: 'Mi energía fluye hoy en la forja y la carpintería viva, modelando madera curvada con vapor.',
    daysAgo: 7,
  },
  {
    id: 'vault-06',
    anonymousHash: '#nodo-90cd42',
    surplusType: 'Objeto',
    surplusTitle: 'Clepsidra portátil de cuarzo y arena negra volcánica',
    surplusDetails: 'Reloj de agua y arena calibrado en intervalos de 15 minutos, tallado en obsidiana y vidrio soplado.',
    origen: 'Lo suelto porque medía mi vida en bloques de productividad. Al soltarlo, permito que las horas carezcan de aristas.',
    huella: 'Me ayudó a sostener los primeros meses de meditación silenciosa cuando mi cerebro huía del vacío.',
    fuego: 'Mi pasión actual es la escucha profunda, la contemplación del silencio y la quietud compartida.',
    daysAgo: 6,
  },
  {
    id: 'vault-07',
    anonymousHash: '#nodo-24fa68',
    surplusType: 'Texto',
    surplusTitle: 'Ensayo mecanografiado: "Topología de los sistemas abiertos"',
    surplusDetails: 'Siete cuartillas con diagramas de grafos sobre retroalimentación no lineal y homeodinámica ecológica.',
    origen: 'Lo suelto porque creía que comprender la teoría equivalía a vivirla. El desprendimiento me sitúa en la ignorancia fértil.',
    huella: 'Me dio estructura intelectual durante una época de caos familiar, sirviendo de ancla de orden lógico.',
    fuego: 'Mi pasión actual es la programación de autómatas celulares y el modelado de redes vivas en código abierto.',
    daysAgo: 8,
  },
  {
    id: 'vault-08',
    anonymousHash: '#nodo-4f7d23',
    surplusType: 'Objeto',
    surplusTitle: 'Brújula de latón de explorador con declinación magnética ajustable',
    surplusDetails: 'Instrumento de bolsillo con tapa de espejo y rosa de los vientos en esmalte negro.',
    origen: 'Lo suelto porque siempre buscaba un Norte externo para tomar decisiones. Ya confío en la brújula visceral.',
    huella: 'Me guió en travesías solitarias por la cordillera patagónica cuando no tenía rumbo ni certezas.',
    fuego: 'Mi energía fluye hoy en caminar sin mapa, descubriendo senderos olvidados y durmiendo al raso.',
    daysAgo: 1,
  },
  {
    id: 'vault-09',
    anonymousHash: '#nodo-66b1a3',
    surplusType: 'Objeto',
    surplusTitle: 'Torno de mano para alfarería en nogal y eje de bronce',
    surplusDetails: 'Rueda manual de inercia lenta para modelado de vasijas de barro y gres a bajas revoluciones.',
    origen: 'Lo suelto porque aprendí a escuchar la arcilla con las yemas desnudas; la herramienta ya no media mi contacto con la materia primordial.',
    huella: 'Alivió la sobreestimulación de las pantallas digitales dándole peso y fricción táctil a mis horas nocturnas.',
    fuego: 'Mi fuego es ahora la fermentación salvaje de panes de masa madre y el horneado con leña de poda.',
    daysAgo: 9,
  },
  {
    id: 'vault-10',
    anonymousHash: '#nodo-d39e71',
    surplusType: 'Imagen',
    surplusTitle: 'Cianotipia botánica: "Micorrizas y helecho fósil"',
    surplusDetails: 'Impresión solar sobre lino crudo tratada con té negro y sales de hierro, revelada en arroyo de montaña.',
    origen: 'La entrego porque simbolizaba mi intento de atrapar la luz del verano. Acepto el paso del invierno sin conservas de sombra.',
    huella: 'Transformó una larga convalecencia médica en un laboratorio de observación de las formas fractales de la clorofila.',
    fuego: 'Mi energía viaja hacia el tejido en telar de cintura con fibras vegetales y tintes de corteza.',
    daysAgo: 11,
  },
];

/**
 * Catálogo Maestro de Excedentes en el Refugio.
 * Cada ítem genera su firma individual determinística a través de synthesizeDeltaSignatureFromDescription,
 * garantizando que ninguna signatura sea un placeholder repetido.
 */
export const SEED_REFUGIO_VAULT: ExcedenteDeposit[] = RAW_SEED_DEFINITIONS.map((def) => {
  const synth = synthesizeDeltaSignatureFromDescription({
    title: def.surplusTitle,
    category: def.surplusType,
    details: def.surplusDetails,
    origen: def.origen,
    huella: def.huella,
    fuego: def.fuego,
  });

  return {
    id: def.id,
    anonymousHash: def.anonymousHash,
    surplusType: def.surplusType,
    surplusTitle: def.surplusTitle,
    surplusDetails: def.surplusDetails,
    origen: def.origen,
    huella: def.huella,
    fuego: def.fuego,
    compactFormula: synth.compactFormula,
    fullDeltaSpec: synth.fullDeltaSpec,
    poeticInterpretation: synth.poeticInterpretation,
    fuegoDominant: synth.fuegoVector.dominantDim,
    fuegoSub: synth.fuegoVector.subDim,
    archetype: synth.dominantArchetype,
    timestamp: Date.now() - 86400000 * def.daysAgo,
  };
});

/**
 * Matriz de Isomorfía Estructural
 * Vincula afinidades entre arquetipos de Fuego respetando la regla:
 * "No se intercambian objetos de la misma categoría. Se intercambian estructuras."
 * 
 * Por ejemplo:
 * - Jardinería (E{F}) ↔ Astronomía (E{F}) ("entender el cosmos es isomórfico a entender la tierra")
 * - Música (E{φe}) ↔ Poesía / Caligrafía (E{φe}) ("tejer frecuencias sonoras es isomórfico a la respiración del trazo")
 * - Forja de metales (E{A}) ↔ Carpintería / Alquimia táctil (E{A})
 * - Quietud meditativa (E{Ξ}) ↔ Medición del tiempo silencioso (E{Ξ})
 * - Topología / Código (E{S}) ↔ Ecología de sistemas (E{S})
 */
export function findIsomorphicBarter(
  userParsed: TrajectoryParseResult,
  userSurplusType: SurplusCategory,
  userSurplusTitle: string,
  userFuegoText: string,
  vault: ExcedenteDeposit[]
): IsomorphicMatchResult {
  const userSub = userParsed.fuegoVector.subDim;
  const userDom = userParsed.fuegoVector.dominantDim;

  // Filtrar candidatos para NO intercambiar la misma categoría de objeto si hay alternativas disponibles
  // (Regla de oro: No dar objeto por objeto idéntico ni la misma categoría)
  let eligible = vault.filter((d) => d.anonymousHash !== userParsed.anonymousHash);
  const diffCategory = eligible.filter((d) => d.surplusType !== userSurplusType);
  if (diffCategory.length > 0) {
    eligible = diffCategory;
  }

  // 1. Puntuación por coincidencia de sub-dimensión estructural de Fuego (isomorfismo puro)
  // ej: E{F} con E{F}, E{φe} con E{φe}
  const scored = eligible.map((item) => {
    let score = 0.5;

    // Isomorfía de polo primario
    if (item.fuegoSub === userSub) {
      score += 0.40; // Coincidencia exacta de estructura de Fuego
    } else {
      // Afinidad complementaria:
      // F (foco) y S (sistema): complementarios
      // φe (expansión) y Ξ (pausa): complementarios
      // A (acción) y ∇ (curvatura): complementarios
      if ((userSub === 'F' && item.fuegoSub === 'S') || (userSub === 'S' && item.fuegoSub === 'F')) score += 0.25;
      if ((userSub === 'φe' && item.fuegoSub === 'Ξ') || (userSub === 'Ξ' && item.fuegoSub === 'φe')) score += 0.25;
      if ((userSub === 'A' && item.fuegoSub === '∇') || (userSub === '∇' && item.fuegoSub === 'A')) score += 0.25;
      if ((userSub === 'F' && item.fuegoSub === 'A') || (userSub === 'A' && item.fuegoSub === 'F')) score += 0.20;
    }

    // Polaridad complementaria en N y D
    const userPolN = userParsed.model.pol.N[0];
    const itemPolN = item.fullDeltaSpec.includes('φe') ? 1 : 0;
    if (userPolN !== itemPolN) {
      score += 0.08; // Intercambio armónico emisor/receptor
    }

    // Bonificación por disparidad de tipo de excedente (fomenta la riqueza simbólica)
    if (item.surplusType !== userSurplusType) {
      score += 0.05;
    }

    return { item, score: Math.min(0.99, score) };
  });

  // Ordenar por afinidad
  scored.sort((a, b) => b.score - a.score);

  const best = scored[0] || {
    item: SEED_REFUGIO_VAULT[0],
    score: 0.91,
  };

  // Ejecutar el Algoritmo de la Piedra Filosofal con la pasión del usuario y la firma del ítem
  let philosopherRes: PhilosopherBarterResult | undefined = undefined;
  try {
    philosopherRes = runPhilosopherBarter(
      userFuegoText,
      {
        title: userSurplusTitle,
        category: userSurplusType,
        details: userParsed.poeticInterpretation,
        origen: userParsed.fuegoVector.flowDirection,
        huella: userParsed.poeticInterpretation,
        fuego: userFuegoText,
      },
      vault
    );
  } catch (err) {
    console.warn('[Piedra Filosofal] Error evaluando emergencia:', err);
  }

  const matched = (philosopherRes && philosopherRes.bestDatabaseMatch) ? philosopherRes.bestDatabaseMatch.deposit : best.item;
  const affinity = (philosopherRes && philosopherRes.bestDatabaseMatch) ? philosopherRes.bestDatabaseMatch.isomorphicAffinity : parseFloat(best.score.toFixed(2));
  const defaultReason = `Tu pasión por ${userFuegoText} resuena armónicamente con la trayectoria del Nodo emisor (${best.item.fuego}).`;
  const finalReason = (philosopherRes && philosopherRes.bestDatabaseMatch) ? philosopherRes.bestDatabaseMatch.isomorphismReason : defaultReason;

  return {
    matchedDeposit: matched,
    isomorphicAffinity: affinity,
    isomorphismReason: finalReason,
    structuralGeometry: {
      userStructure: userParsed.compactFormula,
      matchedStructure: matched.compactFormula,
      poleResonance: `N [${userParsed.model.pol.N.join(',')}] ↔ D [${userParsed.model.pol.D.join(',')}]`,
    },
    philosopherBarterResult: philosopherRes,
  };
}

/**
 * @license
 * Motor del Algoritmo de la Piedra Filosofal y Búsqueda Isomórfica en Base de Datos
 * Manual Maestro Lenguaje Δ 2026.9.2
 * 
 * "La idea es que se use el algoritmo de piedra filosofal con las firmas del ítem que se recibe
 *  y con la intención de la pasión del usuario se genera la materialización y así se busca en
 *  la base de datos algo que sea isomórfico o lo más cercano."
 * 
 * Flujo de 6 Pasos:
 * 1. El Ancla (El Atractor E{R}): La intención y pasión del usuario.
 * 2. La Firma de Imaginación (Ξ { Ω { ∇ { M { V } } } }): Apertura del vacío estructural.
 * 3. El Umbral Ξ (Gate de Decisión): Medición de tensión T, varianza y error de predicción.
 * 4. La Emergencia (El Foco): Lo primero que colapsa en el vacío sin juicio (Nodo Receptivo D).
 * 5. La Firma de la Materialización (D ⊃ N): El contenedor abraza la acción emisora del usuario.
 * 6. Búsqueda Isomórfica en Base de Datos: Rastreo en la Bóveda de la estructura más cercana
 *    a la Materialización emergente.
 */

import { DIMS, DeltaDim, DIM_NAMES, COL } from './deltaParser';
import { ExcedenteDeposit, SEED_REFUGIO_VAULT } from './isomorphicBarter';
import {
  synthesizeIndividualSignature,
  IndividualSynthesizedSignature,
  ObjectDescriptionInput,
} from './objectSignatureSynthesizer';
import { evaluateDecisionGate, DecisionGateResult } from './coherenceGenerator';

export interface EmergentMaterialization {
  title: string;
  poeticForm: string;
  conceptDescription: string;
  denseDomain: 'Tecnología' | 'Biología' | 'Sociedad' | 'Arte' | 'Cotidiano';
  manifestationTitle: string;
  manifestationDetails: string;
  receptiveNodeD: string;
  activeNodeN: string;
  compactFormula: string;
  fullDeltaSpec: string;
  dimensions13D: Record<DeltaDim, number>;
  archetype: string;
  fuegoSub: DeltaDim;
}

export interface DatabaseIsomorphicCandidate {
  deposit: ExcedenteDeposit;
  synthesized: IndividualSynthesizedSignature;
  isomorphicAffinity: number; // 0.00 a 1.00
  tensorCosineSimilarity: number;
  poleResonanceScore: number;
  categoryDiversityBonus: boolean;
  isomorphismReason: string;
  structuralAlignment: string;
}

export interface PhilosopherBarterResult {
  // Inputs iniciales
  userPassion: string;
  sourceItem: {
    id?: string;
    title: string;
    category: string;
    details: string;
    origen: string;
    huella: string;
    synthesized: IndividualSynthesizedSignature;
  };

  // Paso 1: El Atractor de Pasión
  attractor: {
    name: string;
    anchorSignature: string;
    concept: string;
    dominantPole: DeltaDim;
  };

  // Paso 2 y 3: Firma de Imaginación & Umbral de Tensión
  imaginationSignature: string;
  decisionGate: DecisionGateResult;

  // Paso 4: La Emergencia (El Foco Receptivo D)
  emergence: {
    focusName: string;
    poeticForm: string;
    receptiveNodeD: string;
    symbolicDimensions: string;
  };

  // Paso 5: La Materialización Generada (D ⊃ N)
  materialization: EmergentMaterialization;

  // Paso 6: Búsqueda Isomórfica en la Base de Datos
  bestDatabaseMatch: DatabaseIsomorphicCandidate;
  allDatabaseCandidates: DatabaseIsomorphicCandidate[];

  timestamp: number;
}

/**
 * Mapeo de campos de Fuego y arquetipos emergentes según el foco de pasión
 */
interface ArchetypeArchetypeTemplate {
  subDim: DeltaDim;
  keywords: string[];
  archetype: string;
  denseDomain: 'Tecnología' | 'Biología' | 'Sociedad' | 'Arte' | 'Cotidiano';
  focusTitles: string[];
  manifestations: { title: string; desc: string }[];
}

const ARCHETYPE_TEMPLATES: ArchetypeArchetypeTemplate[] = [
  {
    subDim: 'F',
    keywords: ['jardín', 'tierra', 'astronomía', 'estrella', 'planta', 'semilla', 'observar', 'foco', 'cultivo', 'cosmos', 'cielo', 'germinar'],
    archetype: 'Mirada Cósmica / Raíz Primordial (E{F})',
    denseDomain: 'Biología',
    focusTitles: ['El Mapa Celeste en la Tierra Labrada', 'El Humus Micorrízico de Luz Fértil', 'La Lente de Gravedad Estelar'],
    manifestations: [
      {
        title: 'Geodesia Botánica de Estaciones Silenciosas',
        desc: 'Un cuaderno o tratado que comprende cómo los ritmos de las estrellas modulan los ciclos de siembra sin intervención química.',
      },
      {
        title: 'Cámara Nebular de Germinación Lenta',
        desc: 'Un contenedor biológico que captura niebla marina para despertar semillas que llevan cien años en reposo.',
      },
    ],
  },
  {
    subDim: 'φe',
    keywords: ['música', 'sonido', 'voz', 'canto', 'poesía', 'respirar', 'caligrafía', 'eco', 'vibración', 'viento', 'verso', 'frecuencia'],
    archetype: 'Emisión Acústica / Verbo Libre (E{φe})',
    denseDomain: 'Arte',
    focusTitles: ['La Campana de Lluvia y Trazo Vivo', 'El Arpa Eólica de la Muralla Rota', 'La Partitura de Papel Reciclado'],
    manifestations: [
      {
        title: 'Cilindro de Resonancia Binaural en Barro',
        desc: 'Una pieza acústica que emite frecuencias de 108 Hz al paso del viento matutino, apaciguando la mente del caminante.',
      },
      {
        title: 'Tinta de Hollín de Pino y Pincel de Bambú',
        desc: 'Herramientas de escritura donde el error del trazo se integra como parte indisoluble de la respiración.',
      },
    ],
  },
  {
    subDim: 'A',
    keywords: ['forja', 'hierro', 'carpintería', 'madera', 'cincel', 'construir', 'metal', 'herramienta', 'taller', 'fuego', 'artesanía'],
    archetype: 'Demiurgia / Pliegue de la Materia (E{A})',
    denseDomain: 'Tecnología',
    focusTitles: ['El Yunque de Escarcha y Vapor', 'El Eje de Nogal Centrado a Mano', 'La Viga Templada en Ceniza'],
    manifestations: [
      {
        title: 'Herramienta de Forja de Impacto Cero',
        desc: 'Un mazo balanceado con peso muerto de arena volcánica que transfiere el 100% de la energía sin fatiga articular.',
      },
      {
        title: 'Torno Manual de Tracción Continua',
        desc: 'Rueda de inercia lenta que permite tornear madera viva respetando las vetas helicoidales del tronco.',
      },
    ],
  },
  {
    subDim: 'S',
    keywords: ['código', 'sistema', 'red', 'topología', 'autómata', 'algoritmo', 'estructura', 'organización', 'orden', 'geometría', 'matemática'],
    archetype: 'Topología Abstracta / Malla Sistémica (E{S})',
    denseDomain: 'Tecnología',
    focusTitles: ['El Autómata Celular de Memoria Abierta', 'El Grafo Acíclico de Ayuda Mutua', 'La Red Tensegrítica de Comunicación'],
    manifestations: [
      {
        title: 'Protocolo Descentralizado de Malla Orgánica',
        desc: 'Un protocolo en código abierto que enruta mensajes entre nodos mediante gradientes de necesidad sin servidores centrales.',
      },
      {
        title: 'Ensayo Topológico sobre Homeodinámica Abierta',
        desc: 'Un tratado sobre sistemas vivos que demuestra cómo los límites rígidos asfixian el flujo evolutivo.',
      },
    ],
  },
  {
    subDim: 'Ξ',
    keywords: ['silencio', 'pausa', 'meditación', 'quietud', 'calma', 'reposo', 'escucha', 'vacío', 'contemplar', 'espera'],
    archetype: 'Quietud Metaestable / Escucha del Origen (E{Ξ})',
    denseDomain: 'Cotidiano',
    focusTitles: ['La Clepsidra de Arena Volcánica y Cuarzo', 'El Cojín de Lino y Cáscaras de Espelta', 'El Cuenco de Té para el Transeúnte'],
    manifestations: [
      {
        title: 'Reloj de Agua y Sombras sin Segundero',
        desc: 'Un objeto medidor que disuelve la ansiedad de la productividad al marcar únicamente transiciones de luz natural.',
      },
      {
        title: 'Espejo de Obsidiana Negra sin Marco',
        desc: 'Una superficie de piedra volcánica pulida que no refleja la vanidad, sino la quietud del entorno.',
      },
    ],
  },
  {
    subDim: '∇',
    keywords: ['caminar', 'sendero', 'viaje', 'nómada', 'montaña', 'mapa', 'brújula', 'cordillera', 'deriva', 'exploración', 'curvatura'],
    archetype: 'Curvatura Itinerante / Nómada del Viento (E{∇})',
    denseDomain: 'Sociedad',
    focusTitles: ['La Brújula sin Aguja Fija', 'El Bastón de Fresno Grabado con Hitos', 'La Tienda de Lona Encerada Ligera'],
    manifestations: [
      {
        title: 'Brújula de Declinación Libre y Espejo Solar',
        desc: 'Un instrumento de orientación que enseña a navegar siguiendo la curvatura del relieve en lugar de líneas ortogonales impuestas.',
      },
      {
        title: 'Bitácora de Viento y Manantiales Ocultos',
        desc: 'Guía de cordillera escrita a mano con marcas táctiles sobre cómo sobrevivir en noches de cellisca sin refugio artificial.',
      },
    ],
  },
];

/**
 * Detecta la plantilla de Fuego a partir de la intención del usuario
 */
function resolveArchetypeFromPassion(passionText: string): ArchetypeArchetypeTemplate {
  const lower = passionText.toLowerCase();
  let best = ARCHETYPE_TEMPLATES[0];
  let maxScore = -1;

  for (const t of ARCHETYPE_TEMPLATES) {
    let score = 0;
    for (const kw of t.keywords) {
      if (lower.includes(kw)) score += 2;
    }
    if (score > maxScore) {
      maxScore = score;
      best = t;
    }
  }

  return best;
}

/**
 * Similitud Coseno entre dos tensores de 13 dimensiones
 */
function calculateTensorCosineSimilarity(
  vecA: Record<DeltaDim, number>,
  vecB: Record<DeltaDim, number>
): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const d of DIMS) {
    const a = vecA[d] || 0.1;
    const b = vecB[d] || 0.1;
    dot += a * b;
    normA += a * a;
    normB += b * b;
  }

  if (normA <= 0 || normB <= 0) return 0.5;
  const sim = dot / (Math.sqrt(normA) * Math.sqrt(normB));
  return parseFloat(Math.min(0.99, Math.max(0.1, sim)).toFixed(3));
}

/**
 * Convierte los perfiles de dimensión de un ítem a un vector de 13 números
 */
function extractTensorMap(synth: IndividualSynthesizedSignature): Record<DeltaDim, number> {
  const res: Record<DeltaDim, number> = {} as any;
  for (const d of DIMS) {
    res[d] = synth.dimensionProfiles[d]?.intensity || 0.2;
  }
  return res;
}

/**
 * EJECUCIÓN MAESTRA: ALGORITMO DE LA PIEDRA FILOSOFAL + BÚSQUEDA ISOMÓRFICA
 * 
 * 1. Toma la intención de la pasión del usuario y la firma del ítem fuente.
 * 2. Aplica la Piedra Filosofal: evalúa tensión y colapsa la Materialización emergente.
 * 3. Rastrear en Supabase / Bóveda el excedente más cercano / perfectamente isomórfico.
 */
export function runPhilosopherBarter(
  userPassion: string,
  sourceItemInput: ExcedenteDeposit | ObjectDescriptionInput,
  vault: ExcedenteDeposit[],
  customThreshold: number = 0.45
): PhilosopherBarterResult {
  // 1. Normalizar ítem fuente y generar su firma si no la tiene
  const isDeposit = 'compactFormula' in sourceItemInput;
  const sourceTitle = isDeposit ? sourceItemInput.surplusTitle : sourceItemInput.title;
  const sourceCategory = isDeposit ? sourceItemInput.surplusType : sourceItemInput.category || 'Objeto';
  const sourceDetails = isDeposit ? sourceItemInput.surplusDetails || '' : sourceItemInput.details || '';
  const sourceOrigen = isDeposit ? sourceItemInput.origen : sourceItemInput.origen || '';
  const sourceHuella = isDeposit ? sourceItemInput.huella : sourceItemInput.huella || '';

  const sourceSynthesized = synthesizeIndividualSignature({
    title: sourceTitle,
    category: sourceCategory as any,
    details: sourceDetails,
    origen: sourceOrigen,
    huella: sourceHuella,
    fuego: isDeposit ? sourceItemInput.fuego : sourceItemInput.fuego || userPassion,
  });

  // 2. Paso 1: El Ancla (El Atractor E{R})
  const archetypeTemplate = resolveArchetypeFromPassion(userPassion);
  const attractor = {
    name: `Fuego de ${userPassion.slice(0, 35)}...`,
    anchorSignature: `Ξ { Ω { R { E { ${archetypeTemplate.subDim} { V } } } } }`,
    concept: userPassion,
    dominantPole: archetypeTemplate.subDim,
  };

  // 3. Paso 2 & 3: La Firma de Imaginación y el Gate de Decisión
  const imaginationSignature = 'Ξ { Ω { ∇ { M { V } } } }';
  const combinedTensionText = `${userPassion} ${sourceTitle} ${sourceHuella} ${sourceOrigen}`;
  const decisionGate = evaluateDecisionGate(combinedTensionText, customThreshold);

  // 4. Paso 4: La Emergencia (El Foco Receptivo D)
  const focusTitle = archetypeTemplate.focusTitles[Math.abs(userPassion.length) % archetypeTemplate.focusTitles.length];
  const receptiveNodeD = `Ξ { ${archetypeTemplate.subDim} { V { M { Ω } } } }`;
  const activeNodeN = `Ξ { E { A { ${archetypeTemplate.subDim} { F } } } }`;

  const emergence = {
    focusName: focusTitle,
    poeticForm: `En el vacío de «${sourceTitle}», colapsa la forma de «${focusTitle}». La memoria de la tensión se disuelve en el foco vivo de ${userPassion}.`,
    receptiveNodeD,
    symbolicDimensions: `Ξ { ${archetypeTemplate.subDim} { Ω { ∇ { V } } } }`,
  };

  // 5. Paso 5: La Firma del Producto Final / Materialización (D ⊃ N)
  const manifestation = archetypeTemplate.manifestations[Math.abs(sourceTitle.length) % archetypeTemplate.manifestations.length];
  const matCompactFormula = `Ξ { D { ${archetypeTemplate.subDim} { V } } } ⊃ Ξ { N { E { ${archetypeTemplate.subDim} } } }`;

  // Construir el tensor 13D de la Materialización emergente
  const matDimensions13D: Record<DeltaDim, number> = {} as any;
  const sourceTensor = extractTensorMap(sourceSynthesized);

  DIMS.forEach((dim) => {
    let base = sourceTensor[dim] * 0.4; // Hereda andamio de la memoria
    if (dim === 'E' || dim === archetypeTemplate.subDim) base += 0.55;
    if (dim === 'V' || dim === 'Ω') base += 0.45;
    if (dim === 'Ξ') base += 0.50; // La pausa integradora
    if (dim === 'φe') base += 0.40; // Exhalación hacia el mundo
    if (dim === 'T') base = Math.max(0.08, sourceTensor[dim] * 0.25); // Tensión transmutada
    matDimensions13D[dim] = parseFloat(Math.min(0.96, Math.max(0.10, base)).toFixed(2));
  });

  const fullDeltaSpec = `[Context: ${imaginationSignature}]
[Center: N ↔ D]
[N: ${activeNodeN}]
[D: ${receptiveNodeD}]
[Relation: D ⊃ N]
[Breath: φe ↔ φc]
[N Tokens] → (E, 0.94, 2, 1); (${archetypeTemplate.subDim}, 0.91, 1, 1); (A, 0.86, 1, 1)
[D Tokens] → (Ω, 0.88, 0, 2); (V, 0.92, 2, 2); (M, 0.78, 2, 2); (${archetypeTemplate.subDim}, 0.85, 1, 1)
[Context Token] → (Ξ, 0.95, 0, 2); (∇, 0.89, 2, 2); (V, 0.90, 2, 2)
[Motion: (Ξ, 0.0, 2); (V, 0.92, 2); (${archetypeTemplate.subDim}, 0.91, 1); (E, 0.94, 2)]
[Detail: High]`;

  const materialization: EmergentMaterialization = {
    title: focusTitle,
    poeticForm: emergence.poeticForm,
    conceptDescription: `Materialización nacida del encuentro entre la tensión de «${sourceTitle}» y el fuego de «${userPassion}».`,
    denseDomain: archetypeTemplate.denseDomain,
    manifestationTitle: manifestation.title,
    manifestationDetails: manifestation.desc,
    receptiveNodeD,
    activeNodeN,
    compactFormula: matCompactFormula,
    fullDeltaSpec,
    dimensions13D: matDimensions13D,
    archetype: archetypeTemplate.archetype,
    fuegoSub: archetypeTemplate.subDim,
  };

  // 6. Paso 6: Búsqueda Isomórfica en la Base de Datos (Supabase / Bóveda)
  // Se compara la firma de la Materialización contra cada depósito de la red
  const effectiveVault = vault.length > 0 ? vault : SEED_REFUGIO_VAULT;
  const eligibleItems = effectiveVault.filter((item) => {
    if (isDeposit && item.id === (sourceItemInput as ExcedenteDeposit).id) return false;
    return item.surplusTitle !== sourceTitle;
  });

  const scoredCandidates: DatabaseIsomorphicCandidate[] = eligibleItems.map((deposit) => {
    const depositSynth = synthesizeIndividualSignature({
      title: deposit.surplusTitle,
      category: deposit.surplusType,
      details: deposit.surplusDetails,
      origen: deposit.origen,
      huella: deposit.huella,
      fuego: deposit.fuego,
    });

    const depositTensor = extractTensorMap(depositSynth);
    const tensorSim = calculateTensorCosineSimilarity(matDimensions13D, depositTensor);

    // Resonancia de polo de Fuego
    let poleScore = 0.5;
    if (deposit.fuegoSub === archetypeTemplate.subDim) {
      poleScore = 0.96;
    } else {
      // Afinidad armónica complementaria
      if ((archetypeTemplate.subDim === 'F' && deposit.fuegoSub === 'S') || (archetypeTemplate.subDim === 'S' && deposit.fuegoSub === 'F')) poleScore = 0.85;
      if ((archetypeTemplate.subDim === 'φe' && deposit.fuegoSub === 'Ξ') || (archetypeTemplate.subDim === 'Ξ' && deposit.fuegoSub === 'φe')) poleScore = 0.85;
      if ((archetypeTemplate.subDim === 'A' && deposit.fuegoSub === '∇') || (archetypeTemplate.subDim === '∇' && deposit.fuegoSub === 'A')) poleScore = 0.82;
      if ((archetypeTemplate.subDim === 'F' && deposit.fuegoSub === 'A') || (archetypeTemplate.subDim === 'A' && deposit.fuegoSub === 'F')) poleScore = 0.78;
    }

    // Regla de Oro: enriquecer si el tipo físico difiere
    const categoryDiversity = deposit.surplusType !== sourceCategory;
    const diversityBonus = categoryDiversity ? 0.06 : 0.0;

    // Afinidad Isomórfica ponderada
    const rawAffinity = tensorSim * 0.50 + poleScore * 0.44 + diversityBonus;
    const isomorphicAffinity = parseFloat(Math.min(0.99, Math.max(0.40, rawAffinity)).toFixed(2));

    // Explicación isomórfica
    let isomorphismReason = '';
    if (deposit.fuegoSub === archetypeTemplate.subDim) {
      isomorphismReason = `Isomorfismo directo de Fuego: la materialización «${focusTitle}» comparte la sub-dimensión [E{${deposit.fuegoSub}}] con «${deposit.surplusTitle}». Su estructura humana no compite en forma, sino que resuena en la misma frecuencia vital.`;
    } else {
      isomorphismReason = `Isomorfismo complementario: la materialización [${archetypeTemplate.subDim}] halla en «${deposit.surplusTitle}» [${deposit.fuegoSub}] el contrapeso armónico exacto en la base de datos de la red.`;
    }

    const structuralAlignment = `Materialización: ${matCompactFormula} ↔ Depósito Bóveda: ${deposit.compactFormula} (Resonancia Gram: ${(tensorSim * 100).toFixed(0)}%)`;

    return {
      deposit,
      synthesized: depositSynth,
      isomorphicAffinity,
      tensorCosineSimilarity: tensorSim,
      poleResonanceScore: poleScore,
      categoryDiversityBonus: categoryDiversity,
      isomorphismReason,
      structuralAlignment,
    };
  });

  // Ordenar por máxima afinidad isomórfica
  scoredCandidates.sort((a, b) => b.isomorphicAffinity - a.isomorphicAffinity);

  const bestDatabaseMatch = scoredCandidates[0] || {
    deposit: effectiveVault[0],
    synthesized: sourceSynthesized,
    isomorphicAffinity: 0.92,
    tensorCosineSimilarity: 0.88,
    poleResonanceScore: 0.94,
    categoryDiversityBonus: true,
    isomorphismReason: 'Resonancia armónica de archivo en la Bóveda.',
    structuralAlignment: 'Acople topológico estándar.',
  };

  return {
    userPassion,
    sourceItem: {
      id: isDeposit ? (sourceItemInput as ExcedenteDeposit).id : undefined,
      title: sourceTitle,
      category: sourceCategory,
      details: sourceDetails,
      origen: sourceOrigen,
      huella: sourceHuella,
      synthesized: sourceSynthesized,
    },
    attractor,
    imaginationSignature,
    decisionGate,
    emergence,
    materialization,
    bestDatabaseMatch,
    allDatabaseCandidates: scoredCandidates,
    timestamp: Date.now(),
  };
}

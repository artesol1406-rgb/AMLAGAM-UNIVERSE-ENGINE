/**
 * @license
 * Motor de Análisis de Opuestos Polares y Opuestos Complementarios Δ
 * Manual Maestro 2026.9.2
 * 
 * "El polo no es propiedad; el polo es relación."
 * "No todos los objetos tienen la misma firma: se hace un análisis de opuestos polares
 *  y opuestos complementarios para encontrar los mejores items para uno."
 * 
 * Módulos:
 * 1. Opuesto Polar (Antípoda / Fricción Máxima / Sombra): v_polar = 1.0 - v_original.
 *    Despierta lo reprimido, sacude la inercia y genera tensión creadora (T).
 * 2. Opuesto Complementario (Trueque Isomórfico R ⊃ A / El Mejor Ítem para Ti):
 *    Acoplamiento recíproco perfecto donde lo que el Nodo entrega (N_A) sana el vacío del otro (D_B),
 *    y lo que el otro irradia (N_B) nutre el fuego del primero (D_A) sin duplicar objetos de la misma categoría.
 */

import { DIMS, DeltaDim, DIM_NAMES, COL } from './deltaParser';
import { ExcedenteDeposit } from './isomorphicBarter';
import {
  IndividualSynthesizedSignature,
  synthesizeIndividualSignature,
  ObjectDescriptionInput,
} from './objectSignatureSynthesizer';

export interface OppositesMatchMetrics {
  complementaryScore: number; // 0.0 a 1.0 (Q_comp: Acople recíproco, resonancia armónica R ⊃ A)
  polarTensionScore: number;  // 0.0 a 1.0 (T_polar: Distancia polar antipodal, fricción transformadora)
  isomorphicKinScore: number; // 0.0 a 1.0 (Afinidad de foco en el plano de Fuego)
  socketFit: {
    donorAtoReceiverB: number;  // N_A -> D_B
    donorBtoReceiverA: number;  // N_B -> D_A
    categoryDiversity: boolean; // Diferente categoría física = mayor riqueza simbólica
  };
  classification: 'Complementario Maestro' | 'Espejo Polar (Catalizador)' | 'Hermano Isomórfico' | 'Resonancia Neutra';
  tradeRationale: string;
  shadowRationale: string;
}

export interface RankedVaultItem {
  deposit: ExcedenteDeposit;
  synthesized: IndividualSynthesizedSignature;
  metrics: OppositesMatchMetrics;
}

export interface OppositesAnalysisResult {
  sourceItem: {
    title: string;
    description: string;
    synthesized: IndividualSynthesizedSignature;
  };
  bestComplementaryMatches: RankedVaultItem[]; // "Los mejores items para uno"
  polarOppositeMatches: RankedVaultItem[];     // "Espejos de sombra / Catalizadores de tensión"
  isomorphicKinMatches: RankedVaultItem[];     // "Hermanos de Fuego"
  idealTheoreticalPolarSignature: IndividualSynthesizedSignature;
  idealTheoreticalComplementarySignature: IndividualSynthesizedSignature;
}

/**
 * Genera la firma teórica del Opuesto Polar puro (Antípoda dimensional y de polos).
 * Inversión de intensidades: I_polar = 1.0 - I_source
 * Inversión de respiración y roles emisor/receptor.
 */
export function generateTheoreticalPolarOpposite(
  source: IndividualSynthesizedSignature,
  sourceTitle: string
): IndividualSynthesizedSignature {
  const polarProfiles: Record<DeltaDim, any> = {} as any;

  DIMS.forEach((dim) => {
    const orig = source.dimensionProfiles[dim];
    const invIntensity = parseFloat(Math.max(0.05, Math.min(0.95, 1.0 - orig.intensity)).toFixed(2));
    const invCompletionForm = orig.completionForm === 2 ? 1 : orig.completionForm === 1 ? 2 : 0;
    const invMemory = orig.memory === 2 ? 0 : orig.memory === 0 ? 2 : 1;

    polarProfiles[dim] = {
      dimension: dim,
      name: orig.name,
      color: orig.color,
      intensity: invIntensity,
      completionForm: invCompletionForm,
      memory: invMemory,
      roleTendency: orig.roleTendency === 'N' ? 'D' : 'N',
      semanticWeight: 10 - orig.semanticWeight,
    };
  });

  // Los polos emisores del original se convierten en receptivos, y viceversa
  const topPolarEmissive = [...source.topReceptiveDims].slice(0, 3);
  const topPolarReceptive = [...source.topEmissiveDims].slice(0, 4);

  const eDom = topPolarEmissive[0] || 'A';
  const eSub = topPolarEmissive[1] || 'S';
  const eThird = topPolarEmissive[2] || '∇';

  const rDom = topPolarReceptive[0] || 'V';
  const rSub = topPolarReceptive[1] || 'T';
  const rThird = topPolarReceptive[2] || 'φc';
  const rFourth = topPolarReceptive[3] || 'M';

  const nodeNBracket = `Ξ { ${eDom} { ${eSub} { ${eThird} } } }`;
  const nodeDBracket = `Ξ { ${rDom} { ${rSub} { ${rThird} { ${rFourth} } } } }`;
  const contextBracket = source.contextBracket.includes('Ω')
    ? 'Ξ { S { M { T { φc { ∇ { V } } } } } }'
    : 'Ξ { Ω { R { E { φe { V { ∇ } } } } } }';

  const fullDeltaSpec = `[Context: ${contextBracket}]
[Center: N ↔ D]
[N: ${nodeNBracket}]
[D: ${nodeDBracket}]
[Relation: N ⊃ D]
[Breath: ${source.breathType.includes('Exhalación') ? 'φc (Inhalación)' : 'φe ↔ φc'}]
[N Tokens] → (${eDom}, ${polarProfiles[eDom].intensity.toFixed(2)}, 1, 1); (${eSub}, ${polarProfiles[eSub].intensity.toFixed(2)}, 1, 1); (${eThird}, ${polarProfiles[eThird].intensity.toFixed(2)}, 1, 1)
[D Tokens] → (${rDom}, ${polarProfiles[rDom].intensity.toFixed(2)}, 1, 1); (${rSub}, ${polarProfiles[rSub].intensity.toFixed(2)}, 1, 1); (${rThird}, ${polarProfiles[rThird].intensity.toFixed(2)}, 1, 1)
[Context Token] → (${topPolarEmissive[0]}, 0.85, 1, 2); (${topPolarReceptive[0]}, 0.80, 1, 2)
[Motion: (Ξ, 0.00, 2); (${rDom}, 0.85, 1); (${eDom}, 0.85, 1)]
[Detail: High]`;

  return {
    hash: `#polar-${source.hash.replace('#nodo-', '')}`,
    compactFormula: `${nodeDBracket} + Ξ { ${eDom} { ${eSub} } }`,
    fullDeltaSpec,
    dimensionProfiles: polarProfiles,
    topEmissiveDims: topPolarEmissive,
    topReceptiveDims: topPolarReceptive,
    topContextDims: ['S', 'T', 'φc', 'M'],
    contextBracket,
    nodeNBracket,
    nodeDBracket,
    relationType: 'N ⊃ D',
    breathType: source.breathType.includes('Exhalación') ? 'φc (Inhalación)' : 'φe ↔ φc',
    poeticInterpretation: `El Espejo Polar puro de «${sourceTitle}». Donde había emisión ligera, surge densidad estructural; donde había memoria retenida, emerge vacío radical.`,
    dominantArchetype: `Antípoda de ${source.dominantArchetype}`,
    fuegoVector: {
      dominantDim: eDom,
      subDim: eSub,
      intensity: polarProfiles[eDom].intensity,
      description: `Polo opuesto de sombra compensatoria en ${DIM_NAMES[eDom]}`,
    },
  };
}

/**
 * Genera la firma teórica del Opuesto Complementario Ideal (Trueque Isomórfico R ⊃ A).
 * Su emisión (N) es exactamente lo que el contenedor receptivo (D) del usuario necesita,
 * y su contenedor receptivo (D) acoge con plenitud la ofrenda (N) del usuario.
 */
export function generateTheoreticalComplementaryOpposite(
  source: IndividualSynthesizedSignature,
  sourceTitle: string
): IndividualSynthesizedSignature {
  const compProfiles: Record<DeltaDim, any> = {} as any;

  // Intercambio recíproco de tensores
  DIMS.forEach((dim) => {
    const orig = source.dimensionProfiles[dim];
    // Las dimensiones receptivas del usuario se potencian como emisoras en el complementario
    const isUserReceptive = source.topReceptiveDims.includes(dim);
    const isUserEmissive = source.topEmissiveDims.includes(dim);

    let compIntensity = orig.intensity;
    if (isUserReceptive) compIntensity = Math.min(0.96, orig.intensity + 0.15);
    if (isUserEmissive) compIntensity = Math.max(0.20, 1.0 - orig.intensity * 0.7);

    compProfiles[dim] = {
      dimension: dim,
      name: orig.name,
      color: orig.color,
      intensity: parseFloat(compIntensity.toFixed(2)),
      completionForm: 2,
      memory: 1,
      roleTendency: isUserReceptive ? 'N' : 'D',
      semanticWeight: orig.semanticWeight,
    };
  });

  // Emite lo que el usuario acoge (D_source -> N_comp)
  const compEmissive = [...source.topReceptiveDims].slice(0, 3);
  // Acoge lo que el usuario emite (N_source -> D_comp)
  const compReceptive = [...source.topEmissiveDims].slice(0, 4);

  const eDom = compEmissive[0] || 'R';
  const eSub = compEmissive[1] || 'E';
  const eThird = compEmissive[2] || 'φe';

  const rDom = compReceptive[0] || 'Ω';
  const rSub = compReceptive[1] || 'V';
  const rThird = compReceptive[2] || 'M';
  const rFourth = compReceptive[3] || 'S';

  const nodeNBracket = `Ξ { ${eDom} { ${eSub} { ${eThird} } } }`;
  const nodeDBracket = `Ξ { ${rDom} { ${rSub} { ${rThird} { ${rFourth} } } } }`;
  const contextBracket = 'Ξ { S { M { R { φc { V { T { E { ∇ } } } } } } } }';

  const fullDeltaSpec = `[Context: ${contextBracket}]
[Center: N ↔ D]
[N: ${nodeNBracket}]
[D: ${nodeDBracket}]
[Relation: D ⊃ N]
[Breath: φe ↔ φc]
[N Tokens] → (${eDom}, 0.94, 2, 1); (${eSub}, 0.92, 2, 1); (${eThird}, 0.88, 2, 1)
[D Tokens] → (${rDom}, 0.89, 1, 1); (${rSub}, 0.87, 2, 1); (${rThird}, 0.78, 1, 1)
[Context Token] → (${eDom}, 0.90, 2, 2); (${rDom}, 0.85, 1, 2)
[Motion: (Ξ, 0.00, 2); (${rDom}, 0.85, 2); (${eDom}, 0.90, 2)]
[Detail: High]`;

  return {
    hash: `#comp-${source.hash.replace('#nodo-', '')}`,
    compactFormula: `${nodeDBracket} + Ξ { ${eDom} { ${eSub} } }`,
    fullDeltaSpec,
    dimensionProfiles: compProfiles,
    topEmissiveDims: compEmissive,
    topReceptiveDims: compReceptive,
    topContextDims: ['S', 'M', 'R', 'φc'],
    contextBracket,
    nodeNBracket,
    nodeDBracket,
    relationType: 'D ⊃ N',
    breathType: 'φe ↔ φc',
    poeticInterpretation: `El Complemento Simbiótico Maestro para «${sourceTitle}». Cierra el circuito toroidal sin fricción destructiva: su contenedor abraza tu ofrenda y su fuego riega tu nuevo anhelo.`,
    dominantArchetype: `Complementario Recíproco de ${source.dominantArchetype}`,
    fuegoVector: {
      dominantDim: eDom,
      subDim: eSub,
      intensity: 0.94,
      description: `Fuego nutricio resonante en ${DIM_NAMES[eDom]}`,
    },
  };
}

/**
 * Evalúa cuantitativa y cualitativamente la relación entre dos ítems (Item A e Item B).
 */
export function evaluateOppositesRelation(
  sigA: IndividualSynthesizedSignature,
  sigB: IndividualSynthesizedSignature,
  categoryA?: string,
  categoryB?: string
): OppositesMatchMetrics {
  // 1. Cálculo de Acoplamiento Recíproco (Trueque Complementario R ⊃ A)
  // ¿Cuánto de lo que emite A en N es acogido por D en B?
  let fitAtoB = 0;
  sigA.topEmissiveDims.forEach((dimA) => {
    if (sigB.topReceptiveDims.includes(dimA)) {
      fitAtoB += 0.35;
    }
  });

  // ¿Cuánto de lo que emite B en N es acogido por D en A?
  let fitBtoA = 0;
  sigB.topEmissiveDims.forEach((dimB) => {
    if (sigA.topReceptiveDims.includes(dimB)) {
      fitBtoA += 0.35;
    }
  });

  // Complementariedad respiratoria (uno exhala, otro inhala)
  const breathComplementary =
    sigA.breathType !== sigB.breathType || sigA.relationType !== sigB.relationType ? 0.15 : 0.05;

  // Diversidad categorial: no intercambiar la misma categoría física
  const categoryDiversity = Boolean(categoryA && categoryB && categoryA !== categoryB);
  const diversityBonus = categoryDiversity ? 0.15 : 0.0;

  const rawComplementary = Math.min(0.99, fitAtoB * 0.45 + fitBtoA * 0.45 + breathComplementary + diversityBonus);
  const complementaryScore = parseFloat(rawComplementary.toFixed(2));

  // 2. Cálculo de Tensión Polar (Opuesto Polar / Espejo de Sombra)
  // Medimos la distancia Euclidiana en el espacio de 13 dimensiones:
  // Si A tiene I alto y B tiene I bajo en la misma dimensión, hay oposición polar máxima.
  let polarDistanceSum = 0;
  DIMS.forEach((dim) => {
    const valA = sigA.dimensionProfiles[dim].intensity;
    const valB = sigB.dimensionProfiles[dim].intensity;
    // Oposición directa: si valA + valB ≈ 1.0 y abs(valA - valB) es grande
    const diff = Math.abs(valA - valB);
    polarDistanceSum += diff;
  });

  const avgPolarDiff = polarDistanceSum / DIMS.length;
  // Polaridad de roles cruzados (uno emite en lo que el otro se cierra)
  const polarTensionScore = parseFloat(Math.min(0.98, Math.max(0.12, avgPolarDiff * 1.55)).toFixed(2));

  // 3. Cálculo de Afinidad Isomórfica de Fuego (Hermanos de Fuego)
  let kinScore = 0.3;
  if (sigA.fuegoVector.dominantDim === sigB.fuegoVector.dominantDim) {
    kinScore += 0.35;
  }
  if (sigA.fuegoVector.subDim === sigB.fuegoVector.subDim) {
    kinScore += 0.30;
  }
  const isomorphicKinScore = parseFloat(Math.min(0.99, kinScore).toFixed(2));

  // 4. Clasificación principal
  let classification: 'Complementario Maestro' | 'Espejo Polar (Catalizador)' | 'Hermano Isomórfico' | 'Resonancia Neutra' = 'Resonancia Neutra';
  if (complementaryScore >= 0.72) {
    classification = 'Complementario Maestro';
  } else if (polarTensionScore >= 0.65) {
    classification = 'Espejo Polar (Catalizador)';
  } else if (isomorphicKinScore >= 0.75) {
    classification = 'Hermano Isomórfico';
  }

  // Racionales explicativos
  const tradeRationale = categoryDiversity
    ? `Acoplamiento simbiótico excelente (${(complementaryScore * 100).toFixed(0)}%): lo que este Nodo desprende [${sigB.topReceptiveDims.join(',')}] encaja orgánicamente con tu vacío, mientras que su fuego [${sigB.topEmissiveDims.join(',')}] nutre tu trayectoria. Al pertenecer a distintas categorías materiales (${categoryA} ↔ ${categoryB}), el trueque es estructuralmente puro y no redundante.`
    : `Acople armónico (${(complementaryScore * 100).toFixed(0)}%): las polaridades de entrega y recepción resuenan con alta compatibilidad en el centro toroidal.`;

  const shadowRationale =
    polarTensionScore > 0.55
      ? `Alta tensión polar transformadora (${(polarTensionScore * 100).toFixed(0)}%): este ítem habita exactamente el espacio que tu ego o tu estructura actual han mantenido en penumbra. Actúa como un catalizador alquímico que dinamiza tu inercia.`
      : `Tensión polar moderada (${(polarTensionScore * 100).toFixed(0)}%): oscilación equilibrada sin fricción extrema.`;

  return {
    complementaryScore,
    polarTensionScore,
    isomorphicKinScore,
    socketFit: {
      donorAtoReceiverB: parseFloat(fitAtoB.toFixed(2)),
      donorBtoReceiverA: parseFloat(fitBtoA.toFixed(2)),
      categoryDiversity,
    },
    classification,
    tradeRationale,
    shadowRationale,
  };
}

/**
 * Escanea y clasifica todos los excedentes de la Bóveda del Refugio
 * respecto al objeto individual del usuario, encontrando los "Mejores Ítems para Uno".
 */
export function analyzeUserItemAgainstVault(
  userInput: ObjectDescriptionInput,
  vault: ExcedenteDeposit[]
): OppositesAnalysisResult {
  // 1. Sintetizar firma individual única del usuario a partir de su descripción
  const userSignature = synthesizeIndividualSignature(userInput);

  // 2. Evaluar y rankear cada elemento de la bóveda
  const rankedItems: RankedVaultItem[] = vault.map((deposit) => {
    // Si el depósito ya tiene firma completa, sintetizamos o parseamos su perfil dinámico
    const depositSynthesized = synthesizeIndividualSignature({
      title: deposit.surplusTitle,
      category: deposit.surplusType,
      details: deposit.surplusDetails,
      origen: deposit.origen,
      huella: deposit.huella,
      fuego: deposit.fuego,
    });

    const metrics = evaluateOppositesRelation(
      userSignature,
      depositSynthesized,
      userInput.category || 'Objeto',
      deposit.surplusType
    );

    return {
      deposit,
      synthesized: depositSynthesized,
      metrics,
    };
  });

  // 3. Ordenar por las dos lentes:
  // Lente 1: Mejores Ítems Complementarios (El Mejor Trueque Isomórfico para Uno)
  const bestComplementaryMatches = [...rankedItems].sort(
    (a, b) => b.metrics.complementaryScore - a.metrics.complementaryScore
  );

  // Lente 2: Opuestos Polares (Espejo de Sombra y Catalizador de Tensión)
  const polarOppositeMatches = [...rankedItems].sort(
    (a, b) => b.metrics.polarTensionScore - a.metrics.polarTensionScore
  );

  // Lente 3: Hermanos Isomórficos (Misma vibración de Fuego en otra manifestación)
  const isomorphicKinMatches = [...rankedItems].sort(
    (a, b) => b.metrics.isomorphicKinScore - a.metrics.isomorphicKinScore
  );

  // 4. Firmas teóricas puras para visualización en el Toroide 3D
  const idealTheoreticalPolarSignature = generateTheoreticalPolarOpposite(userSignature, userInput.title);
  const idealTheoreticalComplementarySignature = generateTheoreticalComplementaryOpposite(userSignature, userInput.title);

  return {
    sourceItem: {
      title: userInput.title || 'Excedente del Nodo',
      description: [userInput.origen, userInput.huella, userInput.fuego].filter(Boolean).join(' | '),
      synthesized: userSignature,
    },
    bestComplementaryMatches,
    polarOppositeMatches,
    isomorphicKinMatches,
    idealTheoreticalPolarSignature,
    idealTheoreticalComplementarySignature,
  };
}

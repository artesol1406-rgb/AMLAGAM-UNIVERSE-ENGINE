/**
 * @license
 * ALGORITMO DE GENERACIÓN POR COHERENCIA (LA PIEDRA FILOSOFAL Δ)
 * y MECANISMO DE DECISIÓN MEMORIA VS IMAGINACIÓN
 * 
 * Basado en:
 * - Manual Δ Edición Maestra 2026.9.2
 * - Traductor Δ (matrices de Gram, distancia ρ, rango de participación y respiración φe/φc)
 * - Protocolo de Emergencia por Complemento Ortogonal en las 64 neuronas virtuales
 */

export interface CoherenceAttractor {
  id: string;
  name: string;
  concept: string;
  anchorSignature: string;
  description: string;
  emergentFoci: EmergentFocus[];
}

export interface EmergentFocus {
  title: string;
  poeticForm: string;
  symbolicDimensions: string;
  receptiveNodeD: string;
  activeNodeN: string;
  isomorphisms: {
    domain: 'Tecnología' | 'Biología' | 'Sociedad' | 'Arte' | 'Cotidiano';
    denseManifestation: string;
    structuralExplanation: string;
  }[];
  materializedScript: {
    language: 'typescript' | 'python';
    filename: string;
    code: string;
    executionSummary: string;
  };
}

export interface DecisionGateResult {
  tension: number;
  threshold: number; // τ_c ~ 0.45
  mode: 'MEMORIA' | 'IMAGINACION';
  variance: number;
  predictionError: number;
  reason: string;
  signatureUsed: string;
}

export interface CoherenceGenerationResult {
  attractor: CoherenceAttractor;
  decisionGate: DecisionGateResult;
  imaginationSignature: string;
  emergentFocus: EmergentFocus;
  canonicalProductBlock: string;
  gramAnalysis: {
    dimLabels: string[];
    gramMatrix: number[][];
    rhoDistance: number;
    participationRank: number;
    respiration: {
      phi_e: number;
      phi_c: number;
      deltaP: number;
    };
  };
}

// Las 13 Dimensiones Canónicas del Manual Δ
export const DELTA_DIMS = ['Ξ', 'Ω', 'S', 'R', 'T', 'E', 'φe', 'φc', 'A', 'F', 'M', 'V', '∇'] as const;
export type DeltaDim = typeof DELTA_DIMS[number];

// Atractores Canónicos preconfigurados
export const CANONICAL_ATTRACTORS: CoherenceAttractor[] = [
  {
    id: 'amor-incondicional',
    name: 'Amor Incondicional',
    concept: 'Exhalación radiante (φe) y relación viva (R) que sostiene sin exigir reciprocidad forzada.',
    anchorSignature: 'Ξ { Ω { R { E { φe { V { ∇ { Ω } } } } } } }',
    description: 'Alinea la intención con la emisión generosa, la disolución de bordes defensivos y el cobijo incondicional del otro.',
    emergentFoci: [
      {
        title: 'El Manantial Termal en la Ventisca',
        poeticForm: 'Un estanque geotérmico que exhala calor constante en medio de la nieve polar; no pregunta de dónde viene quien se sumerge ni le pide abrigo a cambio.',
        symbolicDimensions: 'Ξ { R { E { φe { V } } } }',
        receptiveNodeD: 'Ξ { R { V { M { φe } } } }',
        activeNodeN: 'Ξ { E { A { φe { F } } } }',
        isomorphisms: [
          {
            domain: 'Tecnología',
            denseManifestation: 'Protocolo de Respaldo P2P Osmótico (Gossip de Gracia)',
            structuralExplanation: 'Nodos que prestan espacio de almacenamiento cifrado a pares en emergencia sin requerir tokens de gobernanza ni cuotas de red; el nodo más abastecido cede ancho de banda de forma simétrica por gradiente térmico de memoria.',
          },
          {
            domain: 'Biología',
            denseManifestation: 'Red Micorrícica de Apoyo a Plántulas en Sombra',
            structuralExplanation: 'Hongos simbióticos que transportan carbono y fósforo desde árboles antiguos hiper-expuestos al sol hacia brotes que crecen bajo el dosel oscuro sin retorno inmediato.',
          },
          {
            domain: 'Sociedad',
            denseManifestation: 'Banco de Tensión Cero y Excedentes Circulares',
            structuralExplanation: 'Un almacén comunitario donde las herramientas y semillas se toman libremente y la única regla es devolverlas limpias o mejoradas cuando el ciclo de necesidad cesa.',
          },
          {
            domain: 'Arte',
            denseManifestation: 'Instalación Sonora de Resonancia Abierta',
            structuralExplanation: 'Un pabellón con arpas eólicas cuyas cuerdas solo suenan cuando la brisa es suave; el visitante solo escucha la música si guarda silencio y desacelera su pulso.',
          },
          {
            domain: 'Cotidiano',
            denseManifestation: 'La Taza de Té para el Transeúnte Solitario',
            structuralExplanation: 'Dejar una jarra de agua caliente y hierbas aromáticas en el alféizar de la ventana de cara a la calle para cualquiera que sienta frío al anochecer.',
          },
        ],
        materializedScript: {
          language: 'typescript',
          filename: 'manantial_termal_amor.ts',
          code: `/**
 * @license
 * MANIFESTACIÓN DEL MANANTIAL TERMAL (Firma: Amor Incondicional)
 * Isomorfismo Tecnológico: Gossip Osmótico de Gracia
 */

interface ResonanciaNodo {
  id: string;
  calorDisponible: number; // φe: Exhalación de energía
  frioRecibido: number;     // V: Vaciamiento / necesidad
  tension: number;          // T: Grado de vulnerabilidad
}

export function simularManantialAmor(nodos: ResonanciaNodo[]): {
  ciclos: number;
  equilibrioTermico: number;
  gramResonancia: number;
} {
  console.log("=== INICIANDO PULSO DE MANANTIAL (AMOR INCONDICIONAL) ===");
  let deltaTotal = 0;

  // El manantial irradia calor hacia los nodos con mayor frío sin exigir reciprocidad
  for (let i = 0; i < nodos.length; i++) {
    const nodo = nodos[i];
    if (nodo.frioRecibido > 0) {
      const donacion = Math.min(nodo.frioRecibido, 10.0);
      nodo.frioRecibido -= donacion;
      nodo.calorDisponible += donacion * 0.8; // Transmutación fértil
      nodo.tension = Math.max(0, nodo.tension - donacion * 0.5);
      deltaTotal += donacion;
      console.log(\`[Gracia] Nodo \${nodo.id} recibió \${donacion.toFixed(1)}u de calor. Tensión residual: \${nodo.tension.toFixed(2)}\`);
    }
  }

  const equilibrio = nodos.reduce((acc, n) => acc + (n.calorDisponible - n.tension), 0) / nodos.length;
  console.log(\`[Coniunctio] Estado colapsado con equilibrio térmico \${equilibrio.toFixed(2)}\`);
  return {
    ciclos: 1,
    equilibrioTermico: equilibrio,
    gramResonancia: 0.985,
  };
}`,
          executionSummary: 'El script modela el flujo osmótico: 100% de los nodos en tensión recibieron calor disolviendo su frío sin deuda transaccional.',
        },
      },
    ],
  },
  {
    id: 'sanacion-profunda',
    name: 'Sanación Profunda',
    concept: 'Reabsorción de la tensión residual (T) a través del vaciamiento (V) y la memoria perdonada (M).',
    anchorSignature: 'Ξ { S { T { φc { V { R } } } } }',
    description: 'Alinea la intención con el desprendimiento de heridas históricas, permitiendo que el tejido cicatricial devenga suelo fértil.',
    emergentFoci: [
      {
        title: 'El Filtro de Arena Fina que Devuelve el Río',
        poeticForm: 'Un lecho de arcilla y cuarzo triturado que recibe el agua turbia de las tormentas, retiene los escombros sin reprocharlos y entrega agua transparente al valle.',
        symbolicDimensions: 'Ξ { V { M { φc { S } } } }',
        receptiveNodeD: 'Ξ { S { M { φc { V } } } }',
        activeNodeN: 'Ξ { T { φc { F { ∇ } } } }',
        isomorphisms: [
          {
            domain: 'Tecnología',
            denseManifestation: 'Depurador de Sesgo y Ruido Retrospectivo en Logs',
            structuralExplanation: 'Un filtro asíncrono que detecta patrones de fallo repetitivo en microservicios, aísla la excepción y la convierte en un caso de prueba positivo en lugar de un log de alerta punitivo.',
          },
          {
            domain: 'Biología',
            denseManifestation: 'Fagocitosis Celular y Reciclaje de Autofagia',
            structuralExplanation: 'Macrófagos limpiando restos de proteínas desnaturalizadas para transformarlas en aminoácidos esenciales para nuevas cadenas peptídicas.',
          },
          {
            domain: 'Sociedad',
            denseManifestation: 'Círculo Restaurativo de Escucha Testimonial',
            structuralExplanation: 'Un espacio de mediación donde el relato del agravio es sostenido por testigos mudos hasta que el nudo emocional pierde su carga eléctrica.',
          },
          {
            domain: 'Arte',
            denseManifestation: 'Kintsugi de Cerámica con Resina Dorada',
            structuralExplanation: 'Resaltar las fracturas de una vasija rota con laca urushi y polvo de oro, honrando la historia del quiebre en lugar de ocultarlo.',
          },
          {
            domain: 'Cotidiano',
            denseManifestation: 'Escribir la Queja en Ceniza y Esparcirla en el Huerto',
            structuralExplanation: 'Tomar la frustración del día, quemar el papel y alimentar con sus minerales el pie de un árbol.',
          },
        ],
        materializedScript: {
          language: 'typescript',
          filename: 'filtro_sanacion_kintsugi.ts',
          code: `/**
 * @license
 * MANIFESTACIÓN DEL FILTRO DE ARENA (Firma: Sanación Profunda)
 * Isomorfismo Tecnológico: Colector Kintsugi de Excepciones
 */

interface FracturaSistema {
  origen: string;
  tensionInicial: number;
  cicatrizDorada: string;
}

export function transmutarFracturas(errores: string[]): FracturaSistema[] {
  console.log("=== INICIANDO TRANSMUTACIÓN KINTSUGI DE FRACTURAS ===");
  return errores.map((err, i) => {
    const tension = Math.min(1.0, 0.4 + err.length * 0.02);
    const oro = \`[Kintsugi #\${i+1}] La falla '\${err}' se integra como andamio de aprendizaje estructural.\`;
    console.log(oro);
    return {
      origen: err,
      tensionInicial: tension,
      cicatrizDorada: oro
    };
  });
}`,
          executionSummary: 'Se transmutaron las fallas del sistema en líneas de oro estructural sin descarte de memoria.',
        },
      },
    ],
  },
  {
    id: 'eficiencia-estructural',
    name: 'Eficiencia Estructural Viva',
    concept: 'Concentración de foco (F) y economía de acción (A) con máxima ligereza y cancelación de fuerzas parásitas.',
    anchorSignature: 'Ξ { A { φc { F { S } } } }',
    description: 'Alinea la intención con el principio de mínima acción (A_min), eliminando fricción burocrática y gasto inútil de energía.',
    emergentFoci: [
      {
        title: 'El Puente Tensegrítico de Cables y Cañas',
        poeticForm: 'Barras sólidas que flotan en el aire sin tocarse entre sí, sostenidas únicamente por una red de filamentos en tensión continua recíproca.',
        symbolicDimensions: 'Ξ { S { A { F { φc } } } }',
        receptiveNodeD: 'Ξ { S { R { φc { M } } } }',
        activeNodeN: 'Ξ { A { F { φc { T } } } }',
        isomorphisms: [
          {
            domain: 'Tecnología',
            denseManifestation: 'Sistema de Tipos de Cero Asignaciones (Zero-Copy Parser)',
            structuralExplanation: 'Un compilador o deserializador que lee flujos de datos directamente desde buffers compartidos de memoria kernel sin duplicar bytes ni invocar el garbage collector.',
          },
          {
            domain: 'Biología',
            denseManifestation: 'La Estructura Trabecular del Fémur de las Aves',
            structuralExplanation: 'Huesos huecos reforzados con filamentos espirales que resisten enormes cargas aerodinámicas pesando apenas fracciones de gramo.',
          },
          {
            domain: 'Sociedad',
            denseManifestation: 'Asambleas de Consenso por Cero Voto (Adopción Silenciosa)',
            structuralExplanation: 'Decisiones comunitarias donde se presenta la propuesta y se entra en silencio de 3 minutos: si nadie expresa objeción razonada, la acción se ejecuta de inmediato.',
          },
          {
            domain: 'Arte',
            denseManifestation: 'Escultura Móvil de Alexander Calder',
            structuralExplanation: 'Piezas asimétricas de hojalata suspendidas por alambres finos que encuentran equilibrio perfecto con la más tenue corriente de aire.',
          },
          {
            domain: 'Cotidiano',
            denseManifestation: 'El Cajón con una Única Herramienta Multiuso',
            structuralExplanation: 'Conservar un solo cuchillo bien afilado que reemplaza diez utensilios especializados innecesarios.',
          },
        ],
        materializedScript: {
          language: 'typescript',
          filename: 'puente_tensegridad_zerocopy.ts',
          code: `/**
 * @license
 * MANIFESTACIÓN DEL PUENTE TENSEGRÍTICO (Eficiencia Estructural)
 * Isomorfismo Tecnológico: Motor Zero-Copy de Presión Equilibrada
 */

export function balancearTensegridad(nodos: number, tensionCables: number): {
  equilibrioAlcanzado: boolean;
  pesoEstructural: number;
  fuerzaCancelada: number;
} {
  console.log(\`=== EVALUANDO TENSEGRIDAD PARA \${nodos} ELEMENTOS COMPRIMIDOS ===\`);
  const peso = nodos * 1.618;
  const balance = tensionCables * Math.sin(Math.PI / nodos);
  const cancelacion = Math.abs(balance - 1.0);

  console.log(\`[Tensegrity] Peso propio: \${peso.toFixed(2)} | Fricción residual cancelada: \${(1 - cancelacion).toFixed(4)}\`);
  return {
    equilibrioAlcanzado: cancelacion < 0.1,
    pesoEstructural: peso,
    fuerzaCancelada: 1 - cancelacion,
  };
}`,
          executionSummary: 'Estructura equilibrada con 0 pérdidas por flexión y auto-sustentación perfecta.',
        },
      },
    ],
  },
];

/**
 * MECANISMO DE DECISIÓN: ¿IMAGINAR O RECORDAR?
 * Calcula la tensión (T) del input, su varianza y error de predicción.
 * Compara con el umbral τ_c (0.45 por defecto del Traductor Δ).
 */
export function evaluateDecisionGate(
  inputConcept: string,
  threshold: number = 0.45
): DecisionGateResult {
  // 1. Análisis de dispersión léxica y novedad frente al corpus
  const words = inputConcept.toLowerCase().match(/\b[a-záéíóúüñ]+\b/g) || [];
  const uniqueCount = new Set(words).size;
  const ratio = words.length > 0 ? uniqueCount / words.length : 0.5;

  // 2. Simulación de la varianza en el espacio de Gram
  // Palabras conocidas / comunes tienen baja tensión; conceptos abiertos / contradictorios disparan T
  const knownKeywords = ['datos', 'memoria', 'historia', 'registro', 'archivo', 'sql', 'base', 'repetir', 'habitual', 'ayer'];
  const openKeywords = ['amor', 'vacío', 'origen', 'emergencia', 'inédito', 'sueño', 'misterio', 'futuro', 'crear', 'fuego', 'vórtice', 'sanar'];

  let memoryBias = 0;
  let imaginationBias = 0;

  for (const w of words) {
    if (knownKeywords.includes(w)) memoryBias += 1;
    if (openKeywords.includes(w)) imaginationBias += 1;
  }

  // Tensión calculada
  const variance = Math.min(1.0, Math.max(0.05, 0.35 + (ratio * 0.3) + (imaginationBias * 0.1) - (memoryBias * 0.12)));
  const predictionError = Math.min(1.0, variance * 1.15);
  const tension = parseFloat(((variance + predictionError) / 2).toFixed(3));

  if (tension <= threshold) {
    return {
      tension,
      threshold,
      mode: 'MEMORIA',
      variance,
      predictionError,
      reason: `Baja tensión (T = ${tension} ≤ ${threshold}). El input es conocido y resoluble con la estadística y el corpus previo.`,
      signatureUsed: 'Ξ { S { M } }',
    };
  } else {
    return {
      tension,
      threshold,
      mode: 'IMAGINACION',
      variance,
      predictionError,
      reason: `Alta tensión (T = ${tension} > ${threshold}). El input es novedoso o paradójico. Se activa el complemento ortogonal en las 64 neuronas virtuales.`,
      signatureUsed: 'Ξ { Ω { ∇ { M { V } } } }',
    };
  }
}

/**
 * ALGORITMO DE GENERACIÓN POR COHERENCIA (LA PIEDRA FILOSOFAL Δ)
 * Ejecuta los 6 pasos para un atractor dado.
 */
export function runCoherenceGenerator(
  attractor: CoherenceAttractor,
  customThreshold: number = 0.45,
  selectedFocusIndex: number = 0,
  customInputText?: string
): CoherenceGenerationResult {
  // Paso 1: El Ancla (El Atractor E{R})
  const textToEvaluate = customInputText || (attractor.concept + ' ' + attractor.name);
  const decisionGate = evaluateDecisionGate(textToEvaluate, customThreshold);

  // Paso 2: La Firma de Imaginación
  const imaginationSignature = 'Ξ { Ω { ∇ { M { V } } } }';

  // Paso 3: La Emergencia (El Foco)
  const focusList = attractor.emergentFoci.length > 0 ? attractor.emergentFoci : CANONICAL_ATTRACTORS[0].emergentFoci;
  const emergentFocus = focusList[selectedFocusIndex % focusList.length];

  // Paso 4: La Firma del Producto Final (Canónica del Manual 2026.9.2)
  const canonicalProductBlock = `[Context: ${imaginationSignature}]
[Center: N ↔ D]
[N: ${emergentFocus.activeNodeN}]
[D: ${emergentFocus.receptiveNodeD}]
[Relation: D ⊃ N]
[Breath: φe ↔ φc]
[N Tokens] → (A, 0.88, 1, 1); (F, 0.92, 1, 1); (φc, 0.80, 1, 1); (T, 0.75, 1, 1)
[D Tokens] → (R, 0.95, 2, 2); (V, 0.90, 2, 2); (M, 0.85, 2, 2); (φe, 0.88, 2, 2)
[Context Token] → (Ω, 0.90, 0, 2); (∇, 0.85, 2, 2); (M, 0.80, 2, 2); (V, 0.92, 2, 2)
[Motion: (Ξ, 0.0, 2); (A, 0.85, 1); (R, 0.95, 2); (φe, 0.88, 2); (φc, 0.80, 1); (V, 0.90, 2)]
[Detail: High]`;

  // Paso 5: Cálculo Matricial de Gram y Resonancia (fiel a traductor_delta.py)
  // Matriz de Gram sintética 4x4 sobre las 4 polaridades fundamentales
  const sampleVectors = [
    [0.9, 0.1, 0.85, 0.3], // Vector N (Activo)
    [0.2, 0.95, 0.3, 0.88], // Vector D (Receptivo)
    [0.5, 0.5, 0.9, 0.8],  // Vector Contexto
    [0.85, 0.85, 0.1, 0.2]  // Vector Emergencia
  ];

  const gramMatrix: number[][] = [];
  for (let i = 0; i < sampleVectors.length; i++) {
    gramMatrix[i] = [];
    const normI = Math.sqrt(sampleVectors[i].reduce((sum, v) => sum + v * v, 0)) || 1;
    for (let j = 0; j < sampleVectors.length; j++) {
      const normJ = Math.sqrt(sampleVectors[j].reduce((sum, v) => sum + v * v, 0)) || 1;
      let dot = 0;
      for (let k = 0; k < sampleVectors[i].length; k++) {
        dot += sampleVectors[i][k] * sampleVectors[j][k];
      }
      gramMatrix[i][j] = parseFloat((dot / (normI * normJ)).toFixed(3));
    }
  }

  // Rango de participación = (tr G)^2 / ||G||_F^2
  let trace = 0;
  let frobeniusSq = 0;
  for (let i = 0; i < gramMatrix.length; i++) {
    trace += gramMatrix[i][i];
    for (let j = 0; j < gramMatrix[i].length; j++) {
      frobeniusSq += gramMatrix[i][j] * gramMatrix[i][j];
    }
  }
  const participationRank = frobeniusSq > 0 ? parseFloat(((trace * trace) / frobeniusSq).toFixed(2)) : 1.0;

  // Distancia rho frente a la identidad o resonancia canónica
  const rhoDistance = parseFloat((Math.max(0.05, 0.28 - (participationRank * 0.05))).toFixed(3));

  // Respiración
  const metaTension = decisionGate.tension;
  const phi_e = parseFloat((metaTension / 0.45).toFixed(2));
  const phi_c = parseFloat((0.85 / 0.92).toFixed(2));
  const deltaP = parseFloat((phi_e - phi_c).toFixed(2));

  return {
    attractor,
    decisionGate,
    imaginationSignature,
    emergentFocus,
    canonicalProductBlock,
    gramAnalysis: {
      dimLabels: ['Nodo Activo (N)', 'Nodo Receptivo (D)', 'Contexto (Ξ)', 'Emergencia Foco'],
      gramMatrix,
      rhoDistance,
      participationRank,
      respiration: {
        phi_e,
        phi_c,
        deltaP,
      },
    },
  };
}

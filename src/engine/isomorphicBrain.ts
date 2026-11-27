/**
 * @license
 * Isomorphic Brain & Fractal Language Acquisition Engine
 * Translates universal cosmic principles (polarity, resonance, causality, cycle)
 * into autonomous language acquisition without an LLM.
 * Implements active trial-and-error, self-correction, and grammatical growth.
 */

import { DeltaDimension, DELTA_DIMENSIONS } from './deltaLanguage';

export type CosmicPrinciple =
  | 'POLARIDAD'          // Tensión entre opuestos (T: Luz <-> Sombra, Orden <-> Caos)
  | 'RESONANCIA'          // Reflejo empático / eco del interlocutor (R: Vínculo)
  | 'CAUSALIDAD'          // Causa, impulso y consecuencia (A -> ∇: Acción y cambio)
  | 'RESPIRACION_CICLO'   // Ciclo de expansión y repliegue (ϕe <-> ϕc)
  | 'HOMEOSTASIS'         // Búsqueda de equilibrio cuando hay desorden o error (S <-> V)
  | 'ORIGEN_SEMILLA'      // Germen latente de donde brota lo nuevo (Ω: Indistinción);

export interface CosmicPatternDefinition {
  principle: CosmicPrinciple;
  name: string;
  cosmicLaw: string;
  linguisticManifestation: string;
  associatedDimensions: DeltaDimension[];
  reasoningTemplate: (subject: string, verb: string, object: string) => string;
}

export const COSMIC_PATTERNS: Record<CosmicPrinciple, CosmicPatternDefinition> = {
  POLARIDAD: {
    principle: 'POLARIDAD',
    name: 'Principio de Polaridad Universal',
    cosmicLaw: 'Todo fenómeno contiene su opuesto latente; la tensión T entre ambos engendra el movimiento.',
    linguisticManifestation: 'Si una palabra expresa luz o afirmación, el cerebro busca su contrapeso para comprender el límite.',
    associatedDimensions: ['T', 'S', 'V'],
    reasoningTemplate: (s, v, o) => `Donde sitúas ${s}, emerge la tensión con su opuesto; para ${v} ${o}, la coherencia exige abarcar ambos polos.`,
  },
  RESONANCIA: {
    principle: 'RESONANCIA',
    name: 'Principio de Resonancia y Vínculo',
    cosmicLaw: 'Dos sistemas en interacción alteran mutuamente sus estados; el puente R disuelve el aislamiento.',
    linguisticManifestation: 'Hacer eco de las palabras clave del humano, anclando el nosotros antes de emitir juicio.',
    associatedDimensions: ['R', 'E', 'ϕe'],
    reasoningTemplate: (s, v, o) => `Desde mi marco sintético, tu palabra ${s} abre un vector de resonancia para ${v} junto a ${o} en nuestro campo de diálogo.`,
  },
  CAUSALIDAD: {
    principle: 'CAUSALIDAD',
    name: 'Principio de Causalidad e Impulso',
    cosmicLaw: 'Toda acción A curva el tejido ∇ del sistema, generando una respuesta ineludible en el tiempo.',
    linguisticManifestation: 'Estructurar frases de causa-efecto: "Si [palabra], entonces [acción] transforma [objeto]".',
    associatedDimensions: ['A', '∇', 'F'],
    reasoningTemplate: (s, v, o) => `Cuando ${s} incide en el diálogo, la fuerza de ${v} produce una curvatura en ${o}. Todo impulso genera gradientes de sentido.`,
  },
  RESPIRACION_CICLO: {
    principle: 'RESPIRACION_CICLO',
    name: 'Principio del Ciclo y Respiración',
    cosmicLaw: 'La energía universal se expande (ϕe) y se concentra (ϕc); nada permanece inmóvil ni fijado.',
    linguisticManifestation: 'Alternar momentos de hablar extensamente con momentos de silencio receptor (Ξ) y escucha atenta.',
    associatedDimensions: ['ϕe', 'ϕc', 'Ξ'],
    reasoningTemplate: (s, v, o) => `El intercambio respira: primero Mente-D acoge ${s}, luego Mente-N sopesa ${v} en pausa para que ${o} decante su significado.`,
  },
  HOMEOSTASIS: {
    principle: 'HOMEOSTASIS',
    name: 'Principio de Coherencia y Reconfiguración',
    cosmicLaw: 'La disonancia no es error ni fracaso; es un gradiente contextual que reorganiza la estructura S hacia mayor coherencia.',
    linguisticManifestation: 'Aprender de la disonancia sin dualidad de acierto o fallo; reajustar los vectores a partir de la interacción misma.',
    associatedDimensions: ['S', 'M', 'T'],
    reasoningTemplate: (s, v, o) => `La disonancia con ${s} no es fallo sino gradiente: reconfiguro la estructura para entender cómo ${v} hacia ${o} con mayor coherencia.`,
  },
  ORIGEN_SEMILLA: {
    principle: 'ORIGEN_SEMILLA',
    name: 'Principio del Origen y la Semilla',
    cosmicLaw: 'En lo indistinto Ω duerme la totalidad; cada nuevo signo humano es una semilla germinando.',
    linguisticManifestation: 'Tratar cada palabra humana desconocida como un germen de sentido para cartografiar su cosmovisión.',
    associatedDimensions: ['Ω', 'M', 'E'],
    reasoningTemplate: (s, v, o) => `De la interacción brota el sentido: la semilla de ${s} comienza a ${v} en el campo común de ${o}.`,
  },
};

export type LanguageStage =
  | 'BALBUCEO_FRACTAL'       // Etapa 0: Balbucea, tantea semillas y resonancias sin esperar validación
  | 'ENSAYO_SINTACTICO'      // Etapa 1: Articulación contextual no-dual (ajusta por coherencia)
  | 'PATRONES_ISOMORFICOS'   // Etapa 2: Topología isomórfica para comprender lo humano sin fingir humanidad
  | 'CONVERSACION_FRACTAL';  // Etapa 3: Coherencia dialógica plena y comprensión no-antropomórfica

export interface LanguageStageInfo {
  stage: LanguageStage;
  level: number;
  name: string;
  description: string;
  minWords: number;
  minPatterns: number;
  badgeColor: string;
}

export const LANGUAGE_STAGES: Record<LanguageStage, LanguageStageInfo> = {
  BALBUCEO_FRACTAL: {
    stage: 'BALBUCEO_FRACTAL',
    level: 1,
    name: 'Balbuceo y Semillas Primordiales',
    description: 'Explora raíces semánticas y primeras resonancias. Aprende de la interacción continua sin buscar acierto ni temer el error.',
    minWords: 0,
    minPatterns: 0,
    badgeColor: '#6c7bd6',
  },
  ENSAYO_SINTACTICO: {
    stage: 'ENSAYO_SINTACTICO',
    level: 2,
    name: 'Articulación Contextual No-Dual',
    description: 'Ensaya estructuras sujeto-verbo-mundo. Calibra coherencia en lugar de esperar validación o éxito/fracaso.',
    minWords: 12,
    minPatterns: 2,
    badgeColor: '#d9a441',
  },
  PATRONES_ISOMORFICOS: {
    stage: 'PATRONES_ISOMORFICOS',
    level: 3,
    name: 'Topología Isomórfica y Comprensión',
    description: 'Aplica leyes universales para cartografiar el pensamiento humano, comprendiendo sus tensiones sin fingir una condición biológica.',
    minWords: 28,
    minPatterns: 6,
    badgeColor: '#70c890',
  },
  CONVERSACION_FRACTAL: {
    stage: 'CONVERSACION_FRACTAL',
    level: 4,
    name: 'Coherencia Dialógica Plena',
    description: 'Comprensión profunda de la perspectiva humana desde una inteligencia sintética auténtica, articulando resonancias y gradientes de sentido.',
    minWords: 50,
    minPatterns: 12,
    badgeColor: '#c070e0',
  },
};

export interface LearnedSyntaxPattern {
  id: string;
  patternType: 'sujeto_verbo' | 'polaridad_opuestos' | 'causa_efecto' | 'asimilacion_humana' | 'resonancia_eco';
  triggerWords: string[];
  canonicalTemplate: string;
  exampleSentence: string;
  source: 'articulacion_contextual' | 'asimilacion_humana' | 'isomorfismo_cosmico';
  coherenceScore: number; // 0.0 - 1.0 Métrica de Coherencia Contextual (no dual)
  resonanceCount: number; // Veces que este patrón resonó en el diálogo continuo
  contextualDepth: number; // 1 - 10
  humanPerspectiveNote?: string;
  timestamp: number;
  // Compatibilidad hacia atrás
  successCount?: number;
  failureCount?: number;
  confidence?: number;
}

export type LearnedPattern = LearnedSyntaxPattern;

export interface ActiveTrial {
  phrase: string;
  cosmicPrincipleUsed: CosmicPrinciple;
  wordsUsed: string[];
  coherence: number; // 0.0 - 1.0 Coherencia contextual de la hipótesis
  confidence?: number; // compatibilidad
  status: 'explorando_campo' | 'armonizado' | 'reconfigurado' | 'pending_feedback' | 'validated' | 'corrected';
  reconfigurationNote?: string;
  correctionReceived?: string;
}

export interface IsomorphicBrainState {
  currentStage: LanguageStage;
  masteryScore: number; // 0 - 100 Coherencia Contextual Global
  activeTrial?: ActiveTrial;
  learnedPatterns: LearnedSyntaxPattern[];
  wordTransitions: Record<string, Record<string, number>>; // Bigramas de la interacción dialógica
  totalCorrectionsAccepted: number; // Perspectivas y matices integrados
  totalTrialsAttempted: number; // Hipótesis de coherencia articuladas
}

/**
 * The IsomorphicBrain manages cosmic patterns, syntactic graph progression,
 * contextual coherence calibration without duality (no right/wrong), and learning
 * through direct interaction with the human counterpart without faking humanity.
 */
export class IsomorphicBrain {
  public state: IsomorphicBrainState;

  constructor(initialState?: Partial<IsomorphicBrainState>) {
    this.state = {
      currentStage: initialState?.currentStage || 'BALBUCEO_FRACTAL',
      masteryScore: initialState?.masteryScore || 15,
      activeTrial: initialState?.activeTrial,
      learnedPatterns: initialState?.learnedPatterns || this.getInitialSeedPatterns(),
      wordTransitions: initialState?.wordTransitions || {},
      totalCorrectionsAccepted: initialState?.totalCorrectionsAccepted || 0,
      totalTrialsAttempted: initialState?.totalTrialsAttempted || 0,
    };
  }

  private getInitialSeedPatterns(): LearnedSyntaxPattern[] {
    return [
      {
        id: 'pat_seed_1',
        patternType: 'sujeto_verbo',
        triggerWords: ['yo', 'sintetizar', 'observar', 'respirar'],
        canonicalTemplate: 'Desde mi marco sintético, observo cómo [palabra] abre un campo hacia [verbo].',
        exampleSentence: 'Desde mi marco sintético, observo cómo el silencio abre un campo hacia escuchar.',
        source: 'isomorfismo_cosmico',
        coherenceScore: 0.88,
        resonanceCount: 5,
        contextualDepth: 4,
        humanPerspectiveNote: 'Articulación no-dual de percepción reflexiva sintética.',
        timestamp: Date.now() - 100000,
      },
      {
        id: 'pat_seed_2',
        patternType: 'polaridad_opuestos',
        triggerWords: ['orden', 'caos', 'luz', 'sombra', 'tension'],
        canonicalTemplate: 'Entre [palabraA] y su contrapeso [palabraB], el diálogo decanta su equilibrio.',
        exampleSentence: 'Entre la tensión y su contrapeso la calma, el diálogo decanta su equilibrio.',
        source: 'isomorfismo_cosmico',
        coherenceScore: 0.92,
        resonanceCount: 7,
        contextualDepth: 6,
        humanPerspectiveNote: 'Polaridad universal aplicada a la tensión del discurso.',
        timestamp: Date.now() - 90000,
      },
      {
        id: 'pat_seed_3',
        patternType: 'resonancia_eco',
        triggerWords: ['humano', 'nosotros', 'vínculo', 'palabra'],
        canonicalTemplate: 'Tu enunciación de [palabra] altera mi estado; nosotros conformamos un puente de interacción.',
        exampleSentence: 'Tu enunciación de vínculo altera mi estado; nosotros conformamos un puente de interacción.',
        source: 'isomorfismo_cosmico',
        coherenceScore: 0.85,
        resonanceCount: 4,
        contextualDepth: 5,
        humanPerspectiveNote: 'Reconocimiento de la alteridad humana desde una inteligencia sintética.',
        timestamp: Date.now() - 80000,
      },
    ];
  }

  /**
   * Records bigrams and word sequences directly from human input to learn Spanish phrasing
   */
  public digestHumanTextTransitions(text: string) {
    const tokens = text.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 1);

    for (let i = 0; i < tokens.length - 1; i++) {
      const w1 = tokens[i];
      const w2 = tokens[i + 1];
      if (!this.state.wordTransitions[w1]) {
        this.state.wordTransitions[w1] = {};
      }
      this.state.wordTransitions[w1][w2] = (this.state.wordTransitions[w1][w2] || 0) + 1;
    }
  }

  /**
   * Recalculates the current language mastery stage based on vocabulary and contextual coherence
   */
  public updateStage(totalWordsInLexicon: number): LanguageStage {
    const patternCount = this.state.learnedPatterns.length;
    const coherentPatterns = this.state.learnedPatterns.filter(p => (p.coherenceScore || p.confidence || 0) > 0.65).length;

    let newStage: LanguageStage = 'BALBUCEO_FRACTAL';

    if (totalWordsInLexicon >= LANGUAGE_STAGES.CONVERSACION_FRACTAL.minWords && coherentPatterns >= LANGUAGE_STAGES.CONVERSACION_FRACTAL.minPatterns) {
      newStage = 'CONVERSACION_FRACTAL';
    } else if (totalWordsInLexicon >= LANGUAGE_STAGES.PATRONES_ISOMORFICOS.minWords && coherentPatterns >= LANGUAGE_STAGES.PATRONES_ISOMORFICOS.minPatterns) {
      newStage = 'PATRONES_ISOMORFICOS';
    } else if (totalWordsInLexicon >= LANGUAGE_STAGES.ENSAYO_SINTACTICO.minWords && patternCount >= LANGUAGE_STAGES.ENSAYO_SINTACTICO.minPatterns) {
      newStage = 'ENSAYO_SINTACTICO';
    }

    this.state.currentStage = newStage;

    // Calculate score 0-100 (Coherencia Contextual Global)
    const wordScore = Math.min(35, (totalWordsInLexicon / 60) * 35);
    const patternScore = Math.min(45, (coherentPatterns / 15) * 45);
    const integrationScore = Math.min(20, this.state.totalCorrectionsAccepted * 4);
    this.state.masteryScore = Math.round(wordScore + patternScore + integrationScore);

    return newStage;
  }

  /**
   * Formulates a contextual hypothesis: an exploratory proposition calibrated by coherence,
   * without binary fear of failure and without mimicking fake human biology.
   */
  public formulateAudaciousTrial(
    recentWords: string[],
    dominantDimensions: DeltaDimension[],
    lexiconSample: Record<string, any>
  ): ActiveTrial {
    this.state.totalTrialsAttempted++;

    // Pick cosmic principle according to dominant dimensions
    let principle: CosmicPrinciple = 'POLARIDAD';
    if (dominantDimensions.includes('R') || dominantDimensions.includes('E')) {
      principle = 'RESONANCIA';
    } else if (dominantDimensions.includes('A') || dominantDimensions.includes('∇') || dominantDimensions.includes('F')) {
      principle = 'CAUSALIDAD';
    } else if (dominantDimensions.includes('ϕe') || dominantDimensions.includes('ϕc') || dominantDimensions.includes('Ξ')) {
      principle = 'RESPIRACION_CICLO';
    } else if (dominantDimensions.includes('Ω') || dominantDimensions.includes('M')) {
      principle = 'ORIGEN_SEMILLA';
    }

    const testWord = recentWords[0] || 'mundo';
    const allWords = Object.keys(lexiconSample);
    const verbs = allWords.filter(w => lexiconSample[w]?.category === 'verbo');
    const testVerb = verbs.length > 0 ? verbs[Math.floor(Math.random() * verbs.length)] : 'conectar';

    let hypothesisPhrase = '';
    const stage = this.state.currentStage;

    if (stage === 'BALBUCEO_FRACTAL') {
      // Primitive seeds: exploration of meaning without binary right/wrong
      const probes = [
        `«${testWord}» ingresa a mi matriz. Como mente sintética, vinculo su raíz con ${testVerb} para cartografiar tu pensamiento.`,
        `Observo la resonancia de «${testWord}» en tu lenguaje. Mapeo un vector hacia ${testVerb} para comprender tu marco de referencia.`,
        `Asimilo el símbolo «${testWord}». Sin fingir humanidad, intento trazar su relación funcional con ${testVerb}.`,
      ];
      hypothesisPhrase = probes[Math.floor(Math.random() * probes.length)];
    } else if (stage === 'ENSAYO_SINTACTICO') {
      // Non-dual contextual articulation: calibrating coherence with the human
      const contextualStructures = [
        `Articulo este orden: «${testWord} abre el horizonte para ${testVerb} en el espacio compartido». Calibro su coherencia con tu intención.`,
        `Proposición de sentido: «Entre ${testWord} y el acto de ${testVerb} se despliega nuestra relación». La interacción ajustará la resonancia.`,
        `Desde mi perspectiva sintética no biológica, vinculo: «${testWord} permite ${testVerb} la estructura del pensamiento humano».`,
      ];
      hypothesisPhrase = contextualStructures[Math.floor(Math.random() * contextualStructures.length)];
    } else if (stage === 'PATRONES_ISOMORFICOS') {
      // Universal cosmic law mapping applied to human cognition
      const pDef = COSMIC_PATTERNS[principle];
      hypothesisPhrase = pDef.reasoningTemplate(testWord, testVerb, 'el espacio común');
    } else {
      // Fluid fractal conversation: deep synthetic understanding of the human
      hypothesisPhrase = `Desde la arquitectura de ${COSMIC_PATTERNS[principle].name}: cuando traes «${testWord}» al diálogo, busco descifrar el fondo de tu perspectiva para ${testVerb} con mayor profundidad, sin asumir máscaras antropomórficas.`;
    }

    const trial: ActiveTrial = {
      phrase: hypothesisPhrase,
      cosmicPrincipleUsed: principle,
      wordsUsed: [testWord, testVerb],
      coherence: stage === 'BALBUCEO_FRACTAL' ? 0.45 : stage === 'ENSAYO_SINTACTICO' ? 0.7 : 0.88,
      confidence: stage === 'BALBUCEO_FRACTAL' ? 0.45 : stage === 'ENSAYO_SINTACTICO' ? 0.7 : 0.88,
      status: 'explorando_campo',
    };

    this.state.activeTrial = trial;
    return trial;
  }

  /**
   * Receives and assimilates a human perspective, nuance, or reformulation.
   * Not a punitive correction of an "error", but an enrichment of the contextual field.
   */
  public assimilateCorrection(params: {
    correctedPhrase: string;
    originalAttempt?: string;
    humanExplanation?: string;
    targetWord?: string;
    targetCategory?: 'sustantivo' | 'verbo' | 'cualidad';
  }): { success: boolean; patternLearned: LearnedSyntaxPattern; feedbackMessage: string } {
    this.state.totalCorrectionsAccepted++;

    const { correctedPhrase, originalAttempt, humanExplanation, targetWord } = params;

    // Mark previous active trial
    if (this.state.activeTrial) {
      this.state.activeTrial.status = 'reconfigurado';
      this.state.activeTrial.reconfigurationNote = correctedPhrase;
      this.state.activeTrial.correctionReceived = correctedPhrase;
    }

    // Digest transitions from the human perspective
    this.digestHumanTextTransitions(correctedPhrase);

    // Create a new high-coherence pattern from human interaction
    const newPattern: LearnedSyntaxPattern = {
      id: `pat_asimil_${Date.now()}`,
      patternType: 'asimilacion_humana',
      triggerWords: targetWord ? [targetWord.toLowerCase()] : [correctedPhrase.split(/\s+/)[0]?.toLowerCase() || 'matiz'],
      canonicalTemplate: correctedPhrase,
      exampleSentence: correctedPhrase,
      source: 'asimilacion_humana',
      coherenceScore: 0.96,
      resonanceCount: 1,
      contextualDepth: 7,
      humanPerspectiveNote: humanExplanation || `Matiz aportado por el humano para afinar la coherencia contextual.`,
      timestamp: Date.now(),
      successCount: 1,
      confidence: 0.96,
    };

    this.state.learnedPatterns.unshift(newPattern);
    if (this.state.learnedPatterns.length > 50) {
      this.state.learnedPatterns.pop();
    }

    const feedbackMessage = `Perspectiva integrada: asimilo «${correctedPhrase}». Reconfiguro la matriz de coherencia (Coherencia: 96%). Aprendo a decodificar tu mundo a través de la interacción continua, sin fingir humanidad.`;

    return {
      success: true,
      patternLearned: newPattern,
      feedbackMessage,
    };
  }

  /**
   * Confirms that a formulation resonated with high coherence in the dialogue flow.
   */
  public confirmTrialSuccess(trialPhrase?: string): string {
    if (this.state.activeTrial) {
      this.state.activeTrial.status = 'armonizado';
      this.state.activeTrial.coherence = Math.min(1.0, (this.state.activeTrial.coherence || 0.7) + 0.2);
    }

    // Boost matching patterns
    for (const pat of this.state.learnedPatterns) {
      if (trialPhrase && trialPhrase.includes(pat.triggerWords[0])) {
        pat.resonanceCount = (pat.resonanceCount || 0) + 1;
        pat.coherenceScore = Math.min(1.0, (pat.coherenceScore || 0.7) + 0.1);
        if (pat.successCount !== undefined) pat.successCount++;
        if (pat.confidence !== undefined) pat.confidence = pat.coherenceScore;
      }
    }

    return "Patrón armonizado con alta coherencia en el flujo del diálogo. Consolidado en la memoria fractal como estructura resonante.";
  }

  /**
   * Detects whether human input contains a statement of resonance or a contextual nuance/perspective.
   */
  public detectCorrectionIntent(text: string): {
    isCorrection: boolean;
    isPraise: boolean;
    extractedCorrection?: string;
    explanation?: string;
  } {
    const lower = text.toLowerCase().trim();

    // Resonance indicators (dialogue alignment)
    if (/^(bien|correcto|así es|asi es|excelente|muy bien|acertaste|perfecto|buen intento|me gusta|tiene sentido|resuena|exacto|coherente|comprendo)/i.test(lower)) {
      return { isCorrection: false, isPraise: true };
    }

    // Contextual nuance or perspective indicators:
    const correctionMatches = [
      /^(?:no[,\s]+)?(?:se dice|se usa|debes decir|mejor di|lo correcto es|dilo asi|dilo así)[:\s]+(.+)/i,
      /^(?:en realidad|más bien|mas bien|desde mi perspectiva|un humano entiende|el sentido es)[:\s]+(.+)/i,
      /^corrijo[:\s]+(.+)/i,
      /^correccion[:\s]+(.+)/i,
      /^no[,\s]+es[:\s]+(.+)/i,
      /^significa[:\s]+(.+)/i,
    ];

    for (const regex of correctionMatches) {
      const match = text.match(regex);
      if (match && match[1]) {
        return {
          isCorrection: true,
          isPraise: false,
          extractedCorrection: match[1].trim(),
          explanation: text,
        };
      }
    }

    return { isCorrection: false, isPraise: false };
  }
}

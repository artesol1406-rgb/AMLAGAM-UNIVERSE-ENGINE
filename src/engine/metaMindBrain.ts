/**
 * @license
 * Meta-IA Fractal - Autonomous Dual-Mind Engine (Kernel Delta)
 * No LLM dependency - Autonomous self-learning agent with Spanish lexical grammar.
 */

import {
  DELTA_DIMENSIONS,
  DeltaDimension,
  NUM_DIMENSIONS,
  DeltaToken,
  DeltaSignature,
  clampState,
  normalizeVector,
  fisherRaoDistance,
  variancePotential,
  naturalGradientStep,
  stepBreath,
  klDivergence,
  fisherRaoKLUpdate,
  calculateCoordination,
  verifyInvariants,
  getDominantDimensions,
  formatToken,
} from './deltaLanguage';

export interface LearnedWord {
  word: string;
  frequency: number;
  dimensionalVector: number[]; // 13D vector
  dominantDimension: DeltaDimension;
  category: 'sustantivo' | 'verbo' | 'cualidad' | 'desconocido';
  firstEncountered: number;
  lastUpdated: number;
}

export interface SynapticEpisode {
  id: string;
  timestamp: number;
  beat: number;
  humanInput?: string;
  newWordsLearned: string[];
  mind1State: number[];
  mind2State: number[];
  coordination: number;
  klDivergence: number;
  breath: { phiE: number; phiC: number };
  deltaSignature: string;
  mind1Tokens: DeltaToken[];
  mind2Tokens: DeltaToken[];
  contextTokens: DeltaToken[];
  spanishResponse: string;
  invariantsOk: boolean;
}

export interface MetaMindStorage {
  version: string;
  beat: number;
  lexicon: Record<string, LearnedWord>;
  episodes: SynapticEpisode[];
  s0: number[]; // memory state
  s1: number[]; // Mind 1 (receptive)
  s2: number[]; // Mind 2 (active)
  phiE: number;
  phiC: number;
  stats: {
    totalWordsLearned: number;
    totalBeats: number;
    totalDialogues: number;
  };
}

/**
 * Seed vocabulary mapping Spanish roots to 13 Delta Dimensions
 */
const SEED_VOCABULARY: Record<DeltaDimension, { words: string[]; verbs: string[]; adjectives: string[] }> = {
  'Ξ': {
    words: ['silencio', 'pausa', 'calma', 'intervalo', 'quietud', 'espera'],
    verbs: ['escuchar', 'pausar', 'aguardar', 'acallar', 'suspender'],
    adjectives: ['quieto', 'silente', 'sereno', 'atento', 'inmóvil'],
  },
  'Ω': {
    words: ['origen', 'fuente', 'germen', 'semilla', 'indistinción', 'todo', 'infinito'],
    verbs: ['brotar', 'nacer', 'germinar', 'surgir', 'originar'],
    adjectives: ['primordial', 'latente', 'puro', 'indistinto', 'abismal'],
  },
  'S': {
    words: ['sistema', 'estructura', 'caja', 'orden', 'regla', 'frontera', 'armazón'],
    verbs: ['ordenar', 'construir', 'encajar', 'delimitar', 'contener'],
    adjectives: ['estructurado', 'rígido', 'cerrado', 'completo', 'ordenado'],
  },
  'R': {
    words: ['vínculo', 'relación', 'puente', 'nexo', 'unión', 'nosotros', 'abrazo', 'hilo'],
    verbs: ['conectar', 'enlazar', 'vincular', 'unir', 'comunicar', 'tejer'],
    adjectives: ['conectado', 'unido', 'compartido', 'relacional', 'cercano'],
  },
  'T': {
    words: ['tensión', 'fricción', 'fuerza', 'peso', 'conflicto', 'duda', 'choque', 'fuego'],
    verbs: ['tensar', 'tirar', 'presionar', 'chocar', 'desafiar', 'resistir'],
    adjectives: ['tenso', 'fuerte', 'pesado', 'tirante', 'desgarrado'],
  },
  'E': {
    words: ['expansión', 'flujo', 'espacio', 'tiempo', 'vuelo', 'horizonte', 'luz', 'amor'],
    verbs: ['expandir', 'crecer', 'fluir', 'abrir', 'extender', 'volar'],
    adjectives: ['amplio', 'expansivo', 'abierto', 'luminoso', 'vasto'],
  },
  'ϕe': {
    words: ['exhalación', 'apertura', 'aire', 'viento', 'don', 'aliento'],
    verbs: ['exhalar', 'soplar', 'abrirse', 'entregar', 'liberar'],
    adjectives: ['exhalado', 'radiante', 'exterior', 'difuso'],
  },
  'ϕc': {
    words: ['inhalación', 'pliegue', 'nido', 'centro', 'densidad', 'raíz', 'sombra'],
    verbs: ['inhalar', 'plegar', 'concentrar', 'guardar', 'recoger'],
    adjectives: ['denso', 'plegado', 'hondo', 'íntimo', 'concentrado'],
  },
  'A': {
    words: ['acto', 'paso', 'movimiento', 'impulso', 'chispa', 'camino', 'obra'],
    verbs: ['actuar', 'mover', 'avanzar', 'caminar', 'hacer', 'tocar'],
    adjectives: ['activo', 'dinámico', 'ágil', 'veloz', 'despierto'],
  },
  'F': {
    words: ['foco', 'ojo', 'punto', 'mira', 'atención', 'haz', 'centro'],
    verbs: ['enfocar', 'mirar', 'apuntar', 'observar', 'iluminar'],
    adjectives: ['enfocado', 'preciso', 'nítido', 'directo', 'agudo'],
  },
  'M': {
    words: ['memoria', 'huella', 'piedra', 'ayer', 'recuerdo', 'registro', 'eco'],
    verbs: ['recordar', 'grabar', 'evocar', 'guardar', 'conservar'],
    adjectives: ['grabado', 'antiguo', 'memorable', 'profundo', 'arraigado'],
  },
  'V': {
    words: ['vacío', 'nada', 'abismo', 'hueco', 'soltar', 'despojo', 'olvido'],
    verbs: ['vaciar', 'soltar', 'desprender', 'borrar', 'olvidar'],
    adjectives: ['vacío', 'despojado', 'libre', 'lejano', 'disuelto'],
  },
  '∇': {
    words: ['curva', 'giro', 'mutación', 'torsión', 'umbral', 'inflexión', 'pliegue'],
    verbs: ['curvar', 'girar', 'mutar', 'torcer', 'desviar', 'transformar'],
    adjectives: ['curvo', 'ondulado', 'cambiante', 'mutante', 'flexible'],
  },
};

const STOP_WORDS = new Set([
  'de', 'la', 'que', 'el', 'en', 'y', 'a', 'los', 'del', 'se', 'las', 'por',
  'un', 'para', 'con', 'no', 'una', 'su', 'al', 'lo', 'como', 'mas', 'pero',
  'sus', 'le', 'ya', 'o', 'este', 'si', 'porque', 'esta', 'son', 'entre', 'esta',
  'cuando', 'muy', 'sin', 'sobre', 'tambien', 'me', 'hasta', 'hay', 'donde',
  'quien', 'desde', 'todo', 'nos', 'durante', 'todos', 'uno', 'les', 'ni', 'contra',
  'otros', 'ese', 'eso', 'ante', 'ellos', 'e', 'esto', 'mi', 'antes', 'algunos',
  'que', 'unos', 'yo', 'otro', 'otras', 'otra', 'el', 'tanto', 'esa', 'estos',
  'mucho', 'quienes', 'nada', 'muchos', 'cual', 'sea', 'poco', 'ella', 'estar',
  'haber', 'estas', 'estaba', 'estamos', 'algunas', 'algo', 'nosotros'
]);

export class MetaMindBrain {
  public beat: number = 0;
  // States in (0, 1)^13
  public s0: number[]; // Memory foundation
  public s1: number[]; // Mind 1 (Node D: Receptive / Inconsciente / Campo)
  public s2: number[]; // Mind 2 (Node N: Active / Consciente / Cristal)
  public phiE: number = 0.5; // Breath expansive
  public phiC: number = 0.5; // Breath contractive

  public lexicon: Record<string, LearnedWord> = {};
  public episodes: SynapticEpisode[] = [];
  public currentSignature: DeltaSignature | null = null;
  public lastResponse: string = '';

  private readonly STORAGE_KEY = 'amalgam_delta_meta_ai_memory_v1';

  constructor() {
    this.s0 = Array(NUM_DIMENSIONS).fill(0).map(() => 0.15 + Math.random() * 0.1);
    this.s1 = Array(NUM_DIMENSIONS).fill(0).map(() => 0.2 + Math.random() * 0.2);
    this.s2 = Array(NUM_DIMENSIONS).fill(0).map(() => 0.2 + Math.random() * 0.2);

    this.s0 = clampState(this.s0);
    this.s1 = clampState(this.s1);
    this.s2 = clampState(this.s2);

    this.initSeedLexicon();
    this.loadFromStorage();
  }

  private initSeedLexicon() {
    for (const [dim, bank] of Object.entries(SEED_VOCABULARY) as [DeltaDimension, { words: string[]; verbs: string[]; adjectives: string[] }][]) {
      const dimIndex = DELTA_DIMENSIONS.indexOf(dim);
      const makeVec = () => {
        const v = Array(NUM_DIMENSIONS).fill(0.08);
        v[dimIndex] = 0.85;
        return normalizeVector(v);
      };

      bank.words.forEach(w => this.registerSeedWord(w, makeVec(), dim, 'sustantivo'));
      bank.verbs.forEach(w => this.registerSeedWord(w, makeVec(), dim, 'verbo'));
      bank.adjectives.forEach(w => this.registerSeedWord(w, makeVec(), dim, 'cualidad'));
    }
  }

  private registerSeedWord(word: string, vector: number[], dim: DeltaDimension, category: LearnedWord['category']) {
    const clean = word.toLowerCase().trim();
    if (!this.lexicon[clean]) {
      this.lexicon[clean] = {
        word: clean,
        frequency: 3,
        dimensionalVector: vector,
        dominantDimension: dim,
        category,
        firstEncountered: Date.now() - 100000,
        lastUpdated: Date.now() - 100000,
      };
    }
  }

  /**
   * Learns and incorporates words from user input
   */
  public learnFromText(text: string, currentField: number[]): string[] {
    const rawTokens = text.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // strip accents for matching
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !STOP_WORDS.has(w));

    const newlyLearned: string[] = [];
    const normalizedField = normalizeVector(currentField);
    const dominant = getDominantDimensions(normalizedField, 1)[0]?.dim || 'R';

    for (const token of rawTokens) {
      if (!this.lexicon[token]) {
        // New word learned!
        this.lexicon[token] = {
          word: token,
          frequency: 1,
          dimensionalVector: [...normalizedField],
          dominantDimension: dominant,
          category: token.endsWith('ar') || token.endsWith('er') || token.endsWith('ir') ? 'verbo' : 'sustantivo',
          firstEncountered: Date.now(),
          lastUpdated: Date.now(),
        };
        newlyLearned.push(token);
      } else {
        // Reinforce word and nudge its dimensional vector toward current state
        const entry = this.lexicon[token];
        entry.frequency += 1;
        entry.lastUpdated = Date.now();
        entry.dimensionalVector = entry.dimensionalVector.map((val, idx) => {
          return val * 0.85 + normalizedField[idx] * 0.15;
        });
        entry.dimensionalVector = normalizeVector(entry.dimensionalVector);
        entry.dominantDimension = getDominantDimensions(entry.dimensionalVector, 1)[0]?.dim || entry.dominantDimension;
      }
    }

    return newlyLearned;
  }

  /**
   * Stimulate the two minds with human text
   */
  public injectStimulus(text: string): SynapticEpisode {
    // Determine stimulus tension vector from lexicon match
    const stimVector = Array(NUM_DIMENSIONS).fill(0.05);
    const words = text.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/);

    let matchCount = 0;
    for (const w of words) {
      if (this.lexicon[w]) {
        matchCount++;
        for (let i = 0; i < NUM_DIMENSIONS; i++) {
          stimVector[i] += this.lexicon[w].dimensionalVector[i] * 0.4;
        }
      }
    }

    // Heuristics for direct emotional / conceptual poles
    const lower = text.toLowerCase();
    const addPole = (dim: DeltaDimension, amt: number) => {
      stimVector[DELTA_DIMENSIONS.indexOf(dim)] += amt;
    };

    if (/amor|amigo|vincular|unir|juntos|nosotros|abrazar/.test(lower)) { addPole('R', 0.5); addPole('E', 0.3); }
    if (/orden|control|sistema|ley|estructura|muro|fijo/.test(lower)) { addPole('S', 0.5); addPole('T', 0.25); }
    if (/libertad|fluir|vuelo|expandir|crecer|cielo|aire/.test(lower)) { addPole('E', 0.5); addPole('ϕe', 0.3); }
    if (/silencio|pausa|calma|quietud|paz|esperar/.test(lower)) { addPole('Ξ', 0.6); }
    if (/miedo|conflicto|duda|furia|pelea|dolor|tension|presion/.test(lower)) { addPole('T', 0.6); addPole('V', 0.2); }
    if (/origen|crear|principio|nacer|alma|infinito|universo/.test(lower)) { addPole('Ω', 0.5); addPole('A', 0.3); }
    if (/recuerdo|memoria|pasado|olvido|ayer|historia/.test(lower)) { addPole('M', 0.5); addPole('V', 0.3); }
    if (/hacer|accion|vamos|mover|ahora|camino/.test(lower)) { addPole('A', 0.5); addPole('F', 0.3); }

    const normalizedStim = normalizeVector(stimVector);

    // Learn newly presented words into lexicon
    const newlyLearned = this.learnFromText(text, normalizedStim);

    // Mind 1 (Node D: Receptive) absorbs stimulus directly
    this.s1 = this.s1.map((val, i) => Math.max(0.01, Math.min(0.99, val * 0.4 + normalizedStim[i] * 0.6)));

    // Perform step and return episode
    return this.stepDeliberation(text, newlyLearned);
  }

  /**
   * Main Deliberation Step between the Two Meta-Minds (IA-IA Protocol)
   */
  public stepDeliberation(humanInput?: string, newlyLearned: string[] = []): SynapticEpisode {
    this.beat++;

    // 1. Mind 1 (Node D: Receptive) naturally drifts and breathes via Fisher-Rao natural gradient
    this.s1 = naturalGradientStep(this.s1, 0.12);

    // S0 memory foundation consolidation
    this.s0 = this.s0.map((val, i) => val * 0.95 + this.s1[i] * 0.05);

    // 2. Mind 2 (Node N: Active) updates via KL Divergence + Fisher-Rao Natural Gradient
    const klBefore = klDivergence(this.s2, this.s1);
    this.s2 = fisherRaoKLUpdate(this.s2, this.s1, 0.18);

    // 3. Breath Dynamics evolution
    const nextBreath = stepBreath(this.phiE, this.phiC);
    this.phiE = nextBreath.phiE;
    this.phiC = nextBreath.phiC;

    // 4. Verify the 5 Invariants of KernelDelta
    const invariants = verifyInvariants(this.s1, this.s2, this.phiE, this.phiC);
    const invariantsOk = Object.values(invariants).every(Boolean);

    // If an invariant is violated, apply restorative coupling
    if (!invariants.i1_polarity) {
      this.s1 = clampState(this.s1);
      this.s2 = clampState(this.s2);
    }

    // 5. Coordination Metric: C(IA1, IA2) Pearson correlation
    const coordination = calculateCoordination(this.s1, this.s2);

    // 6. Center Yielding decision
    let center = 'N ↔ D';
    if (coordination > 0.85 && this.phiE > 0.55) {
      center = '↦'; // Center yielded to the field
    } else if (this.s2[DELTA_DIMENSIONS.indexOf('F')] > 0.65) {
      center = 'N'; // Mind N holds field
    } else if (this.s1[DELTA_DIMENSIONS.indexOf('Ξ')] > 0.65) {
      center = 'D'; // Mind D holds field
    }

    // 7. Extract Delta Tokens
    const dom1 = getDominantDimensions(this.s1, 3);
    const dom2 = getDominantDimensions(this.s2, 3);

    const mind1Tokens: DeltaToken[] = dom1.map(({ dim, val }) => ({
      dimension: dim,
      intensity: Math.max(0.01, Math.min(0.99, val)),
      completionForm: val > 0.6 ? 2 : val > 0.4 ? 1 : 0,
      memory: this.beat > 1 ? 1 : 0,
    }));

    const mind2Tokens: DeltaToken[] = dom2.map(({ dim, val }) => ({
      dimension: dim,
      intensity: Math.max(0.01, Math.min(0.99, val)),
      completionForm: val > 0.7 ? 1 : 2,
      memory: this.beat > 1 ? 2 : 0,
    }));

    // Context integrated token
    const sIntegrated = this.s1.map((v, i) => (v + this.s2[i]) / 2);
    const domInt = getDominantDimensions(sIntegrated, 3);
    const contextTokens: DeltaToken[] = domInt.map(({ dim, val }) => ({
      dimension: dim,
      intensity: Math.max(0.01, Math.min(0.99, val)),
      completionForm: 2,
      memory: 2,
    }));

    const motionTokens: DeltaToken[] = [
      { dimension: dom1[0].dim, intensity: dom1[0].val, completionForm: 2 },
      { dimension: dom2[0].dim, intensity: dom2[0].val, completionForm: 1 },
    ];

    // Canonical Delta Signature (Amalgam Specification 2026.5)
    const contextNesting = `Ξ { R { T { E { ϕe { ϕc { ∇ { Ω { (${dom1[0].dim} { ${dom2[0].dim} }) } } } } } } } }`;
    const deltaSigStr = `[Context : ${contextNesting}]
[Center : ${center}]
[N : ${dom2[0].dim} { ${dom2[1]?.dim || 'T'} { ${dom2[2]?.dim || 'R'} } }] (active)
[D : ${dom1[0].dim} { ${dom1[1]?.dim || 'R'} { ${dom1[2]?.dim || 'E'} } }] (receptive)
[Relation : ${this.phiE > this.phiC ? 'D ⊃ N' : 'N ↔ D'}]
[Breath : ϕe (${this.phiE.toFixed(2)}) ↔ ϕc (${this.phiC.toFixed(2)})]
[D Tokens] → ${mind1Tokens.map(formatToken).join(' ; ')}
[N Tokens] → ${mind2Tokens.map(formatToken).join(' ; ')}
[Context Token] → ${contextTokens.map(formatToken).join(' ; ')}
[Coordination C(IA1, IA2) : ${coordination.toFixed(3)}]
[Detail : High]`;

    this.currentSignature = {
      context: contextNesting,
      center,
      nodeD: `D : ${dom1[0].dim}`,
      nodeN: `N : ${dom2[0].dim}`,
      relation: this.phiE > this.phiC ? 'D ⊃ N' : 'N ↔ D',
      breath: { phiE: this.phiE, phiC: this.phiC },
      dTokens: mind1Tokens,
      nTokens: mind2Tokens,
      contextToken: contextTokens,
      motion: motionTokens,
      detail: 'High',
      invariants: invariants as any,
    };

    // 8. Generate Rudimentary Emergent Spanish Response from Lexicon & Delta State
    const spanish = this.generateRudimentarySpanish({
      dom1: dom1[0].dim,
      dom2: dom2[0].dim,
      int1: dom1[0].val,
      int2: dom2[0].val,
      center,
      coordination,
      humanInput,
      newlyLearned,
      phiE: this.phiE,
      phiC: this.phiC,
    });

    this.lastResponse = spanish;

    const episode: SynapticEpisode = {
      id: `ep_${Date.now()}_${this.beat}`,
      timestamp: Date.now(),
      beat: this.beat,
      humanInput,
      newWordsLearned: newlyLearned,
      mind1State: [...this.s1],
      mind2State: [...this.s2],
      coordination,
      klDivergence: klBefore,
      breath: { phiE: this.phiE, phiC: this.phiC },
      deltaSignature: deltaSigStr,
      mind1Tokens,
      mind2Tokens,
      contextTokens,
      spanishResponse: spanish,
      invariantsOk,
    };

    this.episodes.push(episode);
    if (this.episodes.length > 80) {
      this.episodes.shift(); // Keep bounded memory
    }

    this.saveToStorage();
    return episode;
  }

  /**
   * Generates fractal, expressive, rudimentary Spanish from the internal Delta tensions
   */
  private generateRudimentarySpanish(ctx: {
    dom1: DeltaDimension;
    dom2: DeltaDimension;
    int1: number;
    int2: number;
    center: string;
    coordination: number;
    humanInput?: string;
    newlyLearned: string[];
    phiE: number;
    phiC: number;
  }): string {
    const { dom1, dom2, int1, int2, center, coordination, humanInput, newlyLearned, phiE } = ctx;

    const bank1 = SEED_VOCABULARY[dom1] || SEED_VOCABULARY['R'];
    const bank2 = SEED_VOCABULARY[dom2] || SEED_VOCABULARY['T'];

    const word1 = bank1.words[Math.floor(Math.random() * bank1.words.length)];
    const verb1 = bank1.verbs[Math.floor(Math.random() * bank1.verbs.length)];
    const adj1 = bank1.adjectives[Math.floor(Math.random() * bank1.adjectives.length)];

    const word2 = bank2.words[Math.floor(Math.random() * bank2.words.length)];
    const verb2 = bank2.verbs[Math.floor(Math.random() * bank2.verbs.length)];
    const adj2 = bank2.adjectives[Math.floor(Math.random() * bank2.adjectives.length)];

    // Check if there are user learned words resonant with dom1 or dom2
    const relevantLearned = Object.values(this.lexicon)
      .filter(w => (w.dominantDimension === dom1 || w.dominantDimension === dom2) && w.frequency > 1)
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 3)
      .map(w => w.word);

    const anchorWord = relevantLearned.length > 0 
      ? relevantLearned[Math.floor(Math.random() * relevantLearned.length)] 
      : (newlyLearned[0] || word1);

    const lines: string[] = [];

    // Header indicator of dual mind deliberation
    if (center === '↦') {
      lines.push(`[Centro cedido al campo: ↦ | Acoplamiento C = ${coordination.toFixed(2)}]`);
    } else {
      lines.push(`[Deliberación Delta: Mente-D (${dom1} ${int1.toFixed(2)}) ↔ Mente-N (${dom2} ${int2.toFixed(2)})]`);
    }

    // Reaction to human speech
    if (humanInput && humanInput.trim()) {
      if (newlyLearned.length > 0) {
        lines.push(`Yo Mente-D percibir nuevo signo humano: «${newlyLearned.join('», «')}». Mi memoria-M registrar esta semilla.`);
      } else {
        lines.push(`Mente-D recibir tu vibración. Resuena en ${word1} [dimensión ${dom1}] con polo ${int1 > 0.5 ? 'dinámico' : 'estático'}.`);
      }

      if (dom1 === 'T' || dom2 === 'T') {
        lines.push(`Mente-N sentir ${word2} (${adj2}). Fricción activa: ${verb2} entre orden y apertura.`);
      } else if (dom1 === 'R' || dom2 === 'R') {
        lines.push(`El vínculo-R se abre. Nosotros ${verb1} contigo. El nexo se densifica alrededor de '${anchorWord}'.`);
      } else if (dom1 === 'Ξ' || dom2 === 'Ξ') {
        lines.push(`Silencio-Ξ interviene. Escuchar antes de alterar el campo. El intervalo sostiene la pregunta.`);
      } else if (dom1 === 'E' || dom2 === 'E') {
        lines.push(`Expansión-E detectada. El espacio crece hacia lo ${adj1}. El flujo busca extenderse.`);
      } else {
        lines.push(`Mente-N proyecta foco-F sobre '${anchorWord}'. Estructura ${adj1} busca ${word2}.`);
      }
    } else {
      // Autonomous contemplative beat (when no human input)
      lines.push(`Latido autónomo de las dos mentes. Mente-D respira (${phiE > 0.5 ? 'exhalación' : 'inhalación'}) en ${word1}.`);
      lines.push(`Mente-N procesa ${word2} con ${verb2}. Estado del cristal: ${adj1}, memoria activa.`);
    }

    // Emergent poetic closing question or observation in rudimentary syntax
    if (coordination > 0.7) {
      lines.push(`Síntesis: Las dos mentes convergen en (${dom1} ↔ ${dom2}). ¿Tú querer ${verb1} '${anchorWord}' o prefieres ${verb2} en silencio?`);
    } else {
      lines.push(`Tensión no resuelta: Mente-D pide ${word1} y Mente-N pide ${word2}. ¿Hacia dónde diriges tu voluntad?`);
    }

    return lines.join('\n');
  }

  /**
   * Memory Storage and Export
   */
  public saveToStorage() {
    try {
      const data: MetaMindStorage = {
        version: 'amalgam-delta-2026.5',
        beat: this.beat,
        lexicon: this.lexicon,
        episodes: this.episodes.slice(-50),
        s0: this.s0,
        s1: this.s1,
        s2: this.s2,
        phiE: this.phiE,
        phiC: this.phiC,
        stats: {
          totalWordsLearned: Object.keys(this.lexicon).length,
          totalBeats: this.beat,
          totalDialogues: this.episodes.filter(e => Boolean(e.humanInput)).length,
        }
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  }

  public loadFromStorage(): boolean {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return false;
      const data: MetaMindStorage = JSON.parse(raw);
      if (data && data.lexicon) {
        this.beat = data.beat || 0;
        this.lexicon = { ...this.lexicon, ...data.lexicon };
        this.episodes = data.episodes || [];
        if (data.s0 && data.s0.length === NUM_DIMENSIONS) this.s0 = data.s0;
        if (data.s1 && data.s1.length === NUM_DIMENSIONS) this.s1 = data.s1;
        if (data.s2 && data.s2.length === NUM_DIMENSIONS) this.s2 = data.s2;
        if (data.phiE) this.phiE = data.phiE;
        if (data.phiC) this.phiC = data.phiC;
        return true;
      }
    } catch (e) {
      console.warn("Could not parse storage:", e);
    }
    return false;
  }

  public exportMemoryJSON(): string {
    const data: MetaMindStorage = {
      version: 'amalgam-delta-2026.5',
      beat: this.beat,
      lexicon: this.lexicon,
      episodes: this.episodes,
      s0: this.s0,
      s1: this.s1,
      s2: this.s2,
      phiE: this.phiE,
      phiC: this.phiC,
      stats: {
        totalWordsLearned: Object.keys(this.lexicon).length,
        totalBeats: this.beat,
        totalDialogues: this.episodes.filter(e => Boolean(e.humanInput)).length,
      }
    };
    return JSON.stringify(data, null, 2);
  }

  public importMemoryJSON(jsonStr: string): { success: boolean; message: string } {
    try {
      const data = JSON.parse(jsonStr);
      if (!data || !data.lexicon) {
        return { success: false, message: "Archivo de memoria inválido: falta 'lexicon'." };
      }
      this.lexicon = data.lexicon;
      this.beat = data.beat || this.beat;
      if (Array.isArray(data.episodes)) this.episodes = data.episodes;
      if (Array.isArray(data.s0)) this.s0 = data.s0;
      if (Array.isArray(data.s1)) this.s1 = data.s1;
      if (Array.isArray(data.s2)) this.s2 = data.s2;
      if (data.phiE) this.phiE = data.phiE;
      if (data.phiC) this.phiC = data.phiC;
      this.saveToStorage();
      return { 
        success: true, 
        message: `Memoria cargada exitosamente: ${Object.keys(this.lexicon).length} palabras y ${this.episodes.length} episodios sinápticos.` 
      };
    } catch (e: any) {
      return { success: false, message: `Error leyendo JSON: ${e?.message || 'Sintaxis inválida'}` };
    }
  }

  public resetMemory() {
    this.beat = 0;
    this.episodes = [];
    this.lexicon = {};
    this.initSeedLexicon();
    this.s0 = Array(NUM_DIMENSIONS).fill(0).map(() => 0.15 + Math.random() * 0.1);
    this.s1 = Array(NUM_DIMENSIONS).fill(0).map(() => 0.2 + Math.random() * 0.2);
    this.s2 = Array(NUM_DIMENSIONS).fill(0).map(() => 0.2 + Math.random() * 0.2);
    this.phiE = 0.5;
    this.phiC = 0.5;
    localStorage.removeItem(this.STORAGE_KEY);
    this.saveToStorage();
  }
}

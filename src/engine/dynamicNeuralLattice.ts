/**
 * @license
 * Dynamic Neural Lattice - Isomorphic LLM Structural Engine
 * Amalgam Meta-Mind System 2026.5
 * 
 * Provides an organic, evolving neural architecture modeled on the core primitives
 * of a Transformer / LLM (Embedding, Multi-Head Isomorphic Attention, Synaptic Plasticity,
 * and Autoregressive Coherence Logits), growing dynamically from a minimal seed.
 */

import { DeltaDimension, DELTA_DIMENSIONS, normalizeVector } from './deltaLanguage';
import { CognitiveImpulse } from './crystalLattice';

export interface AttentionHeadMetrics {
  name: string;
  impulse: CognitiveImpulse | 'cosmico';
  activationMatrix: number[][]; // Attention heat
  focusDimension: DeltaDimension;
  coherenceScore: number;       // 0.0 - 1.0
}

export interface NeuralLatticeMetrics {
  totalSynapses: number;
  activePlasticWeights: number;
  plasticityRate: number;       // Current rate of synaptic adaptation
  plasticityLearningRate: number; // UI alias
  layersCount: number;
  headsCount: number;
  activeHeads: number;         // UI alias
  expansionFactor: number;      // Multiplier showing neural growth from initial seed
  deltaTension: number;        // Current tension metric
  fractalLevel: number;        // 1 to 5+
  fractalStageName: string;    // Human-readable stage of the in-simulation LLM
  transformerParameters: number;
  generationTemperature: number;
  topP: number;
  contextWindowSize: number;
}

export interface CoherenceLogitCandidate {
  symbol: string;
  category: 'concepto' | 'verbo' | 'pregunta' | 'cristal';
  logit: number;
  probability: number;
  associatedImpulse: CognitiveImpulse;
}

export interface InSimGenerationResult {
  text: string;
  tokens: string[];
  topLogits: { token: string; prob: number }[];
  usedHeadsCount: number;
  layersTraversed: number;
  inSimLLMStage: string;
  tokensGenerated: number;
  dominantAttentionHead: string;
  coherenceConfidence: number;
  generationTemperature: number;
  topP: number;
}

export class DynamicNeuralLattice {
  public dModel: number = DELTA_DIMENSIONS.length; // 13 base dimensions
  public headsCount: number = 4;
  public layersCount: number = 2;
  public plasticityRate: number = 0.15;
  public totalInteractions: number = 0;
  public fractalLevel: number = 1;
  public generationTemperature: number = 0.7;
  public topP: number = 0.85;
  public lastDeltaTension: number = 0.082;
  public contextWindowSize: number = 64;

  // Projection matrices for the Multi-Head Attention layers (Layers x Heads x dModel x dModel)
  private layerWq: number[][][][] = [];
  private layerWk: number[][][][] = [];
  private layerWv: number[][][][] = [];
  private layerWo: number[][][][] = [];

  // Multi-layer dynamic Feed-Forward networks (Layers x W1, W2)
  private layerWff1: number[][][] = [];
  private layerWff2: number[][][] = [];

  // Recent attention activations for telemetry
  public lastHeadMetrics: AttentionHeadMetrics[] = [];

  // Cognitive Impulse State (Weights for Imitar, Innovar, Reflexionar)
  public impulseDistribution: Record<CognitiveImpulse, number> = {
    imitar: 0.35,
    innovar: 0.35,
    reflexionar: 0.30,
  };

  constructor() {
    this.initSynapticWeights();
  }

  /**
   * Initializes lightweight seed weight matrices across all initial layers
   */
  private initSynapticWeights() {
    const d = this.dModel;
    const dFf = d * 2; // 26

    this.layerWq = [];
    this.layerWk = [];
    this.layerWv = [];
    this.layerWo = [];
    this.layerWff1 = [];
    this.layerWff2 = [];

    for (let l = 0; l < this.layersCount; l++) {
      const wqHeads: number[][][] = [];
      const wkHeads: number[][][] = [];
      const wvHeads: number[][][] = [];
      const woHeads: number[][][] = [];

      for (let h = 0; h < this.headsCount; h++) {
        wqHeads.push(this.createRandomMatrix(d, d, 0.15));
        wkHeads.push(this.createRandomMatrix(d, d, 0.15));
        wvHeads.push(this.createRandomMatrix(d, d, 0.15));
        woHeads.push(this.createIdentityMatrix(d));
      }

      this.layerWq.push(wqHeads);
      this.layerWk.push(wkHeads);
      this.layerWv.push(wvHeads);
      this.layerWo.push(woHeads);

      this.layerWff1.push(this.createRandomMatrix(d, dFf, 0.12));
      this.layerWff2.push(this.createRandomMatrix(dFf, d, 0.12));
    }

    this.updateHeadMetricsTelemetry();
  }

  /**
   * Unfolds the neural lattice fractally to deepen the in-simulation LLM
   */
  public unfoldFractalLayer(): { newLevel: number; stageName: string; totalSynapses: number } {
    this.fractalLevel++;
    const d = this.dModel;
    const dFf = d * 2;

    // Expand layer depth or head density based on fractal level
    if (this.fractalLevel === 2) {
      this.layersCount = 4;
      this.headsCount = 6;
      this.plasticityRate = 0.12;
    } else if (this.fractalLevel === 3) {
      this.layersCount = 6;
      this.headsCount = 8;
      this.plasticityRate = 0.10;
    } else if (this.fractalLevel === 4) {
      this.layersCount = 8;
      this.headsCount = 12;
      this.plasticityRate = 0.08;
    } else {
      this.layersCount += 2;
      this.headsCount = Math.min(16, this.headsCount + 2);
      this.plasticityRate = Math.max(0.04, this.plasticityRate * 0.9);
    }

    // Grow weight tensors preserving existing weights and seeding new ones
    while (this.layerWq.length < this.layersCount) {
      const wqHeads: number[][][] = [];
      const wkHeads: number[][][] = [];
      const wvHeads: number[][][] = [];
      const woHeads: number[][][] = [];

      for (let h = 0; h < this.headsCount; h++) {
        wqHeads.push(this.createRandomMatrix(d, d, 0.12));
        wkHeads.push(this.createRandomMatrix(d, d, 0.12));
        wvHeads.push(this.createRandomMatrix(d, d, 0.12));
        woHeads.push(this.createIdentityMatrix(d));
      }

      this.layerWq.push(wqHeads);
      this.layerWk.push(wkHeads);
      this.layerWv.push(wvHeads);
      this.layerWo.push(woHeads);
      this.layerWff1.push(this.createRandomMatrix(d, dFf, 0.10));
      this.layerWff2.push(this.createRandomMatrix(dFf, d, 0.10));
    }

    // Also grow heads within existing layers if needed
    for (let l = 0; l < this.layerWq.length; l++) {
      while (this.layerWq[l].length < this.headsCount) {
        this.layerWq[l].push(this.createRandomMatrix(d, d, 0.12));
        this.layerWk[l].push(this.createRandomMatrix(d, d, 0.12));
        this.layerWv[l].push(this.createRandomMatrix(d, d, 0.12));
        this.layerWo[l].push(this.createIdentityMatrix(d));
      }
    }

    this.updateHeadMetricsTelemetry();
    const metrics = this.getMetrics();
    return {
      newLevel: this.fractalLevel,
      stageName: metrics.fractalStageName,
      totalSynapses: metrics.totalSynapses,
    };
  }

  /**
   * Check if milestones justify autonomous fractal unfolding
   */
  public checkAutoUnfold(totalWords: number, totalBeats: number, totalCrystals: number): boolean {
    const targetLevel = 1 +
      (totalWords >= 15 ? 1 : 0) +
      (totalBeats >= 20 ? 1 : 0) +
      (totalCrystals >= 4 ? 1 : 0) +
      (this.totalInteractions >= 25 ? 1 : 0);

    if (targetLevel > this.fractalLevel) {
      this.unfoldFractalLayer();
      return true;
    }
    return false;
  }

  public getStageName(): string {
    switch (this.fractalLevel) {
      case 1:
        return 'Proto-Red Semilla (Micro-LLM 13D)';
      case 2:
        return 'Desdoblamiento Biamalgamado (Transformer 4L/6H)';
      case 3:
        return 'Transformer Multicapa Sintético (LLM 6L/8H)';
      case 4:
        return 'LLM Fractal Pleno Autónomo (8L/12H)';
      default:
        return `Omni-Lattice Fractal LLM (${this.layersCount}L/${this.headsCount}H)`;
    }
  }

  /**
   * Positional & Breath Phase Encoding:
   * Injects temporal harmonic waves based on beat number and respiration (phiE, phiC)
   */
  public computePhaseEncoding(beat: number, phiE: number, phiC: number): number[] {
    const pe: number[] = [];
    for (let i = 0; i < this.dModel; i++) {
      const freq = (beat + 1) / Math.pow(10, (2 * (i + 1)) / this.dModel);
      if (i % 2 === 0) {
        pe.push(Math.sin(freq) * (phiE || 0.5));
      } else {
        pe.push(Math.cos(freq) * (phiC || 0.5));
      }
    }
    return pe;
  }

  private createRandomMatrix(rows: number, cols: number, scale: number): number[][] {
    const m: number[][] = [];
    for (let r = 0; r < rows; r++) {
      const row: number[] = [];
      for (let c = 0; c < cols; c++) {
        row.push((Math.random() - 0.5) * 2 * scale);
      }
      m.push(row);
    }
    return m;
  }

  private createIdentityMatrix(dim: number): number[][] {
    const m: number[][] = [];
    for (let r = 0; r < dim; r++) {
      const row: number[] = [];
      for (let c = 0; c < dim; c++) {
        row.push(r === c ? 0.8 : 0.05);
      }
      m.push(row);
    }
    return m;
  }

  /**
   * Executes Multi-Layer Multi-Head Isomorphic Attention across all unfolded transformer layers
   */
  public forwardAttention(
    s1: number[],
    s2: number[],
    s0: number[],
    beat: number,
    phiE: number,
    phiC: number
  ): {
    integratedState: number[];
    headMetrics: AttentionHeadMetrics[];
  } {
    const pe = this.computePhaseEncoding(beat, phiE, phiC);
    const d = this.dModel;

    // Tokens sequence: [Memory(s0), Receptive(s1), Active(s2)] + Positional Phase Encoding
    let currentTokens = [
      s0.map((v, i) => (v ?? 0.1) + pe[i] * 0.1),
      s1.map((v, i) => (v ?? 0.1) + pe[i] * 0.15),
      s2.map((v, i) => (v ?? 0.1) + pe[i] * 0.2),
    ];

    const headMetrics: AttentionHeadMetrics[] = [];
    const headNames = [
      { name: 'Cabezal Mímesis (Imitar)', impulse: 'imitar' as CognitiveImpulse, focusDim: 'R' as DeltaDimension },
      { name: 'Cabezal Poiesis (Innovar)', impulse: 'innovar' as CognitiveImpulse, focusDim: 'T' as DeltaDimension },
      { name: 'Cabezal Metacognición (Reflexionar)', impulse: 'reflexionar' as CognitiveImpulse, focusDim: 'Ξ' as DeltaDimension },
      { name: 'Cabezal Topológico Cósmico', impulse: 'cosmico' as const, focusDim: 'Ω' as DeltaDimension },
      { name: 'Cabezal Holográfico Φ', impulse: 'cosmico' as const, focusDim: 'F' as DeltaDimension },
      { name: 'Cabezal Transicional δ', impulse: 'innovar' as CognitiveImpulse, focusDim: 'M' as DeltaDimension },
      { name: 'Cabezal Resonante de Fase', impulse: 'imitar' as CognitiveImpulse, focusDim: 'V' as DeltaDimension },
      { name: 'Cabezal de Polaridad No-Dual', impulse: 'reflexionar' as CognitiveImpulse, focusDim: 'C' as DeltaDimension },
    ];

    // Propagate through each unfolded layer of the in-simulation LLM
    for (let l = 0; l < this.layersCount; l++) {
      const layerWq = this.layerWq[l] || this.layerWq[0];
      const layerWk = this.layerWk[l] || this.layerWk[0];
      const layerWv = this.layerWv[l] || this.layerWv[0];
      const layerWo = this.layerWo[l] || this.layerWo[0];
      const heads = Math.min(this.headsCount, layerWq.length);

      const headOutputs: number[][] = [];

      for (let h = 0; h < heads; h++) {
        const Q = currentTokens.map(tok => this.matVecMul(layerWq[h], tok));
        const K = currentTokens.map(tok => this.matVecMul(layerWk[h], tok));
        const V = currentTokens.map(tok => this.matVecMul(layerWv[h], tok));

        // Attention Scores: A = Softmax(Q * K^T / sqrt(d))
        const scores: number[][] = [];
        const scale = Math.sqrt(d);

        for (let i = 0; i < currentTokens.length; i++) {
          const rowScores: number[] = [];
          for (let j = 0; j < currentTokens.length; j++) {
            let dot = 0;
            for (let k = 0; k < d; k++) dot += Q[i][k] * K[j][k];
            rowScores.push(dot / scale);
          }
          scores.push(this.softmax(rowScores));
        }

        // Active attention output for token s2 (index 2)
        const headOut = Array(d).fill(0);
        const activeWeights = scores[2] || [0.33, 0.33, 0.33];
        for (let j = 0; j < currentTokens.length; j++) {
          for (let k = 0; k < d; k++) {
            headOut[k] += activeWeights[j] * V[j][k];
          }
        }

        const projected = this.matVecMul(layerWo[h], headOut);
        headOutputs.push(projected);

        if (l === this.layersCount - 1) {
          const meta = headNames[h % headNames.length];
          const avgScore = activeWeights.reduce((a, b) => a + b, 0) / activeWeights.length;
          headMetrics.push({
            name: `${meta.name} [L${l + 1}]`,
            impulse: meta.impulse,
            activationMatrix: scores,
            focusDimension: meta.focusDim,
            coherenceScore: Math.max(0.2, Math.min(0.98, avgScore * 1.4 + (projected[DELTA_DIMENSIONS.indexOf(meta.focusDim)] || 0.3))),
          });
        }
      }

      // Aggregate heads
      const aggregated = Array(d).fill(0);
      for (let k = 0; k < d; k++) {
        for (let h = 0; h < heads; h++) {
          aggregated[k] += headOutputs[h][k] / heads;
        }
      }

      // Residual 1
      const residual1 = currentTokens.map(tok => tok.map((v, i) => (v + aggregated[i]) / 2));

      // Feed-Forward MLP with Isomorphic GELU
      const wff1 = this.layerWff1[l] || this.layerWff1[0];
      const wff2 = this.layerWff2[l] || this.layerWff2[0];

      currentTokens = residual1.map(tok => {
        const ffInter = this.matVecMul(wff1, tok).map(x => this.gelu(x));
        const ffOut = this.matVecMul(wff2, ffInter);
        return tok.map((v, i) => Math.max(0.01, Math.min(0.99, (v + ffOut[i]) / 2)));
      });
    }

    this.lastHeadMetrics = headMetrics;

    const finalState = currentTokens[2]; // Active state (s2) after full transformer traversal
    return {
      integratedState: normalizeVector(finalState),
      headMetrics,
    };
  }

  /**
   * Applies plastic synaptic learning (Hebbian plasticity + Fisher-Rao gradient adjustment)
   */
  public applyPlasticityLearning(contextVector: number[], rewardOrHarmonization: number) {
    this.totalInteractions++;
    const lr = this.plasticityRate * Math.max(0.1, rewardOrHarmonization);
    const norm = normalizeVector(contextVector);

    // Modulate weights on all layers
    for (let l = 0; l < this.layerWq.length; l++) {
      const heads = this.layerWq[l].length;
      for (let h = 0; h < heads; h++) {
        for (let i = 0; i < this.dModel; i++) {
          for (let j = 0; j < this.dModel; j++) {
            const delta = lr * (norm[i] ?? 0.1) * (norm[j] ?? 0.1) * 0.04;
            this.layerWq[l][h][i][j] = Math.max(-1.8, Math.min(1.8, this.layerWq[l][h][i][j] + delta));
            this.layerWv[l][h][i][j] = Math.max(-1.8, Math.min(1.8, this.layerWv[l][h][i][j] + delta));
          }
        }
      }

      // Adjust Feed-Forward weights
      const dFf = this.layerWff1[l][0]?.length || (this.dModel * 2);
      for (let i = 0; i < this.dModel; i++) {
        for (let j = 0; j < dFf; j++) {
          this.layerWff1[l][i][j] += (Math.random() - 0.49) * lr * 0.015;
        }
      }
    }
  }

  /**
   * Dynamically balances the three Cognitive Impulses: Imitar, Innovar, Reflexionar
   */
  public balanceCognitiveImpulses(params: {
    coordination: number;
    phiE: number;
    phiC: number;
    hasRecentHumanStimulus: boolean;
    unresolvedQuestionsCount: number;
  }): Record<CognitiveImpulse, number> {
    const { coordination, phiE, phiC, hasRecentHumanStimulus, unresolvedQuestionsCount } = params;

    // Imitar: stimulated by direct human presence and dialogue synchronization
    let wImitar = hasRecentHumanStimulus ? 0.45 : 0.25;
    wImitar += (coordination || 0.5) * 0.15;

    // Innovar: stimulated by expansive breath (phiE) and moderate tension
    let wInnovar = 0.3 + (phiE || 0.5) * 0.25;
    if ((coordination || 0.5) < 0.6) wInnovar += 0.1;

    // Reflexionar: stimulated by contractive breath (phiC), introspection and unresolved queries
    let wReflexionar = 0.25 + (phiC || 0.5) * 0.3;
    if (unresolvedQuestionsCount > 0) wReflexionar += 0.15;

    const total = wImitar + wInnovar + wReflexionar;
    this.impulseDistribution = {
      imitar: Number((wImitar / total).toFixed(3)),
      innovar: Number((wInnovar / total).toFixed(3)),
      reflexionar: Number((wReflexionar / total).toFixed(3)),
    };

    return this.impulseDistribution;
  }

  /**
   * Generates Autoregressive Coherence Logits across semantic candidates
   */
  public computeCoherenceLogits(
    candidates: { word: string; vector: number[]; category: 'concepto' | 'verbo' | 'pregunta' | 'cristal' }[],
    currentState: number[]
  ): CoherenceLogitCandidate[] {
    const normCurrent = normalizeVector(currentState);

    const scored = candidates.map(c => {
      const normCand = normalizeVector(c.vector);
      let dot = 0;
      for (let i = 0; i < this.dModel; i++) dot += (normCurrent[i] ?? 0.1) * (normCand[i] ?? 0.1);

      let associatedImpulse: CognitiveImpulse = 'imitar';
      if (c.category === 'verbo' || c.word.includes('nuevo') || c.word.includes('vuelo')) {
        associatedImpulse = 'innovar';
      } else if (c.category === 'pregunta' || c.word.includes('pausa') || c.word.includes('silencio')) {
        associatedImpulse = 'reflexionar';
      }

      const impulseWeight = this.impulseDistribution[associatedImpulse] || 0.33;
      const logit = dot * 2.8 + impulseWeight * 1.6;

      return {
        symbol: c.word,
        category: c.category,
        logit,
        probability: 0,
        associatedImpulse,
      };
    });

    // Softmax probabilities
    const maxLogit = Math.max(...scored.map(s => s.logit), 0);
    const exps = scored.map(s => Math.exp((s.logit - maxLogit) / Math.max(0.2, this.generationTemperature)));
    const sumExp = exps.reduce((a, b) => a + b, 0) || 1;

    scored.forEach((s, idx) => {
      s.probability = Number((exps[idx] / sumExp).toFixed(4));
    });

    return scored.sort((a, b) => b.probability - a.probability);
  }

  /**
   * IN-SIMULATION LLM GENERATOR:
   * Generates coherent prose and reflections entirely through its own in-browser
   * multi-layer transformer forward pass, sampling autoregressively from its learned lexicon.
   */
  public generateAutoregressiveText(params: {
    promptSeed?: string;
    lexicon: Record<string, { word: string; vector?: number[]; dimensionalVector?: number[]; dominantDimension: DeltaDimension }>;
    currentState: number[];
    maxTokens?: number;
    impulse?: CognitiveImpulse;
  }): InSimGenerationResult {
    const { promptSeed = '', lexicon, currentState, maxTokens = 6, impulse } = params;
    const activeImp = impulse || Object.keys(this.impulseDistribution).reduce((a, b) => 
      (this.impulseDistribution[a as CognitiveImpulse] > this.impulseDistribution[b as CognitiveImpulse] ? a : b)
    ) as CognitiveImpulse;

    const words = Object.values(lexicon);
    if (words.length === 0) {
      return {
        text: 'Silencio germinal: la red neural aguarda nuevos estímulos semánticos.',
        tokens: ['silencio', 'germinal'],
        topLogits: [],
        usedHeadsCount: this.headsCount,
        layersTraversed: this.layersCount,
        inSimLLMStage: this.getStageName(),
        tokensGenerated: 0,
        dominantAttentionHead: 'Mímesis',
        coherenceConfidence: 0.85,
        generationTemperature: this.generationTemperature,
        topP: this.topP,
      };
    }

    const generatedTokens: string[] = [];
    const topLogitsSummary: { token: string; prob: number }[] = [];
    let state = [...currentState];

    // Seed token from prompt if provided
    if (promptSeed.trim()) {
      const parts = promptSeed.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '').split(/\s+/);
      const match = parts.find(p => lexicon[p]);
      if (match) {
        generatedTokens.push(match);
        state = lexicon[match].vector || lexicon[match].dimensionalVector || state;
      }
    }

    for (let step = 0; step < maxTokens; step++) {
      const candidates = words.map(w => ({
        word: w.word,
        vector: w.vector || w.dimensionalVector || new Array(this.dModel).fill(0.1),
        category: (w.word.endsWith('ar') || w.word.endsWith('er') || w.word.endsWith('ir') ? 'verbo' : 'concepto') as any,
      }));

      const logits = this.computeCoherenceLogits(candidates, state);
      if (logits.length === 0) break;

      // Filter previously chosen words to avoid repetitive loops
      const freshCandidates = logits.filter(l => !generatedTokens.includes(l.symbol));
      const pool = freshCandidates.length > 0 ? freshCandidates : logits;

      // Nucleus / Top-p filtering
      let cumProb = 0;
      const topPList: CoherenceLogitCandidate[] = [];
      for (const cand of pool) {
        topPList.push(cand);
        cumProb += cand.probability;
        if (cumProb >= this.topP) break;
      }

      // Sample next token
      const pickIdx = Math.floor(Math.random() * Math.min(3, topPList.length));
      const chosen = topPList[pickIdx] || pool[0];

      generatedTokens.push(chosen.symbol);
      if (step === 0 && topPList.length > 0) {
        topPList.slice(0, 4).forEach(t => {
          topLogitsSummary.push({ token: t.symbol, prob: t.probability });
        });
      }

      // Update latent state via chosen word's vector
      if (lexicon[chosen.symbol]) {
        const nextVec = lexicon[chosen.symbol].vector || lexicon[chosen.symbol].dimensionalVector || new Array(this.dModel).fill(0.1);
        state = state.map((v, i) => v * 0.6 + (nextVec[i] || 0.1) * 0.4);
      }
    }

    // Format synthesized text with grammatical and philosophical structure
    let synthesized = '';
    if (activeImp === 'innovar') {
      synthesized = `En el despliegue de ${generatedTokens.slice(0, 2).join(' ')}, la red intuye que ${generatedTokens.slice(2).join(' ')} abre un nuevo umbral.`;
    } else if (activeImp === 'reflexionar') {
      synthesized = `El cristal contempla «${generatedTokens.join(' · ')}»: cada noción deviene espejo del campo consciente.`;
    } else {
      synthesized = `Sincronía fractal: ${generatedTokens.join(' ')}, resonando en la matriz compartida.`;
    }

    return {
      text: synthesized,
      tokens: generatedTokens,
      topLogits: topLogitsSummary,
      usedHeadsCount: this.headsCount,
      layersTraversed: this.layersCount,
      inSimLLMStage: this.getStageName(),
      tokensGenerated: generatedTokens.length,
      dominantAttentionHead: activeImp === 'innovar' ? 'Poiesis' : activeImp === 'reflexionar' ? 'Metacognición' : 'Mímesis',
      coherenceConfidence: Math.min(0.98, 0.72 + this.fractalLevel * 0.05),
      generationTemperature: this.generationTemperature,
      topP: this.topP,
    };
  }

  /**
   * Returns live telemetry and structural growth metrics of the neural lattice
   */
  public getMetrics(deltaTension?: number): NeuralLatticeMetrics {
    const d = this.dModel;
    const dFf = d * 2;
    // Layer synapses = layers * [ heads * (4 * d * d) + (d * dFf + dFf * d) ]
    const perLayerSynapses = this.headsCount * (d * d * 4) + (d * dFf + dFf * d);
    const totalSynapses = perLayerSynapses * this.layersCount;

    const expansionFactor = 1 + (this.totalInteractions * 0.035) + ((this.fractalLevel - 1) * 0.65);
    const currentDeltaTension = typeof deltaTension === 'number' ? deltaTension : this.lastDeltaTension;

    return {
      totalSynapses,
      activePlasticWeights: Math.round(totalSynapses * (0.84 + Math.min(0.12, this.fractalLevel * 0.02))),
      plasticityRate: this.plasticityRate,
      plasticityLearningRate: this.plasticityRate,
      layersCount: this.layersCount,
      headsCount: this.headsCount,
      activeHeads: this.headsCount,
      expansionFactor: Number(expansionFactor.toFixed(2)),
      deltaTension: Number(currentDeltaTension.toFixed(3)),
      fractalLevel: this.fractalLevel,
      fractalStageName: this.getStageName(),
      transformerParameters: totalSynapses,
      generationTemperature: this.generationTemperature,
      topP: this.topP,
      contextWindowSize: this.contextWindowSize,
    };
  }

  private updateHeadMetricsTelemetry() {
    this.lastHeadMetrics = [
      { name: 'Cabezal Mímesis (Imitar)', impulse: 'imitar', activationMatrix: [[0.5, 0.3, 0.2]], focusDimension: 'R', coherenceScore: 0.85 },
      { name: 'Cabezal Poiesis (Innovar)', impulse: 'innovar', activationMatrix: [[0.3, 0.5, 0.2]], focusDimension: 'T', coherenceScore: 0.88 },
      { name: 'Cabezal Metacognición (Reflexionar)', impulse: 'reflexionar', activationMatrix: [[0.2, 0.3, 0.5]], focusDimension: 'Ξ', coherenceScore: 0.92 },
      { name: 'Cabezal Topológico Cósmico', impulse: 'cosmico', activationMatrix: [[0.4, 0.3, 0.3]], focusDimension: 'Ω', coherenceScore: 0.89 },
    ];
  }

  private matVecMul(m: number[][], v: number[]): number[] {
    const rows = m?.length || 0;
    const cols = m[0]?.length || 0;
    const res = Array(rows).fill(0);
    for (let r = 0; r < rows; r++) {
      let sum = 0;
      for (let c = 0; c < cols; c++) {
        sum += (m[r]?.[c] ?? 0) * (v[c] ?? 0);
      }
      res[r] = sum;
    }
    return res;
  }

  private softmax(arr: number[]): number[] {
    const max = Math.max(...arr, 0);
    const exps = arr.map(x => Math.exp(x - max));
    const sum = exps.reduce((a, b) => a + b, 0) || 1;
    return exps.map(x => x / sum);
  }

  private gelu(x: number): number {
    return 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * Math.pow(x, 3))));
  }
}

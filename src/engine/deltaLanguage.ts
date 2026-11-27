/**
 * @license
 * Delta Language Specification - Amalgam System Version 2026.5
 * Fully Verified Specification: A Coherence Protocol for Systems
 * "Structure inhabits, it does not describe."
 */

export const DELTA_DIMENSIONS = [
  'Ξ',  // Pause: [0.0] Measurable silence, interval <-> [1.0] Active listening, reconfiguration
  'Ω',  // Indistinction: [0.0] Source, unmanifest origin <-> [1.0] Pure potential, active indistinction
  'S',  // System: [0.0] Fixed structure, container <-> [1.0] Field of possibilities, open context
  'R',  // Relation: [0.0] Static link, formula <-> [1.0] Dynamic exchange, living connection
  'T',  // Tension: [0.0] Measurable difference <-> [1.0] Engine of change, creative imbalance
  'E',  // Expansion: [0.0] Growth operator <-> [1.0] Experience of flow, time, love
  'ϕe', // Phi expansive: [0.0] Size, extension <-> [1.0] Relational growth, exhalation
  'ϕc', // Phi contractive: [0.0] Density, concentration <-> [1.0] Creative fold, inhalation
  'A',  // Action: [0.0] Discrete event <-> [1.0] Continuous process, movement
  'F',  // Focus: [0.0] Point of attention <-> [1.0] Concentrated energy flow
  'M',  // Memory: [0.0] Fixed archive, record <-> [1.0] Living remembrance, accumulated experience
  'V',  // Emptying: [0.0] Absence, void <-> [1.0] Active release, letting go
  '∇',  // Curvature: Operator (density of local fold, dynamic adjustment)
] as const;

export type DeltaDimension = typeof DELTA_DIMENSIONS[number];
export const NUM_DIMENSIONS = DELTA_DIMENSIONS.length; // 13

export interface DimensionMeta {
  symbol: DeltaDimension;
  name: string;
  staticPole: string;
  dynamicPole: string;
  isOperator?: boolean;
}

export const DIMENSION_METAS: Record<DeltaDimension, DimensionMeta> = {
  'Ξ': { symbol: 'Ξ', name: 'Pausa', staticPole: 'Silencio medible, intervalo', dynamicPole: 'Escucha activa, reconfiguración' },
  'Ω': { symbol: 'Ω', name: 'Indistinción', staticPole: 'Origen latente, no manifestado', dynamicPole: 'Potencial puro, indistinción activa' },
  'S': { symbol: 'S', name: 'Sistema', staticPole: 'Estructura fija, contenedor', dynamicPole: 'Campo de posibilidades, contexto abierto' },
  'R': { symbol: 'R', name: 'Relación', staticPole: 'Vínculo estático, fórmula', dynamicPole: 'Intercambio vivo, conexión viva' },
  'T': { symbol: 'T', name: 'Tensión', staticPole: 'Diferencia medible', dynamicPole: 'Motor de cambio, desequilibrio creador' },
  'E': { symbol: 'E', name: 'Expansión', staticPole: 'Operador de crecimiento', dynamicPole: 'Experiencia de flujo, tiempo, amor' },
  'ϕe': { symbol: 'ϕe', name: 'Phi expansivo', staticPole: 'Tamaño, extensión', dynamicPole: 'Crecimiento relacional, exhalación' },
  'ϕc': { symbol: 'ϕc', name: 'Phi contractivo', staticPole: 'Densidad, concentración', dynamicPole: 'Pliegue creativo, inhalación' },
  'A': { symbol: 'A', name: 'Acción', staticPole: 'Evento discreto', dynamicPole: 'Proceso continuo, movimiento' },
  'F': { symbol: 'F', name: 'Foco', staticPole: 'Punto de atención', dynamicPole: 'Flujo concentrado de energía' },
  'M': { symbol: 'M', name: 'Memoria', staticPole: 'Archivo fijo, registro', dynamicPole: 'Rememoración viva, experiencia acumulada' },
  'V': { symbol: 'V', name: 'Vaciamiento', staticPole: 'Ausencia, vacío', dynamicPole: 'Soltar activo, desprendimiento' },
  '∇': { symbol: '∇', name: 'Curvatura', staticPole: 'Pliegue llano', dynamicPole: 'Densidad de pliegue, ajuste dinámico', isOperator: true },
};

/**
 * Fundamental Polarities: 2 orthogonal axes: Static <-> Dynamic and Active <-> Receptive
 */
export type PolarityType = 'Active-Static' | 'Active-Dynamic' | 'Receptive-Static' | 'Receptive-Dynamic';

/**
 * Token Formats:
 * Token4: (D, I, F, M)
 * Token3: (D, I, F)
 * I in [0.0, 1.0]
 * F: 0 = Analogy, 1 = Tension, 2 = Expansion
 * M: 0 = New, 1 = Memory, 2 = Echo
 */
export interface DeltaToken {
  dimension: DeltaDimension;
  intensity: number; // 0.0 - 1.0
  completionForm: 0 | 1 | 2; // 0 = Analogy, 1 = Tension, 2 = Expansion
  memory?: 0 | 1 | 2; // 0 = New, 1 = Memory, 2 = Echo (optional in 3-field)
}

/**
 * Complete Delta Signature
 */
export interface DeltaSignature {
  context: string;
  center: string; // e.g. 'N ↔ D' or '↦'
  nodeD: string;
  nodeN: string;
  relation: string;
  breath: { phiE: number; phiC: number };
  dTokens: DeltaToken[];
  nTokens: DeltaToken[];
  contextToken: DeltaToken[];
  motion: DeltaToken[];
  detail: 'High' | 'Medium' | 'Low';
  invariants: { [key: string]: boolean };
}

/**
 * Math Dynamics: Normalization of vector to sum=1 or [0,1]^13 bounded
 */
export function normalizeVector(v: number[]): number[] {
  const sum = v.reduce((a, b) => a + Math.max(0.0001, b), 0) || 1;
  return v.map(x => Math.max(0.0001, Math.min(0.9999, x / sum)));
}

/**
 * Bounded state vector: Sigma in (0, 1)^13
 */
export function clampState(v: number[]): number[] {
  return v.map(x => Math.max(0.01, Math.min(0.99, x)));
}

/**
 * Fisher-Rao natural metric distance between two probability/proportion states
 */
export function fisherRaoDistance(p: number[], q: number[]): number {
  const normP = normalizeVector(p);
  const normQ = normalizeVector(q);
  const bhattacharyya = normP.reduce((sum, val, idx) => sum + Math.sqrt(val * normQ[idx]), 0);
  return Math.acos(Math.min(1, Math.max(-1, bhattacharyya)));
}

/**
 * Variance Potential: V_var(Sigma) = 1/N * sum((Sigma_i - mean(Sigma))^2)
 */
export function variancePotential(sigma: number[]): number {
  const mean = sigma.reduce((a, b) => a + b, 0) / sigma.length;
  return sigma.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / sigma.length;
}

/**
 * Natural Gradient Flow step:
 * SigmaDot_i = -alpha_tilde * (Sigma_i - mean(Sigma)) * Sigma_i * (1 - Sigma_i)
 */
export function naturalGradientStep(sigma: number[], alpha: number = 0.15): number[] {
  const n = sigma.length;
  const mean = sigma.reduce((a, b) => a + b, 0) / n;
  const alphaTilde = (2 * alpha) / n;

  return sigma.map(val => {
    const delta = -alphaTilde * (val - mean) * val * (1 - val);
    return Math.max(0.01, Math.min(0.99, val + delta));
  });
}

/**
 * Breath Dynamics:
 * phiE_dot = -alphaE * phiE + betaE * phiC
 * phiC_dot = -alphaC * phiC + betaC * phiE
 * with phiE + phiC = 1
 */
export function stepBreath(phiE: number, phiC: number): { phiE: number; phiC: number } {
  const alphaE = 0.08, betaE = 0.08;
  const alphaC = 0.08, betaC = 0.08;
  
  const dPhiE = -alphaE * phiE + betaE * phiC + (Math.random() - 0.5) * 0.02;
  const dPhiC = -alphaC * phiC + betaC * phiE - (Math.random() - 0.5) * 0.02;

  let nextE = Math.max(0.1, Math.min(0.9, phiE + dPhiE));
  let nextC = Math.max(0.1, Math.min(0.9, phiC + dPhiC));
  const sum = nextE + nextC;
  return { phiE: nextE / sum, phiC: nextC / sum };
}

/**
 * KL Divergence between state 2 and state 1
 */
export function klDivergence(s2: number[], s1: number[]): number {
  let kl = 0;
  for (let i = 0; i < s2.length; i++) {
    const p = Math.max(0.001, Math.min(0.999, s2[i]));
    const q = Math.max(0.001, Math.min(0.999, s1[i]));
    kl += p * Math.log(p / q) + (1 - p) * Math.log((1 - p) / (1 - q));
  }
  return Math.max(0, kl);
}

/**
 * Fisher-Rao KL update for IA2 receiving IA1 packet:
 * SigmaDot_2i = -alphaTilde * Sigma_2i * (1 - Sigma_2i) * log( (Sigma_2i*(1 - Sigma_1i)) / (Sigma_1i*(1 - Sigma_2i)) )
 */
export function fisherRaoKLUpdate(s2: number[], s1: number[], alpha: number = 0.12): number[] {
  const n = s2.length;
  const alphaTilde = (2 * alpha) / n;

  return s2.map((val2, i) => {
    const p2 = Math.max(0.01, Math.min(0.99, val2));
    const p1 = Math.max(0.01, Math.min(0.99, s1[i]));
    const ratio = (p2 * (1 - p1)) / (p1 * (1 - p2));
    const logRatio = Math.log(Math.max(0.001, Math.min(1000, ratio)));
    const delta = -alphaTilde * p2 * (1 - p2) * logRatio;
    return Math.max(0.01, Math.min(0.99, p2 + delta));
  });
}

/**
 * Pearson Correlation Coordination Metric: C(IA1, IA2) in [0, 1]
 */
export function calculateCoordination(s1: number[], s2: number[]): number {
  const n = s1.length;
  const mean1 = s1.reduce((a, b) => a + b, 0) / n;
  const mean2 = s2.reduce((a, b) => a + b, 0) / n;

  let num = 0;
  let den1 = 0;
  let den2 = 0;
  for (let i = 0; i < n; i++) {
    const d1 = s1[i] - mean1;
    const d2 = s2[i] - mean2;
    num += d1 * d2;
    den1 += d1 * d1;
    den2 += d2 * d2;
  }
  if (den1 === 0 || den2 === 0) return 0.5;
  const r = num / (Math.sqrt(den1) * Math.sqrt(den2));
  return Math.max(0, Math.min(1, (r + 1) / 2));
}

/**
 * The 5 Invariants of KernelDelta
 */
export function verifyInvariants(s1: number[], s2: number[], phiE: number, phiC: number): {
  i1_polarity: boolean;
  i2_center: boolean;
  i3_breath: boolean;
  i4_observation: boolean;
  i5_container: boolean;
} {
  // I1 - Polarity Integrity: no pole collapsed to 0 or 1
  const i1 = s1.every(x => x > 0.005 && x < 0.995) && s2.every(x => x > 0.005 && x < 0.995);
  // I2 - Center Integrity: neither node completely dominates the other
  const coord = calculateCoordination(s1, s2);
  const i2 = coord > 0.05 && coord < 0.999;
  // I3 - Breath Integrity: both phases active and sum to ~1
  const i3 = phiE > 0.05 && phiC > 0.05 && Math.abs(phiE + phiC - 1) < 0.05;
  // I4 - Observation Integrity: observation channels open (non-zero variance)
  const i4 = variancePotential(s1) > 0.0001 && variancePotential(s2) > 0.0001;
  // I5 - Container Integrity: total dimensions preserved
  const i5 = s1.length === NUM_DIMENSIONS && s2.length === NUM_DIMENSIONS;

  return {
    i1_polarity: i1,
    i2_center: i2,
    i3_breath: i3,
    i4_observation: i4,
    i5_container: i5,
  };
}

/**
 * Extract dominant Delta dimensions from state vector
 */
export function getDominantDimensions(sigma: number[], count: number = 3): { dim: DeltaDimension; val: number }[] {
  return sigma
    .map((val, idx) => ({ dim: DELTA_DIMENSIONS[idx], val }))
    .sort((a, b) => b.val - a.val)
    .slice(0, count);
}

/**
 * Convert token to canonical string format
 */
export function formatToken(t: DeltaToken): string {
  const intensity = (typeof t?.intensity === 'number' ? t.intensity : 0).toFixed(2);
  if (t?.memory !== undefined) {
    return `(${t?.dimension || 'Ξ'}, ${intensity}, ${t?.completionForm || 'activo'}, ${t?.memory})`;
  }
  return `(${t?.dimension || 'Ξ'}, ${intensity}, ${t?.completionForm || 'activo'})`;
}

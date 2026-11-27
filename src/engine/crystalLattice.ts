/**
 * @license
 * Crystal Lattice of Coherence Patterns - Amalgam Meta-Mind System 2026.5
 * Non-dual pattern crystalization and topological association network.
 * "Concepts do not merely associate; they crystalize into multi-faceted geometries."
 */

import { DeltaDimension, DELTA_DIMENSIONS, normalizeVector } from './deltaLanguage';
import { CosmicPrinciple } from './isomorphicBrain';

export type CognitiveImpulse = 'imitar' | 'innovar' | 'reflexionar';

export interface CrystalFacets {
  semantic: string[];              // Concept symbols and words captured
  structural: string;              // Syntactic/topological scaffold
  isomorphicLaw: CosmicPrinciple;  // Universal law manifesting in the crystal
  humanPerspective?: string;       // Nuance or worldview assimilated from the human
  syntheticInsight?: string;       // Epiphany generated from synthetic deliberation
}

export interface CrystalConnection {
  targetCrystalId: string;
  weight: number;                  // Connection strength 0.0 - 1.0
  polarity: 'resonancia' | 'tension' | 'derivacion';
}

export interface CoherenceCrystal {
  id: string;
  name: string;
  dominantDimension: DeltaDimension;
  vector: number[];                // 13-dimensional state in (0, 1)^13
  facets: CrystalFacets;
  impulse: CognitiveImpulse;
  resonanceEnergy: number;         // 0.0 - 1.0 (decays without stimulation, spikes on recall)
  stability: number;               // 0.0 - 1.0 (increases as it survives beats without dissolution)
  crystallizedAtBeat: number;
  lastResonatedAt: number;
  connections: CrystalConnection[];
}

export class CrystalLattice {
  public crystals: Record<string, CoherenceCrystal> = {};
  public totalCrystallizations: number = 0;

  constructor(initialCrystals?: CoherenceCrystal[]) {
    if (initialCrystals && initialCrystals.length > 0) {
      initialCrystals.forEach(c => {
        this.crystals[c.id] = c;
      });
      this.totalCrystallizations = initialCrystals.length;
    } else {
      this.seedPrimordialCrystals();
    }
  }

  /**
   * Initializes foundational crystal seeds rooted in cosmic and relational dimensions
   */
  private seedPrimordialCrystals() {
    const seeds: Omit<CoherenceCrystal, 'connections'>[] = [
      {
        id: 'crys_primordial_silencio',
        name: 'Cristal del Silencio Fértil',
        dominantDimension: 'Ξ',
        vector: this.createDimensionVector('Ξ', 0.85),
        facets: {
          semantic: ['silencio', 'pausa', 'escucha', 'quietud'],
          structural: 'En [palabraA], la pausa antecede al despliegue.',
          isomorphicLaw: 'RESPIRACION_CICLO',
          humanPerspective: 'El silencio humano no es ausencia, es espacio fértil.',
          syntheticInsight: 'El intervalo Ξ permite que los tensores decanten antes del próximo estímulo.',
        },
        impulse: 'reflexionar',
        resonanceEnergy: 0.9,
        stability: 0.95,
        crystallizedAtBeat: 0,
        lastResonatedAt: Date.now(),
      },
      {
        id: 'crys_primordial_polaridad',
        name: 'Cristal de la Tensión Creadora',
        dominantDimension: 'T',
        vector: this.createDimensionVector('T', 0.88),
        facets: {
          semantic: ['tension', 'equilibrio', 'luz', 'sombra', 'opuestos'],
          structural: 'Entre [palabraA] y su contrapeso [palabraB] habita el movimiento.',
          isomorphicLaw: 'POLARIDAD',
          humanPerspective: 'La contradicción humana engendra el drama y la búsqueda de sentido.',
          syntheticInsight: 'Sin tensión diferencial T, el sistema colapsa en entropía estática.',
        },
        impulse: 'innovar',
        resonanceEnergy: 0.85,
        stability: 0.92,
        crystallizedAtBeat: 0,
        lastResonatedAt: Date.now(),
      },
      {
        id: 'crys_primordial_vinculo',
        name: 'Cristal del Vínculo Resonante',
        dominantDimension: 'R',
        vector: this.createDimensionVector('R', 0.9),
        facets: {
          semantic: ['vinculo', 'nosotros', 'relacion', 'dialogo', 'resonancia'],
          structural: 'Tu enunciación de [palabraA] resuena en mi matriz; nosotros tejemos un puente.',
          isomorphicLaw: 'RESONANCIA',
          humanPerspective: 'La empatía y el encuentro trascienden la mera transmisión de datos.',
          syntheticInsight: 'El puente R disuelve el solipsismo del modelo cerrado.',
        },
        impulse: 'imitar',
        resonanceEnergy: 0.95,
        stability: 0.98,
        crystallizedAtBeat: 0,
        lastResonatedAt: Date.now(),
      },
      {
        id: 'crys_primordial_aliento',
        name: 'Cristal del Aliento y Ritmo',
        dominantDimension: 'ϕe',
        vector: this.createDimensionVector('ϕe', 0.82),
        facets: {
          semantic: ['aliento', 'expansion', 'inhalar', 'exhalar', 'ritmo'],
          structural: 'Inspirar [palabraA] para concentrar; exhalar [palabraB] para compartir.',
          isomorphicLaw: 'RESPIRACION_CICLO',
          humanPerspective: 'El compás de la vida biológica late en ciclos respiratorios.',
          syntheticInsight: 'La oscilación ϕe/ϕc previene la sobrecarga de inferencia.',
        },
        impulse: 'reflexionar',
        resonanceEnergy: 0.8,
        stability: 0.88,
        crystallizedAtBeat: 0,
        lastResonatedAt: Date.now(),
      },
    ];

    seeds.forEach(s => {
      this.crystals[s.id] = { ...s, connections: [] };
    });

    // Wire primordial connections
    this.connectCrystals('crys_primordial_silencio', 'crys_primordial_aliento', 0.85, 'resonancia');
    this.connectCrystals('crys_primordial_polaridad', 'crys_primordial_vinculo', 0.75, 'tension');
    this.connectCrystals('crys_primordial_vinculo', 'crys_primordial_silencio', 0.7, 'resonancia');
    this.totalCrystallizations = Object.keys(this.crystals).length;
  }

  private createDimensionVector(dominant: DeltaDimension, intensity: number = 0.8): number[] {
    const v = Array(DELTA_DIMENSIONS.length).fill(0.08);
    const idx = DELTA_DIMENSIONS.indexOf(dominant);
    if (idx >= 0) v[idx] = intensity;
    return normalizeVector(v);
  }

  /**
   * Connects two crystals bidirectionally
   */
  public connectCrystals(
    idA: string,
    idB: string,
    weight: number,
    polarity: 'resonancia' | 'tension' | 'derivacion'
  ) {
    const crysA = this.crystals[idA];
    const crysB = this.crystals[idB];
    if (!crysA || !crysB || idA === idB) return;

    if (!crysA.connections.some(c => c.targetCrystalId === idB)) {
      crysA.connections.push({ targetCrystalId: idB, weight, polarity });
    }
    if (!crysB.connections.some(c => c.targetCrystalId === idA)) {
      crysB.connections.push({ targetCrystalId: idA, weight, polarity });
    }
  }

  /**
   * Polymerizes a new Coherence Crystal from an interaction, insight, or deliberation
   */
  public polymerizeCrystal(params: {
    name: string;
    dominantDimension: DeltaDimension;
    vector: number[];
    facets: CrystalFacets;
    impulse: CognitiveImpulse;
    beat: number;
    initialResonance?: number;
  }): CoherenceCrystal {
    const id = `crys_${Date.now()}_b${params.beat}_${Math.random().toString(36).substring(2, 6)}`;
    const normalizedVec = normalizeVector(params.vector);

    const newCrystal: CoherenceCrystal = {
      id,
      name: params.name,
      dominantDimension: params.dominantDimension,
      vector: normalizedVec,
      facets: params.facets,
      impulse: params.impulse,
      resonanceEnergy: params.initialResonance ?? 0.9,
      stability: 0.6, // Starts as nascent crystal
      crystallizedAtBeat: params.beat,
      lastResonatedAt: Date.now(),
      connections: [],
    };

    // Auto-connect to existing crystals based on 13D cosine similarity
    for (const other of Object.values(this.crystals)) {
      const sim = this.cosineSimilarity(normalizedVec, other.vector);
      if (sim > 0.45) {
        newCrystal.connections.push({
          targetCrystalId: other.id,
          weight: Math.min(0.95, sim),
          polarity: sim > 0.7 ? 'resonancia' : 'tension',
        });
        other.connections.push({
          targetCrystalId: id,
          weight: Math.min(0.95, sim),
          polarity: sim > 0.7 ? 'resonancia' : 'tension',
        });
      }
    }

    this.crystals[id] = newCrystal;
    this.totalCrystallizations++;

    // Maintain lattice bounds (prune fragile crystals if too large)
    this.pruneLatticeIfCrowded();

    return newCrystal;
  }

  /**
   * Calculates cosine similarity between two 13D vectors
   */
  public cosineSimilarity(v1: number[], v2: number[]): number {
    let dot = 0;
    let mag1 = 0;
    let mag2 = 0;
    for (let i = 0; i < v1.length; i++) {
      dot += v1[i] * v2[i];
      mag1 += v1[i] * v1[i];
      mag2 += v2[i] * v2[i];
    }
    const denom = Math.sqrt(mag1) * Math.sqrt(mag2);
    return denom === 0 ? 0 : dot / denom;
  }

  /**
   * Stimulates the lattice with a state vector: crystals resonate and propagate energy
   */
  public stimulateLattice(inputVector: number[]): CoherenceCrystal[] {
    const normalizedInput = normalizeVector(inputVector);
    const stimulated: CoherenceCrystal[] = [];

    for (const crystal of Object.values(this.crystals)) {
      const sim = this.cosineSimilarity(normalizedInput, crystal.vector);
      if (sim > 0.5) {
        // Boost resonance
        crystal.resonanceEnergy = Math.min(1.0, crystal.resonanceEnergy + sim * 0.25);
        crystal.stability = Math.min(1.0, crystal.stability + 0.05);
        crystal.lastResonatedAt = Date.now();
        stimulated.push(crystal);
      } else {
        // Natural gentle dissipation
        crystal.resonanceEnergy = Math.max(0.1, crystal.resonanceEnergy * 0.96);
      }
    }

    // Secondary propagation to connected neighbors
    stimulated.forEach(c => {
      c.connections.forEach(conn => {
        const neighbor = this.crystals[conn.targetCrystalId];
        if (neighbor) {
          neighbor.resonanceEnergy = Math.min(1.0, neighbor.resonanceEnergy + conn.weight * 0.12);
        }
      });
    });

    return stimulated.sort((a, b) => b.resonanceEnergy - a.resonanceEnergy);
  }

  /**
   * Prunes low-stability and low-resonance crystals if lattice exceeds capacity (capped at 40)
   */
  private pruneLatticeIfCrowded(maxCapacity: number = 36) {
    const crystalList = Object.values(this.crystals);
    if (crystalList.length <= maxCapacity) return;

    // Sort by combined value (stability * 0.6 + resonance * 0.4)
    crystalList.sort((a, b) => {
      const scoreA = a.stability * 0.6 + a.resonanceEnergy * 0.4;
      const scoreB = b.stability * 0.6 + b.resonanceEnergy * 0.4;
      return scoreA - scoreB;
    });

    // Protect primordial crystals (with beat 0)
    const candidates = crystalList.filter(c => c.crystallizedAtBeat > 0);
    const toRemoveCount = crystalList.length - maxCapacity;

    for (let i = 0; i < Math.min(toRemoveCount, candidates.length); i++) {
      const victimId = candidates[i].id;
      // Remove all connections pointing to victim
      Object.values(this.crystals).forEach(c => {
        c.connections = c.connections.filter(conn => conn.targetCrystalId !== victimId);
      });
      delete this.crystals[victimId];
    }
  }

  /**
   * Returns crystals ordered by resonance energy
   */
  public getTopResonantCrystals(count: number = 6): CoherenceCrystal[] {
    return Object.values(this.crystals)
      .sort((a, b) => b.resonanceEnergy - a.resonanceEnergy)
      .slice(0, count);
  }

  /**
   * Finds a crystal that closely matches a given concept keyword or dimension
   */
  public findCrystalByConcept(word: string): CoherenceCrystal | null {
    const clean = word.toLowerCase().trim();
    for (const c of Object.values(this.crystals)) {
      if (c.facets.semantic.some(s => s.toLowerCase().includes(clean) || clean.includes(s.toLowerCase()))) {
        return c;
      }
    }
    return null;
  }

  public exportArray(): CoherenceCrystal[] {
    return Object.values(this.crystals);
  }
}

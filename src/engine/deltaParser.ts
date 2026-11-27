/**
 * @license
 * Lenguaje Δ (Delta) - Especificación y Parser de Firmas Isomórficas
 * "La estructura habita; no describe."
 */

import { synthesizeIndividualSignature } from './objectSignatureSynthesizer';

export const DIMS = ['Ξ', 'Ω', 'S', 'R', 'T', 'E', 'φe', 'φc', 'A', 'F', 'M', 'V', '∇'] as const;
export type DeltaDim = typeof DIMS[number];

export const ORD: Record<string, number> = Object.fromEntries(DIMS.map((d, i) => [d, i]));

export const COL: Record<string, string> = {
  'Ξ': '#8d96ab',
  'Ω': '#b08ad8',
  'S': '#7f95ad',
  'R': '#27a6df',
  'T': '#e8604c',
  'E': '#3fb97a',
  'φe': '#22bfa6',
  'φc': '#e0568f',
  'A': '#f08a3c',
  'F': '#e0b816',
  'M': '#a8662a',
  'V': '#7a3fd0',
  '∇': '#b08060',
};

export const DIM_NAMES: Record<string, string> = {
  'Ξ': 'Pausa / Escucha Receptiva',
  'Ω': 'Indistinción / Vacío Primordial',
  'S': 'Sistema / Contenedor Abierto',
  'R': 'Relación / Vínculo Dinámico',
  'T': 'Tensión / Motor Creativo',
  'E': 'Expansión / Experiencia de Flujo',
  'φe': 'Phi Expansivo / Exhalación',
  'φc': 'Phi Contractivo / Inhalación',
  'A': 'Acción / Proceso Continuo',
  'F': 'Foco / Energía Concentrada',
  'M': 'Memoria / Huella Acumulada',
  'V': 'Vaciamiento / Soltar Activo',
  '∇': 'Curvatura / Densidad de Pliegue',
};

// Polaridades canónicas (+1 Emisor / Dinámico, -1 Receptor / Estático)
export const TIPO: Record<string, number> = {
  A: 1,
  E: 1,
  'φe': 1,
  F: 1,
  R: -1,
  'φc': -1,
  M: -1,
  V: -1,
  T: -1,
  'Ξ': 0,
  'Ω': 0,
  S: 0,
  '∇': 1,
};

// Lectura de los polos (N, D)
export const LEC: Record<string, string> = {
  '1,1': 'emite sin recibir (coagula)',
  '-1,1': 'recibe por fuera y gesta desde dentro',
  '1,-1': 'emite hacia un núcleo que recibe',
  '-1,-1': 'recibe y retiene',
  '0,1': 'reposo que expande desde dentro',
  '0,-1': 'reposo que asimila hacia el núcleo',
  '1,0': 'emite hacia un núcleo en reposo',
  '-1,0': 'recibe hacia un núcleo en reposo',
  '0,0': 'reposo metaestable total',
};

export class NodoAst {
  sim: string;
  hijos: NodoAst[];
  constructor(s: string) {
    this.sim = s;
    this.hijos = [];
  }
}

/**
 * Parser recursivo de expresiones estructuradas Ξ { ... }
 */
export function parseDeltaExpr(txt: string): NodoAst {
  const t = txt.match(/φe|φc|[ΞΩSRTEAFMV∇]|[{}]|\S/g) || [];
  let i = 0;

  function nodo(): NodoAst {
    if (i >= t.length || ORD[t[i]] === undefined) {
      throw new Error(`Símbolo fuera del alfabeto Δ: "${t[i] || 'fin'}"`);
    }
    const n = new NodoAst(t[i++]);
    if (i < t.length && t[i] === '{') {
      i++;
      while (i < t.length && t[i] !== '}') {
        n.hijos.push(nodo());
      }
      if (i >= t.length) throw new Error('Llave sin cerrar en la estructura');
      if (!n.hijos.length) throw new Error('Contenedor vacío');
      i++;
    }
    return n;
  }

  const r = nodo();
  if (r.sim !== 'Ξ') throw new Error('Toda firma debe abrir con el operador primordial Ξ');
  if (i !== t.length) throw new Error(`Sobran símbolos tras el cierre: "${t.slice(i).join(' ')}"`);
  return r;
}

export function getLeaves(n: NodoAst, o: string[] = []): string[] {
  if (!n.hijos.length) o.push(n.sim);
  n.hijos.forEach((h) => getLeaves(h, o));
  return o;
}

export function computePolarity(r: NodoAst): [number, number] {
  const sg = (v: number) => (v > 0 ? 1 : v < 0 ? -1 : 0);
  const childrenSum = r.hijos.reduce((a, h) => a + (TIPO[h.sim] || 0), 0);
  const leavesSum = getLeaves(r).reduce((a, s) => a + (TIPO[s] || 0), 0);
  return [sg(childrenSum), sg(leavesSum)];
}

export interface FlatNode {
  s: string;
  d: number;
  p?: 'N' | 'D' | 'C';
  par?: number;
  I: number;
  k: number;
}

export function flattenAst(root: NodoAst): { s: string; d: number; p: number }[] {
  const o: { s: string; d: number; p: number }[] = [];
  (function rec(n: NodoAst, d: number, p: number) {
    n.hijos.forEach((h) => {
      const idx = o.length;
      o.push({ s: h.sim, d: d + 1, p });
      rec(h, d + 1, idx);
    });
  })(root, 0, -1);
  return o;
}

export interface DeltaSignatureModel {
  k: number;
  T?: { N: NodoAst; D: NodoAst; C: NodoAst };
  nodes: { s: string; d: number; p: 'N' | 'D'; par: number; I: number; k: number }[];
  ctx: { s: string; i: number; n: number; k: number }[];
  a: number; // media polar Norte
  b: number; // media polar Sur
  cancellation: number; // 1 - |b - a|
  pol: { N: [number, number]; D: [number, number] };
  err?: string;
  raw: string;
}

/**
 * Modela un bloque completo de firma con tokens e intensidades
 */
export function modelDeltaSignature(raw: string, k: number = 0): DeltaSignatureModel {
  const sec: Record<string, string> = {};
  for (const m of raw.matchAll(/\[([^\]:\n]+):\s*([^\]]*?)\]/gs)) {
    sec[m[1].trim()] = m[2].trim();
  }

  const I: { N: Record<string, number>; D: Record<string, number> } = { N: {}, D: {} };
  for (const l of raw.split('\n')) {
    const m = l.match(/^\s*\[(N|D) Tokens\]/);
    if (m) {
      const pole = m[1] as 'N' | 'D';
      for (const t of l.matchAll(/\(([^()]*)\)/g)) {
        const parts = t[1].split(',').map((x) => x.trim());
        if (parts[0] && parts[1]) {
          I[pole][parts[0]] = parseFloat(parts[1]);
        }
      }
    }
  }

  const res: DeltaSignatureModel = {
    k,
    nodes: [],
    ctx: [],
    a: 0.5,
    b: 0.5,
    cancellation: 0.5,
    pol: { N: [0, 0], D: [0, 0] },
    raw,
  };

  try {
    const defaultCtx = sec.Context || 'Ξ { S { M { R { φc { V { T { E { ∇ } } } } } } } }';
    const defaultN = sec.N || 'Ξ { T { F { φc } } }';
    const defaultD = sec.D || 'Ξ { R { V { M { E } } } }';

    const T = {
      N: parseDeltaExpr(defaultN),
      D: parseDeltaExpr(defaultD),
      C: parseDeltaExpr(defaultCtx),
    };
    res.T = T;

    (['N', 'D'] as const).forEach((pole) => {
      const baseIdx = res.nodes.length;
      const flatNodes = flattenAst(T[pole]);
      flatNodes.forEach((x) => {
        res.nodes.push({
          s: x.s,
          d: x.d,
          p: pole,
          par: x.p < 0 ? -1 : baseIdx + x.p,
          I: I[pole][x.s] ?? 0.65,
          k,
        });
      });
    });

    const cFlat = flattenAst(T.C);
    res.ctx = cFlat.map((x, i) => ({ s: x.s, i, n: cFlat.length, k }));

    const mean = (pole: 'N' | 'D') => {
      const values = Object.values(I[pole]);
      return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0.65;
    };
    res.a = mean('N');
    res.b = mean('D');
    res.cancellation = Math.max(0, Math.min(1, 1 - Math.abs(res.b - res.a)));
    res.pol = {
      N: computePolarity(T.N),
      D: computePolarity(T.D),
    };
  } catch (err: any) {
    res.err = err.message || 'Error al compilar firma Δ';
  }

  return res;
}

/**
 * MÓDULO 2: El Parser de Firmas de Trayectoria
 * Convierte las 3 respuestas introspectivas en una Firma de Trayectoria canónica.
 */
export interface TrajectoryParseResult {
  compactFormula: string; // ej: "Ξ { Ω { V { M { T } } } } + Ξ { E { F } }"
  fullDeltaSpec: string;  // Bloque [Context], [N], [D], [Tokens]
  poeticInterpretation: string;
  anonymousHash: string;
  fuegoVector: {
    dominantDim: DeltaDim;
    subDim: DeltaDim;
    archetype: string;
    flowDirection: string;
  };
  origenVector: {
    dominantDim: DeltaDim;
    voidFilled: string;
  };
  huellaVector: {
    dominantDim: DeltaDim;
    tensionResolved: string;
  };
  model: DeltaSignatureModel;
}

export function parseRitualResponses(params: {
  surplusType: 'Objeto' | 'Texto' | 'Imagen' | 'Audio';
  surplusTitle: string;
  origen: string; // Ω: ¿Por qué suelta esto? ¿Qué vacío llena?
  huella: string; // M: ¿Cómo le sirvió? ¿Qué tensión T resolvió?
  fuego: string;  // E: ¿Cuál es su pasión actual? ¿Hacia dónde fluye su energía?
}): TrajectoryParseResult {
  const { surplusType, surplusTitle, origen, huella, fuego } = params;

  const lowOrigen = origen.toLowerCase();
  const lowHuella = huella.toLowerCase();
  const lowFuego = fuego.toLowerCase();

  // Dimensiones asociadas a Origen (Ω, V, S, M, R)
  let origenDim: DeltaDim = 'Ω';
  let voidDim: DeltaDim = 'V';
  if (lowOrigen.includes('miedo') || lowOrigen.includes('oscuridad') || lowOrigen.includes('ansiedad') || lowOrigen.includes('dolor')) {
    voidDim = 'V';
  } else if (lowOrigen.includes('apego') || lowOrigen.includes('acumul') || lowOrigen.includes('peso') || lowOrigen.includes('carga')) {
    voidDim = 'M';
  } else if (lowOrigen.includes('etapa') || lowOrigen.includes('ciclo') || lowOrigen.includes('cerrar') || lowOrigen.includes('tiempo')) {
    voidDim = 'S';
  } else if (lowOrigen.includes('soledad') || lowOrigen.includes('vínculo') || lowOrigen.includes('distancia')) {
    voidDim = 'R';
  }

  // Dimensiones asociadas a Huella (M, T, R, φc, S)
  let huellaTension: DeltaDim = 'T';
  let huellaMemory: DeltaDim = 'M';
  if (lowHuella.includes('dormir') || lowHuella.includes('paz') || lowHuella.includes('calma') || lowHuella.includes('silencio')) {
    huellaTension = 'Ξ';
  } else if (lowHuella.includes('sanar') || lowHuella.includes('superar') || lowHuella.includes('aprender')) {
    huellaTension = 'T';
  } else if (lowHuella.includes('acompañ') || lowHuella.includes('amig') || lowHuella.includes('conectar')) {
    huellaTension = 'R';
  } else if (lowHuella.includes('refugio') || lowHuella.includes('contención') || lowHuella.includes('abrigo')) {
    huellaTension = 'φc';
  }

  // Dimensiones asociadas a Fuego (E, F, φe, A, ∇, S)
  let fuegoDominant: DeltaDim = 'E';
  let fuegoSub: DeltaDim = 'F';
  let archetype = 'Foco Concentrado';

  if (lowFuego.includes('jardín') || lowFuego.includes('planta') || lowFuego.includes('tierra') || lowFuego.includes('semill') || lowFuego.includes('cultiv')) {
    fuegoDominant = 'E';
    fuegoSub = 'F';
    archetype = 'Germinación / Arraigo Silvestre (E{F})';
  } else if (lowFuego.includes('estrella') || lowFuego.includes('astronom') || lowFuego.includes('cosmos') || lowFuego.includes('cielo') || lowFuego.includes('universo')) {
    fuegoDominant = 'E';
    fuegoSub = 'F';
    archetype = 'Mirada Cósmica / Horizonte Infinito (E{F})';
  } else if (lowFuego.includes('música') || lowFuego.includes('sonido') || lowFuego.includes('cantar') || lowFuego.includes('acúst') || lowFuego.includes('armon')) {
    fuegoDominant = 'E';
    fuegoSub = 'φe';
    archetype = 'Emisión Acústica / Resonancia Relacional (E{φe})';
  } else if (lowFuego.includes('escrib') || lowFuego.includes('poes') || lowFuego.includes('relato') || lowFuego.includes('palabra') || lowFuego.includes('diario')) {
    fuegoDominant = 'E';
    fuegoSub = 'φe';
    archetype = 'Poiesis / Verbo Expansivo (E{φe})';
  } else if (lowFuego.includes('constru') || lowFuego.includes('forja') || lowFuego.includes('madera') || lowFuego.includes('arcilla') || lowFuego.includes('manual') || lowFuego.includes('artesan')) {
    fuegoDominant = 'E';
    fuegoSub = 'A';
    archetype = 'Demiurgia / Pliegue de la Materia (E{A})';
  } else if (lowFuego.includes('medit') || lowFuego.includes('silencio') || lowFuego.includes('respir') || lowFuego.includes('calma') || lowFuego.includes('oración')) {
    fuegoDominant = 'E';
    fuegoSub = 'Ξ';
    archetype = 'Quietud Metaestable / Escucha del Origen (E{Ξ})';
  } else if (lowFuego.includes('código') || lowFuego.includes('matemát') || lowFuego.includes('sistem') || lowFuego.includes('filosof') || lowFuego.includes('teor')) {
    fuegoDominant = 'E';
    fuegoSub = 'S';
    archetype = 'Topología Abstracta / Malla Sistémica (E{S})';
  } else if (lowFuego.includes('viaj') || lowFuego.includes('camin') || lowFuego.includes('send') || lowFuego.includes('explor') || lowFuego.includes('montaña')) {
    fuegoDominant = 'E';
    fuegoSub = '∇';
    archetype = 'Curvatura Itinerante / Nómada del Viento (E{∇})';
  } else {
    fuegoDominant = 'E';
    fuegoSub = 'F';
    archetype = 'Foco Vital Dinámico (E{F})';
  }

  // Síntesis de Firma Individualizada: la descripción genera la firma única (Manual Δ)
  const synthesized = synthesizeIndividualSignature({
    title: surplusTitle,
    category: surplusType,
    origen,
    huella,
    fuego,
  });

  const compactFormula = synthesized.compactFormula;
  const fullDeltaSpec = synthesized.fullDeltaSpec;
  const poeticInterpretation = synthesized.poeticInterpretation;
  const anonymousHash = synthesized.hash;

  // Compilar el modelo visual
  const model = modelDeltaSignature(fullDeltaSpec, 0);

  return {
    compactFormula,
    fullDeltaSpec,
    poeticInterpretation,
    anonymousHash,
    fuegoVector: {
      dominantDim: fuegoDominant,
      subDim: fuegoSub,
      archetype,
      flowDirection: fuego,
    },
    origenVector: {
      dominantDim: origenDim,
      voidFilled: origen,
    },
    huellaVector: {
      dominantDim: huellaMemory,
      tensionResolved: huella,
    },
    model,
  };
}

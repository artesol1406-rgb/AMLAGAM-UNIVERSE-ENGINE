/**
 * @license
 * Supabase Service & Capa de Persistencia del Refugio Δ
 * 
 * Sincroniza las Firmas de Trayectoria, hashes anónimos y depósitos con Supabase.
 * Posee un fallback resiliente a almacenamiento persistente local (localStorage)
 * precargado con el catálogo maestro de Nodos de la red.
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ExcedenteDeposit, SEED_REFUGIO_VAULT } from '../engine/isomorphicBarter';
import { synthesizeDeltaSignatureFromDescription } from '../engine/objectSignatureSynthesizer';

const SUPABASE_URL = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

let supabaseClient: SupabaseClient | null = null;
let isSupabaseConfigured = false;

if (SUPABASE_URL && SUPABASE_ANON_KEY) {
  try {
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    isSupabaseConfigured = true;
  } catch (err) {
    console.warn('[Refugio Δ] No se pudo inicializar cliente Supabase, usando persistencia local.', err);
    supabaseClient = null;
  }
}

const LOCAL_VAULT_KEY = 'cristal_delta_vault_v3';
const LOCAL_TRADES_KEY = 'cristal_delta_trades_v3';
const LOCAL_MEMORIA_KEY = 'delta_memoria_v3';

export interface ReceivedTradeRecord {
  id: string;
  userDepositId: string;
  userDepositTitle: string;
  userFormula: string;
  receivedDeposit: ExcedenteDeposit;
  isomorphicAffinity: number;
  isomorphismReason: string;
  timestamp: number;
}

/**
 * Normaliza y garantiza que cada ítem tenga una firma individual única calculada de su texto.
 */
function ensureIndividualSignature(item: ExcedenteDeposit): ExcedenteDeposit {
  // Si la fórmula es idéntica a un placeholder común o no tiene fullDeltaSpec detallado, re-sintetizar:
  const synth = synthesizeDeltaSignatureFromDescription({
    title: item.surplusTitle,
    category: item.surplusType as any,
    details: item.surplusDetails,
    origen: item.origen,
    huella: item.huella,
    fuego: item.fuego,
  });

  return {
    ...item,
    compactFormula: synth.compactFormula,
    fullDeltaSpec: synth.fullDeltaSpec,
    poeticInterpretation: item.poeticInterpretation || synth.poeticInterpretation,
    fuegoDominant: synth.fuegoVector.dominantDim,
    fuegoSub: synth.fuegoVector.subDim,
    archetype: synth.dominantArchetype,
  };
}

/**
 * Carga la bóveda de excedentes (desde Supabase o almacenamiento local resiliente)
 */
export async function getVaultDeposits(): Promise<ExcedenteDeposit[]> {
  // 1. Intentar desde Supabase si está disponible
  if (isSupabaseConfigured && supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from('trajectories')
        .select('*')
        .order('timestamp', { ascending: false });

      if (!error && data && data.length > 0) {
        // Combinar con semillas locales para garantizar diversidad
        const remoteIds = new Set(data.map((d: any) => d.id));
        const merged = [...data, ...SEED_REFUGIO_VAULT.filter((s) => !remoteIds.has(s.id))];
        return merged.map(ensureIndividualSignature);
      }
    } catch (e) {
      console.warn('[Refugio Δ] Error al consultar Supabase, recurriendo a memoria local', e);
    }
  }

  // 2. Fallback a LocalStorage con semillas
  try {
    const raw = localStorage.getItem(LOCAL_VAULT_KEY);
    if (raw) {
      const parsed: ExcedenteDeposit[] = JSON.parse(raw);
      const existingIds = new Set(parsed.map((p) => p.id));
      const combined = [...parsed, ...SEED_REFUGIO_VAULT.filter((s) => !existingIds.has(s.id))];
      return combined.map(ensureIndividualSignature);
    }
  } catch (e) {
    console.error('[Refugio Δ] Error leyendo localStorage', e);
  }

  return SEED_REFUGIO_VAULT.map(ensureIndividualSignature);
}

/**
 * Guarda una nueva Firma de Trayectoria y Excedente en la red
 */
export async function saveTrajectoryDeposit(
  deposit: ExcedenteDeposit
): Promise<{ success: boolean; isRemote: boolean; deposit: ExcedenteDeposit }> {
  let isRemote = false;

  // 1. Intentar guardar en Supabase
  if (isSupabaseConfigured && supabaseClient) {
    try {
      const { error } = await supabaseClient.from('trajectories').insert([
        {
          id: deposit.id,
          anonymous_hash: deposit.anonymousHash,
          surplus_type: deposit.surplusType,
          surplus_title: deposit.surplusTitle,
          surplus_details: deposit.surplusDetails,
          origen: deposit.origen,
          huella: deposit.huella,
          fuego: deposit.fuego,
          compact_formula: deposit.compactFormula,
          full_delta_spec: deposit.fullDeltaSpec,
          poetic_interpretation: deposit.poeticInterpretation,
          fuego_dominant: deposit.fuegoDominant,
          fuego_sub: deposit.fuegoSub,
          archetype: deposit.archetype,
          timestamp: deposit.timestamp,
        },
      ]);
      if (!error) {
        isRemote = true;
      }
    } catch (e) {
      console.warn('[Refugio Δ] Error al escribir en Supabase, guardando en local:', e);
    }
  }

  // 2. Guardar en LocalStorage para disponibilidad inmediata sin conexión
  try {
    const current = await getVaultDeposits();
    const updated = [deposit, ...current.filter((c) => c.id !== deposit.id)];
    localStorage.setItem(LOCAL_VAULT_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('[Refugio Δ] Error guardando en local:', e);
  }

  return {
    success: true,
    isRemote,
    deposit,
  };
}

/**
 * Guarda el registro del trueque isomórfico consumado
 */
export async function saveReceivedTrade(record: ReceivedTradeRecord): Promise<void> {
  try {
    const raw = localStorage.getItem(LOCAL_TRADES_KEY);
    const trades: ReceivedTradeRecord[] = raw ? JSON.parse(raw) : [];
    trades.unshift(record);
    localStorage.setItem(LOCAL_TRADES_KEY, JSON.stringify(trades));
  } catch (e) {
    console.error('[Refugio Δ] Error guardando trueque consumado', e);
  }
}

export function getReceivedTrades(): ReceivedTradeRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_TRADES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Gestión de la memoria de firmas / cristales Δ (del parche original del usuario)
 */
export interface MemoriaCristalItem {
  nombre: string;
  polN: string;
  polD: string;
  canc: string;
  rawSpec?: string;
  timestamp: number;
}

export function getMemoriaCristales(): MemoriaCristalItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_MEMORIA_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMemoriaCristal(item: MemoriaCristalItem): void {
  try {
    const current = getMemoriaCristales();
    current.push(item);
    localStorage.setItem(LOCAL_MEMORIA_KEY, JSON.stringify(current));
  } catch (e) {
    console.error('[Refugio Δ] Error guardando cristal en memoria', e);
  }
}

export function clearMemoriaCristales(): void {
  try {
    localStorage.removeItem(LOCAL_MEMORIA_KEY);
  } catch {}
}

export function isSupabaseActive(): boolean {
  return isSupabaseConfigured;
}

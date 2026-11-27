/**
 * @license
 * CoherenceGeneratorView.tsx
 * 
 * Implementación interactiva del Algoritmo de Generación por Coherencia (La Piedra Filosofal Δ)
 * y Búsqueda Isomórfica en Base de Datos.
 * 
 * "La idea es que se use el algoritmo de piedra filosofal con las firmas del ítem que se recibe
 *  y con la intención de la pasión del usuario se genera la materialización y así se busca en
 *  la base de datos algo que sea isomórfico o lo más cercano."
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CANONICAL_ATTRACTORS,
  CoherenceAttractor,
  CoherenceGenerationResult,
  runCoherenceGenerator,
  evaluateDecisionGate,
  DecisionGateResult,
  EmergentFocus,
} from '../engine/coherenceGenerator';
import {
  runPhilosopherBarter,
  PhilosopherBarterResult,
  EmergentMaterialization,
  DatabaseIsomorphicCandidate,
} from '../engine/philosopherBarterEngine';
import { ExcedenteDeposit, SEED_REFUGIO_VAULT } from '../engine/isomorphicBarter';
import { DIMS, DeltaDim, DIM_NAMES, COL } from '../engine/deltaParser';
import {
  Sparkles,
  Compass,
  Play,
  RotateCw,
  Terminal,
  Activity,
  Layers,
  Cpu,
  Feather,
  Copy,
  Check,
  Eye,
  Sliders,
  ChevronRight,
  Send,
  Zap,
  Box,
  Image,
  Music,
  ArrowRight,
  Search,
  Filter,
} from 'lucide-react';

interface CoherenceGeneratorViewProps {
  vault?: ExcedenteDeposit[];
  onSendToToroid?: (specA: string, specB?: string) => void;
  onInitiateBarterWithDeposit?: (deposit: ExcedenteDeposit) => void;
}

export function CoherenceGeneratorView({
  vault = SEED_REFUGIO_VAULT,
  onSendToToroid,
  onInitiateBarterWithDeposit,
}: CoherenceGeneratorViewProps) {
  // Modo de Flujo de Trabajo:
  // 'alquimia': Ítem Recibido + Pasión del Usuario -> Materialización -> Búsqueda en Base de Datos (Requerimiento Central)
  // 'teoria': Atractores Canónicos, Matriz de Gram y Respiración
  const [activeWorkflow, setActiveWorkflow] = useState<'alquimia' | 'teoria'>('alquimia');

  // ─────────────────────────────────────────────────────────────────────────────
  // ESTADO PARA EL MODO ALQUIMIA (ÍTEM RECIBIDO + PASIÓN -> MATERIALIZACIÓN -> BASE DE DATOS)
  // ─────────────────────────────────────────────────────────────────────────────
  const effectiveVault = vault.length > 0 ? vault : SEED_REFUGIO_VAULT;
  const [selectedVaultItemId, setSelectedVaultItemId] = useState<string>(effectiveVault[0]?.id || 'vault-01');
  const [isCustomSourceItem, setIsCustomSourceItem] = useState<boolean>(false);
  const [customItemTitle, setCustomItemTitle] = useState<string>('Lámpara nocturna de hierro forjado');
  const [customItemDetails, setCustomItemDetails] = useState<string>('Lámpara de forja con pantalla de vidrio ámbar.');
  const [customItemOrigen, setCustomItemOrigen] = useState<string>('La suelto porque sané mi miedo a la oscuridad.');
  const [customItemHuella, setCustomItemHuella] = useState<string>('Me dio calma durante noches de insomnio.');

  // Intención de Pasión del Usuario (El Fuego E)
  const [userPassionInput, setUserPassionInput] = useState<string>(
    'Mi pasión actual es la jardinería y cultivar la tierra al amanecer con semillas antiguas.'
  );
  const [alquimiaThreshold, setAlquimiaThreshold] = useState<number>(0.45);

  // Ítem fuente resuelto
  const resolvedSourceItem = useMemo(() => {
    if (isCustomSourceItem) {
      return {
        title: customItemTitle,
        category: 'Objeto' as const,
        details: customItemDetails,
        origen: customItemOrigen,
        huella: customItemHuella,
        fuego: 'Fuego anterior transmutado',
      };
    }
    const found = effectiveVault.find((v) => v.id === selectedVaultItemId);
    return found || effectiveVault[0];
  }, [isCustomSourceItem, customItemTitle, customItemDetails, customItemOrigen, customItemHuella, selectedVaultItemId, effectiveVault]);

  // Ejecución en tiempo real de la Piedra Filosofal + Búsqueda Isomórfica en Base de Datos
  const philosopherResult: PhilosopherBarterResult = useMemo(() => {
    return runPhilosopherBarter(
      userPassionInput.trim() || 'Apertura al vacío puro',
      resolvedSourceItem,
      effectiveVault,
      alquimiaThreshold
    );
  }, [userPassionInput, resolvedSourceItem, effectiveVault, alquimiaThreshold]);

  // ─────────────────────────────────────────────────────────────────────────────
  // ESTADO PARA EL MODO TEORÍA CANÓNICA (ATRACTORES CANÓNICOS & MATRIZ DE GRAM)
  // ─────────────────────────────────────────────────────────────────────────────
  const [selectedAttractorId, setSelectedAttractorId] = useState<string>(CANONICAL_ATTRACTORS[0].id);
  const [customAttractorName, setCustomAttractorName] = useState<string>('');
  const [customAttractorConcept, setCustomAttractorConcept] = useState<string>('');
  const [isCustomAttractor, setIsCustomAttractor] = useState<boolean>(false);
  const [thresholdTau, setThresholdTau] = useState<number>(0.45);
  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [inputTensionTest, setInputTensionTest] = useState<string>(
    'El nodo busca crear un espacio donde las formas rígidas del pasado ya no sostienen la experiencia presente.'
  );
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [isExecutingScript, setIsExecutingScript] = useState<boolean>(false);
  const [scriptExecutionOutput, setScriptExecutionOutput] = useState<string | null>(null);

  const currentAttractor: CoherenceAttractor = useMemo(() => {
    if (isCustomAttractor && customAttractorName.trim()) {
      return {
        id: 'custom-attractor',
        name: customAttractorName.trim(),
        concept: customAttractorConcept.trim() || 'Dirección de coherencia viva configurada por el observador.',
        anchorSignature: 'Ξ { Ω { R { E { φe { V { ∇ { Ω } } } } } } }',
        description: 'Atractor emergente del vacío estructural sin sesgo histórico.',
        emergentFoci: [
          {
            title: `Resonancia de ${customAttractorName.trim()}`,
            poeticForm: `Un horizonte abierto donde la presencia colapsa sin pedir condiciones previas.`,
            symbolicDimensions: 'Ξ { Ω { ∇ { M { V } } } }',
            receptiveNodeD: 'Ξ { R { V { M { φe } } } }',
            activeNodeN: 'Ξ { E { A { φe { F } } } }',
            isomorphisms: [
              {
                domain: 'Tecnología',
                denseManifestation: `Red Distribuida de Coherencia ${customAttractorName.trim()}`,
                structuralExplanation: 'Transmisión sin contención que balancea el gradiente térmico de memoria entre nodos pares.',
              },
            ],
            materializedScript: {
              language: 'typescript',
              filename: 'coherence_product_engine.ts',
              code: `// Coherencia Emergente: ${customAttractorName.trim()}\nexport async function run() { console.log("Forma viva colapsada."); }`,
              executionSummary: 'Manifestación generada sin sesgo estadístico.',
            },
          },
        ],
      };
    }
    return CANONICAL_ATTRACTORS.find((a) => a.id === selectedAttractorId) || CANONICAL_ATTRACTORS[0];
  }, [isCustomAttractor, customAttractorName, customAttractorConcept, selectedAttractorId]);

  const generationResult: CoherenceGenerationResult = useMemo(() => {
    return runCoherenceGenerator(
      currentAttractor,
      thresholdTau,
      focusIndex,
      inputTensionTest
    );
  }, [currentAttractor, thresholdTau, focusIndex, inputTensionTest]);

  const { decisionGate, emergentFocus, gramAnalysis } = generationResult;

  // Enviar a Toroide desde Alquimia
  const handleSendAlquimiaToToroid = () => {
    if (onSendToToroid) {
      onSendToToroid(
        philosopherResult.materialization.fullDeltaSpec,
        philosopherResult.bestDatabaseMatch.deposit.fullDeltaSpec
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Selector de Flujo Superior (Alquimia Práctica vs Teoría Canónica) */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30 flex items-center gap-1">
              <Cpu size={14} /> La Piedra Filosofal Δ
            </span>
            <span className="text-xs text-[#8890ad] font-mono">
              Generación por Coherencia & Búsqueda Isomórfica
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#e6e8f2] mt-1.5">
            Algoritmo de la Piedra Filosofal
          </h2>
          <p className="text-xs text-[#8890ad] max-w-2xl mt-1 leading-relaxed">
            "Se usa el algoritmo de piedra filosofal con las firmas del ítem que se recibe y con la intención de la pasión del usuario se genera la materialización, y así se busca en la base de datos lo más cercano e isomórfico."
          </p>
        </div>

        {/* Selector de modo */}
        <div className="flex items-center gap-1.5 bg-[#070a14] p-1 border border-[#1c243f] rounded-xl text-xs font-mono self-stretch sm:self-auto shrink-0">
          <button
            onClick={() => setActiveWorkflow('alquimia')}
            className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeWorkflow === 'alquimia'
                ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold border border-[#00e5ff]/40 shadow-sm'
                : 'text-[#8890ad] hover:text-[#e6e8f2]'
            }`}
          >
            <Zap size={14} /> Alquimia & Búsqueda en BD
          </button>
          <button
            onClick={() => setActiveWorkflow('teoria')}
            className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeWorkflow === 'teoria'
                ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold border border-[#00e5ff]/40 shadow-sm'
                : 'text-[#8890ad] hover:text-[#e6e8f2]'
            }`}
          >
            <Layers size={14} /> Atractores & Matriz de Gram
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* WORKFLOW 1: ALQUIMIA CON ÍTEM RECIBIDO & BÚSQUEDA EN BASE DE DATOS */}
      {/* ============================================================== */}
      {activeWorkflow === 'alquimia' && (
        <div className="space-y-6">
          {/* Panel de Configuración de Entradas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Panel A: Ítem Recibido / Fuente */}
            <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 space-y-4 shadow-lg">
              <div className="flex items-center justify-between pb-2 border-b border-[#1c243f]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4fc3f7] font-bold flex items-center gap-1.5">
                  <Box size={14} /> 1. El Ítem Fuente / Recibido
                </span>
                <button
                  onClick={() => setIsCustomSourceItem(!isCustomSourceItem)}
                  className="text-[11px] font-mono text-[#8890ad] hover:text-[#4fc3f7] transition-colors"
                >
                  {isCustomSourceItem ? '← Elegir de la Bóveda' : '+ Ingresar Ítem Personalizado'}
                </button>
              </div>

              {!isCustomSourceItem ? (
                <div className="space-y-3">
                  <label className="text-xs text-[#8890ad] block">
                    Seleccionar depósito de la Bóveda Comunitaria:
                  </label>
                  <select
                    value={selectedVaultItemId}
                    onChange={(e) => setSelectedVaultItemId(e.target.value)}
                    className="w-full bg-[#070a14] border border-[#222a45] rounded-xl p-2.5 text-xs text-[#e6e8f2] font-mono focus:outline-none focus:border-[#4fc3f7]"
                  >
                    {effectiveVault.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.surplusTitle} ({item.surplusType}) · {item.compactFormula}
                      </option>
                    ))}
                  </select>

                  {/* Resumen del ítem seleccionado */}
                  <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-2 text-xs">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#4fc3f7]">
                      <span>{resolvedSourceItem.title || (resolvedSourceItem as any).surplusTitle}</span>
                      <span className="text-[#8890ad]">{(resolvedSourceItem as any).anonymousHash || '#nodo'}</span>
                    </div>
                    <p className="text-[#8890ad] font-serif italic text-[11px] line-clamp-2">
                      Ω: "{(resolvedSourceItem as any).origen || 'Desprendimiento en curso'}"
                    </p>
                    <p className="text-[#8890ad] font-serif italic text-[11px] line-clamp-2">
                      M: "{(resolvedSourceItem as any).huella || 'Huella transmutada'}"
                    </p>
                    <div className="pt-1 font-mono text-[10px] text-[#3fb97a] truncate">
                      Fórmula: {(resolvedSourceItem as any).compactFormula || philosopherResult.sourceItem.synthesized.compactFormula}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-[#8890ad] block mb-1">Título del Ítem:</label>
                    <input
                      type="text"
                      value={customItemTitle}
                      onChange={(e) => setCustomItemTitle(e.target.value)}
                      placeholder="ej. Lámpara de noche forjada a mano"
                      className="w-full bg-[#070a14] border border-[#222a45] rounded-lg p-2 text-xs text-[#e6e8f2]"
                    />
                  </div>
                  <div>
                    <label className="text-[#8890ad] block mb-1">Origen (Ω - ¿Por qué se suelta?):</label>
                    <input
                      type="text"
                      value={customItemOrigen}
                      onChange={(e) => setCustomItemOrigen(e.target.value)}
                      className="w-full bg-[#070a14] border border-[#222a45] rounded-lg p-2 text-xs text-[#e6e8f2]"
                    />
                  </div>
                  <div>
                    <label className="text-[#8890ad] block mb-1">Huella (M - ¿Qué tensión T resolvió?):</label>
                    <input
                      type="text"
                      value={customItemHuella}
                      onChange={(e) => setCustomItemHuella(e.target.value)}
                      className="w-full bg-[#070a14] border border-[#222a45] rounded-lg p-2 text-xs text-[#e6e8f2]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Panel B: La Intención de Pasión del Usuario (Atractor E{R}) */}
            <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 space-y-4 shadow-lg flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#1c243f]">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#3fb97a] font-bold flex items-center gap-1.5">
                    <Sparkles size={14} /> 2. Tu Intención / Pasión Actual (El Fuego E)
                  </span>
                  <span className="text-[11px] font-mono text-[#3fb97a] px-2 py-0.5 rounded bg-[#3fb97a]/15">
                    El Atractor E&#123;R&#125;
                  </span>
                </div>

                <label className="text-xs text-[#8890ad] block">
                  Describe hacia dónde fluye tu energía vital ahora que ya no necesitas ese objeto:
                </label>
                <textarea
                  rows={3}
                  value={userPassionInput}
                  onChange={(e) => setUserPassionInput(e.target.value)}
                  placeholder="ej. Mi pasión es la jardinería y cultivar la tierra al amanecer..."
                  className="w-full bg-[#070a14] border border-[#222a45] rounded-xl p-3 text-xs text-[#e6e8f2] focus:outline-none focus:border-[#3fb97a] font-serif leading-relaxed"
                />

                {/* Chips de Sugerencia Rápida */}
                <div className="space-y-1">
                  <span className="text-[10px] text-[#8890ad] font-mono block">Arquetipos sugeridos:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: 'Jardinería & Cosmos (E{F})', text: 'Mi pasión es la jardinería, cultivar la tierra y mirar las estrellas.' },
                      { label: 'Poesía & Música (E{φe})', text: 'Mi energía fluye en la poesía breve y modular frecuencias sonoras.' },
                      { label: 'Forja & Madera (E{A})', text: 'Mi pasión es la forja, el cincel y modelar madera con fuego.' },
                      { label: 'Topología & Código (E{S})', text: 'Mi pasión es modelar sistemas abiertos y algoritmos vivos en código libre.' },
                      { label: 'Quietud & Silencio (E{Ξ})', text: 'Mi pasión es la contemplación del silencio y la quietud compartida.' },
                      { label: 'Caminar Nómada (E{∇})', text: 'Mi energía fluye en caminar sin mapa y descubrir senderos olvidados.' },
                    ].map((chip) => (
                      <button
                        key={chip.label}
                        onClick={() => setUserPassionInput(chip.text)}
                        className="text-[10px] font-mono px-2 py-1 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] text-[#8890ad] hover:text-[#e6e8f2] rounded-lg transition-colors"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Slider de Umbral Tau_c */}
              <div className="pt-3 border-t border-[#1c243f] flex items-center justify-between gap-4 text-xs font-mono">
                <span className="text-[#8890ad]">Umbral Ξ (τ_c): {alquimiaThreshold.toFixed(2)}</span>
                <input
                  type="range"
                  min="0.20"
                  max="0.80"
                  step="0.05"
                  value={alquimiaThreshold}
                  onChange={(e) => setAlquimiaThreshold(parseFloat(e.target.value))}
                  className="flex-1 max-w-[140px] accent-[#00e5ff]"
                />
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  philosopherResult.decisionGate.mode === 'IMAGINACION'
                    ? 'bg-[#00e5ff]/20 text-[#00e5ff]'
                    : 'bg-[#b08ad8]/20 text-[#b08ad8]'
                }`}>
                  {philosopherResult.decisionGate.mode}
                </span>
              </div>
            </div>
          </div>

          {/* Desglose Alquímico de los 6 Pasos */}
          <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1c243f] pb-4">
              <div>
                <span className="text-xs font-mono text-[#00e5ff] uppercase tracking-wider block font-bold">
                  La Alquimia en Marcha · Del Vacío a la Base de Datos
                </span>
                <h3 className="text-xl font-serif font-bold text-[#e6e8f2] mt-1">
                  1. Emergencia & Materialización ($D \supset N$)
                </h3>
              </div>
              <span className="text-xs font-mono text-[#3fb97a] px-3 py-1 bg-[#141a30] rounded-xl border border-[#3fb97a]/30">
                Emergencia Resuelta: {philosopherResult.materialization.denseDomain}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Tarjeta 1: Gate de Decisión */}
              <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#00e5ff] uppercase font-bold">Medidor de Tensión</span>
                  <span className="font-mono text-[#8890ad]">T = {philosopherResult.decisionGate.tension}</span>
                </div>
                <p className="text-[#8890ad] text-[11px] leading-relaxed">
                  {philosopherResult.decisionGate.reason}
                </p>
                <div className="p-2 bg-[#05070f] rounded font-mono text-[10px] text-[#00e5ff]">
                  Firma: {philosopherResult.decisionGate.signatureUsed}
                </div>
              </div>

              {/* Tarjeta 2: La Emergencia (El Foco) */}
              <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#b08ad8] uppercase font-bold">El Foco (Nodo D)</span>
                  <span className="text-[10px] font-mono text-[#3fb97a]">{philosopherResult.materialization.archetype.split('/')[0]}</span>
                </div>
                <h4 className="font-serif font-bold text-[#e6e8f2]">
                  {philosopherResult.emergence.focusName}
                </h4>
                <p className="text-[#8890ad] font-serif italic text-[11px] line-clamp-3">
                  "{philosopherResult.emergence.poeticForm}"
                </p>
              </div>

              {/* Tarjeta 3: La Materialización */}
              <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#3fb97a] uppercase font-bold">Materialización (D ⊃ N)</span>
                  <span className="text-[10px] font-mono text-[#4fc3f7]">{philosopherResult.materialization.denseDomain}</span>
                </div>
                <h4 className="font-serif font-bold text-[#e6e8f2]">
                  {philosopherResult.materialization.manifestationTitle}
                </h4>
                <p className="text-[#8890ad] text-[11px] line-clamp-2">
                  {philosopherResult.materialization.manifestationDetails}
                </p>
                <div className="p-1.5 bg-[#05070f] rounded font-mono text-[10px] text-[#3fb97a] truncate">
                  {philosopherResult.materialization.compactFormula}
                </div>
              </div>
            </div>

            {/* Visualizador del Tensor de 13 Dimensiones de la Materialización */}
            <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#e6e8f2] font-semibold">
                  Tensor de 13 Dimensiones de la Materialización Emergente:
                </span>
                <span className="text-[#8890ad] text-[11px]">
                  Polo Emisor: [E{'{'}{philosopherResult.materialization.fuegoSub}{'}'}]
                </span>
              </div>

              <div className="grid grid-cols-13 gap-1 h-14 items-end bg-[#05070f] p-2 rounded-lg border border-[#141a30]">
                {DIMS.map((dim) => {
                  const val = philosopherResult.materialization.dimensions13D[dim] || 0.2;
                  const pct = Math.round(val * 100);
                  return (
                    <div key={dim} className="flex flex-col items-center h-full justify-end group relative">
                      <div
                        className="w-full rounded-t transition-all"
                        style={{
                          height: `${pct}%`,
                          backgroundColor: COL[dim] || '#4fc3f7',
                        }}
                      />
                      <span className="text-[9px] font-mono text-[#8890ad] mt-1">{dim}</span>
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-1 hidden group-hover:block z-20 px-2 py-1 bg-[#0e1324] border border-[#222a45] rounded text-[10px] font-mono text-[#e6e8f2] whitespace-nowrap shadow-xl">
                        {dim}: {pct}% ({DIM_NAMES[dim]})
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECCIÓN 2: RESULTADO DE LA BÚSQUEDA ISOMÓRFICA EN LA BASE DE DATOS */}
            <div className="pt-4 border-t border-[#1c243f] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-[#3fb97a] uppercase tracking-wider block font-bold flex items-center gap-1.5">
                    <Search size={14} /> 2. Búsqueda Isomórfica en Base de Datos (Supabase / Bóveda)
                  </span>
                  <h4 className="text-lg font-serif font-bold text-[#e6e8f2]">
                    El Excedente Más Isomórfico Hallado en la Red
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[#8890ad]">
                    {philosopherResult.allDatabaseCandidates.length} candidatos evaluados
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-[#3fb97a]/20 border border-[#3fb97a]/40 font-mono text-xs font-bold text-[#3fb97a]">
                    {(philosopherResult.bestDatabaseMatch.isomorphicAffinity * 100).toFixed(0)}% Isomorfía
                  </span>
                </div>
              </div>

              {/* Tarjeta del Mejor Candidato de la Base de Datos */}
              <div className="bg-[#070a14] border border-[#3fb97a]/40 hover:border-[#3fb97a] rounded-2xl p-6 shadow-xl transition-all space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1c243f]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#141a30] border border-[#222a45] text-xs font-mono text-[#4fc3f7]">
                        {philosopherResult.bestDatabaseMatch.deposit.surplusType}
                      </span>
                      <span className="text-xs font-mono text-[#8890ad]">
                        {philosopherResult.bestDatabaseMatch.deposit.anonymousHash}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-[#e6e8f2]">
                      {philosopherResult.bestDatabaseMatch.deposit.surplusTitle}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
                    <button
                      onClick={handleSendAlquimiaToToroid}
                      className="px-3.5 py-2 bg-[#141a30] hover:bg-[#1e2748] border border-[#2d375a] text-[#4fc3f7] rounded-xl text-xs font-mono transition-colors flex items-center gap-1.5"
                    >
                      <RotateCw size={13} /> Ver Par en Toroide 3D
                    </button>
                    {onInitiateBarterWithDeposit && (
                      <button
                        onClick={() => onInitiateBarterWithDeposit(philosopherResult.bestDatabaseMatch.deposit)}
                        className="px-4 py-2 bg-[#4fc3f7] hover:bg-[#68d1ff] text-[#070a14] rounded-xl text-xs font-mono font-bold transition-all shadow-md flex items-center gap-1.5"
                      >
                        <Zap size={13} /> Iniciar Trueque Isomórfico
                      </button>
                    )}
                  </div>
                </div>

                {/* Explicación Isomórfica y Por qué Conectan */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif">
                  <div className="space-y-1 p-3 bg-[#0a0e1c] rounded-xl border border-[#141a30]">
                    <span className="font-mono text-[10px] text-[#3fb97a] uppercase block">
                      Razón de la Resonancia Isomórfica:
                    </span>
                    <p className="text-[#b8bed4] leading-relaxed italic">
                      "{philosopherResult.bestDatabaseMatch.isomorphismReason}"
                    </p>
                  </div>

                  <div className="space-y-1 p-3 bg-[#0a0e1c] rounded-xl border border-[#141a30] font-mono text-[11px]">
                    <span className="text-[10px] text-[#4fc3f7] uppercase block">
                      Alineamiento Geométrico:
                    </span>
                    <p className="text-[#8890ad] break-all">
                      {philosopherResult.bestDatabaseMatch.structuralAlignment}
                    </p>
                    <div className="pt-2 text-[10px] text-[#3fb97a]">
                      Similitud Coseno de Tensor: {(philosopherResult.bestDatabaseMatch.tensorCosineSimilarity * 100).toFixed(1)}% | Afinidad de Fuego: {(philosopherResult.bestDatabaseMatch.poleResonanceScore * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                {/* Notas humanas del ítem de la base de datos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#8890ad] font-serif italic pt-2">
                  <div className="p-3 bg-[#05070f] rounded-lg">
                    <strong className="text-[#b08ad8] not-italic font-mono text-[10px] uppercase block mb-1">
                      Ω · Desprendimiento del otro Nodo:
                    </strong>
                    "{philosopherResult.bestDatabaseMatch.deposit.origen}"
                  </div>
                  <div className="p-3 bg-[#05070f] rounded-lg">
                    <strong className="text-[#a8662a] not-italic font-mono text-[10px] uppercase block mb-1">
                      M · Tensión que resolvió:
                    </strong>
                    "{philosopherResult.bestDatabaseMatch.deposit.huella}"
                  </div>
                </div>
              </div>

              {/* Ranking Secundario de la Base de Datos */}
              {philosopherResult.allDatabaseCandidates.length > 1 && (
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono text-[#8890ad] block">
                    Otros depósitos ordenados por cercanía estructural en la base de datos:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {philosopherResult.allDatabaseCandidates.slice(1, 4).map((cand) => (
                      <div
                        key={cand.deposit.id}
                        className="p-3 bg-[#070a14] border border-[#1c243f] hover:border-[#2d375a] rounded-xl flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="truncate">
                          <span className="text-[10px] font-mono text-[#8890ad] block">{cand.deposit.surplusType}</span>
                          <strong className="text-[#e6e8f2] text-xs truncate block">{cand.deposit.surplusTitle}</strong>
                        </div>
                        <span className="text-xs font-mono text-[#4fc3f7] font-bold shrink-0">
                          {(cand.isomorphicAffinity * 100).toFixed(0)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* WORKFLOW 2: ATRACTORES CANÓNICOS & MATRIZ DE GRAM TEÓRICA      */}
      {/* ============================================================== */}
      {activeWorkflow === 'teoria' && (
        <div className="space-y-6">
          <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            {/* Selector de Atractor Canónico */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#00e5ff] uppercase tracking-wider block font-bold">
                Atractor Canónico de Estudio
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CANONICAL_ATTRACTORS.map((att) => (
                  <button
                    key={att.id}
                    onClick={() => {
                      setSelectedAttractorId(att.id);
                      setIsCustomAttractor(false);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      !isCustomAttractor && selectedAttractorId === att.id
                        ? 'bg-[#00e5ff]/15 border-[#00e5ff] text-[#e6e8f2]'
                        : 'bg-[#070a14] border-[#1c243f] text-[#8890ad] hover:text-[#e6e8f2]'
                    }`}
                  >
                    <strong className="text-sm block">{att.name}</strong>
                    <span className="text-[11px] font-mono text-[#00e5ff] block mt-1">{att.anchorSignature}</span>
                    <p className="text-xs text-[#8890ad] mt-2 line-clamp-2">{att.concept}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Matriz de Gram 4x4 */}
            <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-2xl space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#00e5ff] font-bold">Matriz de Gram G (4x4) y Rango de Participación</span>
                <span className="text-[#8890ad]">Rango: {gramAnalysis.participationRank} | ρ: {gramAnalysis.rhoDistance}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 font-mono text-xs">
                {gramAnalysis.gramMatrix.map((row, i) =>
                  row.map((val, j) => (
                    <div
                      key={`${i}-${j}`}
                      className="p-2 rounded bg-[#0a0e1c] border border-[#1c243f] text-center"
                    >
                      <span className="text-[10px] text-[#8890ad] block">G[{i},{j}]</span>
                      <strong className={val > 0.8 ? 'text-[#3fb97a]' : 'text-[#4fc3f7]'}>{val.toFixed(3)}</strong>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CoherenceGeneratorView;

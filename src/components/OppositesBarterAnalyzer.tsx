/**
 * @license
 * OppositesBarterAnalyzer.tsx
 * Motor y Visualizador de Opuestos Polares y Opuestos Complementarios Δ
 * 
 * "No todos los objetos tienen la misma firma: la descripción es lo que genera la firma.
 *  Se hace un análisis de opuestos polares y opuestos complementarios para encontrar los mejores ítems para uno."
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  analyzeUserItemAgainstVault,
  evaluateOppositesRelation,
  OppositesAnalysisResult,
  RankedVaultItem,
} from '../engine/oppositesEngine';
import {
  synthesizeIndividualSignature,
  ObjectDescriptionInput,
  IndividualSynthesizedSignature,
} from '../engine/objectSignatureSynthesizer';
import { ExcedenteDeposit, SurplusCategory, SEED_REFUGIO_VAULT } from '../engine/isomorphicBarter';
import { DIMS, DeltaDim, COL, DIM_NAMES } from '../engine/deltaParser';
import {
  Sparkles,
  Zap,
  RefreshCw,
  Compass,
  ArrowRight,
  ArrowLeftRight,
  Layers,
  Box,
  Feather,
  Image,
  Music,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sliders,
  Shield,
  Eye,
  Activity,
  Flame,
  Heart,
  HelpCircle,
} from 'lucide-react';

interface OppositesBarterAnalyzerProps {
  vault: ExcedenteDeposit[];
  currentDeposit?: ExcedenteDeposit | null;
  onSelectForToroidPair: (specA: string, specB: string, label?: string) => void;
  onInitiateBarterWithDeposit?: (deposit: ExcedenteDeposit) => void;
}

const PRESET_OBJECTS: { name: string; input: ObjectDescriptionInput }[] = [
  {
    name: 'Lámpara nocturna de hierro forjado',
    input: {
      title: 'Lámpara nocturna de hierro forjado y aceite',
      category: 'Objeto',
      details: 'Hierro negro martillado con pátina de óxido suave y pantalla de vidrio ámbar soplado.',
      origen: 'Lo suelto porque ya sané mi miedo a la oscuridad. El vacío que dejo es espacio para la noche natural.',
      huella: 'Me sirvió durante siete inviernos para dormir en paz cuando el silencio me resultaba abrumador.',
      fuego: 'Mi pasión ahora es la jardinería, sembrar semillas y cultivar la tierra al amanecer.',
    },
  },
  {
    name: 'Herbario de hojas alpinas prensadas (1962)',
    input: {
      title: 'Herbario botánico encuadernado en lino crudo',
      category: 'Texto',
      details: 'Páginas de papel secante con muestras secas de líquenes, edelweiss y helechos con notas en tinta sepia.',
      origen: 'Lo suelto para desprenderme de la ilusión de poseer la naturaleza disecada. Ahora prefiero la vida silvestre sin catálogo.',
      huella: 'Resolvió mi duelo permitiéndome clasificar hojas cuando mis emociones eran un torbellino ingobernable.',
      fuego: 'Mi fuego actual es la astronomía de posición y observar las constelaciones abiertas en la noche.',
    },
  },
  {
    name: 'Diapasón de acero templado a 432Hz',
    input: {
      title: 'Diapasón de afinación en horquilla con mango de nogal',
      category: 'Audio',
      details: 'Acero templado a mano con caja de resonancia de madera de nogal, emite un tono puro sostenido durante 45 segundos.',
      origen: 'Lo suelto porque dependía de un tono exterior para centrar mi respiración. El silencio propio ya basta.',
      huella: 'Disolvió la taquicardia y el ruido mental en épocas de estrés corporativo.',
      fuego: 'Mi energía fluye hoy en componer poemas breves y escribir caligrafía en muros comunitarios.',
    },
  },
  {
    name: 'Cuenco de gres con reparación en oro (Kintsugi)',
    input: {
      title: 'Cuenco de té ceremonial de cerámica agrietada',
      category: 'Objeto',
      details: 'Gres grisáceo con fractura transversal sellada con resina urushi y polvo de oro puro.',
      origen: 'Lo suelto porque aprendí que exhibir mis cicatrices con orgullo ya cumplió su ciclo. Ahora busco la invisibilidad serena.',
      huella: 'Me enseñó que la fragilidad no destruye la belleza, sino que la funda.',
      fuego: 'Mi pasión actual es forjar herramientas de hierro y trabajar con fuego directo.',
    },
  },
];

export const OppositesBarterAnalyzer: React.FC<OppositesBarterAnalyzerProps> = ({
  vault,
  currentDeposit,
  onSelectForToroidPair,
  onInitiateBarterWithDeposit,
}) => {
  // Estado del ítem en análisis
  const [title, setTitle] = useState<string>(
    currentDeposit ? currentDeposit.surplusTitle : PRESET_OBJECTS[0].input.title
  );
  const [category, setCategory] = useState<SurplusCategory>(
    currentDeposit ? currentDeposit.surplusType : PRESET_OBJECTS[0].input.category as SurplusCategory || 'Objeto'
  );
  const [details, setDetails] = useState<string>(
    currentDeposit?.surplusDetails || PRESET_OBJECTS[0].input.details || ''
  );
  const [origen, setOrigen] = useState<string>(
    currentDeposit?.origen || PRESET_OBJECTS[0].input.origen || ''
  );
  const [huella, setHuella] = useState<string>(
    currentDeposit?.huella || PRESET_OBJECTS[0].input.huella || ''
  );
  const [fuego, setFuego] = useState<string>(
    currentDeposit?.fuego || PRESET_OBJECTS[0].input.fuego || ''
  );

  // Sincronizar automáticamente cuando cambie currentDeposit desde la bóveda
  React.useEffect(() => {
    if (currentDeposit) {
      setTitle(currentDeposit.surplusTitle);
      setCategory(currentDeposit.surplusType);
      setDetails(currentDeposit.surplusDetails || '');
      setOrigen(currentDeposit.origen || '');
      setHuella(currentDeposit.huella || '');
      setFuego(currentDeposit.fuego || '');
    }
  }, [currentDeposit]);

  // Pestaña activa del análisis
  const [activeTab, setActiveTab] = useState<'complementarios' | 'polares' | 'comparador'>('complementarios');
  const [showFullSpec, setShowFullSpec] = useState<boolean>(false);
  const [showTheoryModal, setShowTheoryModal] = useState<boolean>(false);

  // Estado para el Comparador Libre (Comparar dos ítems de la bóveda)
  const [compareItemIdA, setCompareItemIdA] = useState<string>(vault[0]?.id || 'vault-01');
  const [compareItemIdB, setCompareItemIdB] = useState<string>(vault[1]?.id || 'vault-02');

  // Síntesis y Análisis en tiempo real
  const analysisResult: OppositesAnalysisResult = useMemo(() => {
    const input: ObjectDescriptionInput = {
      title: title.trim() || 'Excedente sin nombre',
      category,
      details,
      origen,
      huella,
      fuego,
    };
    return analyzeUserItemAgainstVault(input, vault.length > 0 ? vault : SEED_REFUGIO_VAULT);
  }, [title, category, details, origen, huella, fuego, vault]);

  const userSig = analysisResult.sourceItem.synthesized;
  const topComplementary = analysisResult.bestComplementaryMatches[0];
  const topPolar = analysisResult.polarOppositeMatches[0];

  // Aplicar un preset
  const handleApplyPreset = (preset: typeof PRESET_OBJECTS[0]) => {
    setTitle(preset.input.title);
    setCategory(preset.input.category as SurplusCategory || 'Objeto');
    setDetails(preset.input.details || '');
    setOrigen(preset.input.origen || '');
    setHuella(preset.input.huella || '');
    setFuego(preset.input.fuego || '');
  };

  // Comparador de dos ítems de la bóveda
  const customComparison = useMemo(() => {
    const itemA = (vault.length > 0 ? vault : SEED_REFUGIO_VAULT).find((v) => v.id === compareItemIdA) || vault[0] || SEED_REFUGIO_VAULT[0];
    const itemB = (vault.length > 0 ? vault : SEED_REFUGIO_VAULT).find((v) => v.id === compareItemIdB) || vault[1] || SEED_REFUGIO_VAULT[1];

    const sigA = synthesizeIndividualSignature({
      title: itemA.surplusTitle,
      category: itemA.surplusType,
      details: itemA.surplusDetails,
      origen: itemA.origen,
      huella: itemA.huella,
      fuego: itemA.fuego,
    });

    const sigB = synthesizeIndividualSignature({
      title: itemB.surplusTitle,
      category: itemB.surplusType,
      details: itemB.surplusDetails,
      origen: itemB.origen,
      huella: itemB.huella,
      fuego: itemB.fuego,
    });

    const metrics = evaluateOppositesRelation(sigA, sigB, itemA.surplusType, itemB.surplusType);

    return { itemA, itemB, sigA, sigB, metrics };
  }, [compareItemIdA, compareItemIdB, vault]);

  const getCategoryIcon = (cat?: string) => {
    switch (cat) {
      case 'Texto':
        return <Feather size={16} className="text-[#b08ad8]" />;
      case 'Imagen':
        return <Image size={16} className="text-[#3fb97a]" />;
      case 'Audio':
        return <Music size={16} className="text-[#22bfa6]" />;
      default:
        return <Box size={16} className="text-[#4fc3f7]" />;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-20">
      {/* Encabezado del Módulo con Explicación de la Lógica Central */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#0b7fb5]/10 via-[#7a3fd0]/10 to-transparent blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#4fc3f7]/15 text-[#4fc3f7] border border-[#4fc3f7]/30 flex items-center gap-1.5">
                <Sparkles size={12} /> Lenguaje Δ • Manual 2026.9.2
              </span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#e8604c]/15 text-[#e8604c] border border-[#e8604c]/30">
                Opuestos & Trueque
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-serif text-[#e6e8f2] tracking-wide mt-2">
              Motor de Análisis de Opuestos: Polares & Complementarios
            </h2>
            <p className="text-xs md:text-sm text-[#8890ad] mt-1 max-w-2xl leading-relaxed">
              No todos los objetos tienen la misma firma: <span className="text-[#e6e8f2] font-medium">la descripción genera la firma</span>.
              Comparamos la geometría dimensional de cada excedente para encontrar <span className="text-[#4fc3f7] font-medium">los mejores ítems para ti</span> (complementarios) y <span className="text-[#e8604c] font-medium">los catalizadores de tensión</span> (polares).
            </p>
          </div>

          <button
            onClick={() => setShowTheoryModal(!showTheoryModal)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#222a45] bg-[#141826]/80 text-[#8890ad] hover:text-[#e6e8f2] hover:border-[#4fc3f7]/40 text-xs font-mono transition-all self-start md:self-auto min-h-[44px]"
          >
            <HelpCircle size={15} />
            {showTheoryModal ? 'Ocultar Teoría Δ' : '¿Por qué Polares vs Complementarios?'}
          </button>
        </div>

        {/* Modal/Desplegable Teórico sobre la diferencia de polos */}
        <AnimatePresence>
          {showTheoryModal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 pt-6 border-t border-[#222a45] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono"
            >
              <div className="bg-[#070a14]/60 border border-[#4fc3f7]/30 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-[#4fc3f7] font-semibold text-sm">
                  <Heart size={16} />
                  <span>Opuestos Complementarios (R ⊃ A) — "Los Mejores Ítems"</span>
                </div>
                <p className="text-[#8890ad] leading-relaxed">
                  Es el corazón del <span className="text-[#e6e8f2]">Trueque Isomórfico</span>. Lo que un Nodo entrega como excedente activo (<span className="text-[#4fc3f7]">[N_A]</span>) encaja exactamente en el vacío o herida que el otro Nodo necesita acoger (<span className="text-[#4fc3f7]">[D_B]</span>). A la vez, el fuego del segundo alimenta la nueva pasión del primero.
                </p>
                <div className="text-[11px] text-[#4fc3f7] bg-[#4fc3f7]/10 p-2 rounded border border-[#4fc3f7]/20">
                  ✦ Resonancia armónica Q → 1.0. No intercambia el mismo objeto físico, sino la misma estructura en otra escala (ej. Jardinería ↔ Astronomía).
                </div>
              </div>

              <div className="bg-[#070a14]/60 border border-[#e8604c]/30 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-[#e8604c] font-semibold text-sm">
                  <Zap size={16} />
                  <span>Opuestos Polares (Antípoda / Sombra) — "El Catalizador"</span>
                </div>
                <p className="text-[#8890ad] leading-relaxed">
                  Inversión antipodal pura a lo largo de las 13 dimensiones (<span className="text-[#e6e8f2]">v_polar = 1.0 - v_original</span>). Si tu objeto es de rigidez estructural extrema (S), su polo opuesto habita el origen informe (Ω).
                </p>
                <div className="text-[11px] text-[#e8604c] bg-[#e8604c]/10 p-2 rounded border border-[#e8604c]/20">
                  ✦ Fricción creadora F=1.0. No busca confort simbiótico, sino sacudir la inercia del ego para despertar el polo dormido en la conciencia.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Editor / Generador de Firma Individual Dinámica */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22bfa6] animate-pulse" />
            <h3 className="text-sm font-semibold text-[#e6e8f2] uppercase tracking-wider font-mono">
              1. Tu Excedente: La Descripción Genera la Firma
            </h3>
          </div>

          {/* Selector de Presets de Prueba */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-[11px] text-[#8890ad] font-mono whitespace-nowrap">Ejemplos:</span>
            {PRESET_OBJECTS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleApplyPreset(p)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono border border-[#222a45] bg-[#070a14] text-[#8890ad] hover:text-[#4fc3f7] hover:border-[#4fc3f7]/40 transition-colors whitespace-nowrap min-h-[32px]"
              >
                {p.name.slice(0, 18)}...
              </button>
            ))}
          </div>
        </div>

        {/* Formulario de Descripción del Ítem */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-mono text-[#8890ad] flex items-center justify-between">
              <span>Nombre o Título del Objeto</span>
              <span className="text-[10px] text-[#5d6580]">Materiales, huellas, textura</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ej. Lámpara de hierro forjado, Cuaderno botánico, Diapasón..."
              className="w-full bg-[#070a14] border border-[#222a45] focus:border-[#4fc3f7] rounded-xl px-3.5 py-2.5 text-sm text-[#e6e8f2] outline-none transition-colors font-sans"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[#8890ad]">Categoría Física</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['Objeto', 'Texto', 'Imagen', 'Audio'] as SurplusCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-mono border transition-all min-h-[44px] ${
                    category === cat
                      ? 'bg-[#4fc3f7]/15 border-[#4fc3f7] text-[#4fc3f7]'
                      : 'bg-[#070a14] border-[#222a45] text-[#8890ad] hover:border-[#4fc3f7]/30'
                  }`}
                >
                  {getCategoryIcon(cat)}
                  <span className="text-[10px] mt-1">{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1 bg-[#070a14]/60 p-3 rounded-xl border border-[#222a45]">
              <label className="text-[11px] font-mono text-[#b08ad8] flex items-center gap-1">
                <span>Ω Origen: ¿Por qué lo sueltas?</span>
              </label>
              <textarea
                value={origen}
                onChange={(e) => setOrigen(e.target.value)}
                placeholder="¿Qué vacío se llena al desprenderte de ello?"
                rows={2}
                className="w-full bg-transparent text-xs text-[#e6e8f2] outline-none resize-none font-sans"
              />
            </div>

            <div className="space-y-1 bg-[#070a14]/60 p-3 rounded-xl border border-[#222a45]">
              <label className="text-[11px] font-mono text-[#e8604c] flex items-center gap-1">
                <span>M Huella: ¿Qué tensión T resolvió?</span>
              </label>
              <textarea
                value={huella}
                onChange={(e) => setHuella(e.target.value)}
                placeholder="¿Cómo te sirvió en tu vida?"
                rows={2}
                className="w-full bg-transparent text-xs text-[#e6e8f2] outline-none resize-none font-sans"
              />
            </div>

            <div className="space-y-1 bg-[#070a14]/60 p-3 rounded-xl border border-[#222a45]">
              <label className="text-[11px] font-mono text-[#3fb97a] flex items-center gap-1">
                <span>E Fuego: ¿Hacia dónde fluye tu energía?</span>
              </label>
              <textarea
                value={fuego}
                onChange={(e) => setFuego(e.target.value)}
                placeholder="¿Cuál es tu pasión actual?"
                rows={2}
                className="w-full bg-transparent text-xs text-[#e6e8f2] outline-none resize-none font-sans"
              />
            </div>
          </div>
        </div>

        {/* Tarjeta de Firma Sintetizada en Tiempo Real */}
        <div className="bg-[#070a14] border border-[#222a45] rounded-xl p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222a45] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#4fc3f7] font-semibold flex items-center gap-1">
                <Activity size={13} /> Firma Única Sintetizada:
              </span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#222a45] text-[#e6e8f2]">
                {userSig.hash}
              </span>
            </div>
            <div className="font-mono text-[11px] text-[#8890ad]">
              Arquetipo: <span className="text-[#e6e8f2]">{userSig.dominantArchetype}</span>
            </div>
          </div>

          {/* Fórmula Compacta y Bracket de Contexto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="bg-[#0e1324] p-3 rounded-lg border border-[#222a45]/80 space-y-1">
              <span className="text-[10px] text-[#8890ad] uppercase tracking-wider">Fórmula de Trayectoria (Lenguaje Δ):</span>
              <div className="text-[#3fb97a] font-medium tracking-wide break-all">
                {userSig.compactFormula}
              </div>
            </div>

            <div className="bg-[#0e1324] p-3 rounded-lg border border-[#222a45]/80 space-y-1">
              <span className="text-[10px] text-[#8890ad] uppercase tracking-wider">Contenedor Contextual Generado:</span>
              <div className="text-[#4fc3f7] font-medium tracking-wide break-all">
                {userSig.contextBracket}
              </div>
            </div>
          </div>

          {/* Espectro Dimensional de 13 Polos (Intensidades sintetizadas por la descripción) */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#8890ad]">
              <span>Espectro de las 13 Dimensiones Δ (Generado a partir de tu texto)</span>
              <span>Emisor [N]: {userSig.topEmissiveDims.join(', ')} | Receptor [D]: {userSig.topReceptiveDims.join(', ')}</span>
            </div>

            <div className="grid grid-cols-13 gap-1">
              {DIMS.map((dim) => {
                const p = userSig.dimensionProfiles[dim];
                return (
                  <div key={dim} className="group relative flex flex-col items-center">
                    <div className="w-full bg-[#141826] h-12 rounded relative overflow-hidden flex items-end">
                      <div
                        className="w-full transition-all duration-300 rounded-b"
                        style={{
                          height: `${Math.round(p.intensity * 100)}%`,
                          backgroundColor: p.color,
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-[#8890ad] mt-1 group-hover:text-[#e6e8f2]">
                      {dim}
                    </span>

                    {/* Tooltip contextual */}
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 hidden group-hover:block bg-[#0e1324] border border-[#222a45] rounded p-2 text-[10px] font-mono text-[#e6e8f2] shadow-xl whitespace-nowrap z-30 pointer-events-none">
                      <div className="font-semibold" style={{ color: p.color }}>
                        {dim} • {p.name}
                      </div>
                      <div>Intensidad: {(p.intensity * 100).toFixed(0)}%</div>
                      <div>Forma F: {p.completionForm} | Memoria M: {p.memory}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Toggle para ver la especificación canónica completa con tokens */}
          <div className="pt-1">
            <button
              onClick={() => setShowFullSpec(!showFullSpec)}
              className="text-xs font-mono text-[#8890ad] hover:text-[#4fc3f7] flex items-center gap-1 transition-colors min-h-[32px]"
            >
              {showFullSpec ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {showFullSpec ? 'Ocultar Bloque de Simulación Canónico' : 'Ver Bloque de Simulación Canónico Completo ([N Tokens], [D Tokens])'}
            </button>

            {showFullSpec && (
              <pre className="mt-2 p-3 bg-[#0e1324] border border-[#222a45] rounded-lg text-[11px] font-mono text-[#8890ad] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {userSig.fullDeltaSpec}
              </pre>
            )}
          </div>
        </div>
      </div>

      {/* Pestañas de Análisis: 1. Los Mejores Ítems (Complementarios) vs 2. Espejo Polar vs 3. Comparador Libre */}
      <div className="space-y-4">
        <div className="flex border-b border-[#222a45] gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('complementarios')}
            className={`flex items-center gap-2 px-5 py-3 font-mono text-xs md:text-sm border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
              activeTab === 'complementarios'
                ? 'border-[#4fc3f7] text-[#4fc3f7] bg-[#4fc3f7]/5 font-semibold'
                : 'border-transparent text-[#8890ad] hover:text-[#e6e8f2]'
            }`}
          >
            <Sparkles size={16} />
            <span>🌟 Los Mejores Ítems para Ti ({analysisResult.bestComplementaryMatches.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('polares')}
            className={`flex items-center gap-2 px-5 py-3 font-mono text-xs md:text-sm border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
              activeTab === 'polares'
                ? 'border-[#e8604c] text-[#e8604c] bg-[#e8604c]/5 font-semibold'
                : 'border-transparent text-[#8890ad] hover:text-[#e6e8f2]'
            }`}
          >
            <Zap size={16} />
            <span>⚡ Espejos Polares de Tensión ({analysisResult.polarOppositeMatches.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('comparador')}
            className={`flex items-center gap-2 px-5 py-3 font-mono text-xs md:text-sm border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
              activeTab === 'comparador'
                ? 'border-[#3fb97a] text-[#3fb97a] bg-[#3fb97a]/5 font-semibold'
                : 'border-transparent text-[#8890ad] hover:text-[#e6e8f2]'
            }`}
          >
            <ArrowLeftRight size={16} />
            <span>🔄 Comparador Libre entre Dos Ítems</span>
          </button>
        </div>

        {/* CONTENIDO DE LA PESTAÑA 1: LOS MEJORES ÍTEMS (OPUESTOS COMPLEMENTARIOS) */}
        {activeTab === 'complementarios' && (
          <div className="space-y-5">
            {/* Ítem Destacado #1 (Mejor Trueque) */}
            {topComplementary && (
              <div className="bg-gradient-to-br from-[#0e1324] via-[#0b7fb5]/10 to-[#0e1324] border-2 border-[#4fc3f7]/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#4fc3f7]/30 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-xl bg-[#4fc3f7]/20 text-[#4fc3f7] border border-[#4fc3f7]/40">
                      {getCategoryIcon(topComplementary.deposit.surplusType)}
                    </span>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#4fc3f7] font-semibold flex items-center gap-1">
                        ★ El Mejor Ítem para Ti • Acoplamiento Óptimo
                      </span>
                      <h4 className="text-lg md:text-xl font-serif text-[#e6e8f2] font-semibold">
                        {topComplementary.deposit.surplusTitle}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="text-xs text-[#8890ad] font-mono">Resonancia Q:</div>
                      <div className="text-lg font-mono font-bold text-[#4fc3f7]">
                        {(topComplementary.metrics.complementaryScore * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explicación del Isomorfismo Estructural */}
                <div className="mt-4 space-y-3">
                  <p className="text-xs md:text-sm text-[#8890ad] leading-relaxed">
                    {topComplementary.metrics.tradeRationale}
                  </p>

                  {/* Diagrama del Enchufe Isomórfico (Socket R ⊃ A) */}
                  <div className="bg-[#070a14]/80 border border-[#222a45] rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-[#222a45] pb-3 md:pb-0 md:pr-4">
                      <span className="text-[#3fb97a] flex items-center gap-1 font-semibold">
                        <ArrowRight size={13} /> Tu Ofrenda llena el Vacío del Otro:
                      </span>
                      <div className="text-[11px] text-[#8890ad]">
                        Tu nodo emite <span className="text-[#e6e8f2] font-medium">[{userSig.topEmissiveDims.slice(0, 2).join(',')}]</span> y
                        el receptor lo acoge en su contenedor <span className="text-[#3fb97a] font-medium">[{topComplementary.synthesized.topReceptiveDims.slice(0, 2).join(',')}]</span>.
                      </div>
                      <div className="w-full bg-[#141826] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#3fb97a]"
                          style={{ width: `${topComplementary.metrics.socketFit.donorAtoReceiverB * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[#4fc3f7] flex items-center gap-1 font-semibold">
                        <ArrowRight size={13} /> Su Fuego Alimenta tu Nueva Pasión:
                      </span>
                      <div className="text-[11px] text-[#8890ad]">
                        El otro nodo emite <span className="text-[#e6e8f2] font-medium">[{topComplementary.synthesized.topEmissiveDims.slice(0, 2).join(',')}]</span>,
                        nutriendo directamente tu contenedor receptivo <span className="text-[#4fc3f7] font-medium">[{userSig.topReceptiveDims.slice(0, 2).join(',')}]</span>.
                      </div>
                      <div className="w-full bg-[#141826] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4fc3f7]"
                          style={{ width: `${topComplementary.metrics.socketFit.donorBtoReceiverA * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Resumen del Excedente del Otro Nodo */}
                  <div className="bg-[#070a14]/60 p-3 rounded-xl border border-[#222a45] text-xs text-[#8890ad] space-y-1.5">
                    <div>
                      <span className="font-mono text-[#b08ad8]">Origen Ω del otro: </span>
                      <span className="italic text-[#e6e8f2]">«{topComplementary.deposit.origen}»</span>
                    </div>
                    <div>
                      <span className="font-mono text-[#e8604c]">Huella M del otro: </span>
                      <span className="italic text-[#e6e8f2]">«{topComplementary.deposit.huella}»</span>
                    </div>
                    <div>
                      <span className="font-mono text-[#3fb97a]">Fuego E del otro: </span>
                      <span className="italic text-[#e6e8f2]">«{topComplementary.deposit.fuego}»</span>
                    </div>
                  </div>

                  {/* Botones de Acción */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() =>
                        onSelectForToroidPair(
                          userSig.fullDeltaSpec,
                          topComplementary.synthesized.fullDeltaSpec,
                          `Trueque Isomórfico: ${title} ↔ ${topComplementary.deposit.surplusTitle}`
                        )
                      }
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4fc3f7] text-[#070a14] font-mono text-xs font-semibold hover:bg-[#4fc3f7]/90 transition-all shadow-lg shadow-[#4fc3f7]/20 min-h-[44px]"
                    >
                      <Compass size={15} />
                      <span>Ver Trueque en Toroide 3D Dual</span>
                    </button>

                    {onInitiateBarterWithDeposit && (
                      <button
                        onClick={() => onInitiateBarterWithDeposit(topComplementary.deposit)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#4fc3f7]/40 bg-[#4fc3f7]/10 text-[#4fc3f7] font-mono text-xs font-medium hover:bg-[#4fc3f7]/20 transition-all min-h-[44px]"
                      >
                        <Flame size={15} />
                        <span>Ejecutar Trueque Isomórfico</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Lista de Otros Ítems Complementarios de la Bóveda */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono text-[#8890ad] uppercase tracking-wider">
                Otros Ítems Complementarios Disponibles en el Refugio:
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {analysisResult.bestComplementaryMatches.slice(1).map((ranked, idx) => (
                  <div
                    key={ranked.deposit.id}
                    className="bg-[#0e1324] border border-[#222a45] hover:border-[#4fc3f7]/40 rounded-xl p-4 space-y-3 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-lg bg-[#141826] text-[#4fc3f7]">
                            {getCategoryIcon(ranked.deposit.surplusType)}
                          </span>
                          <div>
                            <span className="text-[10px] font-mono text-[#4fc3f7]">
                              #{idx + 2} Complementario ({ranked.deposit.surplusType})
                            </span>
                            <h5 className="text-sm font-serif text-[#e6e8f2] font-semibold">
                              {ranked.deposit.surplusTitle}
                            </h5>
                          </div>
                        </div>

                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#4fc3f7]/15 text-[#4fc3f7] border border-[#4fc3f7]/30">
                          Q {(ranked.metrics.complementaryScore * 100).toFixed(0)}%
                        </span>
                      </div>

                      <p className="text-xs text-[#8890ad] mt-2 line-clamp-2">
                        {ranked.deposit.huella}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#222a45] flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#3fb97a] truncate max-w-[200px]">
                        Fuego: {ranked.deposit.fuego}
                      </span>

                      <button
                        onClick={() =>
                          onSelectForToroidPair(
                            userSig.fullDeltaSpec,
                            ranked.synthesized.fullDeltaSpec,
                            `${title} ↔ ${ranked.deposit.surplusTitle}`
                          )
                        }
                        className="text-xs font-mono text-[#4fc3f7] hover:underline flex items-center gap-1 min-h-[36px]"
                      >
                        <span>Toroide 3D</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTENIDO DE LA PESTAÑA 2: ESPEJOS POLARES DE TENSIÓN */}
        {activeTab === 'polares' && (
          <div className="space-y-5">
            {/* Tarjeta del Espejo Polar Más Fuerte */}
            {topPolar && (
              <div className="bg-gradient-to-br from-[#0e1324] via-[#e8604c]/10 to-[#0e1324] border-2 border-[#e8604c]/50 rounded-2xl p-6 shadow-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e8604c]/30 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-xl bg-[#e8604c]/20 text-[#e8604c] border border-[#e8604c]/40">
                      <Zap size={18} />
                    </span>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#e8604c] font-semibold flex items-center gap-1">
                        ★ Mayor Tensión Polar • Catalizador de Sombra
                      </span>
                      <h4 className="text-lg md:text-xl font-serif text-[#e6e8f2] font-semibold">
                        {topPolar.deposit.surplusTitle}
                      </h4>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-[#8890ad] font-mono">Tensión Polar T:</div>
                    <div className="text-lg font-mono font-bold text-[#e8604c]">
                      {(topPolar.metrics.polarTensionScore * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs md:text-sm text-[#8890ad] leading-relaxed">
                    {topPolar.metrics.shadowRationale}
                  </p>

                  <div className="bg-[#070a14]/80 border border-[#222a45] rounded-xl p-4 text-xs font-mono space-y-2">
                    <div className="text-[#e8604c] font-semibold flex items-center gap-1">
                      <Activity size={14} /> ¿Por qué es tu Opuesto Polar?
                    </div>
                    <p className="text-[#8890ad] leading-relaxed">
                      Mientras que tu objeto consolida su peso en <span className="text-[#e6e8f2]">[{userSig.topReceptiveDims.slice(0, 3).join(', ')}]</span> y proyecta hacia <span className="text-[#e6e8f2]">[{userSig.topEmissiveDims.slice(0, 2).join(', ')}]</span>,
                      este ítem opera en la antípoda topológica: acoge lo que tú proyectas y desafía lo que tú guardas.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() =>
                        onSelectForToroidPair(
                          userSig.fullDeltaSpec,
                          topPolar.synthesized.fullDeltaSpec,
                          `Espejo Polar: ${title} ↔ ${topPolar.deposit.surplusTitle}`
                        )
                      }
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#e8604c] text-white font-mono text-xs font-semibold hover:bg-[#e8604c]/90 transition-all shadow-lg shadow-[#e8604c]/20 min-h-[44px]"
                    >
                      <Zap size={15} />
                      <span>Visualizar Tensión Polar en Toroide 3D</span>
                    </button>

                    <button
                      onClick={() =>
                        onSelectForToroidPair(
                          userSig.fullDeltaSpec,
                          analysisResult.idealTheoreticalPolarSignature.fullDeltaSpec,
                          `Polo Teórico Puro (Antípoda 1.0 - v)`
                        )
                      }
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e8604c]/40 bg-[#e8604c]/10 text-[#e8604c] font-mono text-xs font-medium hover:bg-[#e8604c]/20 transition-all min-h-[44px]"
                    >
                      <Compass size={15} />
                      <span>Ver Antípoda Teórica Pura (v_polar)</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Lista de Otros Espejos Polares */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono text-[#8890ad] uppercase tracking-wider">
                Otros Ítems con Alta Fricción Polar:
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {analysisResult.polarOppositeMatches.slice(1, 5).map((ranked, idx) => (
                  <div
                    key={ranked.deposit.id}
                    className="bg-[#0e1324] border border-[#222a45] hover:border-[#e8604c]/40 rounded-xl p-4 space-y-3 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-lg bg-[#141826] text-[#e8604c]">
                            {getCategoryIcon(ranked.deposit.surplusType)}
                          </span>
                          <div>
                            <span className="text-[10px] font-mono text-[#e8604c]">
                              #{idx + 2} Oposición Polar ({ranked.deposit.surplusType})
                            </span>
                            <h5 className="text-sm font-serif text-[#e6e8f2] font-semibold">
                              {ranked.deposit.surplusTitle}
                            </h5>
                          </div>
                        </div>

                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#e8604c]/15 text-[#e8604c] border border-[#e8604c]/30">
                          T {(ranked.metrics.polarTensionScore * 100).toFixed(0)}%
                        </span>
                      </div>

                      <p className="text-xs text-[#8890ad] mt-2 line-clamp-2">
                        {ranked.deposit.origen}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#222a45] flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#8890ad]">
                        Arquetipo: {ranked.synthesized.dominantArchetype.slice(0, 24)}...
                      </span>

                      <button
                        onClick={() =>
                          onSelectForToroidPair(
                            userSig.fullDeltaSpec,
                            ranked.synthesized.fullDeltaSpec,
                            `${title} ↔ ${ranked.deposit.surplusTitle}`
                          )
                        }
                        className="text-xs font-mono text-[#e8604c] hover:underline flex items-center gap-1 min-h-[36px]"
                      >
                        <span>Toroide 3D</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTENIDO DE LA PESTAÑA 3: COMPARADOR LIBRE ENTRE DOS ÍTEMS DE LA BÓVEDA */}
        {activeTab === 'comparador' && (
          <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-serif text-[#e6e8f2] font-semibold">
                  Comparador de Dualidad Estructural
                </h4>
                <p className="text-xs text-[#8890ad]">
                  Selecciona dos ítems cualquiera de la bóveda para calcular su índice de complementariedad vs tensión polar.
                </p>
              </div>
            </div>

            {/* Selectores de Ítems */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 bg-[#070a14] p-4 rounded-xl border border-[#222a45]">
                <label className="text-xs font-mono text-[#4fc3f7] font-semibold">Ítem Alpha (A):</label>
                <select
                  value={compareItemIdA}
                  onChange={(e) => setCompareItemIdA(e.target.value)}
                  className="w-full bg-[#141826] border border-[#222a45] text-xs font-mono text-[#e6e8f2] rounded-lg p-2.5 outline-none"
                >
                  {(vault.length > 0 ? vault : SEED_REFUGIO_VAULT).map((item) => (
                    <option key={item.id} value={item.id}>
                      [{item.surplusType}] {item.surplusTitle}
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-[#8890ad] mt-2 italic">
                  «{customComparison.itemA.fuego}»
                </div>
              </div>

              <div className="space-y-1.5 bg-[#070a14] p-4 rounded-xl border border-[#222a45]">
                <label className="text-xs font-mono text-[#3fb97a] font-semibold">Ítem Beta (B):</label>
                <select
                  value={compareItemIdB}
                  onChange={(e) => setCompareItemIdB(e.target.value)}
                  className="w-full bg-[#141826] border border-[#222a45] text-xs font-mono text-[#e6e8f2] rounded-lg p-2.5 outline-none"
                >
                  {(vault.length > 0 ? vault : SEED_REFUGIO_VAULT).map((item) => (
                    <option key={item.id} value={item.id}>
                      [{item.surplusType}] {item.surplusTitle}
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-[#8890ad] mt-2 italic">
                  «{customComparison.itemB.fuego}»
                </div>
              </div>
            </div>

            {/* Métricas del Par Comparado */}
            <div className="bg-[#070a14] border border-[#222a45] rounded-xl p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="bg-[#141826] p-3 rounded-lg border border-[#222a45]">
                  <div className="text-[11px] font-mono text-[#8890ad]">Acople Complementario (Q)</div>
                  <div className="text-xl font-mono font-bold text-[#4fc3f7] mt-1">
                    {(customComparison.metrics.complementaryScore * 100).toFixed(0)}%
                  </div>
                  <div className="text-[10px] font-mono text-[#8890ad] mt-0.5">
                    {customComparison.metrics.complementaryScore > 0.7 ? 'Excelente Simbiosis' : 'Afinidad Media'}
                  </div>
                </div>

                <div className="bg-[#141826] p-3 rounded-lg border border-[#222a45]">
                  <div className="text-[11px] font-mono text-[#8890ad]">Tensión Polar (T)</div>
                  <div className="text-xl font-mono font-bold text-[#e8604c] mt-1">
                    {(customComparison.metrics.polarTensionScore * 100).toFixed(0)}%
                  </div>
                  <div className="text-[10px] font-mono text-[#8890ad] mt-0.5">
                    {customComparison.metrics.polarTensionScore > 0.6 ? 'Fricción Alquímica' : 'Poco Antípoda'}
                  </div>
                </div>

                <div className="bg-[#141826] p-3 rounded-lg border border-[#222a45]">
                  <div className="text-[11px] font-mono text-[#8890ad]">Clasificación Δ</div>
                  <div className="text-sm font-mono font-semibold text-[#3fb97a] mt-2">
                    {customComparison.metrics.classification}
                  </div>
                  <div className="text-[10px] font-mono text-[#8890ad] mt-0.5">
                    {customComparison.itemA.surplusType !== customComparison.itemB.surplusType ? 'Diversidad de categoría' : 'Misma categoría'}
                  </div>
                </div>
              </div>

              <p className="text-xs font-mono text-[#8890ad] leading-relaxed">
                {customComparison.metrics.tradeRationale}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() =>
                    onSelectForToroidPair(
                      customComparison.sigA.fullDeltaSpec,
                      customComparison.sigB.fullDeltaSpec,
                      `${customComparison.itemA.surplusTitle} ↔ ${customComparison.itemB.surplusTitle}`
                    )
                  }
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4fc3f7] text-[#070a14] font-mono text-xs font-semibold hover:bg-[#4fc3f7]/90 transition-all min-h-[44px]"
                >
                  <Compass size={15} />
                  <span>Proyectar este Par en Toroide 3D</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

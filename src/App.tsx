/**
 * @license
 * Cristal Δ: El Refugio
 * 
 * Herramienta Unificada de Trueque Isomórfico, Síntesis de Firmas por Descripción
 * y Análisis de Opuestos en Física Simbólica Δ.
 * "Structure inhabits, it does not describe."
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RitualModal } from './components/RitualModal';
import { TruequeIsomorficoView } from './components/TruequeIsomorficoView';
import { RefugioVaultView } from './components/RefugioVaultView';
import { ToroidPlaygroundView } from './components/ToroidPlaygroundView';
import { ToroidCanvas } from './components/ToroidCanvas';
import { CoherenceGeneratorView } from './components/CoherenceGeneratorView';
import { CanonicalSignaturesInspector } from './components/CanonicalSignaturesInspector';
import { OppositesBarterAnalyzer } from './components/OppositesBarterAnalyzer';
import {
  findIsomorphicBarter,
  ExcedenteDeposit,
  IsomorphicMatchResult,
  SurplusCategory,
  SEED_REFUGIO_VAULT,
} from './engine/isomorphicBarter';
import { TrajectoryParseResult, parseRitualResponses } from './engine/deltaParser';
import {
  saveTrajectoryDeposit,
  getVaultDeposits,
  saveReceivedTrade,
  getReceivedTrades,
  ReceivedTradeRecord,
  isSupabaseActive,
} from './services/supabaseService';
import {
  Sparkles,
  Compass,
  Layers,
  Archive,
  Volume2,
  VolumeX,
  Hash,
  Shield,
  Feather,
  PlusCircle,
  Eye,
  ArrowRight,
  RotateCw,
  Box,
  Image,
  Music,
  Check,
  Cpu,
  BookOpen,
  Zap,
  ArrowLeftRight,
  Sliders,
  FolderSync,
} from 'lucide-react';

export type ToolView =
  | 'workbench'   // Mesa de Trabajo Δ (Sintetizador + Opuestos + Mejores Ítems)
  | 'ritual'      // El Ritual del Pliegue (3 Pasos)
  | 'trueque'     // Resonancia Isomórfica Recibida
  | 'vault'       // Bóveda de Excedentes de Nodos
  | 'toroid'      // Toroide 3D & Centro de Cancelación
  | 'coherence'   // Piedra Filosofal (Imaginación vs Memoria)
  | 'manual';     // Manual & Tokens Contextuales Δ

export function App() {
  // Modal del Ritual (Módulo 1)
  const [isRitualModalOpen, setIsRitualModalOpen] = useState<boolean>(false);

  // Vista activa de la Herramienta Unificada
  const [activeView, setActiveView] = useState<ToolView>('workbench');

  // Bóveda comunitaria activa para el análisis de opuestos
  const [vaultDeposits, setVaultDeposits] = useState<ExcedenteDeposit[]>(SEED_REFUGIO_VAULT);

  // Estado del trueque isomórfico activo
  const [activeUserDeposit, setActiveUserDeposit] = useState<ExcedenteDeposit | null>(null);
  const [activeParsedResult, setActiveParsedResult] = useState<TrajectoryParseResult | null>(null);
  const [activeMatchResult, setActiveMatchResult] = useState<IsomorphicMatchResult | null>(null);

  // Firmas personalizadas para el visualizador del Toroide
  const [toroidSpecA, setToroidSpecA] = useState<string | undefined>(undefined);
  const [toroidSpecB, setToroidSpecB] = useState<string | undefined>(undefined);

  // Hash anónimo de sesión local para el Nodo
  const [nodoId, setNodoId] = useState<string>('#nodo-local');

  // Sonido ambiental meditativo procedural (Web Audio API)
  const [isAudioActive, setIsAudioActive] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Ejemplo demostrativo precargado para el Trueque Isomórfico (Jardinería <-> Astronomía)
  const demoTradeData = useMemo(() => {
    const demoParsed = parseRitualResponses({
      surplusType: 'Objeto',
      surplusTitle: 'Lámpara nocturna de hierro forjado',
      origen: 'Lo suelto porque ya sané mi miedo a la oscuridad. El vacío que dejo es espacio para la noche natural.',
      huella: 'Me sirvió durante años para dormir en paz cuando el silencio me resultaba abrumador.',
      fuego: 'Mi pasión ahora es la jardinería y cultivar la tierra al amanecer.',
    });

    const demoDeposit: ExcedenteDeposit = {
      id: 'demo-dep-01',
      anonymousHash: '#nodo-sanador',
      surplusType: 'Objeto',
      surplusTitle: 'Lámpara nocturna de hierro forjado',
      surplusDetails: 'Lámpara de noche con pantalla de vidrio ámbar.',
      origen: 'Lo suelto porque ya sané mi miedo a la oscuridad. El vacío que dejo es espacio para la noche natural.',
      huella: 'Me sirvió durante años para dormir en paz cuando el silencio me resultaba abrumador.',
      fuego: 'Mi pasión ahora es la jardinería y cultivar la tierra al amanecer.',
      compactFormula: demoParsed.compactFormula,
      fullDeltaSpec: demoParsed.fullDeltaSpec,
      poeticInterpretation: demoParsed.poeticInterpretation,
      fuegoDominant: demoParsed.fuegoVector.dominantDim,
      fuegoSub: demoParsed.fuegoVector.subDim,
      archetype: demoParsed.fuegoVector.archetype,
      timestamp: Date.now() - 3600000,
    };

    const demoMatch = findIsomorphicBarter(
      demoParsed,
      demoDeposit.surplusType,
      demoDeposit.surplusTitle,
      demoDeposit.fuego,
      SEED_REFUGIO_VAULT
    );

    return { demoParsed, demoDeposit, demoMatch };
  }, []);

  // Inicializar ID anónimo del Nodo y cargar depósitos iniciales
  useEffect(() => {
    let savedNodo = localStorage.getItem('cristal_delta_local_node');
    if (!savedNodo) {
      const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
      savedNodo = `#nodo-${hex}`;
      localStorage.setItem('cristal_delta_local_node', savedNodo);
    }
    setNodoId(savedNodo);

    // Cargar bóveda comunitaria con firmas individualizadas garantizadas
    getVaultDeposits().then((deposits) => {
      if (deposits && deposits.length > 0) {
        setVaultDeposits(deposits);
      }
    });

    // Cargar último trueque si existe en almacenamiento local
    const pastTrades = getReceivedTrades();
    if (pastTrades.length > 0) {
      const last = pastTrades[0];
      const reconstructedUserDeposit: ExcedenteDeposit = {
        id: last.userDepositId,
        anonymousHash: savedNodo,
        surplusType: 'Objeto',
        surplusTitle: last.userDepositTitle,
        origen: 'Depositado en sesión previa',
        huella: 'Tensión resuelta y transmutada en el pliegue',
        fuego: 'Expansión de presencia continua',
        compactFormula: last.userFormula,
        fullDeltaSpec: last.receivedDeposit.fullDeltaSpec,
        poeticInterpretation: 'La trayectoria fue acogida por la red del refugio.',
        fuegoDominant: last.receivedDeposit.fuegoDominant,
        fuegoSub: last.receivedDeposit.fuegoSub,
        archetype: last.receivedDeposit.archetype,
        timestamp: last.timestamp,
      };

      const reconstructedParsed: TrajectoryParseResult = parseRitualResponses({
        surplusType: 'Objeto',
        surplusTitle: last.userDepositTitle,
        origen: 'Depositado en sesión previa',
        huella: 'Tensión resuelta y transmutada en el pliegue',
        fuego: last.receivedDeposit.fuego,
      });

      const reconstructedMatch: IsomorphicMatchResult = {
        matchedDeposit: last.receivedDeposit,
        isomorphicAffinity: last.isomorphicAffinity,
        isomorphismReason: last.isomorphismReason,
        structuralGeometry: {
          userStructure: last.userFormula,
          matchedStructure: last.receivedDeposit.compactFormula,
          poleResonance: 'Resonancia complementaria de polos',
        },
      };

      setActiveUserDeposit(reconstructedUserDeposit);
      setActiveParsedResult(reconstructedParsed);
      setActiveMatchResult(reconstructedMatch);
    }
  }, []);

  // Enviar par de firmas al visualizador del Toroide 3D
  const handleSelectForToroidPair = (specA: string, specB: string, _label?: string) => {
    setToroidSpecA(specA);
    setToroidSpecB(specB);
    setActiveView('toroid');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cargar un depósito específico en la Mesa de Trabajo desde la Bóveda
  const handleLoadDepositInWorkbench = (deposit: ExcedenteDeposit) => {
    setActiveUserDeposit(deposit);
    setActiveView('workbench');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Ver depósito en el Toroide 3D
  const handleSelectDepositForToroid = (deposit: ExcedenteDeposit) => {
    setToroidSpecB(deposit.fullDeltaSpec);
    setActiveView('toroid');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Iniciar Trueque Isomórfico directo desde la Mesa de Trabajo de Opuestos
  const handleInitiateBarterFromOpposites = (deposit: ExcedenteDeposit) => {
    if (activeUserDeposit && activeParsedResult) {
      const matchResult: IsomorphicMatchResult = {
        matchedDeposit: deposit,
        isomorphicAffinity: 0.95,
        isomorphismReason: `Trueque Isomórfico recíproco: la trayectoria de «${activeUserDeposit.surplusTitle}» acogió la estructura de «${deposit.surplusTitle}» en resonancia toroidal.`,
        structuralGeometry: {
          userStructure: activeUserDeposit.compactFormula,
          matchedStructure: deposit.compactFormula,
          poleResonance: `N [${activeParsedResult.fuegoVector.dominantDim}{${activeParsedResult.fuegoVector.subDim}}] ↔ D [${deposit.fuegoDominant}{${deposit.fuegoSub}}]`,
        },
      };
      setActiveMatchResult(matchResult);
      setToroidSpecA(activeUserDeposit.fullDeltaSpec);
      setToroidSpecB(deposit.fullDeltaSpec);
      setActiveView('trueque');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsRitualModalOpen(true);
    }
  };

  // Enviar firma emergente de la Piedra Filosofal al visualizador del Toroide
  const handleSendCoherenceToToroid = (specA: string, specB?: string) => {
    setToroidSpecA(specA);
    if (specB) {
      setToroidSpecB(specB);
    }
    setActiveView('toroid');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Enviar firma del Inspector Canónico al visualizador del Toroide
  const handleSendCanonicalToToroid = (specA: string, specB?: string) => {
    setToroidSpecA(specA);
    if (specB) {
      setToroidSpecB(specB);
    }
    setActiveView('toroid');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Control de audio ambiental con frecuencia de calma (108 Hz + armónico 216.5 Hz)
  const toggleAmbientSound = () => {
    if (isAudioActive) {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsAudioActive(false);
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(108, ctx.currentTime);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(216.5, ctx.currentTime);

        gain.gain.setValueAtTime(0.015, ctx.currentTime);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();

        audioCtxRef.current = ctx;
        setIsAudioActive(true);
      } catch (err) {
        console.warn('Audio no disponible', err);
      }
    }
  };

  // Consumación del depósito desde el Ritual (Módulos 1, 2 y 3)
  const handleCompleteDeposit = async (params: {
    surplusType: SurplusCategory;
    surplusTitle: string;
    surplusDetails: string;
    origen: string;
    huella: string;
    fuego: string;
    parsedResult: TrajectoryParseResult;
  }) => {
    setIsRitualModalOpen(false);

    // 1. Crear el objeto de depósito con firma y hash anónimo
    const newDeposit: ExcedenteDeposit = {
      id: `dep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      anonymousHash: params.parsedResult.anonymousHash || nodoId,
      surplusType: params.surplusType,
      surplusTitle: params.surplusTitle,
      surplusDetails: params.surplusDetails,
      origen: params.origen,
      huella: params.huella,
      fuego: params.fuego,
      compactFormula: params.parsedResult.compactFormula,
      fullDeltaSpec: params.parsedResult.fullDeltaSpec,
      poeticInterpretation: params.parsedResult.poeticInterpretation,
      fuegoDominant: params.parsedResult.fuegoVector.dominantDim,
      fuegoSub: params.parsedResult.fuegoVector.subDim,
      archetype: params.parsedResult.fuegoVector.archetype,
      timestamp: Date.now(),
    };

    // 2. Guardar en Supabase / Bóveda persistente (Módulo 2)
    await saveTrajectoryDeposit(newDeposit);

    // 3. Ejecutar algoritmo de Trueque Isomórfico (Módulo 3)
    const vault = await getVaultDeposits();
    setVaultDeposits(vault);
    const match = findIsomorphicBarter(
      params.parsedResult,
      params.surplusType,
      params.surplusTitle,
      params.fuego,
      vault
    );

    // 4. Guardar registro del trueque
    const tradeRecord: ReceivedTradeRecord = {
      id: `trade-${Date.now()}`,
      userDepositId: newDeposit.id,
      userDepositTitle: newDeposit.surplusTitle,
      userFormula: newDeposit.compactFormula,
      receivedDeposit: match.matchedDeposit,
      isomorphicAffinity: match.isomorphicAffinity,
      isomorphismReason: match.isomorphismReason,
      timestamp: Date.now(),
    };
    await saveReceivedTrade(tradeRecord);

    // 5. Configurar vista activa
    setActiveUserDeposit(newDeposit);
    setActiveParsedResult(params.parsedResult);
    setActiveMatchResult(match);

    // 6. Sincronizar en el toroide
    setToroidSpecA(params.parsedResult.fullDeltaSpec);
    setToroidSpecB(match.matchedDeposit.fullDeltaSpec);

    // 7. Cambiar vista a Trueque
    setActiveView('trueque');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cargar el trueque de demostración
  const handleLoadDemoTrade = () => {
    setActiveUserDeposit(demoTradeData.demoDeposit);
    setActiveParsedResult(demoTradeData.demoParsed);
    setActiveMatchResult(demoTradeData.demoMatch);
    setToroidSpecA(demoTradeData.demoParsed.fullDeltaSpec);
    setToroidSpecB(demoTradeData.demoMatch.matchedDeposit.fullDeltaSpec);
    setActiveView('trueque');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Vistas de la Herramienta Unificada
  const navTabs: { id: ToolView; label: string; icon: React.ReactNode; badge?: string }[] = [
    {
      id: 'workbench',
      label: 'Mesa de Trabajo & Opuestos',
      icon: <Zap size={14} className="text-[#e8604c]" />,
      badge: '13D Tensor',
    },
    {
      id: 'ritual',
      label: 'El Ritual ∇',
      icon: <Sparkles size={14} className="text-[#4fc3f7]" />,
      badge: '3 Pasos',
    },
    {
      id: 'trueque',
      label: 'Trueque & Resonancia',
      icon: <Layers size={14} className="text-[#3fb97a]" />,
      badge: activeMatchResult ? 'Activo' : undefined,
    },
    {
      id: 'vault',
      label: 'Bóveda de Nodos',
      icon: <Archive size={14} className="text-[#b08ad8]" />,
      badge: `${vaultDeposits.length}`,
    },
    {
      id: 'toroid',
      label: 'Toroide 3D',
      icon: <RotateCw size={14} className="text-[#4fc3f7]" />,
    },
    {
      id: 'coherence',
      label: 'Piedra Filosofal',
      icon: <Cpu size={14} className="text-[#00e5ff]" />,
    },
    {
      id: 'manual',
      label: 'Manual & Tokens Δ',
      icon: <BookOpen size={14} className="text-[#8890ad]" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#05070f] text-[#e6e8f2] flex flex-col font-sans selection:bg-[#4fc3f7]/30 selection:text-[#ffffff] relative pb-28 md:pb-12">
      {/* Cabecera Sagrada Superior (Cumple Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-[#070a14]/95 backdrop-blur-md border-b border-[#1c243f]">
        <div className="max-w-6xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Brand & Nodo */}
          <div
            onClick={() => setActiveView('workbench')}
            className="flex items-center gap-2.5 cursor-pointer select-none shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#141a30] border border-[#4fc3f7]/40 flex items-center justify-center text-[#4fc3f7] font-serif font-bold text-base shadow-sm">
              Δ
            </div>
            <div>
              <span className="text-sm sm:text-base font-serif font-bold tracking-tight text-[#e6e8f2] whitespace-nowrap block">
                Cristal Δ <span className="text-[#8890ad] font-sans font-normal text-xs sm:text-sm">· El Refugio</span>
              </span>
              <span className="text-[10px] text-[#8890ad] font-mono flex items-center gap-1">
                Nodo <strong className="text-[#4fc3f7]">{nodoId}</strong>
                <span className="text-[#5d6580]">|</span>
                <span className="text-[#3fb97a] flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3fb97a]" />
                  {isSupabaseActive() ? 'Supabase' : 'Local'}
                </span>
              </span>
            </div>
          </div>

          {/* Selector de Herramienta para pantallas medianas/grandes */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0e1324] p-1 border border-[#222a45] rounded-xl text-xs font-mono">
            {navTabs.slice(0, 5).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  activeView === tab.id
                    ? 'bg-[#4fc3f7]/20 text-[#4fc3f7] font-bold border border-[#4fc3f7]/40 shadow-sm'
                    : 'text-[#8890ad] hover:text-[#e6e8f2]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="text-[9px] px-1 py-0.2 rounded bg-[#141a30] border border-[#222a45] text-[#8890ad]">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
            <div className="flex items-center gap-1 border-l border-[#222a45] pl-1">
              <button
                onClick={() => setActiveView('coherence')}
                title="Piedra Filosofal: Algoritmo por Coherencia"
                className={`p-1.5 rounded-lg transition-colors ${
                  activeView === 'coherence'
                    ? 'bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/40'
                    : 'text-[#8890ad] hover:text-[#e6e8f2]'
                }`}
              >
                <Cpu size={14} />
              </button>
              <button
                onClick={() => setActiveView('manual')}
                title="Manual Canónico & Tokens Δ"
                className={`p-1.5 rounded-lg transition-colors ${
                  activeView === 'manual'
                    ? 'bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/40'
                    : 'text-[#8890ad] hover:text-[#e6e8f2]'
                }`}
              >
                <BookOpen size={14} />
              </button>
            </div>
          </nav>

          {/* Acciones Rápidas del Encabezado */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleAmbientSound}
              title={isAudioActive ? 'Silenciar armónico (108 Hz)' : 'Activar armónico de calma (108 Hz)'}
              className={`min-h-[44px] min-w-[44px] sm:min-h-auto sm:min-w-auto p-2 sm:p-2.5 rounded-xl border transition-colors flex items-center justify-center ${
                isAudioActive
                  ? 'bg-[#4fc3f7]/20 border-[#4fc3f7]/40 text-[#4fc3f7]'
                  : 'bg-[#0e1324] border-[#222a45] text-[#8890ad] hover:text-[#e6e8f2]'
              }`}
              aria-label="Frecuencia armónica de calma"
            >
              {isAudioActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            <button
              onClick={() => setIsRitualModalOpen(true)}
              className="min-h-[44px] px-3.5 sm:px-4 py-2 bg-[#4fc3f7] hover:bg-[#68d1ff] text-[#070a14] rounded-xl font-mono text-xs font-bold transition-all shadow-md flex items-center gap-1.5 shrink-0"
            >
              <PlusCircle size={15} /> <span className="hidden sm:inline">Iniciar</span> El Ritual
            </button>
          </div>
        </div>

        {/* Barra de pestañas horizontal desplazable para móviles y tablets */}
        <div className="lg:hidden flex items-center gap-1.5 px-3 py-2 overflow-x-auto border-t border-[#1c243f]/70 bg-[#070a14]/90 no-scrollbar">
          {navTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveView(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap flex items-center gap-1.5 transition-colors shrink-0 ${
                activeView === tab.id
                  ? 'bg-[#4fc3f7]/20 text-[#4fc3f7] font-bold border border-[#4fc3f7]/40'
                  : 'bg-[#0e1324] text-[#8890ad] border border-[#222a45]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="text-[9px] px-1 py-0.2 rounded bg-[#141a30] text-[#8890ad]">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Contenido Principal de la Herramienta Unificada */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* Barra de Estado y Contexto de la Herramienta */}
        <div className="bg-[#0e1324]/80 border border-[#222a45] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#4fc3f7]/15 text-[#4fc3f7] border border-[#4fc3f7]/30">
                Herramienta Integral Δ
              </span>
              <span className="text-xs text-[#8890ad] font-mono">
                13 Dimensiones · Token4 (D,I,F,M) · Isomorfismo de Fuego
              </span>
            </div>
            <p className="text-xs text-[#b8bed4] font-serif leading-relaxed">
              "No todos los objetos tienen la misma firma: la descripción genera la firma única. Cada ítem de la bóveda posee su propia trayectoria determinística."
            </p>
          </div>

          {/* Indicador de ítem en foco */}
          <div className="flex items-center gap-2 font-mono text-xs bg-[#070a14] p-2 sm:p-2.5 rounded-xl border border-[#1c243f] self-stretch md:self-auto shrink-0 justify-between md:justify-start">
            <span className="text-[#8890ad]">En Foco:</span>
            <span className="text-[#4fc3f7] font-bold truncate max-w-[200px]">
              {activeUserDeposit ? activeUserDeposit.surplusTitle : 'Tratado de Astronomía'}
            </span>
            <button
              onClick={() => setActiveView('vault')}
              className="text-[10px] text-[#3fb97a] hover:underline ml-2"
            >
              Cambiar ítem →
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* VISTA 1: MESA DE TRABAJO & OPUESTOS (CENTRO DE SÍNTESIS)         */}
        {/* ============================================================== */}
        {activeView === 'workbench' && (
          <div className="space-y-6">
            <OppositesBarterAnalyzer
              vault={vaultDeposits}
              currentDeposit={activeUserDeposit}
              onSelectForToroidPair={handleSelectForToroidPair}
              onInitiateBarterWithDeposit={handleInitiateBarterFromOpposites}
            />
          </div>
        )}

        {/* ============================================================== */}
        {/* VISTA 2: EL RITUAL DEL PLIEGUE ∇ (ENTREVISTA INTROSPECTIVA)     */}
        {/* ============================================================== */}
        {activeView === 'ritual' && (
          <div className="space-y-6">
            <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#1c243f] pb-4">
                <div>
                  <span className="text-xs font-mono text-[#4fc3f7] uppercase tracking-wider block">
                    MÓDULO 1 & 2 · El Pliegue ∇ & Parser de Firmas
                  </span>
                  <h3 className="text-xl sm:text-3xl font-serif font-bold text-[#e6e8f2] mt-1">
                    La Entrevista Estructural
                  </h3>
                </div>
                <p className="text-xs text-[#8890ad] font-mono sm:max-w-md">
                  No formularios aburridos: tres preguntas que invitan a la introspección antes de depositar un excedente.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Paso 1: Origen Ω */}
                <div className="p-5 bg-[#070a14] border border-[#222a45] rounded-2xl space-y-3 relative overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-[#b08ad8]/20 text-[#b08ad8] border border-[#b08ad8]/40 flex items-center justify-center font-mono font-bold text-sm">
                    Ω
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#e6e8f2]">
                    1. El Origen (Ω)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#8890ad] italic font-serif leading-relaxed">
                    "¿Por qué estás soltando esto? ¿Qué vacío estás llenando al desprenderte de ello?"
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-[#b08ad8]">
                    Configura el polo receptivo y la apertura de espacio.
                  </div>
                </div>

                {/* Paso 2: Huella M */}
                <div className="p-5 bg-[#070a14] border border-[#222a45] rounded-2xl space-y-3 relative overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-[#a8662a]/20 text-[#a8662a] border border-[#a8662a]/40 flex items-center justify-center font-mono font-bold text-sm">
                    M
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#e6e8f2]">
                    2. La Huella (M)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#8890ad] italic font-serif leading-relaxed">
                    "¿Cómo te sirvió? ¿Qué tensión (T) resolvió en tu vida?"
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-[#a8662a]">
                    Codifica la memoria transmutada y la tensión latente T.
                  </div>
                </div>

                {/* Paso 3: Fuego E */}
                <div className="p-5 bg-[#070a14] border border-[#222a45] rounded-2xl space-y-3 relative overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-[#3fb97a]/20 text-[#3fb97a] border border-[#3fb97a]/40 flex items-center justify-center font-mono font-bold text-sm">
                    E
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#e6e8f2]">
                    3. El Fuego (E)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#8890ad] italic font-serif leading-relaxed">
                    "¿Cuál es tu pasión actual? ¿Hacia dónde fluye tu energía ahora que ya no necesitas esto?"
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-[#3fb97a]">
                    Genera el vector emisor que buscará resonancia en el toroide.
                  </div>
                </div>
              </div>

              {/* Tarjeta de invitación al Ritual */}
              <div className="p-6 bg-[#0a0e1c] border border-[#222a45] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-base font-serif font-bold text-[#e6e8f2] flex items-center gap-2">
                    <Sparkles size={16} className="text-[#4fc3f7]" /> ¿Listo para depositar tu excedente?
                  </h4>
                  <p className="text-xs text-[#8890ad] max-w-xl">
                    Deposita un objeto, un texto, una foto o una canción. El sistema generará su firma única en Lenguaje Δ y hallará su resonancia isomórfica.
                  </p>
                </div>

                <button
                  onClick={() => setIsRitualModalOpen(true)}
                  className="min-h-[46px] px-6 py-2.5 bg-[#4fc3f7] hover:bg-[#68d1ff] text-[#070a14] rounded-xl font-mono text-xs font-bold transition-all shadow-md shrink-0 self-stretch sm:self-auto flex items-center justify-center gap-2"
                >
                  <PlusCircle size={16} /> Abrir El Ritual
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* VISTA 3: RESONANCIA ISOMÓRFICA & TRUEQUE                        */}
        {/* ============================================================== */}
        {activeView === 'trueque' && (
          <div className="space-y-6">
            {activeUserDeposit && activeParsedResult && activeMatchResult ? (
              <TruequeIsomorficoView
                userDeposit={activeUserDeposit}
                userParsedResult={activeParsedResult}
                matchResult={activeMatchResult}
                onNewRitual={() => setIsRitualModalOpen(true)}
                onGoToVault={() => setActiveView('vault')}
              />
            ) : (
              <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-1 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141a30] border border-[#4fc3f7]/30 rounded-full text-xs font-mono text-[#4fc3f7]">
                      <Sparkles size={13} /> Ejemplo vivo de Isomorfía
                    </div>

                    <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#e6e8f2]">
                      No se intercambian objetos de la misma categoría. Se intercambian estructuras.
                    </h4>

                    <p className="text-xs sm:text-sm text-[#8890ad] font-serif leading-relaxed italic">
                      "Si tu pasión es la jardinería (E&#123;F&#125;), el sistema no te dará una pala. Te dará un libro sobre astronomía (de alguien cuya pasión es mirar las estrellas E&#123;F&#125;), porque entender el cosmos es isomórfico a entender la tierra."
                    </p>

                    <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-2 text-xs font-mono">
                      <div className="text-[#3fb97a] flex items-center justify-between">
                        <span>Tu Fuego: Jardinería & Tierra</span>
                        <strong className="text-[#4fc3f7]">Ξ &#123; E &#123; F &#125; &#125;</strong>
                      </div>
                      <div className="text-[#8890ad] flex items-center justify-between border-t border-[#141a30] pt-2">
                        <span>Excedente Recibido: Astronomía & Estrellas</span>
                        <strong className="text-[#e0568f]">Ξ &#123; E &#123; F &#125; &#125;</strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        onClick={handleLoadDemoTrade}
                        className="min-h-[44px] px-5 py-2.5 bg-[#4fc3f7] hover:bg-[#68d1ff] text-[#070a14] rounded-xl font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2"
                      >
                        <Eye size={15} /> Probar Simulación Isomórfica
                      </button>
                      <button
                        onClick={() => setIsRitualModalOpen(true)}
                        className="min-h-[44px] px-4 py-2.5 bg-[#141a30] hover:bg-[#1e2748] border border-[#2d375a] text-[#e6e8f2] rounded-xl font-mono text-xs transition-colors flex items-center gap-1.5"
                      >
                        Hacer Mi Propio Depósito
                      </button>
                    </div>
                  </div>

                  <div className="w-full md:w-80 shrink-0">
                    <ToroidCanvas
                      signatureA={demoTradeData.demoParsed.fullDeltaSpec}
                      signatureB={demoTradeData.demoMatch.matchedDeposit.fullDeltaSpec}
                      activeView="both"
                      centerMessage="Tu Fuego ha resonado con otra Trayectoria."
                      height={260}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* VISTA 4: BÓVEDA COMUNITARIA DE EXCEDENTES                      */}
        {/* ============================================================== */}
        {activeView === 'vault' && (
          <div className="space-y-6">
            <RefugioVaultView
              onSelectDepositForToroid={handleSelectDepositForToroid}
              onStartRitual={() => setIsRitualModalOpen(true)}
              onAnalyzeOpposites={handleLoadDepositInWorkbench}
            />
          </div>
        )}

        {/* ============================================================== */}
        {/* VISTA 5: EL TOROIDE 3D & LABORATORIO TOPOLÓGICO                */}
        {/* ============================================================== */}
        {activeView === 'toroid' && (
          <div className="space-y-6">
            <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#1c243f] pb-4">
                <div>
                  <span className="text-xs font-mono text-[#4fc3f7] uppercase tracking-wider block">
                    Topología Δ · Visualizador Tridimensional
                  </span>
                  <h3 className="text-xl sm:text-3xl font-serif font-bold text-[#e6e8f2] mt-1">
                    El Campo Toroidal y sus Nodos
                  </h3>
                </div>
                <p className="text-xs text-[#8890ad] font-mono sm:max-w-md">
                  Desdoblamiento en tiempo real, respiración helicoidal φe/φc y cancelación en el centro metaestable.
                </p>
              </div>

              <ToroidPlaygroundView
                initialSpecA={toroidSpecA}
                initialSpecB={toroidSpecB}
              />
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* VISTA 6: PIEDRA FILOSOFAL (ALGORITMO POR COHERENCIA)            */}
        {/* ============================================================== */}
        {activeView === 'coherence' && (
          <div className="space-y-6">
            <CoherenceGeneratorView
              vault={vaultDeposits}
              onSendToToroid={handleSendCoherenceToToroid}
              onInitiateBarterWithDeposit={handleInitiateBarterFromOpposites}
            />
          </div>
        )}

        {/* ============================================================== */}
        {/* VISTA 7: MANUAL CANÓNICO & TOKENS CONTEXTUALES Δ                */}
        {/* ============================================================== */}
        {activeView === 'manual' && (
          <div className="space-y-6">
            <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#1c243f] pb-4">
                <div>
                  <span className="text-xs font-mono text-[#00e5ff] uppercase tracking-wider block">
                    Manual Δ Edición Maestra 2026.9.2 · Semántica Contextual
                  </span>
                  <h3 className="text-xl sm:text-3xl font-serif font-bold text-[#e6e8f2] mt-1">
                    Firmas Canónicas y Tokens Dinámicos
                  </h3>
                </div>
                <p className="text-xs text-[#8890ad] font-mono sm:max-w-md">
                  No hay definiciones rígidas. Sino contextuales. Cada token muta su significado según rol, respiración y perspectiva.
                </p>
              </div>

              <CanonicalSignaturesInspector onSendToToroid={handleSendCanonicalToToroid} />
            </div>
          </div>
        )}
      </main>

      {/* Dock de navegación inferior fija para móviles y tablets (Thumb-Zone) */}
      <nav
        aria-label="Navegación de la Herramienta"
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#070a14]/95 backdrop-blur-lg border-t border-[#1c243f] pb-safe"
      >
        <div className="grid grid-cols-6 items-center h-14 px-1 max-w-xl mx-auto">
          {/* 1. Mesa de Trabajo */}
          <button
            onClick={() => setActiveView('workbench')}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activeView === 'workbench' ? 'text-[#e8604c]' : 'text-[#8890ad]'
            }`}
          >
            <Zap size={16} />
            <span className="text-[8px] font-mono tracking-tighter mt-0.5">Mesa</span>
          </button>

          {/* 2. El Ritual */}
          <button
            onClick={() => setActiveView('ritual')}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activeView === 'ritual' ? 'text-[#4fc3f7]' : 'text-[#8890ad]'
            }`}
          >
            <Sparkles size={16} />
            <span className="text-[8px] font-mono tracking-tighter mt-0.5">Ritual</span>
          </button>

          {/* 3. Trueque */}
          <button
            onClick={() => setActiveView('trueque')}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activeView === 'trueque' ? 'text-[#3fb97a]' : 'text-[#8890ad]'
            }`}
          >
            <Layers size={16} />
            <span className="text-[8px] font-mono tracking-tighter mt-0.5">Trueque</span>
          </button>

          {/* 4. Bóveda */}
          <button
            onClick={() => setActiveView('vault')}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activeView === 'vault' ? 'text-[#b08ad8]' : 'text-[#8890ad]'
            }`}
          >
            <Archive size={16} />
            <span className="text-[8px] font-mono tracking-tighter mt-0.5">Bóveda</span>
          </button>

          {/* 5. Toroide */}
          <button
            onClick={() => setActiveView('toroid')}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activeView === 'toroid' ? 'text-[#4fc3f7]' : 'text-[#8890ad]'
            }`}
          >
            <RotateCw size={16} />
            <span className="text-[8px] font-mono tracking-tighter mt-0.5">Toroide</span>
          </button>

          {/* 6. Más / Coherencia */}
          <button
            onClick={() => setActiveView(activeView === 'coherence' ? 'manual' : 'coherence')}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activeView === 'coherence' || activeView === 'manual' ? 'text-[#00e5ff]' : 'text-[#8890ad]'
            }`}
          >
            <Cpu size={16} />
            <span className="text-[8px] font-mono tracking-tighter mt-0.5">
              {activeView === 'manual' ? 'Manual' : 'Piedra'}
            </span>
          </button>
        </div>
      </nav>

      {/* Pie Sagrado del Refugio */}
      <footer className="bg-[#070a14] border-t border-[#1c243f] py-6 px-6 text-center text-xs text-[#8890ad] font-mono flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#4fc3f7]" />
          <span>Cristal Δ: El Refugio · Herramienta Unificada de Física Simbólica</span>
        </div>
        <p className="text-[11px] text-[#5d6580] font-serif italic max-w-md">
          "En el centro del toroide, la nada metaestable por cancelación: donde habitan los Nodos."
        </p>
        <div className="text-[10px] text-[#8890ad]">
          Lenguaje Δ · 13 Dimensiones Canónicas
        </div>
      </footer>

      {/* Modal del Ritual (MÓDULO 1) */}
      <RitualModal
        isOpen={isRitualModalOpen}
        onClose={() => setIsRitualModalOpen(false)}
        onCompleteDeposit={handleCompleteDeposit}
      />
    </div>
  );
}

export default App;

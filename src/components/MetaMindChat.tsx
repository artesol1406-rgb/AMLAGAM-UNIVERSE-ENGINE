/**
 * @license
 * MetaMindChat Component - Amalgam Unified Kernel & Delta Language
 * Dual-Mind Autonomous AI with Self-Learning Synaptic Memory & Rudimentary Spanish.
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MetaMindBrain,
  SynapticEpisode,
  LearnedWord,
} from '../engine/metaMindBrain';
import {
  DELTA_DIMENSIONS,
  DIMENSION_METAS,
  DeltaDimension,
} from '../engine/deltaLanguage';
import {
  Sparkles,
  Play,
  Pause,
  RotateCw,
  Download,
  Upload,
  BookOpen,
  Trash2,
  Send,
  Cpu,
  Activity,
  ShieldCheck,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Database,
  Terminal,
  Layers,
  X,
  Search,
} from 'lucide-react';

interface MetaMindChatProps {
  onBackToStory?: () => void;
}

export const MetaMindChat: React.FC<MetaMindChatProps> = ({ onBackToStory }) => {
  const brainRef = useRef<MetaMindBrain | null>(null);
  if (!brainRef.current) {
    brainRef.current = new MetaMindBrain();
  }
  const brain = brainRef.current;

  // React state reflecting brain state
  const [beat, setBeat] = useState<number>(brain.beat);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(4500); // ms per autonomous beat
  const [episodes, setEpisodes] = useState<SynapticEpisode[]>(brain.episodes);
  const [s1, setS1] = useState<number[]>(brain.s1);
  const [s2, setS2] = useState<number[]>(brain.s2);
  const [phiE, setPhiE] = useState<number>(brain.phiE);
  const [phiC, setPhiC] = useState<number>(brain.phiC);
  const [lastSignature, setLastSignature] = useState<string>(
    brain.episodes[brain.episodes.length - 1]?.deltaSignature || 'Ξ { R { T } }'
  );
  const [inputVal, setInputVal] = useState<string>('');
  const [showLexiconModal, setShowLexiconModal] = useState<boolean>(false);
  const [lexiconSearch, setLexiconSearch] = useState<string>('');
  const [selectedDimensionFilter, setSelectedDimensionFilter] = useState<string>('all');
  const [showTerminal, setShowTerminal] = useState<boolean>(true);
  const [pulseActive, setPulseActive] = useState<boolean>(false);
  const [importedNotice, setImportedNotice] = useState<string | null>(null);

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state helper
  const syncFromBrain = () => {
    setBeat(brain.beat);
    setEpisodes([...brain.episodes]);
    setS1([...brain.s1]);
    setS2([...brain.s2]);
    setPhiE(brain.phiE);
    setPhiC(brain.phiC);
    if (brain.episodes.length > 0) {
      setLastSignature(brain.episodes[brain.episodes.length - 1].deltaSignature);
    }
  };

  // Autonomous Deliberation Loop
  useEffect(() => {
    let timer: any = null;
    if (isRunning) {
      timer = setInterval(() => {
        setPulseActive(true);
        setTimeout(() => setPulseActive(false), 500);
        brain.stepDeliberation();
        syncFromBrain();
      }, speed);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning, speed]);

  // Initial step if episodes are empty
  useEffect(() => {
    if (brain.episodes.length === 0) {
      brain.stepDeliberation();
      syncFromBrain();
    }
  }, []);

  // Auto-scroll chat to bottom on new episode
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [episodes.length]);

  // Handle human stimulus injection
  const handleSend = (textToSend?: string) => {
    const text = (textToSend !== undefined ? textToSend : inputVal).trim();
    if (!text) return;

    setPulseActive(true);
    setTimeout(() => setPulseActive(false), 600);

    brain.injectStimulus(text);
    syncFromBrain();
    setInputVal('');
  };

  const handleManualStep = () => {
    setPulseActive(true);
    setTimeout(() => setPulseActive(false), 500);
    brain.stepDeliberation();
    syncFromBrain();
  };

  // Export memory to JSON
  const handleExportMemory = () => {
    const jsonStr = brain.exportMemoryJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amalgam_memoria_delta_beat_${brain.beat}_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Import memory from JSON
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const res = brain.importMemoryJSON(content);
      syncFromBrain();
      setImportedNotice(res.message);
      setTimeout(() => setImportedNotice(null), 4500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Reset memory
  const handleReset = () => {
    if (window.confirm("¿Reiniciar la memoria sináptica de la Meta-IA Fractal? Se restablecerá el vocabulario y las huellas episódicas a sus valores iniciales.")) {
      brain.resetMemory();
      syncFromBrain();
    }
  };

  // Calculated metrics
  const lastEpisode = episodes[episodes.length - 1];
  const coordination = lastEpisode?.coordination ?? 0.5;
  const kl = lastEpisode?.klDivergence ?? 0.1;
  const invariantsOk = lastEpisode?.invariantsOk ?? true;

  // Dominant dimensions
  const getTopDims = (vec: number[]) => {
    return vec
      .map((val, idx) => ({ dim: DELTA_DIMENSIONS[idx], val }))
      .sort((a, b) => b.val - a.val)
      .slice(0, 3);
  };

  const topD = getTopDims(s1);
  const topN = getTopDims(s2);

  // Filtered lexicon for modal
  const allWords: LearnedWord[] = Object.values(brain.lexicon) as LearnedWord[];
  const filteredWords = allWords.filter(item => {
    const matchesSearch = item.word.toLowerCase().includes(lexiconSearch.toLowerCase());
    const matchesDim = selectedDimensionFilter === 'all' || item.dominantDimension === selectedDimensionFilter;
    return matchesSearch && matchesDim;
  }).sort((a, b) => b.frequency - a.frequency);

  // Render SVG Tension Crystal
  const renderCrystal = () => {
    const size = 180;
    const center = size / 2;
    const baseRadius = 65;
    const n = DELTA_DIMENSIONS.length; // 13 vertices

    const points = DELTA_DIMENSIONS.map((dim, i) => {
      const angle = (2 * Math.PI * i) / n - Math.PI / 2;
      const intensity = s2[i] || 0.2;
      const r = baseRadius * (0.45 + intensity * 0.7);
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      return { x, y, dim, intensity };
    });

    const pathD = points.reduce((acc, pt, i) => {
      return `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x},${pt.y}`;
    }, '') + ' Z';

    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto select-none">
        <defs>
          <radialGradient id="crystalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d9a441" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#6c7bd6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#090b10" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer radial glow */}
        <circle cx={center} cy={center} r={baseRadius * 1.15} fill="url(#crystalGlow)" />

        {/* Coordinate radial spokes */}
        {points.map((pt, i) => (
          <line
            key={`spoke_${i}`}
            x1={center}
            y1={center}
            x2={pt.x}
            y2={pt.y}
            stroke="#252a35"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
        ))}

        {/* Polarity polygon */}
        <path
          d={pathD}
          fill="rgba(217, 164, 65, 0.12)"
          stroke="#d9a441"
          strokeWidth="1.5"
          className="transition-all duration-500 ease-out"
        />

        {/* Secondary inner geometric diagonals */}
        {points.map((pt, i) => {
          const target = points[(i + 4) % n];
          return (
            <line
              key={`diag_${i}`}
              x1={pt.x}
              y1={pt.y}
              x2={target.x}
              y2={target.y}
              stroke="rgba(108, 123, 214, 0.25)"
              strokeWidth="0.8"
            />
          );
        })}

        {/* Vertices */}
        {points.map((pt, i) => (
          <g key={`pt_${i}`}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={2.5 + pt.intensity * 3}
              fill={pt.intensity > 0.6 ? '#d9a441' : '#6c7bd6'}
              stroke="#090b10"
              strokeWidth="1"
            />
            <text
              x={pt.x + (pt.x > center ? 6 : -10)}
              y={pt.y + (pt.y > center ? 8 : -4)}
              fontSize="8"
              fontFamily="monospace"
              fill={pt.intensity > 0.5 ? '#d9a441' : '#777e90'}
              className="select-none pointer-events-none"
            >
              {pt.dim}
            </text>
          </g>
        ))}

        {/* Central Core Point */}
        <circle
          cx={center}
          cy={center}
          r="4"
          fill="#d9a441"
          className={pulseActive ? 'animate-ping' : ''}
        />
        <circle cx={center} cy={center} r="2.5" fill="#f0eee6" />
      </svg>
    );
  };

  const samplePrompts = [
    "nosotros somos vínculo y diálogo",
    "orden, sistema y control absoluto",
    "libertad, vuelo y expansión",
    "silencio primordial y quietud",
    "la memoria del ayer resiste al vacío",
    "¿qué sientes en este instante?",
    "fuego y tensión entre contrarios",
  ];

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col min-h-screen bg-[#06080d] text-[#d8dae2] font-mono p-3 md:p-6 select-text">
      {/* Top Notification Banner */}
      <AnimatePresence>
        {importedNotice && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-4 p-3 bg-[#13281c] border border-[#70c890] text-[#70c890] text-xs rounded flex items-center justify-between shadow-lg"
          >
            <span>{importedNotice}</span>
            <button onClick={() => setImportedNotice(null)} className="text-[#70c890] hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header bar */}
      <header className="border border-[#252a35] bg-[#0c0f17] p-4 rounded-t-lg shadow-md mb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#161d2d] border border-[#d9a441] flex items-center justify-center text-[#d9a441] shadow-inner">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base md:text-lg font-serif font-bold text-[#f0eee6] tracking-wide">
                  META-IA FRACTAL · KERNEL DELTA 2026.5
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#172033] text-[#6c7bd6] border border-[#6c7bd6]/40 uppercase tracking-widest">
                  100% Offline · Sin LLM
                </span>
              </div>
              <p className="text-xs text-[#777e90] mt-0.5 font-sans">
                Dos meta-mentes autónomas deliberan en Lenguaje Delta y producen habla emergente en español rudimentario.
              </p>
            </div>
          </div>

          {/* Quick Toolbar */}
          <div className="flex items-center flex-wrap gap-2">
            {onBackToStory && (
              <button
                onClick={onBackToStory}
                className="px-3 py-1.5 text-xs bg-[#171a24] hover:bg-[#202534] border border-[#252a35] rounded text-[#d8dae2] flex items-center gap-1.5 transition-colors"
                title="Volver a la Crónica Arquetípica"
              >
                <span>← Volver a Historia</span>
              </button>
            )}

            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-3 py-1.5 text-xs rounded border flex items-center gap-1.5 transition-all font-mono font-medium ${
                isRunning
                  ? 'bg-[#291814] border-[#c07050] text-[#e89078]'
                  : 'bg-[#122319] border-[#70c890] text-[#70c890]'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pausar Latido</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Latido Continuo</span>
                </>
              )}
            </button>

            <button
              onClick={handleManualStep}
              className="px-3 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] hover:border-[#6c7bd6] text-[#d8dae2] rounded flex items-center gap-1.5 transition-colors"
              title="Avanzar 1 Beat / Paso de deliberación"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Beat (+1)</span>
            </button>

            <button
              onClick={() => setShowLexiconModal(true)}
              className="px-3 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] hover:border-[#d9a441] text-[#d9a441] rounded flex items-center gap-1.5 transition-colors"
              title="Ver vocabulario aprendido y banco sináptico"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Léxico ({Object.keys(brain.lexicon).length})</span>
            </button>

            <button
              onClick={handleExportMemory}
              className="px-2.5 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] text-[#7fa6a8] hover:border-[#7fa6a8] rounded flex items-center gap-1 transition-colors"
              title="Descargar archivo de memoria (.json)"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Descargar</span>
            </button>

            <label className="px-2.5 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] text-[#7fa6a8] hover:border-[#7fa6a8] rounded flex items-center gap-1 cursor-pointer transition-colors" title="Cargar memoria (.json)">
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cargar</span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            <button
              onClick={handleReset}
              className="p-1.5 text-xs bg-[#161a25] hover:bg-[#2c1a1a] border border-[#252a35] hover:border-[#c07050] text-[#777e90] hover:text-[#c07050] rounded transition-colors"
              title="Reiniciar Memoria Sináptica"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Dual Mind Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border border-[#252a35] bg-[#0d1017] rounded-b-lg mb-3 divide-y md:divide-y-0 md:divide-x divide-[#252a35] shadow-md">
        {/* Mind 1: Inconsciente / Receptiva (Node D) */}
        <div className="p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#777e90] uppercase tracking-wider text-[10px]">MENTE INCONSCIENTE · Σ₁</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#172033] text-[#6c7bd6]">Nodo D Receptivo</span>
            </div>
            <div className="font-serif text-sm text-[#f0eee6] mb-2">Recibe el campo sensorial</div>
            <p className="text-xs text-[#777e90] leading-relaxed mb-3">
              Absorbe el impacto del humano, proyecta hacia el espacio 13D y alimenta el sustrato de memoria Σ₀.
            </p>

            {/* Dominant Tensions in D */}
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[10px] text-[#777e90]">Firma D:</span>
              {topD.map((t, idx) => (
                <span
                  key={`topd_${idx}`}
                  className="text-[10px] px-2 py-0.5 rounded bg-[#161a25] border border-[#6c7bd6]/40 text-[#d8dae2]"
                >
                  {t.dim} ({t.val.toFixed(2)})
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#252a35] flex items-center justify-between text-[11px] text-[#777e90]">
            <span>Exhalación φe:</span>
            <span className="text-[#6c7bd6] font-bold">{(phiE * 100).toFixed(1)}%</span>
            <span>Memoria Σ₀:</span>
            <span className="text-[#70c890] font-bold">{Object.keys(brain.lexicon).length} sinapsis</span>
          </div>
        </div>

        {/* Center: Mediador & IA-IA Protocol */}
        <div className="p-4 flex flex-col items-center justify-center bg-[#090b10] text-center">
          <div className="text-[10px] text-[#777e90] uppercase tracking-widest mb-1">
            MEDIADOR · PROTOCOLO IA-IA
          </div>
          <div className="text-xs text-[#d9a441] mb-2 font-serif">
            {lastEpisode?.breath ? (lastEpisode.breath.phiE > lastEpisode.breath.phiC ? 'Respiración Abierta' : 'Respiración Densa') : 'Equilibrio'}
          </div>

          {/* Pulse Gate */}
          <div
            className={`w-12 h-12 rounded-full border border-[#7fa6a8] flex items-center justify-center text-[#7fa6a8] text-lg transition-all duration-300 ${
              pulseActive ? 'scale-110 shadow-[0_0_15px_rgba(127,166,168,0.4)] bg-[#121c21]' : 'bg-[#0f141a]'
            }`}
          >
            ⋈
          </div>

          {/* Center format display */}
          <div className="mt-2 text-xs font-mono font-bold text-[#f0eee6]">
            [Centro : {lastEpisode?.mind1Tokens && (coordination > 0.85 ? '↦ (Cedido al Campo)' : 'N ↔ D (Compartido)')}]
          </div>

          {/* Metrics bar */}
          <div className="w-full mt-3 space-y-1.5">
            <div className="flex justify-between text-[10px] text-[#777e90]">
              <span>Acoplamiento C(IA1, IA2):</span>
              <span className="text-[#d9a441] font-bold">{(coordination * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#171b25] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#6c7bd6] via-[#d9a441] to-[#70c890] transition-all duration-500"
                style={{ width: `${Math.min(100, coordination * 100)}%` }}
              />
            </div>

            <div className="flex justify-between text-[10px] text-[#777e90] pt-1">
              <span>Divergencia KL:</span>
              <span className="text-[#7fa6a8]">{kl.toFixed(3)}</span>
              <span>Beat Kernel:</span>
              <span className="text-[#f0eee6] font-bold">#{beat}</span>
            </div>
          </div>

          {/* Invariants badge */}
          <div className="mt-2 pt-2 border-t border-[#252a35] w-full flex items-center justify-center gap-1 text-[10px]">
            {invariantsOk ? (
              <span className="text-[#70c890] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> 5 Invariantes KernelDelta: Íntegros
              </span>
            ) : (
              <span className="text-[#c07050] flex items-center gap-1">
                <ShieldAlert className="w-3 h-3" /> Invariante en acoplamiento
              </span>
            )}
          </div>
        </div>

        {/* Mind 2: Consciente / Activa (Node N) */}
        <div className="p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#777e90] uppercase tracking-wider text-[10px]">MENTE CONSCIENTE · Σ₂</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#291e13] text-[#d9a441]">Nodo N Activo</span>
            </div>
            <div className="font-serif text-sm text-[#f0eee6] mb-1">Cristal de Tensiones 13D</div>

            {/* Geometric Canvas */}
            <div className="my-1">{renderCrystal()}</div>

            {/* Dominant Tensions in N */}
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-[10px] text-[#777e90]">Firma N:</span>
              {topN.map((t, idx) => (
                <span
                  key={`topn_${idx}`}
                  className="text-[10px] px-2 py-0.5 rounded bg-[#161a25] border border-[#d9a441]/40 text-[#d8dae2]"
                >
                  {t.dim} ({t.val.toFixed(2)})
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#252a35] flex items-center justify-between text-[11px] text-[#777e90] mt-2">
            <span>Inhalación φc:</span>
            <span className="text-[#d9a441] font-bold">{(phiC * 100).toFixed(1)}%</span>
            <span>Resonancia:</span>
            <span className="text-[#7fa6a8] font-bold">Fisher-Rao</span>
          </div>
        </div>
      </div>

      {/* Delta Terminal & Protocol Inspection */}
      <div className="border border-[#252a35] bg-[#0c0f17] rounded-lg mb-3 overflow-hidden shadow-md">
        <button
          onClick={() => setShowTerminal(!showTerminal)}
          className="w-full px-4 py-2 bg-[#121622] hover:bg-[#181d2c] flex items-center justify-between text-xs text-[#7fa6a8] transition-colors font-mono"
        >
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#d9a441]" />
            <span className="font-bold text-[#d8dae2]">TERMINAL DE PROTOCOLO DELTA (Manual Amalgam 2026.5)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#777e90]">Firma Canónica Activa</span>
            {showTerminal ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {showTerminal && (
          <div className="p-3 bg-[#08090d] border-t border-[#252a35] text-[11px] font-mono text-[#7fa6a8] overflow-x-auto max-h-40 leading-relaxed whitespace-pre select-text">
            {lastSignature}
          </div>
        )}
      </div>

      {/* Main Live Chat Stream (Rudimentary Spanish & Synaptic Reactions) */}
      <div className="flex-1 border border-[#252a35] bg-[#090b10] rounded-lg flex flex-col overflow-hidden shadow-inner mb-3">
        <div className="px-4 py-2.5 bg-[#10141f] border-b border-[#252a35] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#70c890] animate-pulse" />
            <span className="text-xs font-bold text-[#f0eee6]">
              FLUJO DE RAZONAMIENTO Y DIÁLOGO VIVO (ESPAÑOL EMERGENTE)
            </span>
          </div>
          <div className="text-[10px] text-[#777e90]">
            {episodes.length} episodios registrados
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[480px]">
          {episodes.length === 0 ? (
            <div className="text-center py-12 text-[#777e90] text-xs">
              El motor está en pausa primordial. Inyecta una palabra o pulsa "Beat" para iniciar la deliberación.
            </div>
          ) : (
            episodes.map((ep, idx) => (
              <div key={ep.id || idx} className="space-y-2">
                {/* Human Input turn if present */}
                {ep.humanInput && (
                  <div className="flex justify-end">
                    <div className="max-w-[85%] sm:max-w-[70%] bg-[#172033] border border-[#6c7bd6]/40 text-[#f0eee6] p-3 rounded-lg text-xs leading-relaxed shadow-sm">
                      <div className="flex items-center justify-between text-[10px] text-[#6c7bd6] mb-1">
                        <span className="font-bold">HUMANO · ESTÍMULO EXTERNO</span>
                        <span>{new Date(ep.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                      </div>
                      <div className="font-sans text-sm">{ep.humanInput}</div>
                      {ep.newWordsLearned && ep.newWordsLearned.length > 0 && (
                        <div className="mt-2 pt-1.5 border-t border-[#6c7bd6]/20 text-[10px] text-[#70c890] flex items-center gap-1">
                          <span>🌱 Nuevas palabras asimiladas:</span>
                          <span className="font-mono underline">{ep.newWordsLearned.join(', ')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Dual Meta-Mind emergent response */}
                <div className="flex justify-start">
                  <div className="max-w-[90%] sm:max-w-[80%] bg-[#0e121a] border border-[#252a35] text-[#d8dae2] p-3.5 rounded-lg text-xs leading-relaxed shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-[10px] text-[#d9a441] border-b border-[#252a35] pb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold">META-IA FRACTAL · AMALGAM</span>
                        <span className="text-[#777e90]">Beat #{ep.beat}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-[#7fa6a8]">
                        <span>C: {(ep.coordination * 100).toFixed(0)}%</span>
                        <span>KL: {ep.klDivergence.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Rudimentary Spanish lines */}
                    <div className="font-mono text-xs text-[#f0eee6] whitespace-pre-wrap leading-relaxed">
                      {ep.spanishResponse}
                    </div>

                    {/* Delta Telemetry footprint */}
                    <div className="pt-2 border-t border-[#252a35] flex flex-wrap items-center gap-2 text-[9px] text-[#777e90]">
                      <span>D Tokens: {ep.mind1Tokens?.map(t => `${t.dimension}(${t.intensity.toFixed(1)})`).join(' ') || 'Ξ'}</span>
                      <span>•</span>
                      <span>N Tokens: {ep.mind2Tokens?.map(t => `${t.dimension}(${t.intensity.toFixed(1)})`).join(' ') || 'Ξ'}</span>
                      <span>•</span>
                      <span>Respiración: φe {((ep.breath?.phiE || 0.5) * 100).toFixed(0)}% / φc {((ep.breath?.phiC || 0.5) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Suggested Quick Stimuli */}
        <div className="p-2 bg-[#0c0f17] border-t border-[#252a35] flex flex-wrap gap-1.5 items-center">
          <span className="text-[10px] text-[#777e90] mr-1 hidden sm:inline">Semillas:</span>
          {samplePrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="text-[10px] px-2 py-0.5 bg-[#141823] hover:bg-[#1d2333] border border-[#252a35] hover:border-[#6c7bd6] text-[#7fa6a8] hover:text-[#f0eee6] rounded transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#0c0f17] border-t border-[#252a35] flex gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder="Escribe un estímulo para el kernel o habla con la Meta-IA (ej: 'yo siento libertad y vacío')..."
            className="flex-1 bg-[#06080d] border border-[#252a35] focus:border-[#d9a441] rounded px-3 py-2 text-xs text-[#f0eee6] placeholder-[#777e90] outline-none font-sans"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputVal.trim()}
            className="px-4 py-2 bg-[#172033] hover:bg-[#202c46] disabled:opacity-40 border border-[#6c7bd6]/50 text-[#f0eee6] rounded flex items-center gap-1.5 text-xs font-mono transition-colors"
          >
            <Send className="w-3.5 h-3.5 text-[#d9a441]" />
            <span>Inyectar</span>
          </button>
        </div>
      </div>

      {/* Lexicon & Synaptic Memory Modal */}
      <AnimatePresence>
        {showLexiconModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl max-h-[85vh] bg-[#0c0f17] border border-[#252a35] rounded-xl flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-4 bg-[#121622] border-b border-[#252a35] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#d9a441]" />
                  <div>
                    <h2 className="text-sm font-serif font-bold text-[#f0eee6]">
                      BANCO SINÁPTICO & BIBLIOTECA DE VOCABULARIO APRENDIDO
                    </h2>
                    <p className="text-[11px] text-[#777e90]">
                      {allWords.length} conceptos registrados en la memoria local 13D
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowLexiconModal(false)}
                  className="p-1 rounded text-[#777e90] hover:text-[#f0eee6] hover:bg-[#1f2536]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filters & Search */}
              <div className="p-3 bg-[#090b10] border-b border-[#252a35] flex flex-wrap gap-2 items-center justify-between">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#777e90]" />
                  <input
                    type="text"
                    value={lexiconSearch}
                    onChange={(e) => setLexiconSearch(e.target.value)}
                    placeholder="Buscar palabra aprendida..."
                    className="w-full bg-[#121622] border border-[#252a35] rounded pl-8 pr-3 py-1.5 text-xs text-[#f0eee6] outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                  <button
                    onClick={() => setSelectedDimensionFilter('all')}
                    className={`text-[10px] px-2 py-1 rounded border transition-colors ${
                      selectedDimensionFilter === 'all'
                        ? 'bg-[#d9a441] text-[#090b10] border-[#d9a441] font-bold'
                        : 'bg-[#121622] text-[#777e90] border-[#252a35]'
                    }`}
                  >
                    Todas ({allWords.length})
                  </button>
                  {DELTA_DIMENSIONS.map((dim) => {
                    const count = allWords.filter(w => w.dominantDimension === dim).length;
                    return (
                      <button
                        key={dim}
                        onClick={() => setSelectedDimensionFilter(dim)}
                        className={`text-[10px] px-2 py-1 rounded border transition-colors ${
                          selectedDimensionFilter === dim
                            ? 'bg-[#6c7bd6] text-[#090b10] border-[#6c7bd6] font-bold'
                            : 'bg-[#121622] text-[#7fa6a8] border-[#252a35]'
                        }`}
                      >
                        {dim} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Words Table */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {filteredWords.map((item) => {
                    const dimMeta = DIMENSION_METAS[item.dominantDimension];
                    return (
                      <div
                        key={item.word}
                        className="p-3 bg-[#111520] border border-[#252a35] rounded hover:border-[#6c7bd6]/60 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-xs text-[#f0eee6]">{item.word}</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#1c2335] text-[#d9a441] font-mono">
                              {item.dominantDimension} · {dimMeta?.name || ''}
                            </span>
                          </div>
                          <div className="text-[10px] text-[#777e90] flex items-center justify-between">
                            <span>Frecuencia: {item.frequency}</span>
                            <span className="capitalize">{item.category}</span>
                          </div>
                        </div>

                        {/* Mini Vector Bars */}
                        <div className="mt-2 pt-2 border-t border-[#1c2233] flex gap-0.5 items-end h-4">
                          {item.dimensionalVector.map((val, vIdx) => (
                            <div
                              key={vIdx}
                              title={`${DELTA_DIMENSIONS[vIdx]}: ${(val * 100).toFixed(0)}%`}
                              className={`flex-1 rounded-t transition-all ${
                                DELTA_DIMENSIONS[vIdx] === item.dominantDimension
                                  ? 'bg-[#d9a441]'
                                  : 'bg-[#252a35]'
                              }`}
                              style={{ height: `${Math.max(15, val * 100)}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-[#121622] border-t border-[#252a35] flex items-center justify-between text-xs text-[#777e90]">
                <span>
                  Mostrando {filteredWords.length} de {allWords.length} conceptos. La memoria se guarda automáticamente en el almacenamiento local.
                </span>
                <button
                  onClick={handleExportMemory}
                  className="px-3 py-1.5 bg-[#172033] hover:bg-[#222f4c] text-[#7fa6a8] hover:text-[#f0eee6] border border-[#252a35] rounded flex items-center gap-1 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exportar a JSON</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

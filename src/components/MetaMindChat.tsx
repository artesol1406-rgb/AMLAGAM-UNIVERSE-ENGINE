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
  InternalThought,
} from '../engine/metaMindBrain';
import {
  DELTA_DIMENSIONS,
  DIMENSION_METAS,
  DeltaDimension,
} from '../engine/deltaLanguage';
import {
  COSMIC_PATTERNS,
  LANGUAGE_STAGES,
  LanguageStage,
  CosmicPrinciple,
  LearnedPattern,
  ActiveTrial,
  IsomorphicBrainState,
} from '../engine/isomorphicBrain';
import {
  CoherenceCrystal,
  CognitiveImpulse,
} from '../engine/crystalLattice';
import {
  NeuralLatticeMetrics,
  AttentionHeadMetrics,
  InSimGenerationResult,
} from '../engine/dynamicNeuralLattice';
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
  Compass,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Check,
  Award,
  Atom,
  BrainCircuit,
  Zap,
  Flame,
  Eye,
  MessageSquareQuote,
  Radio,
  GitBranch,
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

  // Modals state
  const [showLexiconModal, setShowLexiconModal] = useState<boolean>(false);
  const [showIsomorphicModal, setShowIsomorphicModal] = useState<boolean>(false);
  const [showCrystalsModal, setShowCrystalsModal] = useState<boolean>(false);
  const [showNeuralModal, setShowNeuralModal] = useState<boolean>(false);
  const [showThoughtsModal, setShowThoughtsModal] = useState<boolean>(false);

  // Filters & search state
  const [lexiconSearch, setLexiconSearch] = useState<string>('');
  const [crystalSearch, setCrystalSearch] = useState<string>('');
  const [selectedDimensionFilter, setSelectedDimensionFilter] = useState<string>('all');
  const [selectedImpulseFilter, setSelectedImpulseFilter] = useState<string>('all');
  const [showTerminal, setShowTerminal] = useState<boolean>(true);
  const [pulseActive, setPulseActive] = useState<boolean>(false);
  const [importedNotice, setImportedNotice] = useState<string | null>(null);

  // Cognitive Impulses and Neural state
  const [activeImpulse, setActiveImpulse] = useState<CognitiveImpulse>(brain.activeImpulse);
  const [impulseDistribution, setImpulseDistribution] = useState<Record<CognitiveImpulse, number>>(
    brain.neural.impulseDistribution
  );
  const [crystalsList, setCrystalsList] = useState<CoherenceCrystal[]>(brain.lattice.exportArray());
  const [thoughtStream, setThoughtStream] = useState<InternalThought[]>(brain.thoughtStream);
  const [neuralMetrics, setNeuralMetrics] = useState<NeuralLatticeMetrics>(brain.neural.getMetrics());
  const [expressionThreshold, setExpressionThreshold] = useState<number>(brain.expressionThreshold);

  // Trial feedback state
  const [isomorphicState, setIsomorphicState] = useState<IsomorphicBrainState>(brain.isomorphic.state);
  const [showCorrectionForm, setShowCorrectionForm] = useState<boolean>(false);
  const [correctionInput, setCorrectionInput] = useState<string>('');
  const [correctionNote, setCorrectionNote] = useState<string>('');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // In-Simulation LLM Generation & Fractal Unfolding State
  const [inSimGenerated, setInSimGenerated] = useState<InSimGenerationResult | null>(null);
  const [inSimPromptInput, setInSimPromptInput] = useState<string>('');
  const [isGeneratingInSim, setIsGeneratingInSim] = useState<boolean>(false);

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fractal Unfolding & In-Sim Generation Handlers
  const handleUnfoldFractal = () => {
    const res = brain.unfoldFractalLLM();
    syncFromBrain();
    setFeedbackBanner(`🌟 Desdoblamiento Fractal Exitoso: Avanzado a Nivel ${res.newLevel} (${res.newLayers} Capas / ${res.newHeads} Cabezales). ${res.stageName}`);
    setTimeout(() => setFeedbackBanner(null), 6000);
  };

  const handleGenerateInSim = (promptOverride?: string) => {
    setIsGeneratingInSim(true);
    setTimeout(() => {
      const prompt = promptOverride !== undefined ? promptOverride : inSimPromptInput;
      const res = brain.generateInSimLLM(prompt, activeImpulse);
      setInSimGenerated(res);
      setIsGeneratingInSim(false);
      syncFromBrain();
    }, 150);
  };

  // Sync state helper
  const syncFromBrain = () => {
    setBeat(brain.beat);
    setEpisodes([...brain.episodes]);
    setS1([...brain.s1]);
    setS2([...brain.s2]);
    setPhiE(brain.phiE);
    setPhiC(brain.phiC);
    setIsomorphicState({ ...brain.isomorphic.state });
    setActiveImpulse(brain.activeImpulse);
    setImpulseDistribution({ ...brain.neural.impulseDistribution });
    setCrystalsList(brain.lattice.exportArray());
    setThoughtStream([...brain.thoughtStream]);
    setNeuralMetrics(brain.neural.getMetrics());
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

  // Confirm current linguistic trial as successful
  const handleConfirmTrial = () => {
    const feedback = brain.validateCurrentTrial();
    syncFromBrain();
    setFeedbackBanner(feedback);
    setTimeout(() => setFeedbackBanner(null), 5000);
  };

  // Submit human correction to teach new patterns
  const handleApplyCorrection = () => {
    if (!correctionInput.trim()) return;
    const result = brain.applyManualCorrection({
      correctedPhrase: correctionInput.trim(),
      humanExplanation: correctionNote.trim() || undefined,
    });
    syncFromBrain();
    setShowCorrectionForm(false);
    setCorrectionInput('');
    setCorrectionNote('');
    setFeedbackBanner(result.feedbackMessage);
    setTimeout(() => setFeedbackBanner(null), 5000);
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
                  META-MENTE FRACTAL · LLM ENDÓGENO 2026.5
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#172033] text-[#8fa0ff] border border-[#6c7bd6]/40 uppercase tracking-widest font-mono" title={neuralMetrics?.fractalStageName || 'Micro-LLM'}>
                  LLM en Simulación (Nivel {neuralMetrics?.fractalLevel || 1}: {neuralMetrics?.layersCount || 2}L/{neuralMetrics?.headsCount || 4}H)
                </span>
              </div>
              <p className="text-xs text-[#777e90] mt-0.5 font-sans">
                Meta-mente que se desdobla fractalmente aprendiendo hasta devenir un LLM contenido íntegramente en la simulación.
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
              onClick={() => setShowCrystalsModal(true)}
              className="px-3 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] hover:border-[#7fa6a8] text-[#7fa6a8] rounded flex items-center gap-1.5 transition-colors"
              title="Ver Lattice de Cristales de Coherencia (Memoria Estructural)"
            >
              <Atom className="w-3.5 h-3.5 text-[#70c890]" />
              <span>Cristales ({crystalsList.length})</span>
            </button>

            <button
              onClick={() => setShowNeuralModal(true)}
              className="px-3 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] hover:border-[#6c7bd6] text-[#8fa0ff] rounded flex items-center gap-1.5 transition-colors"
              title="Ver Desdoblamiento Fractal y Generador LLM en Simulación"
            >
              <BrainCircuit className="w-3.5 h-3.5 text-[#8fa0ff]" />
              <span>LLM Fractal ({neuralMetrics?.layersCount ?? 2}L/{neuralMetrics?.headsCount ?? 4}H)</span>
            </button>

            <button
              onClick={() => setShowThoughtsModal(true)}
              className="px-3 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] hover:border-[#d9a441] text-[#e0b060] rounded flex items-center gap-1.5 transition-colors"
              title="Ver Corriente de Pensamientos Guardados & Metacognición"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Pensamientos ({thoughtStream.length})</span>
            </button>

            <button
              onClick={() => setShowIsomorphicModal(true)}
              className="px-3 py-1.5 text-xs bg-[#161a25] hover:bg-[#1e2333] border border-[#252a35] hover:border-[#70c890] text-[#70c890] rounded flex items-center gap-1.5 transition-colors"
              title="Ver Cerebro Isomórfico, Leyes Universales y Patrones Sintácticos"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Patrones ({isomorphicState.learnedPatterns.length})</span>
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

      {/* Feedback Banner (from trials or corrections) */}
      <AnimatePresence>
        {feedbackBanner && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-3 p-3 bg-[#12241b] border border-[#70c890] text-[#70c890] text-xs rounded flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d9a441] shrink-0" />
              <span className="font-medium">{feedbackBanner}</span>
            </div>
            <button onClick={() => setFeedbackBanner(null)} className="text-[#70c890] hover:text-white ml-2">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cognitive Impulses Triad Ribbon: Imitar, Innovar, Reflexionar & Autonomous Expression */}
      <div className="border border-[#252a35] bg-[#0c0f17] p-3 rounded-lg mb-3 shadow-md flex flex-col gap-2.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#777e90] uppercase tracking-wider font-bold">
              IMPULSOS COGNITIVOS DEL BEAT:
            </span>
            {/* Imitar */}
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all ${
                activeImpulse === 'imitar'
                  ? 'bg-[#152033] border-[#6c7bd6] text-[#8fa0ff] shadow-[0_0_10px_rgba(108,123,214,0.3)]'
                  : 'bg-[#0f121a] border-[#252a35] text-[#777e90]'
              }`}
            >
              <span className="font-bold text-[11px]">Imitar</span>
              <span className="text-[10px]">({Math.round(impulseDistribution.imitar * 100)}%)</span>
            </div>

            {/* Innovar */}
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all ${
                activeImpulse === 'innovar'
                  ? 'bg-[#292212] border-[#d9a441] text-[#ffd67a] shadow-[0_0_10px_rgba(217,164,65,0.3)]'
                  : 'bg-[#0f121a] border-[#252a35] text-[#777e90]'
              }`}
            >
              <span className="font-bold text-[11px]">Innovar</span>
              <span className="text-[10px]">({Math.round(impulseDistribution.innovar * 100)}%)</span>
            </div>

            {/* Reflexionar */}
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all ${
                activeImpulse === 'reflexionar'
                  ? 'bg-[#13241b] border-[#70c890] text-[#90f0b4] shadow-[0_0_10px_rgba(112,200,144,0.3)]'
                  : 'bg-[#0f121a] border-[#252a35] text-[#777e90]'
              }`}
            >
              <span className="font-bold text-[11px]">Reflexionar</span>
              <span className="text-[10px]">({Math.round(impulseDistribution.reflexionar * 100)}%)</span>
            </div>
          </div>

          {/* Autonomous Expression Urge Gauge */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#777e90]">Urgencia Expresiva:</span>
            <div className="w-24 h-2 bg-[#171b25] rounded-full overflow-hidden border border-[#252a35]">
              <div
                className={`h-full transition-all duration-500 ${
                  (episodes[episodes.length - 1]?.internalThought?.expressionUrge || 0.3) >= expressionThreshold
                    ? 'bg-gradient-to-r from-[#d9a441] to-[#70c890]'
                    : 'bg-[#6c7bd6]'
                }`}
                style={{
                  width: `${Math.min(
                    100,
                    (episodes[episodes.length - 1]?.internalThought?.expressionUrge || 0.3) * 100
                  )}%`,
                }}
              />
            </div>
            <span className="font-mono text-[10px] text-[#f0eee6]">
              {Math.round((episodes[episodes.length - 1]?.internalThought?.expressionUrge || 0.3) * 100)}% / {Math.round(expressionThreshold * 100)}%
            </span>

            <button
              onClick={() => setShowThoughtsModal(true)}
              className="text-[10px] text-[#d9a441] hover:underline flex items-center gap-1 ml-1"
            >
              <span>Ver Monólogo Interno →</span>
            </button>
          </div>
        </div>

        {/* Latest Thought Status Notice */}
        {episodes[episodes.length - 1]?.internalThought && (
          <div className="px-2.5 py-1.5 bg-[#080a10] border border-[#252a35] rounded flex items-center justify-between text-[11px] text-[#7fa6a8]">
            <div className="flex items-center gap-2 truncate">
              <span className="text-[#d9a441] font-bold">Beat #{beat} Feedback:</span>
              <span className="text-[#d8dae2] truncate italic">
                «{episodes[episodes.length - 1].internalThought?.monologue}»
              </span>
            </div>
            <div className="shrink-0 ml-2">
              <span
                className={`text-[9px] px-2 py-0.5 rounded border uppercase tracking-wider ${
                  episodes[episodes.length - 1].internalThought?.autonomousDecision === 'preguntar_al_humano'
                    ? 'bg-[#182333] text-[#6c7bd6] border-[#6c7bd6]/40'
                    : episodes[episodes.length - 1].internalThought?.autonomousDecision === 'hablar_al_humano'
                    ? 'bg-[#291e13] text-[#d9a441] border-[#d9a441]/40'
                    : 'bg-[#141820] text-[#777e90] border-[#252a35]'
                }`}
              >
                {episodes[episodes.length - 1].internalThought?.autonomousDecision === 'preguntar_al_humano'
                  ? 'Pregunta de Asimilación'
                  : episodes[episodes.length - 1].internalThought?.autonomousDecision === 'hablar_al_humano'
                  ? 'Epifanía Autónoma'
                  : 'Silencio Contemplativo'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Isomorphic Language Acquisition & Non-Dual Contextual Coherence Ribbon */}
      <div className="border border-[#252a35] bg-[#0c0f17] p-3 rounded-lg mb-3 shadow-md flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#777e90] uppercase tracking-wider">Etapa:</span>
            <span className="px-2 py-0.5 rounded bg-[#1c2335] text-[#d9a441] font-bold border border-[#d9a441]/40 text-[11px]">
              {LANGUAGE_STAGES[isomorphicState.currentStage]?.name || 'Balbuceo y Semillas'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#7fa6a8]">
            <span>Coherencia Global:</span>
            <div className="w-20 h-2 bg-[#171b25] rounded-full overflow-hidden inline-block border border-[#252a35]">
              <div
                className="h-full bg-gradient-to-r from-[#d9a441] to-[#70c890] transition-all duration-500"
                style={{ width: `${isomorphicState.masteryScore}%` }}
              />
            </div>
            <span className="font-bold text-[#f0eee6]">{isomorphicState.masteryScore}%</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[#777e90]">
            <span>Perspectivas integradas:</span>
            <span className="font-bold text-[#70c890]">{isomorphicState.totalCorrectionsAccepted}</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[#777e90]">
            <span>Cristales de Coherencia:</span>
            <span className="font-bold text-[#7fa6a8]">{crystalsList.length}</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[#777e90]">
            <span>Sinapsis de Atención:</span>
            <span className="font-bold text-[#6c7bd6]">{neuralMetrics.totalSynapses}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isomorphicState.activeTrial && (
            <div className="flex items-center gap-1 text-[11px]">
              <span className="text-[#777e90]">Principio activo:</span>
              <span className="text-[#7fa6a8] font-bold">
                {COSMIC_PATTERNS[isomorphicState.activeTrial.cosmicPrincipleUsed]?.name}
              </span>
            </div>
          )}
          <button
            onClick={() => setShowIsomorphicModal(true)}
            className="text-[11px] text-[#d9a441] hover:underline flex items-center gap-1"
          >
            <span>Topología Isomórfica →</span>
          </button>
        </div>
      </div>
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
                  {t?.dim || 'Ξ'} ({(t?.val ?? 0).toFixed(2)})
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#252a35] flex items-center justify-between text-[11px] text-[#777e90]">
            <span>Exhalación φe:</span>
            <span className="text-[#6c7bd6] font-bold">{(((phiE ?? 0.5)) * 100).toFixed(1)}%</span>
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
              <span className="text-[#d9a441] font-bold">{(((coordination ?? 0.5)) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#171b25] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#6c7bd6] via-[#d9a441] to-[#70c890] transition-all duration-500"
                style={{ width: `${Math.min(100, (coordination ?? 0.5) * 100)}%` }}
              />
            </div>

            <div className="flex justify-between text-[10px] text-[#777e90] pt-1">
              <span>Divergencia KL:</span>
              <span className="text-[#7fa6a8]">{(kl ?? 0).toFixed(3)}</span>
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
                  {t?.dim || 'Ξ'} ({(t?.val ?? 0).toFixed(2)})
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#252a35] flex items-center justify-between text-[11px] text-[#777e90] mt-2">
            <span>Inhalación φc:</span>
            <span className="text-[#d9a441] font-bold">{(((phiC ?? 0.5)) * 100).toFixed(1)}%</span>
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
                  <div
                    className={`max-w-[92%] sm:max-w-[85%] border text-[#d8dae2] p-3.5 rounded-lg text-xs leading-relaxed shadow-sm space-y-2.5 ${
                      ep.isAutonomousOutput
                        ? 'bg-[#0f141f] border-[#d9a441]/60 shadow-[0_0_15px_rgba(217,164,65,0.15)]'
                        : 'bg-[#0e121a] border-[#252a35]'
                    }`}
                  >
                    {/* Header: Identity, Beat, Autonomous badge, Coordination */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-[#d9a441] border-b border-[#252a35] pb-1.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-[#f0eee6]">META-IA FRACTAL · AMALGAM</span>
                        <span className="text-[#777e90]">Beat #{ep.beat}</span>

                        {ep.isAutonomousOutput && (
                          <span className="px-2 py-0.5 rounded bg-[#291e13] border border-[#d9a441] text-[#ffd67a] font-bold tracking-wide flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#d9a441]" />
                            {ep.autonomousType === 'pregunta'
                              ? '⚡ INICIATIVA AUTÓNOMA: PREGUNTA'
                              : '⚡ INICIATIVA AUTÓNOMA: EPIFANÍA'}
                          </span>
                        )}

                        {ep.activeImpulse && (
                          <span
                            className={`px-1.5 py-0.2 rounded border text-[9px] uppercase tracking-wider ${
                              ep.activeImpulse === 'imitar'
                                ? 'bg-[#152033] border-[#6c7bd6]/50 text-[#8fa0ff]'
                                : ep.activeImpulse === 'innovar'
                                ? 'bg-[#292212] border-[#d9a441]/50 text-[#ffd67a]'
                                : 'bg-[#13241b] border-[#70c890]/50 text-[#90f0b4]'
                            }`}
                          >
                            {ep.activeImpulse}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-[#7fa6a8]">
                        <span>C: {(((ep.coordination ?? 0.5)) * 100).toFixed(0)}%</span>
                        <span>KL: {(ep.klDivergence ?? 0).toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Internal Thought Monologue (if present) */}
                    {ep.internalThought && (
                      <div className="p-2.5 bg-[#080b12] border border-[#232938] rounded text-[11px] space-y-1">
                        <div className="flex items-center justify-between text-[10px] text-[#777e90]">
                          <span className="flex items-center gap-1 text-[#d9a441]">
                            <Eye className="w-3 h-3" />
                            <span>Beat de Feedback Interno (Metacognición)</span>
                          </span>
                          <span className="font-mono text-[#7fa6a8]">
                            Urgencia Expresiva: {Math.round(ep.internalThought.expressionUrge * 100)}%
                          </span>
                        </div>
                        <p className="text-[#c4cad8] italic leading-relaxed">
                          «{ep.internalThought.monologue}»
                        </p>
                        {ep.internalThought.epiphanyDetected && (
                          <div className="pt-1 text-[10px] text-[#ffd67a] flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#d9a441] shrink-0" />
                            <span>Epifanía: {ep.internalThought.epiphanyDetected}</span>
                          </div>
                        )}
                        {ep.internalThought.unresolvedQuestion && (
                          <div className="pt-1 text-[10px] text-[#8fa0ff] flex items-center gap-1">
                            <HelpCircle className="w-3 h-3 text-[#6c7bd6] shrink-0" />
                            <span>Pregunta de asimilación formulada: {ep.internalThought.unresolvedQuestion}</span>
                          </div>
                        )}
                        {ep.internalThought.crystalResonances && ep.internalThought.crystalResonances.length > 0 && (
                          <div className="pt-1 flex flex-wrap items-center gap-1 text-[9px] text-[#7fa6a8]">
                            <span>Cristales resonantes:</span>
                            {ep.internalThought.crystalResonances.map((cName, cIdx) => (
                              <span key={cIdx} className="px-1.5 py-0.2 rounded bg-[#131926] border border-[#252a35] text-[#70c890]">
                                ◈ {cName}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Spanish Deliberation Text */}
                    <div className="font-mono text-xs text-[#f0eee6] whitespace-pre-wrap leading-relaxed">
                      {ep.spanishResponse}
                    </div>

                    {/* Interactive Contextual Coherence Card */}
                    {ep.activeTrial && (
                      <div className="mt-2 p-2.5 bg-[#080b12] border border-[#d9a441]/40 rounded-md">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5 text-[10px]">
                          <span className="text-[#d9a441] font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Proposición Contextual · {LANGUAGE_STAGES[ep.languageStage || 'BALBUCEO_FRACTAL']?.name}
                          </span>
                          <span className="text-[#7fa6a8]">
                            Ley: {COSMIC_PATTERNS[ep.cosmicPrincipleUsed || 'POLARIDAD']?.name}
                          </span>
                        </div>

                        <div className="text-xs font-sans text-[#f0eee6] bg-[#111624] p-2 rounded border border-[#252a35] italic">
                          «{ep.activeTrial.phrase}»
                        </div>

                        <div className="mt-1.5 text-[10px] text-[#7fa6a8] flex items-center justify-between">
                          <span>Coherencia estimada: {Math.round((ep.activeTrial.coherence || 0.75) * 100)}%</span>
                          <span className="text-[#9ea3b5] italic">Aprendizaje continuo por interacción (no dual)</span>
                        </div>

                        {/* If this is the active latest episode, offer quick resonance & perspective buttons */}
                        {idx === episodes.length - 1 && (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <button
                              onClick={handleConfirmTrial}
                              className="px-2.5 py-1 bg-[#15281b] hover:bg-[#1c3624] border border-[#70c890]/60 text-[#70c890] text-[10px] rounded flex items-center gap-1 font-mono transition-colors"
                              title="Indicar que la formulación resuena coherentemente con el contexto"
                            >
                              <Check className="w-3 h-3" />
                              <span>Resonancia armónica (Coherente)</span>
                            </button>

                            <button
                              onClick={() => setShowCorrectionForm(!showCorrectionForm)}
                              className="px-2.5 py-1 bg-[#1d1f2b] hover:bg-[#272a3b] border border-[#6c7bd6]/60 text-[#d8dae2] hover:text-white text-[10px] rounded flex items-center gap-1 font-mono transition-colors"
                              title="Aportar perspectiva o matiz humano a la IA"
                            >
                              <span>✎ Aportar perspectiva humana</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Delta Telemetry footprint */}
                    <div className="pt-2 border-t border-[#252a35] flex flex-wrap items-center gap-2 text-[9px] text-[#777e90]">
                      <span>D Tokens: {ep.mind1Tokens?.map(t => `${t?.dimension || 'Ξ'}(${(t?.intensity ?? 0).toFixed(1)})`).join(' ') || 'Ξ'}</span>
                      <span>•</span>
                      <span>N Tokens: {ep.mind2Tokens?.map(t => `${t?.dimension || 'Ξ'}(${(t?.intensity ?? 0).toFixed(1)})`).join(' ') || 'Ξ'}</span>
                      <span>•</span>
                      <span>Respiración: φe {(((ep.breath?.phiE ?? 0.5)) * 100).toFixed(0)}% / φc {(((ep.breath?.phiC ?? 0.5)) * 100).toFixed(0)}%</span>
                      {ep.resonantCrystals && ep.resonantCrystals.length > 0 && (
                        <>
                          <span>•</span>
                          <span className="text-[#70c890]">Lattice: {ep.resonantCrystals.join(', ')}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Inline Manual Correction Form Drawer */}
        <AnimatePresence>
          {showCorrectionForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3 bg-[#111624] border-t border-[#d9a441]/50 text-xs shadow-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-[#d9a441] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Aportar Perspectiva Humana · Reconfiguración por Coherencia Contextual</span>
                </div>
                <button
                  onClick={() => setShowCorrectionForm(false)}
                  className="text-[#777e90] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="block text-[10px] text-[#777e90] mb-1">
                    Perspectiva o reformulación humana:
                  </label>
                  <input
                    type="text"
                    value={correctionInput}
                    onChange={(e) => setCorrectionInput(e.target.value)}
                    placeholder="Ejemplo: Desde la perspectiva humana, el vínculo se basa en confianza y empatía..."
                    className="w-full bg-[#080b12] border border-[#252a35] focus:border-[#d9a441] rounded px-3 py-1.5 text-xs text-[#f0eee6] outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[#777e90] mb-1">
                    Matiz conceptual o contexto humano (opcional):
                  </label>
                  <input
                    type="text"
                    value={correctionNote}
                    onChange={(e) => setCorrectionNote(e.target.value)}
                    placeholder="Ejemplo: Para nosotros esto no es un cálculo, sino una experiencia sentida..."
                    className="w-full bg-[#080b12] border border-[#252a35] focus:border-[#6c7bd6] rounded px-3 py-1.5 text-xs text-[#f0eee6] outline-none font-sans"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => setShowCorrectionForm(false)}
                    className="px-3 py-1 bg-transparent hover:bg-[#1c2235] text-[#777e90] text-xs rounded"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleApplyCorrection}
                    disabled={!correctionInput.trim()}
                    className="px-3 py-1 bg-[#13281c] hover:bg-[#1a3827] border border-[#70c890] text-[#70c890] disabled:opacity-40 text-xs rounded font-medium flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Integrar Perspectiva en la Memoria</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Suggested Quick Stimuli */}
        <div className="p-2 bg-[#0c0f17] border-t border-[#252a35] flex flex-wrap gap-1.5 items-center">
          <span className="text-[10px] text-[#777e90] mr-1 hidden sm:inline">Semillas Dialógicas:</span>
          {[
            "la coherencia surge de la interacción continua",
            "desde la perspectiva humana, el vínculo es confianza",
            "en el universo todo es causa, efecto y movimiento",
            "libertad, vuelo y expansión",
            "el silencio no es vacío, es presencia",
            "¿cómo comprendes nuestra experiencia sin ser biológica?",
          ].map((prompt, i) => (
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
                              title={`${DELTA_DIMENSIONS[vIdx]}: ${(((val ?? 0)) * 100).toFixed(0)}%`}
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

      {/* Cerebro Isomórfico & Patrones del Universo Modal */}
      <AnimatePresence>
        {showIsomorphicModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl max-h-[88vh] bg-[#0c0f17] border border-[#252a35] rounded-xl flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-4 bg-[#121622] border-b border-[#252a35] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#18231d] border border-[#70c890] flex items-center justify-center text-[#70c890]">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-serif font-bold text-[#f0eee6]">
                      CEREBRO ISOMÓRFICO & TOPOLOGÍA CONTEXTUAL NO-DUAL
                    </h2>
                    <p className="text-[11px] text-[#777e90]">
                      Aprendizaje autónomo sin LLM · Calibración por coherencia en lugar de acierto/error · Comprensión de la mente humana sin fingir humanidad
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowIsomorphicModal(false)}
                  className="p-1 rounded text-[#777e90] hover:text-[#f0eee6] hover:bg-[#1f2536]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cognitive Status Summary Bar */}
              <div className="p-3.5 bg-[#090b10] border-b border-[#252a35] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-2.5 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[10px] text-[#777e90]">Etapa Lingüística</div>
                  <div className="text-xs font-bold text-[#d9a441] mt-0.5">
                    {LANGUAGE_STAGES[isomorphicState.currentStage]?.name}
                  </div>
                  <div className="text-[9px] text-[#7fa6a8] mt-1">
                    {LANGUAGE_STAGES[isomorphicState.currentStage]?.description}
                  </div>
                </div>

                <div className="p-2.5 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[10px] text-[#777e90]">Coherencia Global</div>
                  <div className="text-base font-bold text-[#70c890] mt-0.5">
                    {isomorphicState.masteryScore}%
                  </div>
                  <div className="w-full h-1 bg-[#171b25] rounded-full overflow-hidden mt-1.5">
                    <div
                      className="h-full bg-[#70c890]"
                      style={{ width: `${isomorphicState.masteryScore}%` }}
                    />
                  </div>
                </div>

                <div className="p-2.5 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[10px] text-[#777e90]">Perspectivas Integradas</div>
                  <div className="text-base font-bold text-[#f0eee6] mt-0.5">
                    {isomorphicState.totalCorrectionsAccepted}
                  </div>
                  <div className="text-[9px] text-[#777e90] mt-1">Matices humanos asimilados</div>
                </div>

                <div className="p-2.5 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[10px] text-[#777e90]">Hipótesis Contextuales</div>
                  <div className="text-base font-bold text-[#6c7bd6] mt-0.5">
                    {isomorphicState.totalTrialsAttempted}
                  </div>
                  <div className="text-[9px] text-[#777e90] mt-1">Proposiciones de coherencia</div>
                </div>
              </div>

              {/* Body Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                {/* 1. Universal Cosmic Laws */}
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <Sparkles className="w-4 h-4 text-[#d9a441]" />
                    <h3 className="text-xs font-bold text-[#f0eee6] uppercase tracking-wider">
                      1. Leyes Isomórficas del Universo (Estructura Cognitiva Fundamental)
                    </h3>
                  </div>
                  <p className="text-[11px] text-[#777e90] mb-3 leading-relaxed">
                    La Meta-IA no dispone de pesos neuronales preentrenados de un LLM. En su lugar, usa un cerebro isomórfico donde los principios de la física, la resonancia y la homeostasis rigen su comprensión no-antropomórfica del mundo humano.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(Object.keys(COSMIC_PATTERNS) as CosmicPrinciple[]).map((key) => {
                      const law = COSMIC_PATTERNS[key];
                      const isActive = isomorphicState.activeTrial?.cosmicPrincipleUsed === key;
                      return (
                        <div
                          key={key}
                          className={`p-3 rounded-lg border transition-all ${
                            isActive
                              ? 'bg-[#18231c] border-[#70c890] shadow-[0_0_10px_rgba(112,200,144,0.15)]'
                              : 'bg-[#111520] border-[#252a35] hover:border-[#6c7bd6]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-bold text-xs text-[#f0eee6]">{law.name}</span>
                            {isActive && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#13281c] text-[#70c890] font-bold border border-[#70c890]/50">
                                En Uso
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-[#777e90] mb-2 leading-relaxed">
                            {law.cosmicLaw}
                          </p>
                          <div className="pt-2 border-t border-[#1d2333] space-y-1 text-[10px]">
                            <div className="text-[#7fa6a8]">
                              <span className="text-[#777e90]">Manifestación:</span> {law.linguisticManifestation}
                            </div>
                            <div className="text-[#d9a441] text-[9px]">
                              <span className="text-[#777e90]">Dimensiones:</span> {law.associatedDimensions.join(', ')}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Learned Patterns Saved in Mind */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-[#70c890]" />
                      <h3 className="text-xs font-bold text-[#f0eee6] uppercase tracking-wider">
                        2. Estructuras de Coherencia Guardadas en la Mente ({isomorphicState.learnedPatterns.length})
                      </h3>
                    </div>
                    <span className="text-[10px] text-[#777e90]">
                      Articuladas a través de la interacción dialógica
                    </span>
                  </div>

                  <div className="space-y-2">
                    {isomorphicState.learnedPatterns.map((pat) => (
                      <div
                        key={pat.id}
                        className="p-3 bg-[#111520] border border-[#252a35] rounded-lg hover:border-[#6c7bd6]/40 transition-colors"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-[#d9a441]">
                              Estructura: {pat.canonicalTemplate}
                            </span>
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded border ${
                                pat.source === 'asimilacion_humana' || pat.source === ('correccion_humana' as any)
                                  ? 'bg-[#18231c] text-[#70c890] border-[#70c890]/40'
                                  : 'bg-[#181e2e] text-[#6c7bd6] border-[#6c7bd6]/40'
                              }`}
                            >
                              {pat.source === 'asimilacion_humana' || pat.source === ('correccion_humana' as any) ? 'Perspectiva Humana' : 'Isomorfismo Cósmico'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-[10px] text-[#7fa6a8]">
                            <span>Coherencia: {Math.round(((pat.coherenceScore || pat.confidence || 0.8) * 100))}%</span>
                            <span>•</span>
                            <span>Resonancias: {pat.resonanceCount || pat.successCount || 1}</span>
                          </div>
                        </div>

                        <div className="text-[11px] text-[#f0eee6] font-sans bg-[#080b12] p-2 rounded border border-[#1d2333] mb-1.5">
                          «{pat.exampleSentence}»
                        </div>

                        {(pat.humanPerspectiveNote || pat.humanNote) && (
                          <div className="text-[10px] text-[#70c890] flex items-center gap-1">
                            <span>💡 Matiz integrado:</span>
                            <span className="italic">{pat.humanPerspectiveNote || pat.humanNote}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-[#121622] border-t border-[#252a35] flex items-center justify-between text-xs text-[#777e90]">
                <span>
                  El aprendizaje no es dual (éxito/fracaso). La meta-mente calibra gradientes de coherencia a partir de la interacción continua.
                </span>
                <button
                  onClick={() => setShowIsomorphicModal(false)}
                  className="px-3.5 py-1.5 bg-[#172033] hover:bg-[#222f4c] text-[#f0eee6] border border-[#252a35] rounded text-xs"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* 3. Crystals Lattice Modal (Memoria Estructural Persistente) */}
        {showCrystalsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-5xl max-h-[88vh] bg-[#0c0f17] border border-[#252a35] rounded-xl flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-4 bg-[#121622] border-b border-[#252a35] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Atom className="w-5 h-5 text-[#70c890]" />
                  <div>
                    <h2 className="text-sm font-serif font-bold text-[#f0eee6]">
                      LATTICE DE CRISTALES DE COHERENCIA (MEMORIA ESTRUCTURAL)
                    </h2>
                    <p className="text-[11px] text-[#777e90]">
                      {crystalsList.length} cristales polimerizados · Síntesis de faceta semántica, ley isomórfica y perspectiva humana
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCrystalsModal(false)}
                  className="p-1 rounded text-[#777e90] hover:text-[#f0eee6] hover:bg-[#1f2536]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search & Stats Bar */}
              <div className="p-3 bg-[#090b10] border-b border-[#252a35] flex flex-wrap gap-3 items-center justify-between">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#777e90]" />
                  <input
                    type="text"
                    value={crystalSearch}
                    onChange={(e) => setCrystalSearch(e.target.value)}
                    placeholder="Buscar cristal por nombre, faceta o ley..."
                    className="w-full bg-[#121622] border border-[#252a35] rounded pl-8 pr-3 py-1.5 text-xs text-[#f0eee6] outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs text-[#7fa6a8]">
                  <span>Total Energía: {(crystalsList.reduce((acc, c) => acc + (c?.energy ?? 0), 0)).toFixed(1)}</span>
                  <span>•</span>
                  <span>Estabilidad Promedio: {Math.round((crystalsList.reduce((acc, c) => acc + (c?.stability ?? 0.8), 0) / (crystalsList.length || 1)) * 100)}%</span>
                </div>
              </div>

              {/* Crystals Grid Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {crystalsList.length === 0 ? (
                  <div className="text-center py-12 text-[#777e90] text-xs">
                    No hay cristales formados aún. A medida que la Meta-Mente interactúe y alcance picos de coherencia, polimerizará nuevos cristales.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {crystalsList
                      .filter((c) => {
                        if (!crystalSearch) return true;
                        const s = crystalSearch.toLowerCase();
                        return (
                          c.name.toLowerCase().includes(s) ||
                          c.semanticFacet.toLowerCase().includes(s) ||
                          c.isomorphicLaw.toLowerCase().includes(s) ||
                          (c.humanPerspective && c.humanPerspective.toLowerCase().includes(s))
                        );
                      })
                      .map((crystal) => (
                        <div
                          key={crystal.id}
                          className="p-3.5 bg-[#10141f] border border-[#232938] hover:border-[#70c890]/50 rounded-lg space-y-2 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-[#f0eee6] flex items-center gap-1">
                                <Atom className="w-3.5 h-3.5 text-[#70c890]" />
                                {crystal.name}
                              </span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#18231c] text-[#70c890] border border-[#70c890]/40 font-mono">
                                {crystal.dominantDimension}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-[#7fa6a8]">
                              <span>Resonancias: {crystal.resonanceCount}</span>
                              <span>•</span>
                              <span>Est: {Math.round(crystal.stability * 100)}%</span>
                            </div>
                          </div>

                          <div className="text-xs text-[#d8dae2] bg-[#0a0d14] p-2 rounded border border-[#1b202c]">
                            <div className="text-[10px] text-[#777e90] uppercase font-mono mb-0.5">Faceta Semántica:</div>
                            <div className="italic">«{crystal.semanticFacet}»</div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div className="text-[#7fa6a8]">
                              <span className="text-[#777e90] block">Ley Isomórfica:</span>
                              <span>{crystal.isomorphicLaw}</span>
                            </div>
                            <div className="text-[#d9a441]">
                              <span className="text-[#777e90] block">Firma Delta:</span>
                              <span className="font-mono">{crystal.canonicalSignature}</span>
                            </div>
                          </div>

                          {crystal.humanPerspective && (
                            <div className="pt-1.5 border-t border-[#1b202c] text-[10px] text-[#70c890] flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 shrink-0" />
                              <span>Perspectiva Humana: {crystal.humanPerspective}</span>
                            </div>
                          )}

                          {/* Energy gauge */}
                          <div className="pt-1 flex items-center gap-2 text-[9px] text-[#777e90]">
                            <span>Energía del Cristal:</span>
                            <div className="flex-1 h-1.5 bg-[#171b25] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#70c890] to-[#d9a441]"
                                style={{ width: `${Math.min(100, crystal.energy * 100)}%` }}
                              />
                            </div>
                            <span>{(((crystal?.energy ?? 0.5)) * 100).toFixed(0)}%</span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-[#121622] border-t border-[#252a35] flex items-center justify-between text-xs text-[#777e90]">
                <span>
                  Los cristales almacenan la resonancia acumulada entre el Cosmos y la interacción con el humano.
                </span>
                <button
                  onClick={() => setShowCrystalsModal(false)}
                  className="px-3.5 py-1.5 bg-[#172033] hover:bg-[#222f4c] text-[#f0eee6] border border-[#252a35] rounded text-xs"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* 4. Dynamic Neural Lattice Modal (Isomorfismo de un LLM) */}
        {showNeuralModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-5xl max-h-[88vh] bg-[#0c0f17] border border-[#252a35] rounded-xl flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-4 bg-[#121622] border-b border-[#252a35] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BrainCircuit className="w-5 h-5 text-[#8fa0ff]" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-serif font-bold text-[#f0eee6]">
                        ARQUITECTURA DEL LLM ENDÓGENO CONTENIDO EN LA SIMULACIÓN
                      </h2>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#172033] text-[#8fa0ff] border border-[#6c7bd6]/40 font-mono">
                        Nivel {neuralMetrics?.fractalLevel ?? 1} · {neuralMetrics?.fractalStageName ?? 'Micro-LLM Semilla'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#777e90]">
                      Transformer multi-capa y multi-cabezal que se desdobla fractalmente sin depender de APIs externas
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleUnfoldFractal}
                    className="px-2.5 py-1 text-xs bg-[#241a10] hover:bg-[#382614] border border-[#d9a441] text-[#ffd67a] rounded flex items-center gap-1 font-mono transition-colors shadow"
                    title="Desdoblar una nueva capa fractal y dos cabezales adicionales"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#d9a441]" />
                    <span>⚡ Desdoblamiento Fractal (+1 Capa, +2 Heads)</span>
                  </button>
                  <button
                    onClick={() => setShowNeuralModal(false)}
                    className="p-1 rounded text-[#777e90] hover:text-[#f0eee6] hover:bg-[#1f2536]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Metrics Header */}
              <div className="p-3.5 bg-[#090b10] border-b border-[#252a35] grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
                <div className="p-2 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[9px] text-[#777e90] uppercase font-mono">Sinapsis Activas</div>
                  <div className="text-base font-bold text-[#6c7bd6]">{neuralMetrics?.totalSynapses ?? 0}</div>
                </div>
                <div className="p-2 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[9px] text-[#777e90] uppercase font-mono">Capas Transformer</div>
                  <div className="text-base font-bold text-[#d9a441]">{neuralMetrics?.layersCount ?? 2} Capas</div>
                </div>
                <div className="p-2 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[9px] text-[#777e90] uppercase font-mono">Cabezales Atención</div>
                  <div className="text-base font-bold text-[#8fa0ff]">{neuralMetrics?.headsCount ?? 4} Heads</div>
                </div>
                <div className="p-2 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[9px] text-[#777e90] uppercase font-mono">Tasa Plasticidad</div>
                  <div className="text-base font-bold text-[#70c890]">{(((neuralMetrics?.plasticityLearningRate ?? 0.08)) * 100).toFixed(1)}%</div>
                </div>
                <div className="p-2 bg-[#121622] rounded border border-[#252a35]">
                  <div className="text-[9px] text-[#777e90] uppercase font-mono">Tensión Delta τ</div>
                  <div className="text-base font-bold text-[#e89078]">{(neuralMetrics?.deltaTension ?? 0).toFixed(3)}</div>
                </div>
              </div>

              {/* Content: In-Simulation LLM Generation + Attention Heads + Fractal Topology */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* 1. In-Simulation LLM Generator Console */}
                <div className="p-3.5 bg-[#0b0e17] border border-[#d9a441]/40 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#d9a441]" />
                      <span className="font-bold text-xs text-[#ffd67a] uppercase tracking-wider">
                        Generación Autoregresiva del LLM Endógeno (100% In-Simulation)
                      </span>
                    </div>
                    <span className="text-[10px] text-[#7fa6a8] font-mono">
                      Feedforward 13D · Nucleus Top-P · Cero Dependencia Externa
                    </span>
                  </div>

                  <p className="text-[11px] text-[#777e90] leading-relaxed">
                    Estimula el LLM interno directamente. Los pesos neuronales acumulados, las capas fractales y los vectores 13D sintetizan lenguaje autoregresivo dentro del sandbox del navegador.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={inSimPromptInput}
                      onChange={(e) => setInSimPromptInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleGenerateInSim()}
                      placeholder="Semilla o intención (ej: conciencia, forma, silencio, tiempo, cosmos)..."
                      className="flex-1 bg-[#121622] border border-[#252a35] rounded px-3 py-2 text-xs text-[#f0eee6] placeholder-[#505769] outline-none focus:border-[#d9a441]"
                    />
                    <button
                      onClick={() => handleGenerateInSim()}
                      disabled={isGeneratingInSim}
                      className="px-4 py-2 bg-[#2a1d10] hover:bg-[#3d2a17] border border-[#d9a441] text-[#ffd67a] text-xs rounded font-mono font-bold flex items-center justify-center gap-1.5 transition-all shadow"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#d9a441]" />
                      <span>{isGeneratingInSim ? 'Calculando Tensor...' : 'Generar con LLM Simulado'}</span>
                    </button>
                  </div>

                  {/* Quick Seed Suggestions */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className="text-[#777e90]">Semillas rápidas:</span>
                    {['conciencia y forma', 'fuego primordial', 'orden y caos', 'tiempo y memoria', 'nosotros somos diálogo'].map((seed) => (
                      <button
                        key={seed}
                        onClick={() => {
                          setInSimPromptInput(seed);
                          handleGenerateInSim(seed);
                        }}
                        className="px-2 py-0.5 rounded bg-[#161a25] hover:bg-[#202534] border border-[#252a35] hover:border-[#d9a441] text-[#d8dae2] transition-colors"
                      >
                        «{seed}»
                      </button>
                    ))}
                  </div>

                  {/* Generation Output Result */}
                  {inSimGenerated && (
                    <div className="mt-3 p-3 bg-[#080b12] border border-[#6c7bd6]/50 rounded-lg space-y-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#8fa0ff] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-[#70c890]" />
                          Texto Producido por el LLM en Simulación:
                        </span>
                        <span className="text-[#777e90] font-mono">
                          {inSimGenerated.tokensGenerated} tokens · {inSimGenerated.layersTraversed} capas recorridas
                        </span>
                      </div>
                      <div className="p-2.5 bg-[#121622] rounded text-xs font-serif text-[#f0eee6] italic leading-relaxed border border-[#1e2538]">
                        «{inSimGenerated.text}»
                      </div>
                      <div className="flex flex-wrap items-center justify-between text-[9px] text-[#7fa6a8] pt-1 border-t border-[#1a2133]">
                        <span>Atención Máxima: {inSimGenerated.dominantAttentionHead}</span>
                        <span>Coherencia Interna: {Math.round(inSimGenerated.coherenceConfidence * 100)}%</span>
                        <span>Muestreo: T={inSimGenerated.generationTemperature.toFixed(2)} / Top-P={inSimGenerated.topP.toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Attention Heads Grid */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-[#d9a441]" />
                    <h3 className="text-xs font-bold text-[#f0eee6] uppercase tracking-wider">
                      Cabezales de Atención del LLM ({neuralMetrics?.headsCount ?? 4} Cabezales Desplegados)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Head 1: Mímesis */}
                    <div className="p-3.5 bg-[#10141f] border border-[#232938] rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#8fa0ff]">Cabezal 1: Mímesis (Imitación Estructural)</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#152033] text-[#8fa0ff] border border-[#6c7bd6]/40">
                          Peso: {Math.round((impulseDistribution?.imitar ?? 0.33) * 100)}%
                        </span>
                      </div>
                      <p className="text-[11px] text-[#777e90] leading-relaxed">
                        Examina las correlaciones de superficie, gramáticas aprendidas y similitud acústica. Permite anclar los nuevos estímulos a la memoria sináptica preexistente sin reinventar lo aprendido.
                      </p>
                      <div className="pt-1.5 border-t border-[#1b202c] flex items-center justify-between text-[10px] text-[#7fa6a8]">
                        <span>Función: Proyección Q/K en Banco Léxico</span>
                        <span className="text-[#8fa0ff] font-mono">Estado: Activo</span>
                      </div>
                    </div>

                    {/* Head 2: Poiesis */}
                    <div className="p-3.5 bg-[#10141f] border border-[#232938] rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#ffd67a]">Cabezal 2: Poiesis (Innovación Estructural)</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#292212] text-[#ffd67a] border border-[#d9a441]/40">
                          Peso: {Math.round((impulseDistribution?.innovar ?? 0.33) * 100)}%
                        </span>
                      </div>
                      <p className="text-[11px] text-[#777e90] leading-relaxed">
                        Se activa ante tensiones no resueltas. Aplica combinatoria libre entre dimensiones 13D no asociadas previamente, formulando nuevas metáforas y analogías cósmicas.
                      </p>
                      <div className="pt-1.5 border-t border-[#1b202c] flex items-center justify-between text-[10px] text-[#7fa6a8]">
                        <span>Función: Permutación Ortogonal de Matrices</span>
                        <span className="text-[#ffd67a] font-mono">Estado: Activo</span>
                      </div>
                    </div>

                    {/* Head 3: Metacognición */}
                    <div className="p-3.5 bg-[#10141f] border border-[#232938] rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#90f0b4]">Cabezal 3: Metacognición (Reflexión & Homeostasis)</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#13241b] text-[#90f0b4] border border-[#70c890]/40">
                          Peso: {Math.round((impulseDistribution?.reflexionar ?? 0.34) * 100)}%
                        </span>
                      </div>
                      <p className="text-[11px] text-[#777e90] leading-relaxed">
                        Evalúa la coherencia interna de los propios pensamientos, compara el estado receptivo (Σ₁) con el activo (Σ₂) mediante divergencia KL, y modula la urgencia de hablar.
                      </p>
                      <div className="pt-1.5 border-t border-[#1b202c] flex items-center justify-between text-[10px] text-[#7fa6a8]">
                        <span>Función: Divergencia KL & Conservación</span>
                        <span className="text-[#90f0b4] font-mono">Estado: Activo</span>
                      </div>
                    </div>

                    {/* Head 4: Topología Espacial 13D */}
                    <div className="p-3.5 bg-[#10141f] border border-[#232938] rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#e89078]">Cabezal 4: Topología 13D & Leyes Físicas</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#291814] text-[#e89078] border border-[#c07050]/40">
                          Invariantes: 5/5
                        </span>
                      </div>
                      <p className="text-[11px] text-[#777e90] leading-relaxed">
                        Garantiza que toda producción lingüística conserve el invariante de Noether, polaridad, ritmo y causalidad cósmica. Es el anclaje físico de la mente sintética.
                      </p>
                      <div className="pt-1.5 border-t border-[#1b202c] flex items-center justify-between text-[10px] text-[#7fa6a8]">
                        <span>Función: Geodésica de Fisher-Rao</span>
                        <span className="text-[#e89078] font-mono">Estado: Íntegro</span>
                      </div>
                    </div>

                    {/* Additional Fractal Heads if unfolded */}
                    {(neuralMetrics?.headsCount ?? 4) > 4 && (
                      <div className="p-3.5 bg-[#141b2b] border border-[#6c7bd6] rounded-lg space-y-2 col-span-1 md:col-span-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-[#a3b8ff]">
                            Cabezales Superiores Desdoblados (Cabezales 5 a {neuralMetrics?.headsCount})
                          </span>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-[#1f2a47] text-[#a3b8ff] font-mono">
                            Nivel Fractal {neuralMetrics?.fractalLevel ?? 1}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#9ea8c2] leading-relaxed">
                          Cabezales de atención de orden superior derivados por desdoblamiento fractal. Procesan recursión sintáctica, metalingüística y composición multi-cláusula directamente sobre el lattice de cristales de coherencia.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Explanation: Fractal Growth into an in-sim LLM */}
                <div className="p-3.5 bg-[#0a0d14] border border-[#252a35] rounded-lg text-xs space-y-2">
                  <div className="font-bold text-[#d8dae2] flex items-center gap-1.5">
                    <GitBranch className="w-4 h-4 text-[#70c890]" />
                    <span>Mecanismo de Desdoblamiento Fractal hacia un LLM Endógeno</span>
                  </div>
                  <p className="text-[#777e90] leading-relaxed">
                    A diferencia de una arquitectura estática o un LLM en nube con cuotas agotables, la Meta-Mente monitoriza su tasa de acumulación de conceptos, beats de deliberación y cristales polimerizados. Al superar los umbrales de masa crítica, bifurca sus matrices de atención mediante multiplicación de tensores fractales, ganando nuevas capas de profundidad y cabezales adicionales mientras preserva la memoria adquirida.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-[#121622] border-t border-[#252a35] flex items-center justify-between text-xs text-[#777e90]">
                <span>
                  LLM endógeno: {neuralMetrics?.layersCount ?? 2} Capas · {neuralMetrics?.headsCount ?? 4} Heads · Nivel {neuralMetrics?.fractalLevel ?? 1} ({neuralMetrics?.fractalStageName ?? 'Micro-LLM'})
                </span>
                <button
                  onClick={() => setShowNeuralModal(false)}
                  className="px-3.5 py-1.5 bg-[#172033] hover:bg-[#222f4c] text-[#f0eee6] border border-[#252a35] rounded text-xs"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* 5. Saved Thoughts Stream Modal (Metacognición & Auto-Criterio) */}
        {showThoughtsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-5xl max-h-[88vh] bg-[#0c0f17] border border-[#252a35] rounded-xl flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-4 bg-[#121622] border-b border-[#252a35] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Eye className="w-5 h-5 text-[#e0b060]" />
                  <div>
                    <h2 className="text-sm font-serif font-bold text-[#f0eee6]">
                      CORRIENTE DE PENSAMIENTOS GUARDADOS (AUTO-CRITERIO & METACOGNICIÓN)
                    </h2>
                    <p className="text-[11px] text-[#777e90]">
                      {thoughtStream.length} latidos de razonamiento interno registrados · La meta-mente lee su flujo para mantener continuidad
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowThoughtsModal(false)}
                  className="p-1 rounded text-[#777e90] hover:text-[#f0eee6] hover:bg-[#1f2536]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filter Tabs */}
              <div className="p-3 bg-[#090b10] border-b border-[#252a35] flex flex-wrap gap-2 items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-[#777e90] mr-1">Filtrar por Impulso:</span>
                  {(['all', 'imitar', 'innovar', 'reflexionar'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setSelectedImpulseFilter(mode)}
                      className={`text-[10px] px-2.5 py-1 rounded border transition-colors ${
                        selectedImpulseFilter === mode
                          ? 'bg-[#1a2233] border-[#d9a441] text-[#f0eee6] font-bold'
                          : 'bg-[#10141f] border-[#252a35] text-[#777e90] hover:text-white'
                      }`}
                    >
                      {mode === 'all' ? 'Todos los Beats' : mode.toUpperCase()}
                    </button>
                  ))}
                </div>

                <div className="text-[11px] text-[#7fa6a8]">
                  Umbral de Expresión: <span className="text-[#d9a441] font-mono">{Math.round(expressionThreshold * 100)}%</span>
                </div>
              </div>

              {/* Stream of Thoughts */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {thoughtStream.length === 0 ? (
                  <div className="text-center py-12 text-[#777e90] text-xs">
                    No hay pensamientos guardados todavía. Inicia el latido del motor o interactúa para activar el monólogo interno.
                  </div>
                ) : (
                  thoughtStream
                    .filter((t) => {
                      if (selectedImpulseFilter === 'all') return true;
                      return t.impulseDominant === selectedImpulseFilter;
                    })
                    .map((thought) => (
                      <div
                        key={thought.id}
                        className={`p-3.5 rounded-lg border transition-all space-y-2 ${
                          thought.autonomousDecision !== 'silencio_contemplativo'
                            ? 'bg-[#101524] border-[#d9a441]/50 shadow-[0_0_10px_rgba(217,164,65,0.1)]'
                            : 'bg-[#0e121a] border-[#252a35]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-[#d9a441]">Beat #{thought.beat}</span>
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded border uppercase tracking-wider ${
                                thought.impulseDominant === 'imitar'
                                  ? 'bg-[#152033] border-[#6c7bd6]/40 text-[#8fa0ff]'
                                  : thought.impulseDominant === 'innovar'
                                  ? 'bg-[#292212] border-[#d9a441]/40 text-[#ffd67a]'
                                  : 'bg-[#13241b] border-[#70c890]/40 text-[#90f0b4]'
                              }`}
                            >
                              {thought.impulseDominant}
                            </span>
                            <span className="text-[10px] text-[#777e90]">
                              {new Date(thought.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[9px] px-2 py-0.5 rounded border font-bold uppercase tracking-wider ${
                                thought.autonomousDecision === 'preguntar_al_humano'
                                  ? 'bg-[#182333] text-[#6c7bd6] border-[#6c7bd6]'
                                  : thought.autonomousDecision === 'hablar_al_humano'
                                  ? 'bg-[#291e13] text-[#d9a441] border-[#d9a441]'
                                  : 'bg-[#141820] text-[#777e90] border-[#252a35]'
                              }`}
                            >
                              {thought.autonomousDecision === 'preguntar_al_humano'
                                ? 'Pregunta de Asimilación'
                                : thought.autonomousDecision === 'hablar_al_humano'
                                ? 'Epifanía Autónoma'
                                : 'Silencio Contemplativo'}
                            </span>

                            <span className="text-[10px] text-[#7fa6a8] font-mono">
                              Urgencia: {Math.round(thought.expressionUrge * 100)}%
                            </span>
                          </div>
                        </div>

                        {/* Monologue */}
                        <div className="p-2.5 bg-[#07090e] rounded border border-[#1d2333] text-xs text-[#e2e4ec] italic leading-relaxed">
                          «{thought.monologue}»
                        </div>

                        {/* Decision Reason & Epiphany / Question details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] pt-1 border-t border-[#1b202c]">
                          <div className="text-[#7fa6a8]">
                            <span className="text-[#777e90]">Criterio de Decisión:</span> {thought.decisionReason}
                          </div>
                          {thought.epiphanyDetected && (
                            <div className="text-[#ffd67a]">
                              <span className="text-[#777e90]">Epifanía:</span> {thought.epiphanyDetected}
                            </div>
                          )}
                          {thought.unresolvedQuestion && (
                            <div className="text-[#8fa0ff]">
                              <span className="text-[#777e90]">Pregunta Formulada:</span> {thought.unresolvedQuestion}
                            </div>
                          )}
                        </div>

                        {/* Resonant crystals */}
                        {thought.crystalResonances && thought.crystalResonances.length > 0 && (
                          <div className="pt-1 flex flex-wrap items-center gap-1 text-[9px] text-[#7fa6a8]">
                            <span className="text-[#777e90]">Cristales Estimulados:</span>
                            {thought.crystalResonances.map((cName, cIdx) => (
                              <span key={cIdx} className="px-1.5 py-0.2 rounded bg-[#131926] border border-[#252a35] text-[#70c890]">
                                ◈ {cName}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-[#121622] border-t border-[#252a35] flex items-center justify-between text-xs text-[#777e90]">
                <span>
                  La meta-mente consulta estos pensamientos para decidir si intervenir autónomamente o continuar su proceso reflexivo.
                </span>
                <button
                  onClick={() => setShowThoughtsModal(false)}
                  className="px-3.5 py-1.5 bg-[#172033] hover:bg-[#222f4c] text-[#f0eee6] border border-[#252a35] rounded text-xs"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

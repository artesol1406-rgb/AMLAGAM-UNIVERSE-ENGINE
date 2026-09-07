/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence, useDragControls } from 'motion/react';
import { AmalgamEngine, Entity } from './engine/AmalgamEngine';
import { NarrativeBlock, generateNarrative, initializeWorld } from './services/geminiService';
import { MetaMindChat } from './components/MetaMindChat';
import { jsPDF } from 'jspdf';
import { Sparkles, History, Map as MapIcon, RotateCcw, Loader2, Send, Package, User, MapPin, Save, Download, HelpCircle, Music, ChevronDown, ChevronUp, ScrollText, Languages, UserCircle, GripHorizontal, Minimize2, Maximize2, X, Cpu } from 'lucide-react';

type GameState = 'intro' | 'setup' | 'loading' | 'playing' | 'ending';
type Message = { 
  role: 'assistant' | 'user'; 
  content: string; 
  structured?: NarrativeBlock[];
};
type TabType = 'history' | 'map' | 'inventory' | 'help' | 'quests';
type Language = 'es' | 'en' | 'de' | 'fr';

const TRANSLATIONS = {
  es: {
    sync: "Sincronizando realidades...",
    inputPlaceholder: "Escribe tu voluntad...",
    quests: "Misiones",
    inventory: "Reliquias",
    map: "Mundo Abierto",
    history: "Cristal Kármico",
    help: "Guía",
    activeQuests: "Misiones Activas",
    completedQuests: "Misiones Completadas",
    noQuests: "No hay misiones activas.",
    assignedBy: "Asignada por",
    tune: "Sintonizar Frecuencia",
    save: "Guardar",
    load: "Cargar",
    reset: "Reiniciar",
    setupTitle: "Inicia tu Viaje",
    setupBirth: "Fecha de Nacimiento",
    setupSeed: "Semilla Primaria",
    setupComplementary: "Semillas Complementarias",
    setupName: "Nombre del Viajero",
    setupButton: "Despertar",
    backToBottom: "Regresar al Presente",
    downloadPDF: "Descargar Crónica (PDF)",
    historyTitle: "Archivo de Realidades",
    playlistPlaceholder: "Pegar enlace de playlist...",
    worldEvents: "Alteraciones Locales",
  },
  en: {
    sync: "Synchronizing realities...",
    inputPlaceholder: "Write your will...",
    quests: "Quests",
    inventory: "Relics",
    map: "Open World",
    history: "Karmic Crystal",
    help: "Guide",
    activeQuests: "Active Quests",
    completedQuests: "Completed Quests",
    noQuests: "No active quests.",
    assignedBy: "Assigned by",
    tune: "Tune Frequency",
    save: "Save",
    load: "Load",
    reset: "Reset",
    setupTitle: "Begin Your Journey",
    setupBirth: "Date of Birth",
    setupSeed: "Primary Seed",
    setupComplementary: "Complementary Seeds",
    setupName: "Traveler Name",
    setupButton: "Awaken",
    backToBottom: "Back to Present",
    downloadPDF: "Download Chronicle (PDF)",
    historyTitle: "Reality Archive",
    playlistPlaceholder: "Paste playlist link...",
    worldEvents: "Environmental Alerts",
  },
  de: {
    sync: "Realitäten synchronisieren...",
    inputPlaceholder: "Schreibe deinen Willen...",
    quests: "Quests",
    inventory: "Relikte",
    map: "Offene Welt",
    history: "Karmischer Kristall",
    help: "Leitfaden",
    activeQuests: "Aktive Quests",
    completedQuests: "Abgeschlossene Quests",
    noQuests: "Keine aktiven Quests.",
    assignedBy: "Zugewiesen von",
    tune: "Frequenz abstimmen",
    save: "Speichern",
    load: "Laden",
    reset: "Zurücksetzen",
    setupTitle: "Beginne deine Reise",
    setupBirth: "Geburtsdatum",
    setupSeed: "Primärer Samen",
    setupComplementary: "Komplementäre Samen",
    setupName: "Reisendenname",
    setupButton: "Erwachen",
    backToBottom: "Zurück zur Gegenwart",
    downloadPDF: "Chronik herunterladen (PDF)",
    historyTitle: "Realitätsarchiv",
    playlistPlaceholder: "Playlist-Link einfügen...",
    worldEvents: "Umweltereignisse",
  },
  fr: {
    sync: "Synchronisation des réalités...",
    inputPlaceholder: "Écrivez votre voluntad...",
    quests: "Quêtes",
    inventory: "Reliques",
    map: "Monde Ouvert",
    history: "Cristal Karmique",
    help: "Guide",
    activeQuests: "Quêtes Actives",
    completedQuests: "Quêtes Complétées",
    noQuests: "Pas de quêtes actives.",
    assignedBy: "Assigné par",
    tune: "Accorder la Fréquence",
    save: "Sauvegarder",
    load: "Charger",
    reset: "Réinitialiser",
    setupTitle: "Commencez Votre Voyage",
    setupBirth: "Date de Naissance",
    setupSeed: "Graine Primaire",
    setupComplementary: "Graines Complémentaires",
    setupName: "Nom du Voyageur",
    setupButton: "S'éveiller",
    backToBottom: "Retour au Présent",
    downloadPDF: "Télécharger la Chronique (PDF)",
    historyTitle: "Archives de la Réalité",
    playlistPlaceholder: "Coller le lien de la playlist...",
    worldEvents: "Alertes Environnementales",
  }
};

const CinematicIntro = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div 
      className="fixed inset-0 bg-[#050505] z-50 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2 }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* DNA Fractals */}
        <div className="absolute inset-0 flex items-center justify-center">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#00FFCC] rounded-full blur-[1px]"
              initial={{ 
                x: i % 2 === 0 ? -400 : 400, 
                y: -300 + i * 30,
                opacity: 0,
                scale: 0.5
              }}
              animate={{ 
                x: 0, 
                y: 0,
                opacity: [0, 1, 0],
                scale: [0.5, 2, 0.5],
              }}
              transition={{ 
                duration: 4, 
                delay: i * 0.1,
                ease: "easeInOut",
              }}
            />
          ))}
          
          <motion.div
            className="absolute"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 2 }}
          >
            <div className="relative">
              {/* Fractal A Logo */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5, duration: 1 }}
                className="text-[120px] font-mystical text-white font-bold tracking-tighter relative z-10"
                style={{ textShadow: '0 0 40px rgba(0, 255, 204, 0.5)' }}
              >
                A
                <motion.div 
                  className="absolute inset-0 text-[#00FFCC] opacity-30 blur-sm translate-x-1"
                  animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >A</motion.div>
                <motion.div 
                  className="absolute inset-0 text-white opacity-20 blur-lg -translate-x-1"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >A</motion.div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4, duration: 1 }}
                className="text-center mt-4"
              >
                <span className="text-xs tracking-[1em] text-[#00FFCC] font-bold uppercase">AMALGAM</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Auto proceed after intro */}
      <motion.div
        onAnimationComplete={() => setTimeout(onComplete, 6000)}
        className="hidden"
      />
      
      {/* Skip button focusable but hidden until needed if long */}
      <button 
        onClick={onComplete}
        className="fixed bottom-10 right-10 text-[10px] uppercase tracking-widest text-[#555] hover:text-[#00FFCC] transition-colors"
      >
        Saltar intro
      </button>
    </motion.div>
  );
};

export default function App() {
  const [appMode, setAppMode] = useState<'story' | 'meta_mind'>('story');
  const [gameState, setGameState] = useState<GameState>('intro');
  const [playerName, setPlayerName] = useState('');
  const [birthDate, setBirthDate] = useState('1987-06-14');
  const [seed, setSeed] = useState('Pose (Serie TV)');
  const [complementarySeeds, setComplementarySeeds] = useState('80s Ballroom Culture, Neon Aesthetics');
  const [engine, setEngine] = useState<AmalgamEngine | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('history');
  const [musicQuery, setMusicQuery] = useState('');
  const [customPlaylist, setCustomPlaylist] = useState('');
  const [showMusic, setShowMusic] = useState(false);
  const [isMusicMinimized, setIsMusicMinimized] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [language, setLanguage] = useState<Language>('es');

  const t = TRANSLATIONS[language];

  const scrollRef = useRef<HTMLDivElement>(null);
  const musicDragControls = useDragControls();

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
      setShowScrollButton(!isAtBottom);
    }
  };

  const scrollUp = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: -300, behavior: 'smooth' });
    }
  };

  const scrollDown = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: 300, behavior: 'smooth' });
    }
  };

  const saveGame = () => {
    if (!engine) return;
    const saveData = {
      engineState: engine.getState(),
      messages,
      gameState,
      seed,
      birthDate,
      playerName,
      complementarySeeds
    };
    localStorage.setItem('amalgam_save', JSON.stringify(saveData));
    alert('Realidad guardada en el Cristal Kármico.');
  };

  const loadGame = () => {
    const saved = localStorage.getItem('amalgam_save');
    if (!saved) {
      alert('No hay realidades guardadas.');
      return;
    }
    try {
      const data = JSON.parse(saved);
      setBirthDate(data.birthDate);
      setSeed(data.seed);
      setPlayerName(data.playerName || 'Anónimo');
      setComplementarySeeds(data.complementarySeeds || '');
      setMessages(data.messages);
      setGameState(data.gameState);
      
      const newEngine = new AmalgamEngine(
        data.birthDate, 
        data.seed, 
        data.playerName || 'Anónimo', 
        data.complementarySeeds || '', 
        {
          locations: data.engineState.worldMap.locations,
          npcs: data.engineState.npcs,
          items: [] // Items are part of engine state
        }
      );
      // Manually restore full state
      Object.assign((newEngine as any).state, data.engineState);
      setEngine(newEngine);
    } catch (e) {
      console.error("Error loading game:", e);
      alert('Error al restaurar la realidad.');
    }
  };

  const MusicPlayer = () => {
    if (!showMusic) return null;
    
    let embedUrl = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(musicQuery + " no copyright")}&autoplay=1`;
    
    if (customPlaylist) {
      const trimmed = customPlaylist.trim();
      if (trimmed.includes('list=')) {
        const listMatch = trimmed.match(/list=([a-zA-Z0-9_-]+)/);
        if (listMatch && listMatch[1]) {
          embedUrl = `https://www.youtube.com/embed/videoseries?list=${listMatch[1]}&autoplay=1`;
        }
      } else if (trimmed.includes('v=')) {
        const vMatch = trimmed.match(/v=([a-zA-Z0-9_-]+)/);
        if (vMatch && vMatch[1]) {
          embedUrl = `https://www.youtube.com/embed/${vMatch[1]}?autoplay=1`;
        }
      } else if (trimmed.includes('youtu.be/')) {
        const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
        if (shortMatch && shortMatch[1]) {
          embedUrl = `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1`;
        }
      }
    }

    return (
      <motion.div 
        drag
        dragControls={musicDragControls}
        dragListener={false}
        dragMomentum={false}
        dragElastic={0.05}
        className="fixed top-24 right-6 w-72 md:w-80 bg-[#0a0a0a]/95 border border-[#222] hover:border-[#00FFCC]/40 rounded-xl overflow-hidden z-40 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md select-none transition-colors"
      >
        <div 
          onPointerDown={(e) => musicDragControls.start(e)}
          className="p-3 border-b border-[#222] flex justify-between items-center bg-[#111] cursor-grab active:cursor-grabbing touch-none"
        >
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#00FFCC] flex items-center gap-2">
            <GripHorizontal className="w-4 h-4 text-[#555] hover:text-[#00FFCC] transition-colors" />
            <Music className="w-3.5 h-3.5" /> Frecuencia
          </span>
          <div className="flex items-center gap-1.5" onPointerDown={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsMusicMinimized(!isMusicMinimized)} 
              className="p-1 text-[#666] hover:text-white transition-colors rounded"
              title={isMusicMinimized ? "Expandir" : "Minimizar"}
            >
              {isMusicMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            </button>
            <button 
              onClick={() => setShowMusic(false)} 
              className="p-1 text-[#666] hover:text-red-400 transition-colors rounded"
              title="Cerrar"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className={isMusicMinimized ? 'hidden' : 'block'}>
          <div className="p-2 border-b border-[#222] bg-[#050505]">
            <input 
              type="text" 
              placeholder={t.playlistPlaceholder || "Pegar enlace de playlist..."}
              value={customPlaylist}
              onChange={(e) => setCustomPlaylist(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-[#222] text-[10px] p-2 outline-none focus:border-[#00FFCC] transition-colors rounded text-white placeholder:text-[#555]"
            />
          </div>
          <div className="aspect-video w-full bg-black relative">
            <iframe
              key={embedUrl}
              width="100%"
              height="100%"
              src={embedUrl}
              title="YouTube music player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </motion.div>
    );
  };

  const startSimulation = async () => {
    setGameState('loading');
    
    try {
      // Procedural World Generation
      const tempEngine = new AmalgamEngine(birthDate, seed, playerName, complementarySeeds);
      const worldData = await initializeWorld(seed, complementarySeeds, tempEngine.getPersonality(), language);
      const newEngine = new AmalgamEngine(birthDate, seed, playerName, complementarySeeds, worldData);
      setEngine(newEngine);

      const initialLocation = worldData.locations[0] || { id: 'loc_1', name: 'El Umbral', description: 'Origen del viaje', type: 'location' as const };

      const initialResponse = await generateNarrative({
        seed,
        complementarySeeds,
        playerName,
        arcano: newEngine.getState().arcano,
        stage: newEngine.getStage(),
        coherence: newEngine.getCoherence(),
        mode: newEngine.getMode(),
        personality: newEngine.getPersonality(),
        history: [],
        currentLocation: initialLocation,
        availableLocations: worldData.locations,
        inventory: [],
        activeEvents: [],
        language,
      });

      const initialContent = initialResponse.narrative || 
        initialResponse.structuredNarrative?.map(b => b.content).filter(Boolean).join('\n\n') || 
        "El viaje comienza...";

      setMessages([{ 
        role: 'assistant', 
        content: initialContent,
        structured: initialResponse.structuredNarrative 
      }]);
      setMusicQuery(initialResponse.musicQuery || "ambient dark mystical music");
      setGameState('playing');
    } catch (err) {
      console.error("Error starting simulation:", err);
      setGameState('playing');
    }
  };

  const handleAction = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!engine || isGenerating || !inputValue.trim()) return;

    const playerAction = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: playerAction }]);
    setIsGenerating(true);

    try {
      const state = engine.getState();
      const currentLocation = state.worldMap.locations.find(l => l.id === state.worldMap.currentLocationId)
        || state.worldMap.locations[0]
        || { id: 'loc_0', name: 'El Vórtice', description: 'Un nexo de posibilidades', type: 'location' as const };
      const availableLocations = state.worldMap.locations;

      const response = await generateNarrative({
        seed,
        complementarySeeds,
        playerName,
        arcano: state.arcano,
        stage: engine.getStage(),
        coherence: engine.getCoherence(),
        mode: engine.getMode(),
        personality: engine.getPersonality(),
        history: messages,
        playerAction,
        currentLocation,
        availableLocations,
        inventory: state.inventory.map(i => i.name),
        activeEvents: state.activeEvents,
        language,
      });

      if (response.triggeredEvent) {
        engine.addWorldEvent(response.triggeredEvent);
      }

      if (response.puzzleSolved) {
        // Solving a puzzle has a major impact on personality/coherence
        engine.update(response.force * 2); 
      } else {
        engine.update(response.force);
      }
      
      if (response.foundItem) {
        engine.addToInventory(response.foundItem);
      }

      if (response.newLocationId) {
        engine.moveTo(response.newLocationId);
      }

      if (response.newQuest) {
        engine.addQuest(response.newQuest);
      }

      if (response.completedQuestId) {
        engine.completeQuest(response.completedQuestId);
      }

      const content = response.narrative || 
        response.structuredNarrative?.map(b => b.content).filter(Boolean).join('\n\n') || 
        "El velo de la realidad permanece inmutable.";

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content,
        structured: response.structuredNarrative 
      }]);
      if (response.musicQuery) {
        setMusicQuery(response.musicQuery);
      }
    } catch (err) {
      console.error("Error executing action:", err);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Una perturbación en el flujo temporal distorsiona la escena por un instante. Tu voluntad estabiliza la realidad.",
        structured: [{
          type: 'narration',
          content: "Una perturbación en el flujo temporal distorsiona la escena por un instante. Tu voluntad estabiliza la realidad."
        }]
      }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setEngine(null);
    setMessages([]);
    setInputValue('');
  };

  const downloadAsPDF = () => {
    if (!engine) return;
    const doc = new jsPDF();
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;

    doc.setFontSize(22);
    doc.text(`AMALGAM V9: ${playerName}`, margin, y);
    y += 10;
    doc.setFontSize(10);
    doc.text(`${t.setupSeed}: ${seed} | ${t.setupComplementary}: ${complementarySeeds}`, margin, y);
    y += 15;

    messages.forEach((msg) => {
      doc.setFontSize(10);
      doc.setTextColor(msg.role === 'assistant' ? 100 : 0);
      const prefix = msg.role === 'assistant' ? 'ENGINE: ' : `${playerName.toUpperCase()}: `;
      const text = prefix + msg.content;
      const splitText = doc.splitTextToSize(text, pageWidth - margin * 2);
      
      if (y + (splitText.length * 7) > 280) {
        doc.addPage();
        y = 20;
      }
      
      doc.text(splitText, margin, y);
      y += (splitText.length * 7) + 5;
    });

    doc.save(`Amalgam_History_${playerName}.pdf`);
  };

  if (appMode === 'meta_mind') {
    return (
      <div className="h-screen h-[100dvh] bg-[#050609] text-[#d8dae2] overflow-y-auto custom-scrollbar flex flex-col">
        <MetaMindChat onBackToStory={() => setAppMode('story')} />
      </div>
    );
  }

  return (
    <div className="h-screen h-[100dvh] bg-[#050505] text-[#E0E0E0] font-sans selection:bg-[#00FFCC] selection:text-[#050505] flex flex-col overflow-hidden">
      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <CinematicIntro onComplete={() => setGameState('setup')} />
        )}

        {gameState === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center flex-1 p-6 max-w-xl mx-auto w-full overflow-y-auto custom-scrollbar"
          >
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold tracking-[0.2em] mb-2 text-white">AMALGAM V9</h1>
              <div className="flex flex-col items-center gap-4">
                <p className="text-[#00FFCC] text-xs tracking-[0.4em] uppercase opacity-60">{t.setupTitle}</p>
                <div className="flex gap-2">
                  {(['es', 'en', 'de', 'fr'] as Language[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`text-[10px] uppercase font-bold px-2 py-1 border ${language === lang ? 'border-[#00FFCC] text-[#00FFCC]' : 'border-[#222] text-[#555]'} transition-colors`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="w-full space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#888] flex items-center gap-2">
                  <UserCircle className="w-3 h-3" /> {t.setupName}
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Tu nombre en esta realidad..."
                  className="w-full bg-[#0a0a0a] border border-[#222] p-3 focus:border-[#00FFCC] outline-none transition-colors text-base"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#888]">{t.setupBirth}</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#222] p-3 focus:border-[#00FFCC] outline-none transition-colors text-base"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#888]">{t.setupSeed}</label>
                <input
                  type="text"
                  value={seed}
                  onChange={(e) => setSeed(e.target.value)}
                  placeholder="Ej: Pose, Harry Potter, Cyberpunk..."
                  className="w-full bg-[#0a0a0a] border border-[#222] p-3 focus:border-[#00FFCC] outline-none transition-colors text-base font-bold text-[#00FFCC]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#888] italic">{t.setupComplementary}</label>
                <textarea
                  value={complementarySeeds}
                  onChange={(e) => setComplementarySeeds(e.target.value)}
                  placeholder="Tonos, temas o sub-universos extras..."
                  rows={2}
                  className="w-full bg-[#0a0a0a] border border-[#222] p-3 focus:border-[#00FFCC] outline-none transition-colors text-sm italic"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <button
                  onClick={startSimulation}
                  disabled={!playerName || !seed}
                  className="bg-transparent border border-[#00FFCC] text-[#00FFCC] p-4 hover:bg-[#00FFCC11] disabled:opacity-30 disabled:border-[#333] transition-all uppercase tracking-[0.2em] text-sm font-bold"
                >
                  {t.setupButton}
                </button>
                <button
                  onClick={loadGame}
                  className="bg-transparent border border-[#333] text-[#888] p-4 hover:border-[#00FFCC] hover:text-[#00FFCC] transition-all uppercase tracking-[0.2em] text-sm font-bold"
                >
                  {t.load}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-[#1a1a1a]">
                <button
                  onClick={() => setAppMode('meta_mind')}
                  className="w-full py-3.5 px-4 bg-[#0b0e17] hover:bg-[#121826] border border-[#d9a441]/70 text-[#d9a441] rounded flex items-center justify-center gap-2 text-xs font-mono tracking-wider transition-all shadow-md group"
                >
                  <Cpu className="w-4 h-4 text-[#d9a441] group-hover:rotate-12 transition-transform" />
                  <span>MODALIDAD META-IA FRACTAL · KERNEL DELTA (SIN LLM)</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {gameState === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center flex-1"
          >
            <Loader2 className="w-12 h-12 text-[#00FFCC] animate-spin mb-4" />
            <p className="text-[#00FFCC] text-xs tracking-[0.4em] uppercase animate-pulse">Extrayendo Esencia del Universo...</p>
          </motion.div>
        )}

        {gameState === 'playing' && engine && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full max-w-4xl mx-auto w-full relative overflow-hidden"
          >
            {/* Header */}
            <header className="flex-none flex justify-between items-center p-6 border-b border-[#111] bg-[#050505]/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#00FFCC] opacity-60">{t.map}</span>
                  <span className="text-sm font-bold tracking-widest">
                    {engine.getState().worldMap.locations.find(l => l.id === engine.getState().worldMap.currentLocationId)?.name}
                  </span>
                </div>
                <div className="flex gap-1 ml-4">
                  {(['es', 'en', 'de', 'fr'] as Language[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`text-[9px] uppercase font-bold px-1.5 py-0.5 border ${language === lang ? 'border-[#00FFCC] text-[#00FFCC]' : 'border-[#222] text-[#444]'} transition-colors`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Coherence Bar (Tension) */}
              <div className="hidden md:flex flex-col items-center gap-1 flex-1 max-w-[200px] mx-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#555]">Armonía</span>
                <div className="w-full h-1 bg-[#111] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${engine.getCoherence() * 100}%` }}
                    className="h-full bg-[#00FFCC]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setAppMode('meta_mind')}
                  className="px-2.5 py-1 text-[10px] font-mono border border-[#d9a441]/60 text-[#d9a441] hover:bg-[#d9a441]/10 rounded flex items-center gap-1.5 transition-colors"
                  title="Abrir Meta-IA Fractal (Kernel Delta)"
                >
                  <Cpu className="w-3 h-3 text-[#d9a441]" />
                  <span className="hidden sm:inline">Meta-IA Fractal</span>
                </button>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#00FFCC] opacity-60">Sino</span>
                  <span className="text-sm font-bold tracking-widest">{engine.getState().arcano}</span>
                </div>
              </div>
            </header>

            {/* Active World Events HUD */}
            <div className="absolute top-24 left-6 flex flex-col gap-3 z-30 pointer-events-none max-w-[200px]">
              {engine.getState().activeEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -100, opacity: 0 }}
                  className={`p-3 border rounded-lg bg-black/80 backdrop-blur-sm pointer-events-auto border-l-4 ${
                    event.level === 'critical' ? 'border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.3)]' :
                    event.level === 'high' ? 'border-orange-500' :
                    event.level === 'medium' ? 'border-yellow-400' :
                    'border-[#00FFCC]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[8px] uppercase font-bold px-1 rounded ${
                      event.level === 'critical' ? 'bg-red-600 text-white' : 'bg-[#111] text-[#00FFCC]'
                    }`}>
                      {event.type}
                    </span>
                    <span className="text-[8px] text-[#555] font-mono">T-{event.duration}</span>
                  </div>
                  <h4 className="text-[10px] font-bold text-white uppercase tracking-wider mb-0.5 line-clamp-1">{event.title}</h4>
                  <p className="text-[9px] text-[#888] leading-tight line-clamp-2">{event.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Manual Scroll Buttons */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-30 pointer-events-none">
              <button 
                onClick={scrollUp}
                className="p-2 bg-black/50 border border-[#222] text-[#00FFCC] rounded-full hover:bg-black/80 hover:border-[#00FFCC] transition-all pointer-events-auto"
                title="Subir"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              <button 
                onClick={scrollDown}
                className="p-2 bg-black/50 border border-[#222] text-[#00FFCC] rounded-full hover:bg-black/80 hover:border-[#00FFCC] transition-all pointer-events-auto"
                title="Bajar"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div 
              className="flex-1 overflow-y-auto p-6 space-y-12 custom-scrollbar pb-40 scroll-smooth touch-pan-y" 
              ref={scrollRef}
              onScroll={handleScroll}
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`flex ${msg.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[85%] ${msg.role === 'assistant' ? 'text-left' : 'text-right'}`}>
                    {msg.role === 'assistant' ? (
                      <div className="space-y-6">
                        {msg.structured ? (
                          msg.structured.map((block, bi) => (
                            <div key={bi} className="space-y-2">
                              {block.type === 'dialogue' && block.characterName && (
                                <span className="text-[10px] uppercase tracking-[0.5em] text-[#00FFCC] font-black block mb-1 opacity-80">
                                  {block.characterName}
                                </span>
                              )}
                              <p className={`text-xl md:text-2xl leading-relaxed ${
                                block.type === 'narration' 
                                  ? 'font-serif text-[#aaa] italic font-medium' 
                                  : `${
                                      block.expression === 'mystical' ? 'font-mystical text-purple-200 tracking-widest drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]' :
                                      block.expression === 'shadowy' ? 'font-shadowy text-gray-400 tracking-tight opacity-90' :
                                      block.expression === 'angry' ? 'font-angry text-red-600 tracking-tighter uppercase text-3xl md:text-4xl drop-shadow-[0_0_12px_rgba(220,38,38,0.4)]' :
                                      block.expression === 'ecstatic' ? 'font-dialogue text-yellow-200 font-extrabold drop-shadow-[0_0_15px_rgba(253,224,71,0.6)]' :
                                      block.expression === 'melancholic' ? 'font-melancholic text-blue-200/80 italic tracking-wide' :
                                      block.expression === 'calm' ? 'font-dialogue text-teal-50 font-medium opacity-95' :
                                      'font-dialogue text-white font-medium'
                                    }`
                              }`}>
                                {block.content}
                              </p>
                            </div>
                          ))
                        ) : (
                          <p className="text-xl md:text-2xl font-light leading-relaxed text-white font-serif italic">
                            {msg.content}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="inline-block bg-[#111] border border-[#222] px-6 py-3 rounded-2xl">
                        <p className="text-sm uppercase tracking-widest text-[#00FFCC] font-mono">
                          {msg.content}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-3 text-[#00FFCC] animate-pulse">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-[0.3em]">{t.sync}</span>
                  </div>
                </motion.div>
              )}
            </div>

            <AnimatePresence>
              {showScrollButton && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  onClick={scrollToBottom}
                  className="fixed bottom-32 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-[#00FFCC] text-black shadow-[0_0_20px_rgba(0,255,204,0.4)] z-30 hover:scale-105 transition-transform flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"
                >
                  <ChevronDown className="w-4 h-4" />
                  {t.backToBottom}
                </motion.button>
              )}
            </AnimatePresence>

            <MusicPlayer />

            {/* Input Area */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent">
              <div className="max-w-4xl mx-auto relative">
                <form onSubmit={handleAction} className="relative">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled={isGenerating}
                    placeholder={t.inputPlaceholder}
                    className="w-full bg-[#0a0a0a] border border-[#222] p-5 pr-16 rounded-xl focus:border-[#00FFCC] outline-none transition-all text-lg placeholder:text-[#444]"
                  />
                  <button
                    type="submit"
                    disabled={isGenerating || !inputValue.trim()}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-[#00FFCC] disabled:text-[#333] transition-colors"
                  >
                    <Send className="w-6 h-6" />
                  </button>
                </form>
              </div>
            </div>

            {/* Floating Controls */}
            <div className="fixed bottom-24 right-6 flex flex-col gap-4 z-20">
              <button 
                onClick={() => setShowMusic(!showMusic)}
                className={`p-3 rounded-full border border-[#333] bg-[#050505] transition-colors ${showMusic ? 'border-[#00FFCC] text-[#00FFCC]' : 'hover:border-[#00FFCC] text-[#888]'}`}
                title={t.tune}
              >
                <Music className="w-5 h-5" />
              </button>
              <button 
                onClick={saveGame}
                className="p-3 rounded-full border border-[#333] bg-[#050505] hover:border-[#00FFCC] transition-colors"
                title={t.save}
              >
                <Save className="w-5 h-5 text-[#888]" />
              </button>
              <button 
                onClick={() => { setShowInventory(true); setActiveTab('help'); }}
                className="p-3 rounded-full border border-[#333] bg-[#050505] hover:border-[#00FFCC] transition-colors"
                title={t.help}
              >
                <HelpCircle className="w-5 h-5 text-[#888]" />
              </button>
              <button 
                onClick={() => { setShowInventory(true); setActiveTab('history'); }}
                className="p-3 rounded-full border border-[#333] bg-[#050505] hover:border-[#00FFCC] transition-colors"
                title={t.history}
              >
                <History className="w-5 h-5 text-[#888]" />
              </button>
              <button 
                onClick={() => { setShowInventory(true); setActiveTab('map'); }}
                className="p-3 rounded-full border border-[#333] bg-[#050505] hover:border-[#00FFCC] transition-colors"
                title={t.map}
              >
                <MapIcon className="w-5 h-5 text-[#888]" />
              </button>
              <button 
                onClick={() => { setShowInventory(true); setActiveTab('inventory'); }}
                className="p-3 rounded-full border border-[#333] bg-[#050505] hover:border-[#00FFCC] transition-colors"
                title={t.inventory}
              >
                <Package className="w-5 h-5 text-[#888]" />
              </button>
              <button 
                onClick={resetGame}
                className="p-3 rounded-full border border-[#333] bg-[#050505] hover:border-[#00FFCC] transition-colors"
                title={t.reset}
              >
                <RotateCcw className="w-5 h-5 text-[#888]" />
              </button>
            </div>

            {/* Modal Panel */}
            <AnimatePresence>
              {showInventory && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6"
                  onClick={() => setShowInventory(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-[#0a0a0a] border border-[#222] w-full max-w-2xl max-h-[80vh] overflow-y-auto p-8 custom-scrollbar"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="flex gap-8 mb-12 border-b border-[#222] pb-4 overflow-x-auto no-scrollbar">
                      {['history', 'map', 'inventory', 'quests', 'help'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab as any)}
                          className={`text-[10px] uppercase tracking-[0.3em] transition-colors whitespace-nowrap ${activeTab === tab ? 'text-[#00FFCC]' : 'text-[#555]'}`}
                        >
                          {tab === 'history' ? t.history : tab === 'map' ? t.map : tab === 'inventory' ? t.inventory : tab === 'quests' ? t.quests : t.help}
                        </button>
                      ))}
                    </div>

                    {activeTab === 'help' && (
                      <div className="space-y-8">
                        <div className="space-y-6">
                          <h3 className="text-[10px] uppercase tracking-widest text-[#00FFCC]">Guía de Realidad</h3>
                          <div className="space-y-4 text-xs text-[#888] leading-relaxed">
                            <p>Estás en un sandbox narrativo donde tu imaginación es el único límite. El mundo reacciona a tu estado interno y tus acciones.</p>
                            
                            <div className="p-4 border border-[#222] rounded-lg space-y-2">
                              <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">Comandos y Posibilidades</h4>
                              <ul className="list-disc pl-4 space-y-1">
                                <li><span className="text-[#00FFCC]">Explorar:</span> Describe hacia dónde quieres ir o qué quieres investigar.</li>
                                <li><span className="text-[#00FFCC]">Interactuar:</span> Habla con los personajes, animales o entidades que encuentres. Sus diálogos afectan el curso de la historia.</li>
                                <li><span className="text-[#00FFCC]">Integrar:</span> Usa tus reliquias o palabras para equilibrar situaciones de tensión (Puzzles Metafóricos).</li>
                                <li><span className="text-[#00FFCC]">Acciones Libres:</span> Puedes intentar cualquier acción coherente con el universo semilla.</li>
                              </ul>
                            </div>

                            <div className="p-4 border border-[#222] rounded-lg space-y-2">
                              <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">El Mapa de Tensiones</h4>
                              <p>El mundo tiene 7 lugares principales que simbolizan las dimensiones de tu personalidad. A su alrededor orbitan lugares secundarios que aparecen según tu exploración.</p>
                            </div>

                            <div className="p-4 border border-[#222] rounded-lg space-y-2">
                              <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">Las Sombras</h4>
                              <p>Ten cuidado: algunos elementos del mundo son manifestaciones de tus propias sombras. Enfrentarlas o integrarlas cambiará quién eres y cómo el mundo se expresa ante ti.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'history' && (
                      <div className="space-y-8">
                        <div className="flex justify-between items-center mb-6">
                           <h3 className="text-[10px] uppercase tracking-widest text-[#00FFCC]">{t.historyTitle}</h3>
                           <button 
                             onClick={downloadAsPDF}
                             className="flex items-center gap-2 px-3 py-1.5 border border-[#00FFCC]/40 text-[9px] uppercase tracking-wider text-[#00FFCC] hover:bg-[#00FFCC11] transition-colors rounded"
                           >
                             <Download className="w-3 h-3" /> {t.downloadPDF}
                           </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 border border-[#222] rounded-lg">
                            <span className="text-[10px] uppercase tracking-widest text-[#555] block mb-1">Coherencia</span>
                            <span className="text-xl font-light text-white">{(engine.getCoherence() * 100).toFixed(1)}%</span>
                          </div>
                          <div className="p-4 border border-[#222] rounded-lg">
                            <span className="text-[10px] uppercase tracking-widest text-[#555] block mb-1">Personalidad</span>
                            <span className="text-sm font-light text-white">{engine.getPersonality()}</span>
                          </div>
                        </div>
                        <div className="space-y-6">
                          {messages.map((msg, i) => (
                            <div key={i} className={`space-y-1 p-3 border-l-2 ${msg.role === 'assistant' ? 'border-[#333]' : 'border-[#00FFCC]'}`}>
                              <span className="text-[8px] uppercase font-bold tracking-[0.3em] opacity-40">
                                {msg.role === 'assistant' ? 'ENGINE' : playerName.toUpperCase()}
                              </span>
                              <p className={`text-xs leading-relaxed ${msg.role === 'assistant' ? 'text-[#888]' : 'text-[#E0E0E0]'}`}>
                                {msg.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'quests' && (
                      <div className="space-y-8">
                        <div className="space-y-6">
                          <h3 className="text-[10px] uppercase tracking-widest text-[#555]">{t.activeQuests}</h3>
                          {engine.getState().quests.filter(q => q.status === 'active').length === 0 ? (
                            <p className="text-xs text-[#444] italic">{t.noQuests}</p>
                          ) : (
                            engine.getState().quests.filter(q => q.status === 'active').map(quest => (
                              <div key={quest.id} className="p-4 border border-[#222] rounded-lg flex gap-4 items-start bg-[#0a0a0a]">
                                <ScrollText className="w-4 h-4 text-[#00FFCC] mt-1" />
                                <div>
                                  <h4 className="text-white font-bold tracking-widest text-sm mb-1">{quest.title}</h4>
                                  <p className="text-xs text-[#888] leading-relaxed mb-2">{quest.description}</p>
                                  {quest.giverName && (
                                    <span className="text-[9px] uppercase tracking-widest text-[#555]">{t.assignedBy}: {quest.giverName}</span>
                                  )}
                                </div>
                              </div>
                            ))
                          )}
                        </div>

                        {engine.getState().quests.filter(q => q.status === 'completed').length > 0 && (
                          <div className="space-y-6">
                            <h3 className="text-[10px] uppercase tracking-widest text-[#555]">{t.completedQuests}</h3>
                            {engine.getState().quests.filter(q => q.status === 'completed').map(quest => (
                              <div key={quest.id} className="p-4 border border-[#222] rounded-lg flex gap-4 items-start opacity-50 grayscale">
                                <ScrollText className="w-4 h-4 text-[#555] mt-1" />
                                <div>
                                  <h4 className="text-[#888] font-bold tracking-widest text-sm mb-1 line-through">{quest.title}</h4>
                                  <p className="text-xs text-[#555] leading-relaxed">{quest.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === 'map' && (
                      <div className="space-y-8">
                        <div className="space-y-6">
                          <h3 className="text-[10px] uppercase tracking-widest text-[#555]">Lugares Conocidos</h3>
                          {engine.getState().worldMap.locations.map(loc => (
                            <div key={loc.id} className="p-4 border border-[#222] rounded-lg flex gap-4 items-start group">
                              <MapPin className="w-4 h-4 text-[#00FFCC] mt-1" />
                              <div className="flex-1">
                                <h4 className="text-white font-bold tracking-widest text-sm mb-1">{loc.name}</h4>
                                <p className="text-xs text-[#888] leading-relaxed mb-4">{loc.description}</p>
                                {engine.getState().worldMap.currentLocationId !== loc.id && (
                                  <button
                                    onClick={() => {
                                      setInputValue(`Viajo hacia ${loc.name}`);
                                      setShowInventory(false);
                                    }}
                                    className="text-[10px] uppercase tracking-widest text-[#00FFCC] border border-[#00FFCC]/30 px-3 py-1 hover:bg-[#00FFCC11] transition-colors"
                                  >
                                    Viajar aquí
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-6">
                          <h3 className="text-[10px] uppercase tracking-widest text-[#555]">Entidades (Arcanos)</h3>
                          {engine.getState().npcs.map(npc => (
                            <div key={npc.id} className="p-4 border border-[#222] rounded-lg flex gap-4 items-start">
                              <User className="w-4 h-4 text-[#00FFCC] mt-1" />
                              <div>
                                <h4 className="text-white font-bold tracking-widest text-sm mb-1">{npc.name} <span className="text-[#00FFCC] opacity-50 ml-2">[{npc.arcano}]</span></h4>
                                <p className="text-xs text-[#888] leading-relaxed">{npc.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'inventory' && (
                      <div className="space-y-6">
                        {engine.getState().inventory.length === 0 ? (
                          <p className="text-xs text-[#555] italic">No has recolectado reliquias aún...</p>
                        ) : (
                          engine.getState().inventory.map(item => (
                            <div key={item.id} className="p-4 border border-[#222] rounded-lg flex gap-4 items-start">
                              <Package className="w-4 h-4 text-[#00FFCC] mt-1" />
                              <div className="flex-1">
                                <h4 className="text-white font-bold tracking-widest text-sm mb-1">{item.name}</h4>
                                <p className="text-xs text-[#888] leading-relaxed mb-4">{item.description}</p>
                                <button
                                  onClick={() => {
                                    setInputValue(`Uso ${item.name} para... `);
                                    setShowInventory(false);
                                  }}
                                  className="text-[10px] uppercase tracking-widest text-[#00FFCC] border border-[#00FFCC]/30 px-3 py-1 hover:bg-[#00FFCC11] transition-colors"
                                >
                                  Usar Reliquia
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #00FFCC;
        }
      `}</style>
    </div>
  );
}

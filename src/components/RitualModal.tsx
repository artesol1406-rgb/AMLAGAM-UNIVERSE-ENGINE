/**
 * @license
 * MÓDULO 1: La Entrevista Estructural (El Pliegue ∇)
 * 
 * Ritual introspectivo de 3 pasos que guía al Nodo a través del desprendimiento
 * de su excedente para construir la Firma de Trayectoria en Lenguaje Δ.
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { parseRitualResponses, TrajectoryParseResult } from '../engine/deltaParser';
import { SurplusCategory } from '../engine/isomorphicBarter';
import { Sparkles, ArrowRight, ArrowLeft, Check, Feather, Box, Image, Music, Eye, Hash, ShieldCheck } from 'lucide-react';

interface RitualModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteDeposit: (params: {
    surplusType: SurplusCategory;
    surplusTitle: string;
    surplusDetails: string;
    origen: string;
    huella: string;
    fuego: string;
    parsedResult: TrajectoryParseResult;
  }) => void;
}

const SURPLUS_TYPES: { id: SurplusCategory; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'Objeto', label: 'Un Objeto Físico', icon: <Box size={18} />, desc: 'Una reliquia, libro, herramienta o talismán tangible' },
  { id: 'Texto', label: 'Un Texto / Testimonio', icon: <Feather size={18} />, desc: 'Un manuscrito, poema, confesión o fragmento de memoria' },
  { id: 'Imagen', label: 'Una Imagen / Obra', icon: <Image size={18} />, desc: 'Un boceto, grabado, estudio de sombras o fotografía' },
  { id: 'Audio', label: 'Una Canción / Sonido', icon: <Music size={18} />, desc: 'Una grabación acústica, resonancia o melodía desnuda' },
];

const PRESETS = [
  {
    name: 'Ejemplo: Miedo sanado y Jardinería',
    type: 'Objeto' as SurplusCategory,
    title: 'Lámpara nocturna de hierro forjado',
    details: 'Pequeña lámpara de aceite con pantalla de vidrio ámbar que iluminaba mi mesa de noche.',
    origen: 'Lo suelto porque ya sané mi miedo a la oscuridad. El vacío que dejo es espacio para la noche natural.',
    huella: 'Me sirvió durante años para dormir en paz cuando el silencio me resultaba abrumador.',
    fuego: 'Mi pasión ahora es la jardinería y cultivar la tierra al amanecer.',
  },
  {
    name: 'Ejemplo: Notas de Astronomía y Música',
    type: 'Texto' as SurplusCategory,
    title: 'Cuaderno de cálculo orbital a lápiz',
    details: 'Ochenta páginas con posiciones astronómicas de cometas y efemérides.',
    origen: 'Me desprendo de él porque intentaba predecir el destino en lugar de habitarlo con asombro.',
    huella: 'Resolvió mi angustia de incertidumbre dándome una ilusión de matemática perfecta.',
    fuego: 'Mi energía fluye hoy en aprender laúd y tejer frecuencias acústicas en calma.',
  },
];

export const RitualModal: React.FC<RitualModalProps> = ({ isOpen, onClose, onCompleteDeposit }) => {
  const [step, setStep] = useState<number>(0); // 0: Tipo & Título, 1: Origen Ω, 2: Huella M, 3: Fuego E, 4: Revelación de Firma
  const [surplusType, setSurplusType] = useState<SurplusCategory>('Objeto');
  const [surplusTitle, setSurplusTitle] = useState<string>('');
  const [surplusDetails, setSurplusDetails] = useState<string>('');
  const [origen, setOrigen] = useState<string>('');
  const [huella, setHuella] = useState<string>('');
  const [fuego, setFuego] = useState<string>('');

  // Parser de Trayectoria reactivo en tiempo real
  const parsedTrajectory = useMemo(() => {
    if (!origen && !huella && !fuego) return null;
    return parseRitualResponses({
      surplusType,
      surplusTitle: surplusTitle || 'Excedente sin nombre',
      origen: origen || 'Entrega al vacío',
      huella: huella || 'Resolución de tensión latente',
      fuego: fuego || 'Expansión de presencia',
    });
  }, [surplusType, surplusTitle, origen, huella, fuego]);

  if (!isOpen) return null;

  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    setSurplusType(preset.type);
    setSurplusTitle(preset.title);
    setSurplusDetails(preset.details);
    setOrigen(preset.origen);
    setHuella(preset.huella);
    setFuego(preset.fuego);
    setStep(3);
  };

  const canProceedStep0 = surplusTitle.trim().length >= 3;
  const canProceedStep1 = origen.trim().length >= 10;
  const canProceedStep2 = huella.trim().length >= 10;
  const canProceedStep3 = fuego.trim().length >= 10;

  const handleSubmit = () => {
    if (!parsedTrajectory) return;
    onCompleteDeposit({
      surplusType,
      surplusTitle,
      surplusDetails,
      origen,
      huella,
      fuego,
      parsedResult: parsedTrajectory,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-2xl bg-[#0a0e1c] border border-[#222a45] rounded-2xl shadow-2xl overflow-hidden flex flex-col text-[#e6e8f2] my-auto"
      >
        {/* Cabecera del Ritual */}
        <div className="p-5 border-b border-[#222a45] bg-[#070a14] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#4fc3f7]/15 text-[#4fc3f7] border border-[#4fc3f7]/30">
                El Pliegue ∇
              </span>
              <span className="text-xs text-[#8890ad] font-mono">El Ritual del Trueque Isomórfico</span>
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#e6e8f2] mt-1 tracking-tight">
              {step === 0 && 'I. La Naturaleza del Excedente'}
              {step === 1 && 'II. El Origen (Ω) — El Desprendimiento'}
              {step === 2 && 'III. La Huella (M) — La Tensión Resuelta'}
              {step === 3 && 'IV. El Fuego (E) — La Nueva Pasión'}
              {step === 4 && 'V. La Firma de Trayectoria'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#8890ad] hover:text-[#e6e8f2] px-2.5 py-1.5 rounded-lg border border-transparent hover:border-[#222a45] transition-colors"
          >
            Cerrar
          </button>
        </div>

        {/* Indicador de Progreso Sacro */}
        <div className="grid grid-cols-5 h-1 bg-[#141828]">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-full transition-all duration-300 ${
                step >= i ? 'bg-[#4fc3f7]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>

        {/* Cuerpo del Ritual */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {/* PASO 0: Naturaleza del Excedente */}
          {step === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <p className="text-sm text-[#8890ad] leading-relaxed">
                Todo objeto o creación que ya no habita tu presente retiene energía latente. En El Refugio no acumulamos pertenencias; abrimos pliegues para que circulen entre los Nodos.
              </p>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#4fc3f7] mb-2">
                  ¿Qué forma toma tu excedente?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SURPLUS_TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSurplusType(t.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        surplusType === t.id
                          ? 'border-[#4fc3f7] bg-[#4fc3f7]/10 text-[#ffffff] shadow-sm'
                          : 'border-[#222a45] bg-[#0e1324] text-[#8890ad] hover:border-[#35436e]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-medium text-sm text-[#e6e8f2]">
                        <span className={surplusType === t.id ? 'text-[#4fc3f7]' : 'text-[#8890ad]'}>
                          {t.icon}
                        </span>
                        {t.label}
                      </div>
                      <p className="text-xs text-[#8890ad] mt-1 pl-6">{t.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#4fc3f7] mb-1.5">
                  Nombre o Esencia del Excedente
                </label>
                <input
                  type="text"
                  value={surplusTitle}
                  onChange={(e) => setSurplusTitle(e.target.value)}
                  placeholder="Ej: Lámpara de noche para vencer el miedo / Cuaderno de botánica"
                  className="w-full px-4 py-2.5 bg-[#0e1324] border border-[#222a45] rounded-xl text-sm text-[#e6e8f2] focus:outline-none focus:border-[#4fc3f7] placeholder-[#4f5673]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8890ad] mb-1.5">
                  Detalles o Materialidad (Opcional)
                </label>
                <textarea
                  value={surplusDetails}
                  onChange={(e) => setSurplusDetails(e.target.value)}
                  rows={2}
                  placeholder="Detalles de manufactura, origen o soporte..."
                  className="w-full px-4 py-2 bg-[#0e1324] border border-[#222a45] rounded-xl text-xs text-[#e6e8f2] focus:outline-none focus:border-[#4fc3f7] placeholder-[#4f5673]"
                />
              </div>

              {/* Presets rápidos para explorar */}
              <div className="pt-2 border-t border-[#1e2745]">
                <span className="text-[11px] font-mono text-[#8890ad]">Inspiraciones de Nodos precursores:</span>
                <div className="flex flex-wrap gap-2 mt-1.5">
                  {PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleApplyPreset(p)}
                      className="text-xs px-2.5 py-1 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] rounded-lg text-[#8890ad] hover:text-[#4fc3f7] transition-colors"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* PASO 1: El Origen (Ω) */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="p-4 bg-[#0e1324] border-l-2 border-[#b08ad8] rounded-r-xl">
                <span className="text-xs font-mono text-[#b08ad8]">PREGUNTA 1 · POLO Ω (EL ORIGEN)</span>
                <h3 className="text-base sm:text-lg font-serif font-semibold text-[#e6e8f2] mt-1">
                  "¿Por qué estás soltando esto? ¿Qué vacío estás llenando al desprenderte de ello?"
                </h3>
                <p className="text-xs text-[#8890ad] mt-1 italic">
                  No justifiques con pragmatismo. Desciende a la razón íntima del soltar. El desapego no es pérdida, es apertura de espacio metaestable.
                </p>
              </div>

              <textarea
                value={origen}
                onChange={(e) => setOrigen(e.target.value)}
                rows={5}
                placeholder="Escribe con honestidad. Ej: 'Lo suelto porque ya sané mi miedo a la oscuridad. Al soltarlo, permito que la noche vuelva a ser espaciosa y sin temor...'"
                className="w-full p-4 bg-[#0e1324] border border-[#222a45] rounded-xl text-sm text-[#e6e8f2] focus:outline-none focus:border-[#b08ad8] placeholder-[#4f5673] leading-relaxed"
              />

              <div className="flex justify-between items-center text-xs text-[#8890ad]">
                <span>Polo de Vaciamiento: <strong className="text-[#b08ad8]">Ω + V</strong></span>
                <span>{origen.length} caracteres</span>
              </div>
            </motion.div>
          )}

          {/* PASO 2: La Huella (M) */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="p-4 bg-[#0e1324] border-l-2 border-[#a8662a] rounded-r-xl">
                <span className="text-xs font-mono text-[#a8662a]">PREGUNTA 2 · POLO M (LA HUELLA)</span>
                <h3 className="text-base sm:text-lg font-serif font-semibold text-[#e6e8f2] mt-1">
                  "¿Cómo te sirvió? ¿Qué tensión (T) resolvió en tu vida?"
                </h3>
                <p className="text-xs text-[#8890ad] mt-1 italic">
                  Honra la función protectora o sanadora que tuvo este excedente. Todo objeto deja una memoria viva grabada en la trayectoria.
                </p>
              </div>

              <textarea
                value={huella}
                onChange={(e) => setHuella(e.target.value)}
                rows={5}
                placeholder="Ej: 'Me sirvió para dormir en paz durante cinco años cuando la soledad era espesa. Resolvió la tensión de la incertidumbre...'"
                className="w-full p-4 bg-[#0e1324] border border-[#222a45] rounded-xl text-sm text-[#e6e8f2] focus:outline-none focus:border-[#a8662a] placeholder-[#4f5673] leading-relaxed"
              />

              <div className="flex justify-between items-center text-xs text-[#8890ad]">
                <span>Polo de Memoria y Tensión: <strong className="text-[#a8662a]">M + T</strong></span>
                <span>{huella.length} caracteres</span>
              </div>
            </motion.div>
          )}

          {/* PASO 3: El Fuego (E) */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="p-4 bg-[#0e1324] border-l-2 border-[#3fb97a] rounded-r-xl">
                <span className="text-xs font-mono text-[#3fb97a]">PREGUNTA 3 · POLO E (EL FUEGO)</span>
                <h3 className="text-base sm:text-lg font-serif font-semibold text-[#e6e8f2] mt-1">
                  "¿Cuál es tu pasión actual? ¿Hacia dónde fluye tu energía ahora que ya no necesitas esto?"
                </h3>
                <p className="text-xs text-[#8890ad] mt-1 italic">
                  Aquí reside la clave del trueque isomórfico. No buscaremos un objeto similar, sino una trayectoria cuya pulsión resuene con tu Fuego.
                </p>
              </div>

              <textarea
                value={fuego}
                onChange={(e) => setFuego(e.target.value)}
                rows={5}
                placeholder="Ej: 'Mi pasión ahora es la jardinería y entender cómo florece la tierra sin apresurarla...'"
                className="w-full p-4 bg-[#0e1324] border border-[#222a45] rounded-xl text-sm text-[#e6e8f2] focus:outline-none focus:border-[#3fb97a] placeholder-[#4f5673] leading-relaxed"
              />

              <div className="flex justify-between items-center text-xs text-[#8890ad]">
                <span>Polo de Expansión y Foco: <strong className="text-[#3fb97a]">E + F</strong></span>
                <span>{fuego.length} caracteres</span>
              </div>
            </motion.div>
          )}

          {/* PASO 4: La Firma de Trayectoria Generada */}
          {step === 4 && parsedTrajectory && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="p-4 bg-[#070a14] border border-[#222a45] rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#4fc3f7] uppercase tracking-wider">
                    Firma de Trayectoria Δ Generada
                  </span>
                  <span className="font-mono text-xs text-[#8890ad] flex items-center gap-1">
                    <Hash size={13} /> {parsedTrajectory.anonymousHash}
                  </span>
                </div>

                <div className="p-3 my-2.5 bg-[#0e1324] border border-[#4fc3f7]/30 rounded-lg text-center font-mono text-sm sm:text-base text-[#4fc3f7] tracking-wider font-semibold">
                  {parsedTrajectory.compactFormula}
                </div>

                <p className="text-xs text-[#d8dbe8] italic font-serif leading-relaxed text-center">
                  "{parsedTrajectory.poeticInterpretation}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 bg-[#0e1324] border border-[#222a45] rounded-lg">
                  <span className="text-[#b08ad8] font-mono block">Ω · Origen</span>
                  <p className="text-[#e6e8f2] mt-1 line-clamp-3">{origen}</p>
                </div>
                <div className="p-3 bg-[#0e1324] border border-[#222a45] rounded-lg">
                  <span className="text-[#a8662a] font-mono block">M · Huella</span>
                  <p className="text-[#e6e8f2] mt-1 line-clamp-3">{huella}</p>
                </div>
                <div className="p-3 bg-[#0e1324] border border-[#222a45] rounded-lg">
                  <span className="text-[#3fb97a] font-mono block">E · Fuego</span>
                  <p className="text-[#e6e8f2] mt-1 line-clamp-3 font-medium text-[#4fc3f7]">{fuego}</p>
                  <span className="text-[10px] text-[#8890ad] block mt-1">
                    Arquetipo: {parsedTrajectory.fuegoVector.archetype}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-[#12192f]/70 border border-[#233560] rounded-xl flex items-center gap-3 text-xs text-[#8890ad]">
                <ShieldCheck size={20} className="text-[#4fc3f7] shrink-0" />
                <p>
                  Al presionar <strong className="text-[#e6e8f2]">«Depositar y Desplegar Trueque»</strong>, esta firma y el hash anónimo se registrarán en la bóveda de Supabase, y el toroide buscará un excedente isomórfico en resonancia con tu Fuego.
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Barra de Navegación del Ritual */}
        <div className="p-4 border-t border-[#222a45] bg-[#070a14] flex items-center justify-between">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl text-xs font-mono text-[#8890ad] hover:text-[#e6e8f2] border border-[#222a45] hover:border-[#35436e] transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft size={14} /> Anterior
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={
                (step === 0 && !canProceedStep0) ||
                (step === 1 && !canProceedStep1) ||
                (step === 2 && !canProceedStep2) ||
                (step === 3 && !canProceedStep3)
              }
              className="px-5 py-2.5 rounded-xl text-xs font-mono font-medium text-[#070a14] bg-[#4fc3f7] hover:bg-[#68d1ff] disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 shadow-md"
            >
              Continuar <ArrowRight size={14} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl text-xs font-mono font-bold text-[#070a14] bg-[#4fc3f7] hover:bg-[#68d1ff] transition-all flex items-center gap-2 shadow-lg hover:shadow-[#4fc3f7]/25"
            >
              <Sparkles size={16} /> Depositar y Desplegar Trueque Isomórfico
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

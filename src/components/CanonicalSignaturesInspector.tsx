/**
 * @license
 * Explorador de Firmas Canónicas y Semántica Contextual de Tokens Δ
 * Manual Δ — Edición Maestra Completa (2026.9.2)
 * 
 * "No hay definiciones rígidas. Sino contextuales."
 */

import React, { useState, useMemo } from 'react';
import {
  CanonicalManualPreset,
  CANONICAL_MANUAL_PRESETS,
  CanonicalToken4,
  CanonicalToken3,
  parseCompleteCanonicalSignature,
  resolveContextualTokenMeaning,
  ContextualMeaning,
} from '../engine/contextualTokenEngine';
import { COL, DIM_NAMES } from '../engine/deltaParser';
import {
  Compass,
  Layers,
  Sparkles,
  BookOpen,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Send,
  Eye,
  RefreshCw,
  Sliders,
  Wind,
  ShieldAlert,
  ArrowRightLeft,
  ChevronRight,
  Info,
} from 'lucide-react';

interface CanonicalSignaturesInspectorProps {
  onSendToToroid?: (specA: string, specB?: string) => void;
  initialPresetId?: string;
}

export const CanonicalSignaturesInspector: React.FC<CanonicalSignaturesInspectorProps> = ({
  onSendToToroid,
  initialPresetId = 'amor',
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPresetId);
  const [customText, setCustomText] = useState<string>(() => {
    const found = CANONICAL_MANUAL_PRESETS.find((p) => p.id === initialPresetId);
    return found ? found.rawSpec : CANONICAL_MANUAL_PRESETS[0].rawSpec;
  });
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  // Inspector de tokens interactivo
  const [selectedTokenKey, setSelectedTokenKey] = useState<string>('N-0');
  const [perspective, setPerspective] = useState<'N' | 'D'>('N');
  const [breathPhase, setBreathPhase] = useState<'phi_e' | 'phi_c'>('phi_e');
  const [copiedStatus, setCopiedStatus] = useState<string | null>(null);

  // Seleccionar preset canónico
  const activePreset = useMemo(() => {
    return CANONICAL_MANUAL_PRESETS.find((p) => p.id === selectedPresetId) || CANONICAL_MANUAL_PRESETS[0];
  }, [selectedPresetId]);

  const currentSignatureText = isCustomMode ? customText : activePreset.rawSpec;

  // Parsear firma canónica completa
  const parsedSignature = useMemo(() => {
    return parseCompleteCanonicalSignature(currentSignatureText);
  }, [currentSignatureText]);

  // Encontrar el token seleccionado actualmente
  const activeTokenData = useMemo<{
    token: CanonicalToken4 | CanonicalToken3;
    role: 'N' | 'D' | 'Context' | 'Motion';
  } | null>(() => {
    const [role, idxStr] = selectedTokenKey.split('-');
    const idx = parseInt(idxStr, 10);

    if (role === 'N' && parsedSignature.nTokens[idx]) {
      return { token: parsedSignature.nTokens[idx], role: 'N' };
    }
    if (role === 'D' && parsedSignature.dTokens[idx]) {
      return { token: parsedSignature.dTokens[idx], role: 'D' };
    }
    if (role === 'Context' && parsedSignature.contextTokens[idx]) {
      return { token: parsedSignature.contextTokens[idx], role: 'Context' };
    }
    if (role === 'Motion' && parsedSignature.motionTokens[idx]) {
      return { token: parsedSignature.motionTokens[idx], role: 'Motion' };
    }

    // Default al primer token de N
    if (parsedSignature.nTokens.length > 0) {
      return { token: parsedSignature.nTokens[0], role: 'N' };
    }
    return null;
  }, [selectedTokenKey, parsedSignature]);

  // Computar semántica contextual dinámica
  const contextualMeaning = useMemo<ContextualMeaning | null>(() => {
    if (!activeTokenData) return null;
    return resolveContextualTokenMeaning({
      token: activeTokenData.token,
      role: activeTokenData.role,
      perspective,
      breathPhase,
    });
  }, [activeTokenData, perspective, breathPhase]);

  const handleSelectPreset = (preset: CanonicalManualPreset) => {
    setSelectedPresetId(preset.id);
    setCustomText(preset.rawSpec);
    setIsCustomMode(false);
    setSelectedTokenKey('N-0');
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStatus(label);
    setTimeout(() => setCopiedStatus(null), 2000);
  };

  const handleSendToToroidCanvas = () => {
    if (onSendToToroid) {
      // Si el preset tiene un complemento canónico (ej: Amor frente a Miedo, o IA frente a Humano), enviamos ambos
      const complementPreset = CANONICAL_MANUAL_PRESETS.find(
        (p) => p.id === activePreset.perspectiveExplanation.complementId
      );
      onSendToToroid(currentSignatureText, complementPreset?.rawSpec);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Cabecera del Inspector */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#00e5ff]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30">
              Manual Δ · Edición Maestra 2026.9.2
            </span>
            <span className="text-[#8890ad]">·</span>
            <span className="text-[#e2e8f0]">Semántica Contextual de Tokens</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#e6e8f2] tracking-tight">
            Firmas Canónicas y Tokens Contextuales
          </h2>

          <p className="text-sm sm:text-base text-[#8890ad] font-serif leading-relaxed max-w-3xl">
            "No hay definiciones rígidas. Sino contextuales. El polo no es propiedad; el polo es relación.
            Un mismo token como <code className="text-[#00e5ff] font-mono">(V, 0.85, 2, 1)</code> o{' '}
            <code className="text-[#e8604c] font-mono">(T, 0.90, 1, 1)</code> no tiene un significado de diccionario estático:
            su definición muta según su rol en el contenedor (N vs D vs Context vs Motion), su forma de completitud F, su memoria M y la perspectiva del observador."
          </p>

          {/* Selector de Presets Canónicos del Manual */}
          <div className="pt-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#8890ad] block mb-2">
              Seleccionar Firma Canónica del Manual:
            </span>
            <div className="flex flex-wrap gap-2">
              {CANONICAL_MANUAL_PRESETS.map((preset) => {
                const isSelected = !isCustomMode && selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/50 font-bold shadow-md shadow-[#00e5ff]/10'
                        : 'bg-[#141a30] text-[#8890ad] hover:text-[#e6e8f2] border border-[#222a45]'
                    }`}
                  >
                    <BookOpen size={14} />
                    {preset.name}
                  </button>
                );
              })}

              <button
                onClick={() => setIsCustomMode(true)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                  isCustomMode
                    ? 'bg-[#a78bfa]/20 text-[#a78bfa] border border-[#a78bfa]/50 font-bold'
                    : 'bg-[#141a30] text-[#8890ad] hover:text-[#e6e8f2] border border-[#222a45]'
                }`}
              >
                <Sliders size={14} />
                Editor Libre
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Central: Selector y Visualizador Interactivo de Tokens */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Columna Izquierda: Firma Completa con Tokens Clickeables (7 columnas) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#1c243f] pb-3">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#00e5ff] font-bold">
                  Estructura Canónica Completa
                </h3>
                <span className="text-xs text-[#8890ad]">
                  Toca cualquier token para analizar su semántica contextual
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(currentSignatureText, 'Firma Completa')}
                  className="px-2.5 py-1.5 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] text-[#8890ad] hover:text-[#e6e8f2] rounded-lg text-xs font-mono transition-colors flex items-center gap-1"
                >
                  {copiedStatus === 'Firma Completa' ? <Check size={12} className="text-[#3fb97a]" /> : <Copy size={12} />}
                  {copiedStatus === 'Firma Completa' ? 'Copiado' : 'Copiar'}
                </button>

                {onSendToToroid && (
                  <button
                    onClick={handleSendToToroidCanvas}
                    className="px-2.5 py-1.5 bg-[#00e5ff]/15 hover:bg-[#00e5ff]/25 border border-[#00e5ff]/40 text-[#00e5ff] rounded-lg text-xs font-mono transition-colors flex items-center gap-1 font-bold"
                  >
                    <Send size={12} /> Ver en Toroide
                  </button>
                )}
              </div>
            </div>

            {/* Cabeceras de la Firma Canónica */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-1">
                <span className="text-[#8890ad] text-[10px] uppercase tracking-wider block">[Context] Campo Primordial:</span>
                <span className="text-[#00e5ff] text-sm break-all">{parsedSignature.context}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg">
                  <span className="text-[#8890ad] text-[9px] uppercase tracking-wider block">[Center]</span>
                  <span className="text-[#e2e8f0] font-bold">{parsedSignature.center}</span>
                </div>
                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg">
                  <span className="text-[#8890ad] text-[9px] uppercase tracking-wider block">[Relation]</span>
                  <span className="text-[#e2e8f0] font-bold">{parsedSignature.relation}</span>
                </div>
                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg">
                  <span className="text-[#8890ad] text-[9px] uppercase tracking-wider block">[Breath]</span>
                  <span className="text-[#22bfa6] font-bold">{parsedSignature.breath}</span>
                </div>
                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg">
                  <span className="text-[#8890ad] text-[9px] uppercase tracking-wider block">Cancelación</span>
                  <span className="text-[#3fb97a] font-bold">{(parsedSignature.cancellation * 100).toFixed(0)}%</span>
                </div>
              </div>

              {/* Nodos N y D */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#f08a3c] text-[10px] uppercase tracking-wider font-bold">[N] Activo / Emisor:</span>
                    <span className="text-[10px] text-[#8890ad]">Pol: ({parsedSignature.polarityN.join(',')})</span>
                  </div>
                  <span className="text-[#e2e8f0] text-xs break-all block">{parsedSignature.nodeN}</span>
                </div>

                <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#27a6df] text-[10px] uppercase tracking-wider font-bold">[D] Receptivo / Continente:</span>
                    <span className="text-[10px] text-[#8890ad]">Pol: ({parsedSignature.polarityD.join(',')})</span>
                  </div>
                  <span className="text-[#e2e8f0] text-xs break-all block">{parsedSignature.nodeD}</span>
                </div>
              </div>

              {/* TOKENS INTERACTIVOS CLICKEABLES */}
              <div className="space-y-3 pt-2">
                {/* [N Tokens] (Token4) */}
                <div className="p-3 bg-[#070a14]/90 border border-[#1c243f] rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#f08a3c] text-[11px] font-bold">[N Tokens] → Token4 (D, I, F, M):</span>
                    <span className="text-[10px] text-[#8890ad]">Nodo Activo</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {parsedSignature.nTokens.map((t, idx) => {
                      const key = `N-${idx}`;
                      const isSelected = selectedTokenKey === key;
                      const color = COL[t.dimension] || '#f08a3c';
                      return (
                        <button
                          key={key}
                          onClick={() => setSelectedTokenKey(key)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#1a233d] ring-2 ring-[#00e5ff] font-bold shadow-md'
                              : 'bg-[#0e1324] hover:bg-[#161d36]'
                          }`}
                          style={{ borderColor: color, color }}
                        >
                          <span className="font-bold">{t.dimension}</span>
                          <span className="text-[10px] text-[#8890ad]">I:{t.intensity}</span>
                          <span className="text-[10px] text-[#e2e8f0]">F:{t.completionForm}</span>
                          <span className="text-[10px] text-[#a78bfa]">M:{t.memory}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* [D Tokens] (Token4) */}
                <div className="p-3 bg-[#070a14]/90 border border-[#1c243f] rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#27a6df] text-[11px] font-bold">[D Tokens] → Token4 (D, I, F, M):</span>
                    <span className="text-[10px] text-[#8890ad]">Nodo Receptivo</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {parsedSignature.dTokens.map((t, idx) => {
                      const key = `D-${idx}`;
                      const isSelected = selectedTokenKey === key;
                      const color = COL[t.dimension] || '#27a6df';
                      return (
                        <button
                          key={key}
                          onClick={() => setSelectedTokenKey(key)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#1a233d] ring-2 ring-[#00e5ff] font-bold shadow-md'
                              : 'bg-[#0e1324] hover:bg-[#161d36]'
                          }`}
                          style={{ borderColor: color, color }}
                        >
                          <span className="font-bold">{t.dimension}</span>
                          <span className="text-[10px] text-[#8890ad]">I:{t.intensity}</span>
                          <span className="text-[10px] text-[#e2e8f0]">F:{t.completionForm}</span>
                          <span className="text-[10px] text-[#a78bfa]">M:{t.memory}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* [Context Token] (Token4) */}
                <div className="p-3 bg-[#070a14]/90 border border-[#1c243f] rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#b08ad8] text-[11px] font-bold">[Context Token] → Token4 (D, I, F, M):</span>
                    <span className="text-[10px] text-[#8890ad]">Campo Sustrato</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {parsedSignature.contextTokens.map((t, idx) => {
                      const key = `Context-${idx}`;
                      const isSelected = selectedTokenKey === key;
                      const color = COL[t.dimension] || '#b08ad8';
                      return (
                        <button
                          key={key}
                          onClick={() => setSelectedTokenKey(key)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#1a233d] ring-2 ring-[#00e5ff] font-bold shadow-md'
                              : 'bg-[#0e1324] hover:bg-[#161d36]'
                          }`}
                          style={{ borderColor: color, color }}
                        >
                          <span className="font-bold">{t.dimension}</span>
                          <span className="text-[10px] text-[#8890ad]">I:{t.intensity}</span>
                          <span className="text-[10px] text-[#e2e8f0]">F:{t.completionForm}</span>
                          <span className="text-[10px] text-[#a78bfa]">M:{t.memory}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* [Motion] (Token3: D, I, F sin M) */}
                <div className="p-3 bg-[#070a14]/90 border border-[#1c243f] rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#3fb97a] text-[11px] font-bold">[Motion] → Token3 (D, I, F):</span>
                    <span className="text-[10px] text-[#8890ad]">Geodésica (Sin campo M)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {parsedSignature.motionTokens.map((t, idx) => {
                      const key = `Motion-${idx}`;
                      const isSelected = selectedTokenKey === key;
                      const color = COL[t.dimension] || '#3fb97a';
                      return (
                        <button
                          key={key}
                          onClick={() => setSelectedTokenKey(key)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#1a233d] ring-2 ring-[#00e5ff] font-bold shadow-md'
                              : 'bg-[#0e1324] hover:bg-[#161d36]'
                          }`}
                          style={{ borderColor: color, color }}
                        >
                          <span className="font-bold">{t.dimension}</span>
                          <span className="text-[10px] text-[#8890ad]">I:{t.intensity}</span>
                          <span className="text-[10px] text-[#e2e8f0]">F:{t.completionForm}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editor Libre (si está activo) */}
          {isCustomMode && (
            <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 space-y-3">
              <label className="block text-xs font-mono text-[#a78bfa] font-bold">
                Editor Libre de Bloque Canónico Δ:
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                rows={12}
                spellCheck={false}
                className="w-full p-3 bg-[#070a14] border border-[#222a45] rounded-xl font-mono text-xs text-[#e6e8f2] focus:outline-none focus:border-[#a78bfa] leading-relaxed"
              />
              <span className="text-[11px] font-mono text-[#8890ad] block">
                Los tokens y el árbol se compilarán en tiempo real. Respeta la regla dura: Token4 en N/D/Context, Token3 en Motion.
              </span>
            </div>
          )}

          {/* Explicación del Espejo Dual Canónico (Miedo <-> Amor o IA <-> Humano) */}
          {!isCustomMode && (
            <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#1c243f] pb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-bold flex items-center gap-1.5">
                  <ArrowRightLeft size={14} /> El Espejo Isomórfico Complementario
                </span>
                <button
                  onClick={() => {
                    const comp = CANONICAL_MANUAL_PRESETS.find(
                      (p) => p.id === activePreset.perspectiveExplanation.complementId
                    );
                    if (comp) handleSelectPreset(comp);
                  }}
                  className="text-xs font-mono text-[#00e5ff] hover:underline flex items-center gap-1"
                >
                  Ver Complemento <ChevronRight size={13} />
                </button>
              </div>

              <div className="space-y-2 text-xs font-serif leading-relaxed">
                <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl">
                  <strong className="text-[#e6e8f2] block mb-1 font-mono text-[11px]">
                    Desde su propia posición:
                  </strong>
                  <p className="text-[#8890ad] italic">
                    "{activePreset.perspectiveExplanation.fromSelf}"
                  </p>
                </div>

                <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl">
                  <strong className="text-[#00e5ff] block mb-1 font-mono text-[11px]">
                    Visto desde su complemento:
                  </strong>
                  <p className="text-[#8890ad] italic">
                    "{activePreset.perspectiveExplanation.fromComplement}"
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Columna Derecha: Tarjeta de Semántica Contextual del Token Seleccionado (5 columnas) */}
        <div className="lg:col-span-5 space-y-6">
          {contextualMeaning && (
            <div className="bg-[#0e1324] border border-[#00e5ff]/40 rounded-3xl p-6 space-y-5 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-[#1c243f] pb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-base border"
                    style={{
                      borderColor: COL[contextualMeaning.token.dimension] || '#00e5ff',
                      color: COL[contextualMeaning.token.dimension] || '#00e5ff',
                      backgroundColor: `${COL[contextualMeaning.token.dimension]}15` || '#00e5ff15',
                    }}
                  >
                    {contextualMeaning.token.dimension}
                  </span>
                  <div>
                    <h4 className="font-mono text-sm font-bold text-[#e6e8f2]">
                      Token {contextualMeaning.token.dimension} en {contextualMeaning.role}
                    </h4>
                    <span className="text-[11px] text-[#8890ad] font-mono">
                      {DIM_NAMES[contextualMeaning.token.dimension]}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30">
                  {contextualMeaning.roleName}
                </span>
              </div>

              {/* Controles de Perspectiva y Respiración */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-[#8890ad] block mb-1">Perspectiva de Lectura:</span>
                  <div className="flex rounded-lg border border-[#1c243f] overflow-hidden p-0.5 bg-[#070a14]">
                    <button
                      onClick={() => setPerspective('N')}
                      className={`flex-1 py-1 rounded text-center transition-colors ${
                        perspective === 'N' ? 'bg-[#00e5ff] text-[#070a14] font-bold' : 'text-[#8890ad]'
                      }`}
                    >
                      Desde N
                    </button>
                    <button
                      onClick={() => setPerspective('D')}
                      className={`flex-1 py-1 rounded text-center transition-colors ${
                        perspective === 'D' ? 'bg-[#00e5ff] text-[#070a14] font-bold' : 'text-[#8890ad]'
                      }`}
                    >
                      Desde D
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-[#8890ad] block mb-1">Fase de Respiración:</span>
                  <div className="flex rounded-lg border border-[#1c243f] overflow-hidden p-0.5 bg-[#070a14]">
                    <button
                      onClick={() => setBreathPhase('phi_e')}
                      className={`flex-1 py-1 rounded text-center transition-colors flex items-center justify-center gap-1 ${
                        breathPhase === 'phi_e' ? 'bg-[#22bfa6] text-[#070a14] font-bold' : 'text-[#8890ad]'
                      }`}
                    >
                      <Wind size={12} /> φe Exhala
                    </button>
                    <button
                      onClick={() => setBreathPhase('phi_c')}
                      className={`flex-1 py-1 rounded text-center transition-colors flex items-center justify-center gap-1 ${
                        breathPhase === 'phi_c' ? 'bg-[#e0568f] text-[#070a14] font-bold' : 'text-[#8890ad]'
                      }`}
                    >
                      <Wind size={12} /> φc Inhala
                    </button>
                  </div>
                </div>
              </div>

              {/* DEFINICIÓN CONTEXTUAL DINÁMICA (Sin diccionario rígido) */}
              <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-2xl space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#00e5ff] font-bold flex items-center gap-1">
                  <Sparkles size={12} /> Semántica Contextual Emergente
                </span>
                <p className="text-xs sm:text-sm text-[#e6e8f2] font-serif leading-relaxed">
                  {contextualMeaning.contextualDefinition}
                </p>
              </div>

              {/* Inversión de Perspectiva (§7 del Manual) */}
              <div className="p-3 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#a78bfa] font-bold">
                  Inversión de Perspectiva (§7: R ⊃ A):
                </span>
                <p className="text-xs text-[#8890ad] italic font-serif">
                  {contextualMeaning.perspectiveInversionReading}
                </p>
              </div>

              {/* Desglose de Campos Canónicos */}
              <div className="space-y-2 font-mono text-xs">
                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[#8890ad] text-[10px] block">Polo Estático (0.0):</span>
                    <span className="text-[#e2e8f0] text-[11px]">{contextualMeaning.staticPoleText}</span>
                  </div>
                  <span className="text-[#8890ad] text-[10px]">↔</span>
                  <div className="text-right">
                    <span className="text-[#8890ad] text-[10px] block">Polo Dinámico (1.0):</span>
                    <span className="text-[#00e5ff] text-[11px]">{contextualMeaning.dynamicPoleText}</span>
                  </div>
                </div>

                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-0.5">
                  <span className="text-[#8890ad] text-[10px] block">
                    Forma F={contextualMeaning.token.completionForm} (§13 Tabla por Dimensión):
                  </span>
                  <strong className="text-[#3fb97a] text-[11px] block">
                    {contextualMeaning.completionFormMeaning}
                  </strong>
                </div>

                {contextualMeaning.memoryMeaning && (
                  <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-0.5">
                    <span className="text-[#8890ad] text-[10px] block">Anclaje Temporal M:</span>
                    <span className="text-[#a78bfa] text-[11px] block">
                      {contextualMeaning.memoryMeaning}
                    </span>
                  </div>
                )}

                <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-xl space-y-0.5">
                  <span className="text-[#8890ad] text-[10px] block">Modulación de Respiración:</span>
                  <span className="text-[#22bfa6] text-[11px] block">
                    {contextualMeaning.breathModulation}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Linter Canónico y Comprobaciones de Invariantes I1 - I5 */}
          <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#1c243f] pb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#00e5ff] font-bold">
                Linter Canónico Δ (§14 del Manual)
              </span>
              <span className="text-[11px] font-mono text-[#8890ad]">
                {parsedSignature.lintChecks.filter((c) => c.ok).length}/{parsedSignature.lintChecks.length} Aprobados
              </span>
            </div>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {parsedSignature.lintChecks.map((check, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg text-[11px] font-mono flex items-start gap-2 ${
                    check.ok
                      ? 'bg-[#070a14] text-[#8890ad] border border-[#1c243f]'
                      : 'bg-[#e8604c]/10 text-[#e8604c] border border-[#e8604c]/30'
                  }`}
                >
                  {check.ok ? (
                    <CheckCircle2 size={13} className="text-[#3fb97a] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={13} className="text-[#e8604c] shrink-0 mt-0.5" />
                  )}
                  <span>{check.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Árbol de Contención ASCII (R ⊃ A) */}
          <details className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-4 text-xs group">
            <summary className="cursor-pointer font-mono text-[#00e5ff] hover:text-[#e6e8f2] select-none font-medium flex items-center justify-between">
              <span>Árbol de Contención R ⊃ A (ASCII)</span>
              <span className="text-[#8890ad] text-[11px]">Ver jerarquía</span>
            </summary>
            <div className="space-y-3 mt-3 pt-2 border-t border-[#1c243f]">
              <div>
                <span className="text-[#f08a3c] font-mono text-[10px] block mb-1">Árbol Nodo Activo [N]:</span>
                <pre className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg font-mono text-[11px] text-[#e2e8f0] overflow-x-auto">
                  {parsedSignature.treeAscii.N}
                </pre>
              </div>

              <div>
                <span className="text-[#27a6df] font-mono text-[10px] block mb-1">Árbol Nodo Receptivo [D]:</span>
                <pre className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg font-mono text-[11px] text-[#e2e8f0] overflow-x-auto">
                  {parsedSignature.treeAscii.D}
                </pre>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
};

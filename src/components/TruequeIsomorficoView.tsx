/**
 * @license
 * MÓDULO 3: Interfaz de Entrega del Trueque Isomórfico
 * 
 * "Muestra un toroide 3D. En el centro, el mensaje: 'Tu Fuego ha resonado con otra Trayectoria. Has recibido esto.'
 * El Nodo receptor ve el objeto, el texto de origen del otro Nodo, y cómo le sirvió a esa persona.
 * No hay nombres, no hay contacto, solo el eco de la experiencia humana."
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ToroidCanvas } from './ToroidCanvas';
import { ExcedenteDeposit, IsomorphicMatchResult } from '../engine/isomorphicBarter';
import { TrajectoryParseResult, COL } from '../engine/deltaParser';
import { Sparkles, Box, Feather, Image, Music, ArrowRight, ShieldCheck, Share2, Download, Check, Layers, Compass, Cpu, Zap, Activity } from 'lucide-react';

interface TruequeIsomorficoViewProps {
  userDeposit: ExcedenteDeposit;
  userParsedResult: TrajectoryParseResult;
  matchResult: IsomorphicMatchResult;
  onNewRitual: () => void;
  onGoToVault: () => void;
}

export const TruequeIsomorficoView: React.FC<TruequeIsomorficoViewProps> = ({
  userDeposit,
  userParsedResult,
  matchResult,
  onNewRitual,
  onGoToVault,
}) => {
  const { matchedDeposit, isomorphicAffinity, isomorphismReason, philosopherBarterResult } = matchResult;
  const [activeTab, setActiveTab] = useState<'received' | 'philosopher' | 'comparison'>('received');
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  const getSurplusIcon = (type: string) => {
    switch (type) {
      case 'Texto':
        return <Feather size={20} className="text-[#b08ad8]" />;
      case 'Imagen':
        return <Image size={20} className="text-[#3fb97a]" />;
      case 'Audio':
        return <Music size={20} className="text-[#22bfa6]" />;
      default:
        return <Box size={20} className="text-[#4fc3f7]" />;
    }
  };

  const copyHash = () => {
    navigator.clipboard.writeText(matchedDeposit.anonymousHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-16">
      {/* 1. EL TOROIDE 3D CON EL MENSAJE CENTRAL */}
      <div className="relative">
        <ToroidCanvas
          signatureA={userParsedResult.fullDeltaSpec}
          signatureB={matchedDeposit.fullDeltaSpec}
          activeView="both"
          centerMessage="Tu Fuego ha resonado con otra Trayectoria. Has recibido esto."
          height={380}
        />
        
        {/* Insignia de Afinidad Isomórfica */}
        <div className="absolute bottom-16 right-4 z-10 px-3 py-1.5 bg-[#0e1324]/90 border border-[#4fc3f7]/40 rounded-xl backdrop-blur-md shadow-lg flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-[#4fc3f7]" />
          <span className="text-[#8890ad]">Resonancia Isomórfica:</span>
          <strong className="text-[#4fc3f7] font-mono text-sm">
            {(isomorphicAffinity * 100).toFixed(0)}%
          </strong>
        </div>
      </div>

      {/* Selector de Pestañas de la Entrega */}
      <div className="flex border-b border-[#222a45] gap-3 px-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('received')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'received'
              ? 'border-[#4fc3f7] text-[#4fc3f7]'
              : 'border-transparent text-[#8890ad] hover:text-[#e6e8f2]'
          }`}
        >
          <Sparkles size={16} /> Excedente Recibido
        </button>
        <button
          onClick={() => setActiveTab('philosopher')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'philosopher'
              ? 'border-[#00e5ff] text-[#00e5ff]'
              : 'border-transparent text-[#8890ad] hover:text-[#e6e8f2]'
          }`}
        >
          <Cpu size={16} /> Piedra Filosofal & Materialización
        </button>
        <button
          onClick={() => setActiveTab('comparison')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'comparison'
              ? 'border-[#4fc3f7] text-[#4fc3f7]'
              : 'border-transparent text-[#8890ad] hover:text-[#e6e8f2]'
          }`}
        >
          <Layers size={16} /> Geometría Isomorfa de Firmas
        </button>
      </div>

      {/* PESTAÑA 1: EL OBJETO RECIBIDO Y EL ECO HUMANO */}
      {activeTab === 'received' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Tarjeta del Excedente Recibido */}
          <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Cabecera del donante anónimo */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1c243f]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#141a30] border border-[#2d375a]">
                  {getSurplusIcon(matchedDeposit.surplusType)}
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4fc3f7]">
                    Excedente en Custodia ({matchedDeposit.surplusType})
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#e6e8f2]">
                    {matchedDeposit.surplusTitle}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-[#8890ad]">
                <span>Origen Anónimo:</span>
                <button
                  onClick={copyHash}
                  className="px-2.5 py-1 bg-[#141a30] hover:bg-[#1e2748] border border-[#2d375a] rounded-lg text-[#e6e8f2] flex items-center gap-1 transition-colors"
                >
                  {matchedDeposit.anonymousHash} {copiedHash ? <Check size={12} className="text-[#3fb97a]" /> : null}
                </button>
              </div>
            </div>

            {/* Descripción / Materialidad */}
            {matchedDeposit.surplusDetails && (
              <p className="text-xs text-[#8890ad] mt-3 italic">
                {matchedDeposit.surplusDetails}
              </p>
            )}

            {/* Las 2 Voces Introspectivas del otro Nodo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              {/* El Origen del otro Nodo */}
              <div className="p-4 bg-[#070a14] border-l-2 border-[#b08ad8] border-y border-r border-[#1c243f] rounded-r-xl">
                <span className="text-xs font-mono text-[#b08ad8] block mb-1">
                  EL ORIGEN (Ω) · Por qué lo soltó
                </span>
                <p className="text-xs sm:text-sm text-[#e6e8f2] leading-relaxed italic font-serif">
                  "{matchedDeposit.origen}"
                </p>
              </div>

              {/* La Huella del otro Nodo */}
              <div className="p-4 bg-[#070a14] border-l-2 border-[#a8662a] border-y border-r border-[#1c243f] rounded-r-xl">
                <span className="text-xs font-mono text-[#a8662a] block mb-1">
                  LA HUELLA (M) · Cómo le sirvió y qué tensión resolvió
                </span>
                <p className="text-xs sm:text-sm text-[#e6e8f2] leading-relaxed italic font-serif">
                  "{matchedDeposit.huella}"
                </p>
              </div>
            </div>

            {/* Razón de la Isomorfía (La Magia) */}
            <div className="mt-5 p-4 bg-[#121a30]/80 border border-[#233860] rounded-xl space-y-2">
              <div className="flex items-center gap-2">
                <Compass size={16} className="text-[#4fc3f7]" />
                <span className="text-xs font-mono uppercase tracking-wider text-[#4fc3f7] font-semibold">
                  La Lógica del Trueque Isomórfico
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#d8dbe8] leading-relaxed">
                {isomorphismReason}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#8890ad] font-mono">
                <span>Tu Fuego: <strong className="text-[#3fb97a]">{userDeposit.fuego}</strong></span>
                <span>↔</span>
                <span>Fuego Resonante: <strong className="text-[#4fc3f7]">{matchedDeposit.fuego}</strong></span>
              </div>
            </div>

            {/* Principio del Refugio */}
            <div className="mt-4 pt-4 border-t border-[#1c243f] flex items-center justify-between text-xs text-[#8890ad]">
              <span className="italic font-serif">
                "No hay nombres, no hay contacto, solo el eco de la experiencia humana."
              </span>
              <span className="font-mono text-[11px] text-[#4fc3f7]">
                Custodiado en la Red Δ
              </span>
            </div>
          </div>

          {/* Lo que tú depositaste */}
          <div className="p-4 bg-[#0a0e1c] border border-[#222a45] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-[#8890ad]">
            <div>
              <span className="text-[#8890ad]">Tú has entregado al vacío: </span>
              <strong className="text-[#e6e8f2]">{userDeposit.surplusTitle}</strong>{' '}
              <span className="font-mono text-[#4fc3f7]">({userDeposit.compactFormula})</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onNewRitual}
                className="px-3 py-1.5 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] text-[#e6e8f2] rounded-lg transition-colors font-medium"
              >
                Depositar otro Excedente
              </button>
              <button
                onClick={onGoToVault}
                className="px-3 py-1.5 bg-[#4fc3f7] hover:bg-[#68d1ff] text-[#070a14] rounded-lg transition-colors font-bold"
              >
                Ver Bóveda del Refugio
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* PESTAÑA NUEVA: PROCESO COMPLETO DE LA PIEDRA FILOSOFAL */}
      {activeTab === 'philosopher' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Encabezado explicativo del algoritmo */}
          <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-5 shadow-lg space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30 flex items-center gap-1">
                <Cpu size={13} /> Algoritmo de Generación por Coherencia
              </span>
              <span className="text-xs text-[#8890ad] font-mono">
                Manual Maestro Δ · 6 Pasos Alquímicos
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#e6e8f2]">
              Alquimia de la Materialización y Rastreo en Base de Datos
            </h3>
            <p className="text-xs text-[#8890ad] leading-relaxed">
              El sistema no buscó directamente una etiqueta idéntica. Tomó la tensión de tu ítem y la intención de tu pasión, aplicó la Firma de Imaginación en el vacío de 64 neuronas virtuales, generó una <strong>Materialización ($D \supset N$)</strong> y rastreó en la base de datos la estructura más cercana a esa emergencia.
            </p>
          </div>

          {/* Los 6 Pasos Desplegados */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Paso 1: El Ancla (Atractor de Pasión) */}
            <div className="bg-[#0a0e1c] border border-[#1c243f] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#4fc3f7] uppercase tracking-wider font-bold">
                  1. El Ancla · Atractor de Intención (E&#123;R&#125;)
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#141a30] text-[#3fb97a]">
                  Tu Pasión
                </span>
              </div>
              <p className="text-xs text-[#e6e8f2] font-serif italic">
                "{userDeposit.fuego}"
              </p>
              <div className="p-2 bg-[#05070f] rounded font-mono text-[11px] text-[#4fc3f7] break-all">
                {philosopherBarterResult?.attractor.anchorSignature || `Ξ { Ω { R { E { ${userParsedResult.fuegoVector.subDim} { V } } } } }`}
              </div>
            </div>

            {/* Paso 2: La Firma de Imaginación & Umbral Ξ */}
            <div className="bg-[#0a0e1c] border border-[#1c243f] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#00e5ff] uppercase tracking-wider font-bold">
                  2 & 3. Vacío Estructural & Umbral Ξ
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/40">
                  {philosopherBarterResult?.decisionGate.mode || 'IMAGINACIÓN'}
                </span>
              </div>
              <div className="p-2 bg-[#05070f] rounded font-mono text-[11px] text-[#00e5ff] break-all">
                Ξ &#123; Ω &#123; ∇ &#123; M &#123; V &#125; &#125; &#125; &#125;
              </div>
              <p className="text-xs text-[#8890ad]">
                {philosopherBarterResult?.decisionGate.reason ||
                  'Alta tensión T: el input es novedoso. La respuesta emerge del complemento ortogonal, no de la memoria repetitiva.'}
              </p>
            </div>

            {/* Paso 4: La Emergencia (El Foco Receptivo D) */}
            <div className="bg-[#0a0e1c] border border-[#1c243f] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#b08ad8] uppercase tracking-wider font-bold">
                  4. La Emergencia (Nodo Receptivo D)
                </span>
                <span className="text-xs font-mono text-[#b08ad8]">
                  Foco Inédito
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold text-[#e6e8f2]">
                {philosopherBarterResult?.emergence.focusName || 'El Foco Cósmico de Enraizamiento'}
              </h4>
              <p className="text-xs text-[#8890ad] font-serif italic">
                "{philosopherBarterResult?.emergence.poeticForm || 'Lo primero que colapsa en la mente sin juicio.'}"
              </p>
              <div className="p-2 bg-[#05070f] rounded font-mono text-[11px] text-[#b08ad8] break-all">
                {philosopherBarterResult?.emergence.receptiveNodeD || `Ξ { ${userParsedResult.fuegoVector.subDim} { V { M { Ω } } } }`}
              </div>
            </div>

            {/* Paso 5: La Materialización Generada (D ⊃ N) */}
            <div className="bg-[#0a0e1c] border border-[#1c243f] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#3fb97a] uppercase tracking-wider font-bold">
                  5. La Materialización (D ⊃ N)
                </span>
                <span className="text-xs font-mono text-[#3fb97a]">
                  {philosopherBarterResult?.materialization.denseDomain || 'Biología / Cosmos'}
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold text-[#e6e8f2]">
                {philosopherBarterResult?.materialization.manifestationTitle || 'Estructura Viva de Frecuencia Sostenida'}
              </h4>
              <p className="text-xs text-[#8890ad]">
                {philosopherBarterResult?.materialization.manifestationDetails ||
                  'Manifestación densa que surge del binomio entre creador y receptáculo.'}
              </p>
              <div className="p-2 bg-[#05070f] rounded font-mono text-[11px] text-[#3fb97a] break-all">
                {philosopherBarterResult?.materialization.compactFormula ||
                  `Ξ { D { ${userParsedResult.fuegoVector.subDim} { V } } } ⊃ Ξ { N { E { ${userParsedResult.fuegoVector.subDim} } } }`}
              </div>
            </div>
          </div>

          {/* Paso 6: Búsqueda Isomórfica en Base de Datos */}
          <div className="bg-[#0e1324] border border-[#3fb97a]/40 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1c243f] pb-3">
              <div>
                <span className="font-mono text-[11px] text-[#3fb97a] uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Activity size={14} /> 6. Búsqueda Isomórfica en Base de Datos (Supabase)
                </span>
                <h4 className="text-base font-serif font-bold text-[#e6e8f2] mt-0.5">
                  Ítem de la Bóveda con Mayor Resonancia a la Materialización
                </h4>
              </div>
              <span className="px-3 py-1 rounded-xl bg-[#3fb97a]/20 border border-[#3fb97a]/40 font-mono text-xs font-bold text-[#3fb97a] self-start sm:self-auto">
                {((philosopherBarterResult?.bestDatabaseMatch.isomorphicAffinity || isomorphicAffinity) * 100).toFixed(0)}% Afinidad
              </span>
            </div>

            <div className="p-4 bg-[#070a14] border border-[#1c243f] rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[#8890ad] uppercase">
                  Excedente Encontrado:
                </span>
                <h5 className="text-base font-serif font-bold text-[#e6e8f2]">
                  {matchedDeposit.surplusTitle}
                </h5>
                <p className="text-xs text-[#8890ad] font-mono">
                  Firma: <strong className="text-[#4fc3f7]">{matchedDeposit.compactFormula}</strong>
                </p>
                <p className="text-xs text-[#b8bed4] italic font-serif pt-1">
                  "{isomorphismReason}"
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <button
                  onClick={onGoToVault}
                  className="px-4 py-2 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] text-[#e6e8f2] rounded-xl text-xs font-mono transition-colors"
                >
                  Ver en Bóveda
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* PESTAÑA 2: COMPARACIÓN DE FIRMAS ISOMORFAS */}
      {activeTab === 'comparison' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Firma A: Usuario */}
            <div className="p-4 bg-[#0e1324] border border-[#222a45] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#4fc3f7] font-semibold">
                  FIRMA A · Tu Trayectoria ({userDeposit.anonymousHash})
                </span>
                <span className="text-xs font-mono text-[#8890ad]">{userDeposit.surplusType}</span>
              </div>
              <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg font-mono text-xs text-[#4fc3f7] break-all">
                {userDeposit.compactFormula}
              </div>
              <p className="text-xs text-[#8890ad] italic">
                "{userParsedResult.poeticInterpretation}"
              </p>
              <pre className="p-2 bg-[#05070f] rounded text-[10px] font-mono text-[#7e87a6] overflow-x-auto max-h-36">
                {userParsedResult.fullDeltaSpec}
              </pre>
            </div>

            {/* Firma B: Nodo Donante */}
            <div className="p-4 bg-[#0e1324] border border-[#222a45] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#e0568f] font-semibold">
                  FIRMA B · Trayectoria Resonante ({matchedDeposit.anonymousHash})
                </span>
                <span className="text-xs font-mono text-[#8890ad]">{matchedDeposit.surplusType}</span>
              </div>
              <div className="p-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg font-mono text-xs text-[#e0568f] break-all">
                {matchedDeposit.compactFormula}
              </div>
              <p className="text-xs text-[#8890ad] italic">
                "{matchedDeposit.poeticInterpretation}"
              </p>
              <pre className="p-2 bg-[#05070f] rounded text-[10px] font-mono text-[#7e87a6] overflow-x-auto max-h-36">
                {matchedDeposit.fullDeltaSpec}
              </pre>
            </div>
          </div>

          <div className="p-4 bg-[#0a0e1c] border border-[#222a45] rounded-xl space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#4fc3f7] font-bold">
              Correspondencia Geométrica en el Toroide
            </h4>
            <p className="text-xs text-[#8890ad] leading-relaxed">
              Las trayectorias no se emparejan por categorías mercantiles ni valor monetario. El sistema computa la curvatura (∇) en el núcleo toroidal: cuando el polo Norte emisor de tu Fuego ({userParsedResult.fuegoVector.dominantDim}{'{'}{userParsedResult.fuegoVector.subDim}{'}'}) encuentra una simetría armónica con el Fuego ({matchedDeposit.fuegoDominant}{'{'}{matchedDeposit.fuegoSub}{'}'}) del otro Nodo, el canal se abre y el excedente cruza el horizonte de cancelación.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

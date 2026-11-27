/**
 * @license
 * Visualizador y Laboratorio Toroidal Completo
 * Integra la experiencia directa del script de referencia:
 * - Canvas toroidal 3D
 * - Edición en vivo de Firmas A y B
 * - Lectura polar N/D, diferencia y cancelación
 * - Comparación de símbolos en común y cruzados
 * - Guardado de cristales en memoria local
 */

import React, { useState } from 'react';
import { ToroidCanvas } from './ToroidCanvas';
import { modelDeltaSignature, LEC, COL, DeltaSignatureModel } from '../engine/deltaParser';
import { saveMemoriaCristal } from '../services/supabaseService';
import { Save, Layers, RotateCcw, Copy, Check } from 'lucide-react';

const PRE_A_DEFAULT = `[Context: Ξ { S { M { R { φc { V { T { E { ∇ } } } } } } } }]
[N: Ξ { T { F { φc } } }]
[D: Ξ { R { V { M { E } } } }]
[N Tokens] → (T, 0.6, 1, 1); (F, 0.7, 0, 1); (φc, 0.8, 1, 1)
[D Tokens] → (R, 0.8, 1, 1); (V, 0.85, 1, 1); (M, 0.6, 0, 2); (E, 0.8, 1, 1)`;

const PRE_B_DEFAULT = `[Context: Ξ { Ω { R { φe { V { ∇ { Ω } } } } } }]
[N: Ξ { E { R { φe { F } } } }]
[D: Ξ { S { M { φc { V } } } }]
[N Tokens] → (E, 0.95, 2, 1); (R, 0.90, 2, 1); (φe, 0.95, 2, 1); (F, 0.85, 1, 1)
[D Tokens] → (S, 0.80, 0, 1); (M, 0.90, 2, 1); (φc, 0.85, 1, 1); (V, 0.90, 2, 1)`;

interface ToroidPlaygroundViewProps {
  initialSpecA?: string;
  initialSpecB?: string;
}

export const ToroidPlaygroundView: React.FC<ToroidPlaygroundViewProps> = ({
  initialSpecA,
  initialSpecB,
}) => {
  const [specA, setSpecA] = useState<string>(initialSpecA || PRE_A_DEFAULT);
  const [specB, setSpecB] = useState<string>(initialSpecB || PRE_B_DEFAULT);
  const [activeView, setActiveView] = useState<'both' | 'A' | 'B'>('both');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Compilar modelos
  const modelA = modelDeltaSignature(specA, 0);
  const modelB = modelDeltaSignature(specB, 1);

  const handleSaveSignature = (idx: 0 | 1) => {
    const targetModel = idx === 0 ? modelA : modelB;
    if (targetModel.err) {
      alert('La firma contiene errores de sintaxis y no puede guardarse.');
      return;
    }
    const label = prompt(`Etiqueta para la Firma ${idx === 0 ? 'A' : 'B'}:`, `Estructura-${Date.now().toString().slice(-4)}`);
    if (!label) return;

    saveMemoriaCristal({
      nombre: label,
      polN: targetModel.pol.N.toString(),
      polD: targetModel.pol.D.toString(),
      canc: targetModel.cancellation.toFixed(2),
      rawSpec: idx === 0 ? specA : specB,
      timestamp: Date.now(),
    });

    setSaveStatus(`Firma ${idx === 0 ? 'A' : 'B'} guardada en memoria`);
    setTimeout(() => setSaveStatus(null), 2500);
  };

  // Comparativa A frente a B (del código provisto)
  const getSymbolComparison = () => {
    if (modelA.err || modelB.err) return null;

    const mp = (m: DeltaSignatureModel) => {
      const o: Record<string, Set<string>> = {};
      m.nodes.forEach((x) => {
        if (!o[x.s]) o[x.s] = new Set();
        o[x.s].add(x.p);
      });
      return o;
    };

    const a = mp(modelA);
    const b = mp(modelB);
    const shared: string[] = [];
    const crossed: string[] = [];
    const onlyA: string[] = [];
    const onlyB: string[] = [];

    Object.keys(a).forEach((s) => {
      if (!b[s]) {
        onlyA.push(s);
      } else if ([...a[s]].some((p) => b[s].has(p))) {
        shared.push(s);
      } else {
        crossed.push(s);
      }
    });

    Object.keys(b).forEach((s) => {
      if (!a[s]) onlyB.push(s);
    });

    return { shared, crossed, onlyA, onlyB };
  };

  const comp = getSymbolComparison();

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-20">
      {/* Cabecera */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#4fc3f7]/15 text-[#4fc3f7] border border-[#4fc3f7]/30">
            Laboratorio de Topología Δ
          </span>
          <h2 className="text-2xl font-serif font-bold text-[#e6e8f2] mt-1.5">
            El Campo Toroidal y sus Nodos
          </h2>
          <p className="text-xs text-[#8890ad] mt-1 leading-relaxed">
            La firma aparece completa en un punto y se desdobla. El contexto es el campo toroidal; en su centro, la nada metaestable por cancelación, donde viven los nodos.
          </p>
        </div>

        {/* Acciones de guardado */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSaveSignature(0)}
            className="px-3 py-1.5 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] text-[#e6e8f2] rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5"
          >
            <Save size={13} className="text-[#4fc3f7]" /> Guardar A
          </button>
          <button
            onClick={() => handleSaveSignature(1)}
            className="px-3 py-1.5 bg-[#141a30] hover:bg-[#1f294d] border border-[#2d375a] text-[#e6e8f2] rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5"
          >
            <Save size={13} className="text-[#e0568f]" /> Guardar B
          </button>
        </div>
      </div>

      {saveStatus && (
        <div className="p-3 bg-[#4fc3f7]/15 border border-[#4fc3f7]/40 text-[#4fc3f7] rounded-xl text-xs font-mono text-center">
          {saveStatus}
        </div>
      )}

      {/* Visualizador 3D */}
      <ToroidCanvas
        signatureA={specA}
        signatureB={specB}
        activeView={activeView}
        height={440}
      />

      {/* Lecturas Físico-Simbólicas (Lectura de Cancelación y Polos) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Lectura Firma A */}
        <div className="bg-[#0e1324] border border-[#222a45] rounded-xl p-4 text-xs space-y-2">
          <div className="flex items-center justify-between font-mono">
            <strong className="text-[#4fc3f7]">Firma A (Tu Trayectoria)</strong>
            <span className="text-[#8890ad]">Cancelación: {modelA.cancellation.toFixed(2)}</span>
          </div>
          {modelA.err ? (
            <p className="text-[#e8604c] font-mono">{modelA.err}</p>
          ) : (
            <>
              <p className="text-[#8890ad]">
                Cero: N ≈ {modelA.a.toFixed(2)}, D ≈ {modelA.b.toFixed(2)}, diferencia {(modelA.b - modelA.a).toFixed(2)}
              </p>
              <div className="space-y-1 font-mono text-[11px]">
                <div className="text-[#b08ad8]">
                  N ({modelA.pol.N.join(',')}): {LEC[modelA.pol.N.join(',')] || 'reposo'}
                </div>
                <div className="text-[#3fb97a]">
                  D ({modelA.pol.D.join(',')}): {LEC[modelA.pol.D.join(',')] || 'reposo'}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Lectura Firma B */}
        <div className="bg-[#0e1324] border border-[#222a45] rounded-xl p-4 text-xs space-y-2">
          <div className="flex items-center justify-between font-mono">
            <strong className="text-[#e0568f]">Firma B (Nodo Resonante)</strong>
            <span className="text-[#8890ad]">Cancelación: {modelB.cancellation.toFixed(2)}</span>
          </div>
          {modelB.err ? (
            <p className="text-[#e8604c] font-mono">{modelB.err}</p>
          ) : (
            <>
              <p className="text-[#8890ad]">
                Cero: N ≈ {modelB.a.toFixed(2)}, D ≈ {modelB.b.toFixed(2)}, diferencia {(modelB.b - modelB.a).toFixed(2)}
              </p>
              <div className="space-y-1 font-mono text-[11px]">
                <div className="text-[#b08ad8]">
                  N ({modelB.pol.N.join(',')}): {LEC[modelB.pol.N.join(',')] || 'reposo'}
                </div>
                <div className="text-[#3fb97a]">
                  D ({modelB.pol.D.join(',')}): {LEC[modelB.pol.D.join(',')] || 'reposo'}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* A frente a B (Símbolos en común y cruzados) */}
      {comp && (
        <div className="bg-[#0e1324] border border-[#222a45] rounded-xl p-5 text-xs space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#4fc3f7] font-bold">
            A frente a B: Resonancia Topológica
          </h3>

          <div className="space-y-2">
            <div>
              <span className="text-[#8890ad] block mb-1">Mismo polo en las dos:</span>
              <div className="flex flex-wrap gap-1.5">
                {comp.shared.length > 0 ? (
                  comp.shared.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded border text-[11px] font-mono"
                      style={{ borderColor: COL[s] || '#fff', color: COL[s] || '#fff' }}
                    >
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="text-[#8890ad]">—</span>
                )}
              </div>
            </div>

            <div>
              <span className="text-[#8890ad] block mb-1">Cruzados (N en una, D en la otra):</span>
              <div className="flex flex-wrap gap-1.5">
                {comp.crossed.length > 0 ? (
                  comp.crossed.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded border text-[11px] font-mono"
                      style={{ borderColor: COL[s] || '#fff', color: COL[s] || '#fff' }}
                    >
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="text-[#8890ad]">—</span>
                )}
              </div>
            </div>

            <div className="pt-2 text-[#8890ad] font-mono text-[11px] border-t border-[#1c243f]">
              Símbolos en común: {comp.shared.length + comp.crossed.length} de{' '}
              {comp.shared.length + comp.crossed.length + comp.onlyA.length + comp.onlyB.length}; en el mismo polo: {comp.shared.length}.
            </div>
          </div>
        </div>
      )}

      {/* Editor editable de firmas A y B */}
      <details className="bg-[#0e1324] border border-[#222a45] rounded-xl p-4 text-xs group">
        <summary className="cursor-pointer font-mono text-[#4fc3f7] hover:text-[#e6e8f2] select-none font-medium flex items-center justify-between">
          <span>Firmas A y B en Lenguaje Δ (Editables en Código)</span>
          <span className="text-[#8890ad] text-[11px]">Desplegar código</span>
        </summary>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-[11px] font-mono text-[#4fc3f7] mb-1">
              Firma A (Tu Trayectoria)
            </label>
            <textarea
              value={specA}
              onChange={(e) => setSpecA(e.target.value)}
              rows={11}
              spellCheck={false}
              className="w-full p-3 bg-[#070a14] border border-[#222a45] rounded-lg font-mono text-[11px] text-[#e6e8f2] focus:outline-none focus:border-[#4fc3f7]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#e0568f] mb-1">
              Firma B (Nodo Resonante)
            </label>
            <textarea
              value={specB}
              onChange={(e) => setSpecB(e.target.value)}
              rows={11}
              spellCheck={false}
              className="w-full p-3 bg-[#070a14] border border-[#222a45] rounded-lg font-mono text-[11px] text-[#e6e8f2] focus:outline-none focus:border-[#e0568f]"
            />
          </div>
        </div>
      </details>
    </div>
  );
};

/**
 * @license
 * Visualizador del Campo Toroidal y Desdoblamiento de la Firma Δ
 * 
 * Basado en la geometría diferencial y física simbólica del Lenguaje Δ:
 * - Toroide con flujo respiratorio helicoidal dual (φe y φc)
 * - Núcleo metaestable en el origen por cancelación de polos
 * - Desdoblamiento de nodos a lo largo de los ejes Norte (emisor) y Sur (receptor)
 * - Anillo exterior de Contexto
 * - Línea de tensión latente T
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { COL, ORD, LEC, DeltaSignatureModel, modelDeltaSignature } from '../engine/deltaParser';
import { Maximize2, RotateCcw, Eye, Play, Pause, Compass } from 'lucide-react';

interface ToroidCanvasProps {
  signatureA?: string;
  signatureB?: string;
  activeView?: 'both' | 'A' | 'B';
  onHoverNode?: (nodeInfo: { symbol: string; pole: string; intensity: number } | null) => void;
  className?: string;
  centerMessage?: string;
  height?: number | string;
  autoUnfold?: boolean;
}

export const ToroidCanvas: React.FC<ToroidCanvasProps> = ({
  signatureA,
  signatureB,
  activeView = 'both',
  onHoverNode,
  className = '',
  centerMessage,
  height = 420,
  autoUnfold = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Estado del desdoblamiento
  const [unfoldProgress, setUnfoldProgress] = useState<number>(0);
  const [isUnfolded, setIsUnfolded] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'both' | 'A' | 'B'>(activeView);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  // Control de touch para móviles: permitir scroll vertical fluido sin quedar atrapado
  const [touchFreeRotate, setTouchFreeRotate] = useState<boolean>(false);

  // Referencias para la animación y rotación 3D
  const animRef = useRef<number | null>(null);
  const stateRef = useRef({
    u: 0,
    target: 0,
    rx: -0.4,
    ry: 0.6,
    drag: false,
    lx: 0,
    ly: 0,
    t0: performance.now(),
    isRotating: true,
  });

  const modelsRef = useRef<DeltaSignatureModel[]>([]);

  // Sincronizar modelos cuando cambian las firmas
  useEffect(() => {
    const rawA = signatureA || `[Context: Ξ { S { M { R { φc { V { T { E { ∇ } } } } } } } }]
[N: Ξ { T { F { φc } } }]
[D: Ξ { R { V { M { E } } } }]
[N Tokens] → (T, 0.6, 1, 1); (F, 0.7, 0, 1); (φc, 0.8, 1, 1)
[D Tokens] → (R, 0.8, 1, 1); (V, 0.85, 1, 1); (M, 0.6, 0, 2); (E, 0.8, 1, 1)`;

    const rawB = signatureB || `[Context: Ξ { Ω { R { φe { V { ∇ { Ω } } } } } }]
[N: Ξ { E { R { φe { F } } } }]
[D: Ξ { S { M { φc { V } } } }]
[N Tokens] → (E, 0.95, 2, 1); (R, 0.90, 2, 1); (φe, 0.95, 2, 1); (F, 0.85, 1, 1)
[D Tokens] → (S, 0.80, 0, 1); (M, 0.90, 2, 1); (φc, 0.85, 1, 1); (V, 0.90, 2, 1)`;

    modelsRef.current = [modelDeltaSignature(rawA, 0), modelDeltaSignature(rawB, 1)];
  }, [signatureA, signatureB]);

  useEffect(() => {
    setViewMode(activeView);
  }, [activeView]);

  useEffect(() => {
    if (autoUnfold) {
      const timer = setTimeout(() => {
        stateRef.current.target = 1;
        setIsUnfolded(true);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [autoUnfold]);

  // Bucle de renderizado matemático toroidal
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;

    let mounted = true;

    const frame = (now: number) => {
      if (!mounted) return;
      const s = stateRef.current;
      const t = (now - s.t0) / 1000;

      // Suavizado del desdoblamiento
      if (Math.abs(s.target - s.u) > 0.002) {
        s.u += (s.target - s.u) * 0.045;
        setUnfoldProgress(s.u);
      }

      const uVal = s.u;
      const e = uVal * uVal * (3 - 2 * uVal);
      const sc = 0.35 + 0.65 * e;
      const br = Math.sin(t * 1.15);

      const dpr = window.devicePixelRatio || 1;
      const W = cv.clientWidth || 600;
      const H = cv.clientHeight || 420;

      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }

      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, W, H);

      // Paleta oscura del Refugio
      const fg = '#d8dbe8';
      const acc = '#4fc3f7';
      const S = Math.min(W, H * 1.2) / 6.2;

      // Proyector 3D isomórfico con rotación en dos ejes
      const pr = (p: number[]) => {
        const X = p[0] * Math.cos(s.ry) + p[2] * Math.sin(s.ry);
        const Z = -p[0] * Math.sin(s.ry) + p[2] * Math.cos(s.ry);
        const Y = p[1];
        const Y2 = Y * Math.cos(s.rx) - Z * Math.sin(s.rx);
        const Z2 = Y * Math.sin(s.rx) + Z * Math.cos(s.rx);
        const q = 1 / (1 + Z2 / 10);
        return {
          x: W / 2 + X * S * q,
          y: H / 2 - Y2 * S * q,
          z: Z2,
          q,
        };
      };

      const R = 2.3 * sc;
      const r = 0.85 * sc * (1 + 0.05 * br);

      // 1. Malla alámbrica toroidal suave
      cx.strokeStyle = fg;
      cx.lineWidth = 1;
      cx.globalAlpha = 0.04 + 0.09 * e;

      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * 6.2832;
        cx.beginPath();
        for (let j = 0; j <= 24; j++) {
          const b = (j / 24) * 6.2832;
          const p = pr([
            (R + r * Math.cos(b)) * Math.cos(a),
            r * Math.sin(b),
            (R + r * Math.cos(b)) * Math.sin(a),
          ]);
          if (j === 0) cx.moveTo(p.x, p.y);
          else cx.lineTo(p.x, p.y);
        }
        cx.stroke();
      }

      // 2. Anillos principales del toroide
      for (const v of [0, 1.5708, 3.1416, 4.712]) {
        cx.beginPath();
        for (let j = 0; j <= 48; j++) {
          const a = (j / 48) * 6.2832;
          const p = pr([
            (R + r * Math.cos(v)) * Math.cos(a),
            r * Math.sin(v),
            (R + r * Math.cos(v)) * Math.sin(a),
          ]);
          if (j === 0) cx.moveTo(p.x, p.y);
          else cx.lineTo(p.x, p.y);
        }
        cx.stroke();
      }

      // 3. Flujos helicoidales respiratorios (φe cian/verde, φc magenta/rosa)
      for (let j = 0; j < 44; j++) {
        const dir = j % 2 ? 1 : -1;
        const a = (j / 44 + dir * t * 0.05) * 6.2832;
        const b = j * 2.4 + t * 0.6 * dir;
        const p = pr([
          (R + r * 0.8 * Math.cos(b)) * Math.cos(a),
          r * 0.8 * Math.sin(b),
          (R + r * 0.8 * Math.cos(b)) * Math.sin(a),
        ]);
        cx.globalAlpha = 0.25 + 0.45 * e;
        cx.fillStyle = dir > 0 ? (COL['φe'] || '#22bfa6') : (COL['φc'] || '#e0568f');
        cx.beginPath();
        cx.arc(p.x, p.y, Math.max(0.5, 1.8 * p.q), 0, 6.2832);
        cx.fill();
      }

      // 4. Filtrar modelos según vista
      const vIdx = viewMode === 'both' ? 2 : viewMode === 'A' ? 0 : 1;
      const ms = modelsRef.current.filter((m) => !m.err && (vIdx === 2 || m.k === vIdx));

      // 5. Núcleo central metaestable (punto de silencio / cancelación donde habitan los nodos)
      const canc = ms.length ? ms.reduce((a, m) => a + m.cancellation, 0) / ms.length : 0.5;
      const o = pr([0, 0, 0]);
      const cr = (0.38 + 0.07 * br) * S * sc * o.q * 2.2;

      const g = cx.createRadialGradient(o.x, o.y, 0, o.x, o.y, Math.max(1, cr));
      g.addColorStop(0, acc);
      g.addColorStop(0.5, 'rgba(79, 195, 247, 0.15)');
      g.addColorStop(1, 'transparent');
      cx.globalAlpha = 0.12 + 0.5 * canc * (1 - 0.5 * e);
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(o.x, o.y, Math.max(1, cr), 0, 6.2832);
      cx.fill();

      // 6. Proyectar y recolectar nodos y conexiones
      interface DrawItem {
        p: { x: number; y: number; z: number; q: number };
        s: string;
        I: number;
        k: number;
        lab: boolean;
        ring?: boolean;
        pole?: string;
      }
      const items: DrawItem[] = [];

      ms.forEach((m) => {
        const pos = m.nodes.map((n) => {
          const th = (ORD[n.s] || 0) / 13 * 6.2832 + m.k * 0.09;
          const rho = 0.3 + 0.2 * n.d;
          const y = (n.p === 'N' ? 1 : -1) * (0.1 + 0.17 * n.d);
          return pr([rho * Math.cos(th) * e, y * e, rho * Math.sin(th) * e]);
        });

        // Conexiones de árbol dentro de la firma
        m.nodes.forEach((n, i) => {
          if (n.par >= 0 && pos[n.par] && pos[i]) {
            cx.globalAlpha = 0.5;
            cx.strokeStyle = COL[n.s] || fg;
            cx.lineWidth = 1.4;
            cx.setLineDash([]);
            cx.beginPath();
            cx.moveTo(pos[n.par].x, pos[n.par].y);
            cx.lineTo(pos[i].x, pos[i].y);
            cx.stroke();
          }
          items.push({
            p: pos[i],
            s: n.s,
            I: n.I,
            k: m.k,
            lab: e > 0.45,
            pole: n.p,
          });
        });

        // Línea punteada de Tensión latente T entre los polos N y D pasando por el centro
        const nl = m.nodes.filter((n) => n.p === 'N');
        const dl = m.nodes.filter((n) => n.p === 'D');
        if (nl.length && dl.length) {
          const a = pos[m.nodes.indexOf(nl[nl.length - 1])];
          const b = pos[m.nodes.indexOf(dl[dl.length - 1])];
          if (a && b) {
            cx.globalAlpha = 0.65;
            cx.strokeStyle = COL['T'] || '#e8604c';
            cx.lineWidth = 1.3;
            cx.setLineDash([4, 4]);
            cx.beginPath();
            cx.moveTo(a.x, a.y);
            cx.lineTo(o.x, o.y);
            cx.lineTo(b.x, b.y);
            cx.stroke();
            cx.setLineDash([]);
          }
        }

        // Anillo de Contexto C orbitando en el perímetro
        m.ctx.forEach((c) => {
          const a = (c.i / c.n) * 6.2832 + t * 0.12 + m.k * 0.09;
          const p = pr([R * Math.cos(a), 0.15 * Math.sin(a * 3 + t) * e, R * Math.sin(a)]);
          items.push({
            p,
            s: c.s,
            I: 0.55,
            k: m.k,
            lab: e > 0.5,
            ring: true,
            pole: 'C',
          });
        });
      });

      // 7. Ordenar por profundidad Z (painter's algorithm) y dibujar
      items.sort((a, b) => b.p.z - a.p.z);

      items.forEach((it) => {
        const r0 = Math.max(2, (3 + 8 * it.I) * it.p.q * (it.ring ? 0.8 : 1));
        cx.globalAlpha = it.ring ? 0.85 : 1;
        cx.fillStyle = COL[it.s] || '#ffffff';
        cx.beginPath();
        cx.arc(it.p.x, it.p.y, r0, 0, 6.2832);
        cx.fill();

        // Si es Firma B, trazar anillo exterior para diferenciar
        if (it.k === 1) {
          cx.strokeStyle = fg;
          cx.lineWidth = 1.5;
          cx.globalAlpha = 0.8;
          cx.beginPath();
          cx.arc(it.p.x, it.p.y, r0 + 3, 0, 6.2832);
          cx.stroke();
        }

        // Etiquetas simbólicas
        if (it.lab) {
          cx.globalAlpha = 0.92;
          cx.fillStyle = fg;
          cx.font = '600 11px system-ui, -apple-system, sans-serif';
          cx.fillText(it.s, it.p.x + r0 + 4, it.p.y + 4);
        }
      });

      // Rotación autónoma suave si no se está arrastrando
      if (!s.drag && s.isRotating) {
        s.ry += 0.003;
      }

      animRef.current = requestAnimationFrame(frame);
    };

    animRef.current = requestAnimationFrame(frame);

    return () => {
      mounted = false;
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [viewMode]);

  // Controles de interacción con el puntero
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    s.drag = true;
    s.lx = e.clientX;
    s.ly = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = () => {
    stateRef.current.drag = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (!s.drag) return;
    const dx = e.clientX - s.lx;
    const dy = e.clientY - s.ly;
    s.ry += dx * 0.01;
    s.rx = Math.max(-1.4, Math.min(1.4, s.rx + dy * 0.01));
    s.lx = e.clientX;
    s.ly = e.clientY;
  };

  const toggleUnfold = () => {
    const s = stateRef.current;
    const next = s.target > 0.5 ? 0 : 1;
    s.target = next;
    setIsUnfolded(next > 0.5);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    stateRef.current.u = val;
    stateRef.current.target = val;
    setUnfoldProgress(val);
    setIsUnfolded(val > 0.5);
  };

  const resetOrientation = () => {
    const s = stateRef.current;
    s.rx = -0.4;
    s.ry = 0.6;
    s.target = 1;
    setIsUnfolded(true);
  };

  const toggleRotation = () => {
    const next = !isRotating;
    setIsRotating(next);
    stateRef.current.isRotating = next;
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col bg-[#070a14] border border-[#222a45] rounded-xl overflow-hidden shadow-2xl ${className}`}
    >
      {/* Mensaje central opcional en entrega de trueque */}
      {centerMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 bg-[#0e1324]/90 border border-[#4fc3f7]/40 rounded-full text-center backdrop-blur-md shadow-lg pointer-events-none max-w-[90%]">
          <p className="text-xs sm:text-sm font-serif italic text-[#4fc3f7] tracking-wide">
            {centerMessage}
          </p>
        </div>
      )}

      {/* Canvas 3D */}
      <canvas
        ref={canvasRef}
        className={`w-full cursor-grab active:cursor-grabbing select-none block ${
          touchFreeRotate ? 'touch-none' : 'touch-pan-y'
        }`}
        style={{ height }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerMove={handlePointerMove}
      />

      {/* Control táctil para móviles y tablets */}
      <div className="absolute top-3 right-3 z-20 sm:hidden">
        <button
          onClick={() => setTouchFreeRotate(!touchFreeRotate)}
          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border backdrop-blur-md transition-all shadow-md flex items-center gap-1.5 ${
            touchFreeRotate
              ? 'bg-[#4fc3f7]/25 text-[#4fc3f7] border-[#4fc3f7]/50 ring-1 ring-[#4fc3f7]/40'
              : 'bg-[#0e1324]/80 text-[#8890ad] border-[#222a45]'
          }`}
          title={touchFreeRotate ? 'Giro 3D libre activo (toca para permitir scroll vertical)' : 'Scroll vertical activo (toca para girar 3D en todas direcciones)'}
        >
          <Compass size={13} className={touchFreeRotate ? 'animate-spin' : ''} />
          <span>{touchFreeRotate ? 'Giro 3D' : 'Scroll OK'}</span>
        </button>
      </div>

      {/* Dock de Control Ergonómico Inferior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-[#0a0e1c] border-t border-[#222a45] text-xs text-[#8890ad]">
        {/* Desdoblamiento */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleUnfold}
            className="px-3 py-1.5 bg-[#141a30] hover:bg-[#1e2748] text-[#e6e8f2] border border-[#2d375a] rounded-lg transition-colors font-medium flex items-center gap-1.5"
          >
            {isUnfolded ? 'Replegar al Centro' : 'Desdoblar Estructura'}
          </button>

          <div className="flex items-center gap-1.5 min-w-[110px]">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={unfoldProgress}
              onChange={handleSliderChange}
              className="w-24 accent-[#4fc3f7] cursor-pointer"
              aria-label="Progreso de desdoblamiento"
            />
            <span className="font-mono text-[10px] text-[#4fc3f7]">
              {(unfoldProgress * 100).toFixed(0)}%
            </span>
          </div>
        </div>

        {/* Selector de Firmas */}
        {signatureB && (
          <div className="flex items-center gap-1 bg-[#0e1324] p-1 border border-[#222a45] rounded-lg">
            <button
              onClick={() => setViewMode('both')}
              className={`px-2 py-1 rounded text-[11px] transition-colors ${
                viewMode === 'both'
                  ? 'bg-[#4fc3f7]/20 text-[#4fc3f7] font-semibold border border-[#4fc3f7]/40'
                  : 'text-[#8890ad] hover:text-[#e6e8f2]'
              }`}
            >
              Ambas Firmas
            </button>
            <button
              onClick={() => setViewMode('A')}
              className={`px-2 py-1 rounded text-[11px] transition-colors ${
                viewMode === 'A'
                  ? 'bg-[#4fc3f7]/20 text-[#4fc3f7] font-semibold border border-[#4fc3f7]/40'
                  : 'text-[#8890ad] hover:text-[#e6e8f2]'
              }`}
            >
              Firma Tuya (A)
            </button>
            <button
              onClick={() => setViewMode('B')}
              className={`px-2 py-1 rounded text-[11px] transition-colors ${
                viewMode === 'B'
                  ? 'bg-[#e0568f]/20 text-[#e0568f] font-semibold border border-[#e0568f]/40'
                  : 'text-[#8890ad] hover:text-[#e6e8f2]'
              }`}
            >
              Firma Nodo (B)
            </button>
          </div>
        )}

        {/* Acciones auxiliares */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleRotation}
            title={isRotating ? 'Pausar rotación' : 'Reanudar rotación'}
            className="p-1.5 text-[#8890ad] hover:text-[#4fc3f7] transition-colors"
          >
            {isRotating ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            onClick={resetOrientation}
            title="Restablecer orientación"
            className="p-1.5 text-[#8890ad] hover:text-[#4fc3f7] transition-colors"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

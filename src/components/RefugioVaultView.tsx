/**
 * @license
 * Vista de la Bóveda del Refugio y Memoria de Estructuras Δ
 * 
 * Permite a los Nodos explorar el archivo de excedentes depositados en la red,
 * inspeccionar las huellas humanas que los acompañan, y gestionar la memoria de cristales.
 */

import React, { useState, useEffect } from 'react';
import { ExcedenteDeposit } from '../engine/isomorphicBarter';
import {
  getVaultDeposits,
  getMemoriaCristales,
  saveMemoriaCristal,
  clearMemoriaCristales,
  MemoriaCristalItem,
  isSupabaseActive,
} from '../services/supabaseService';
import { Box, Feather, Image, Music, Search, Hash, Sparkles, Trash2, Eye, Compass, CloudCheck, Shield, Zap } from 'lucide-react';

interface RefugioVaultViewProps {
  onSelectDepositForToroid: (deposit: ExcedenteDeposit) => void;
  onStartRitual: () => void;
  onAnalyzeOpposites?: (deposit: ExcedenteDeposit) => void;
}

export const RefugioVaultView: React.FC<RefugioVaultViewProps> = ({
  onSelectDepositForToroid,
  onStartRitual,
  onAnalyzeOpposites,
}) => {
  const [vault, setVault] = useState<ExcedenteDeposit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [memoria, setMemoria] = useState<MemoriaCristalItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<ExcedenteDeposit | null>(null);

  useEffect(() => {
    loadVault();
    loadMemoria();
  }, []);

  const loadVault = async () => {
    setLoading(true);
    const data = await getVaultDeposits();
    setVault(data);
    setLoading(false);
  };

  const loadMemoria = () => {
    setMemoria(getMemoriaCristales());
  };

  const handleClearMemoria = () => {
    if (window.confirm('¿Borrar toda la memoria local de estructuras guardadas?')) {
      clearMemoriaCristales();
      loadMemoria();
    }
  };

  const filteredVault = vault.filter((item) => {
    const matchesType = filterType === 'all' || item.surplusType === filterType;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      item.surplusTitle.toLowerCase().includes(q) ||
      item.origen.toLowerCase().includes(q) ||
      item.fuego.toLowerCase().includes(q) ||
      item.compactFormula.toLowerCase().includes(q) ||
      item.anonymousHash.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const getSurplusIcon = (type: string) => {
    switch (type) {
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
      {/* Cabecera del Refugio */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#4fc3f7]/15 text-[#4fc3f7] border border-[#4fc3f7]/30">
              Bóveda Comunitaria
            </span>
            <span className="text-xs text-[#8890ad] font-mono flex items-center gap-1">
              {isSupabaseActive() ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3fb97a]" /> Sincronizado en Supabase
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4fc3f7]" /> Red Local Persistente
                </>
              )}
            </span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#e6e8f2] mt-1.5">
            El Refugio de Excedentes
          </h2>
          <p className="text-xs text-[#8890ad] max-w-xl mt-1 leading-relaxed">
            Aquí reposan los vestigios de Nodos que completaron El Ritual del Trueque Isomórfico. Cada depósito contiene la razón íntima del soltar y la huella de la tensión que resolvió.
          </p>
        </div>

        <button
          onClick={onStartRitual}
          className="px-5 py-2.5 bg-[#4fc3f7] hover:bg-[#68d1ff] text-[#070a14] rounded-xl font-mono text-xs font-bold transition-all shadow-lg flex items-center gap-2 self-start md:self-auto shrink-0"
        >
          <Sparkles size={16} /> Entrar al Ritual del Pliegue
        </button>
      </div>

      {/* Filtros y Buscador */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Selector de Tipo */}
        <div className="flex items-center gap-1 bg-[#0e1324] p-1 border border-[#222a45] rounded-xl overflow-x-auto">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'Objeto', label: 'Objetos' },
            { id: 'Texto', label: 'Textos' },
            { id: 'Imagen', label: 'Imágenes' },
            { id: 'Audio', label: 'Audios' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setFilterType(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filterType === t.id
                  ? 'bg-[#4fc3f7]/20 text-[#4fc3f7] border border-[#4fc3f7]/40'
                  : 'text-[#8890ad] hover:text-[#e6e8f2]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Buscador de Estructuras */}
        <div className="relative flex-1 sm:max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8890ad]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por símbolo, hash o palabra..."
            className="w-full pl-9 pr-3 py-1.5 bg-[#0e1324] border border-[#222a45] rounded-xl text-xs text-[#e6e8f2] focus:outline-none focus:border-[#4fc3f7] placeholder-[#4f5673]"
          />
        </div>
      </div>

      {/* Cuadrícula de Depósitos */}
      {loading ? (
        <div className="text-center py-16 text-xs text-[#8890ad] font-mono">
          Sintonizando la bóveda de la red...
        </div>
      ) : filteredVault.length === 0 ? (
        <div className="text-center py-16 bg-[#0e1324] border border-[#222a45] rounded-2xl p-8">
          <p className="text-sm text-[#8890ad]">No se hallaron excedentes con ese criterio en El Refugio.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVault.map((item) => (
            <div
              key={item.id}
              className="bg-[#0e1324] border border-[#222a45] hover:border-[#35436e] rounded-xl p-5 transition-all shadow-md flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1c243f]">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#141a30] border border-[#2d375a]">
                      {getSurplusIcon(item.surplusType)}
                    </span>
                    <span className="text-[11px] font-mono text-[#8890ad]">
                      {item.surplusType}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#4fc3f7] flex items-center gap-1">
                    <Hash size={12} /> {item.anonymousHash}
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-[#e6e8f2] mt-3">
                  {item.surplusTitle}
                </h3>

                {item.archetype && (
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#4fc3f7]/10 text-[#4fc3f7] border border-[#4fc3f7]/25">
                      {item.archetype}
                    </span>
                  </div>
                )}

                {/* Fórmula individualizada única */}
                <div className="p-2.5 my-2.5 bg-[#070a14] border border-[#1c243f] rounded-lg font-mono text-xs text-[#4fc3f7] break-all select-all flex items-center justify-between gap-2">
                  <span className="font-semibold">{item.compactFormula}</span>
                  <span className="text-[10px] text-[#8890ad] shrink-0 font-mono px-1.5 py-0.5 rounded bg-[#141a30] border border-[#222a45]">
                    {item.fuegoSub ? `E{${item.fuegoSub}}` : 'Δ'}
                  </span>
                </div>

                {/* Extracto de Origen y Huella */}
                <div className="space-y-2 text-xs text-[#8890ad] mt-3 font-serif italic">
                  <p className="line-clamp-2">
                    <strong className="text-[#b08ad8] not-italic font-mono text-[10px] uppercase block">
                      Ω · El Desprendimiento:
                    </strong>
                    "{item.origen}"
                  </p>
                  <p className="line-clamp-2">
                    <strong className="text-[#a8662a] not-italic font-mono text-[10px] uppercase block">
                      M · La Huella:
                    </strong>
                    "{item.huella}"
                  </p>
                </div>
              </div>

              {/* Pie de la tarjeta */}
              <div className="pt-3 border-t border-[#1c243f] flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-[#3fb97a] truncate max-w-[45%]">
                  Fuego: {item.fuego}
                </span>

                <div className="flex items-center gap-1.5">
                  {onAnalyzeOpposites && (
                    <button
                      onClick={() => onAnalyzeOpposites(item)}
                      className="px-2.5 py-1.5 bg-[#1e1324] hover:bg-[#2c1a35] border border-[#e8604c]/40 text-[#e8604c] rounded-lg text-xs font-mono transition-colors flex items-center gap-1"
                      title="Cargar y analizar opuestos en la Mesa de Trabajo"
                    >
                      <Zap size={12} /> Cargar en Mesa
                    </button>
                  )}
                  <button
                    onClick={() => onSelectDepositForToroid(item)}
                    className="px-2.5 py-1.5 bg-[#141a30] hover:bg-[#1e2748] border border-[#2d375a] text-[#e6e8f2] rounded-lg text-xs font-mono transition-colors flex items-center gap-1"
                  >
                    <Eye size={12} /> Toroide
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECCIÓN ADICIONAL: MEMORIA DE ESTRUCTURAS GUARDADAS (PARCHE HISTÓRICO) */}
      <div className="bg-[#0e1324] border border-[#222a45] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-serif font-bold text-[#e6e8f2]">
              Memoria Local de Estructuras Guardadas
            </h3>
            <p className="text-xs text-[#8890ad]">
              Registros consolidados de firmas guardadas en el navegador con polaridades [polN, polD] y factor de cancelación.
            </p>
          </div>
          {memoria.length > 0 && (
            <button
              onClick={handleClearMemoria}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#e8604c] hover:bg-[#e8604c]/10 border border-[#e8604c]/30 flex items-center gap-1.5 transition-colors"
            >
              <Trash2 size={13} /> Borrar Memoria
            </button>
          )}
        </div>

        {memoria.length === 0 ? (
          <p className="text-xs text-[#8890ad] font-mono italic">
            No hay estructuras guardadas en memoria local aún. Guarda cualquier firma activa para contrastarla.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {memoria.map((c, i) => (
              <div
                key={i}
                className="p-3 bg-[#070a14] border-l-2 border-[#4fc3f7] border-y border-r border-[#1c243f] rounded-r-xl text-xs space-y-1"
              >
                <strong className="text-[#e6e8f2] block">{c.nombre}</strong>
                <span className="text-[#8890ad] font-mono text-[11px] block">
                  N: [{c.polN}] | D: [{c.polD}]
                </span>
                <span className="text-[#4fc3f7] font-mono text-[11px] block">
                  Cancelación: {c.canc}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

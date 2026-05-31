// src/components/layout/AcoesPrincipais.jsx
import React from 'react';

function AcoesPrincipais({ onAbrirModalTarefa, onAbrirModalGrupo }) {
  return (
    <div className="flex gap-4 mb-8">
      <button
        onClick={onAbrirModalTarefa}
        className="flex-1 bg-neon text-black font-bold py-3 rounded-lg hover:bg-[#32e011] transition-all"
      >
        + Nova Tarefa
      </button>
      <button
        onClick={onAbrirModalGrupo}
        className="flex-1 bg-[#242424] text-neon border border-neon/30 font-bold py-3 rounded-lg hover:bg-neon/10 transition-all"
      >
        + Novo Grupo
      </button>
    </div>
  );
}

export default AcoesPrincipais;
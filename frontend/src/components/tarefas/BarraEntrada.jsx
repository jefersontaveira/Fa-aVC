import React, { useState } from 'react';

export default function BarraEntrada({ onAdicionarTarefa, onAbrirModalGrupo }) {
  const [titulo, setTitulo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (titulo.trim() !== '') {
      onAdicionarTarefa(titulo);
      setTitulo('');
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      {/* Formulário para adicionar tarefa solta */}
      <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
        <input
          type="text"
          placeholder="O que você precisa fazer?"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="w-full bg-[#1a1a1a] text-white p-3 rounded-lg border border-neon/30 focus:outline-none focus:border-neon transition-colors shadow-inner"
        />
        <button
          type="submit"
          className="bg-neon text-black font-bold px-5 py-3 rounded-lg hover:bg-[#32e012] transition-colors shadow-[0_0_10px_rgba(57,255,20,0.2)]"
        >
          ➕ Tarefa
        </button>
      </form>

      {/* Botão para abrir o pop-up de Novo Grupo */}
      <button
        onClick={onAbrirModalGrupo}
        className="bg-transparent border border-[#FFD700] text-[#FFD700] font-bold px-5 py-3 rounded-lg hover:bg-[#FFD700] hover:text-black transition-colors shadow-[0_0_10px_rgba(255,215,0,0.1)] whitespace-nowrap"
      >
        ➕ Criar Grupo
      </button>
    </div>
  );
}
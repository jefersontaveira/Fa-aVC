import React, { useState } from 'react';

function NovaTarefa({ onAdicionarTarefa, onAbrirModalGrupo }) {
  const [titulo, setTitulo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    onAdicionarTarefa(titulo);
    setTitulo('');
  };

  return (
    <div className="mb-8">
      {/* Botão de Novo Grupo acima */}

      {/* Campo de Tarefa e botão + */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="O que você precisa fazer?"
          className="flex-1 bg-[#242424] border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-neon"
        />
        <button
          type="submit"
          className="bg-neon text-black font-bold px-6 py-3 rounded-lg hover:bg-green-500 transition-colors"
        >
          +
        </button>
      </form>
    </div>
  );
}

export default NovaTarefa;
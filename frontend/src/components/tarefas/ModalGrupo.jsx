import React, { useState } from 'react';

function ModalGrupo({ onFechar, onSalvar }) {
  const [nome, setNome] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nome.trim() !== '') {
      onSalvar(nome);
      setNome('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-[#1a1a1a] p-6 rounded-xl border border-neon/30 w-full max-w-sm shadow-2xl">
        <h3 className="text-[#FFD700] font-bold text-xl mb-4 tracking-wide">Novo Grupo</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome do grupo..."
            className="w-full bg-[#242424] border border-gray-700 text-white rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-neon transition-colors shadow-inner"
            autoFocus
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onFechar}
              className="text-gray-400 font-semibold px-4 py-2 hover:text-white transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-neon text-black font-bold px-5 py-2 rounded-lg hover:bg-[#32e012] transition-colors shadow-[0_0_10px_rgba(57,255,20,0.2)]"
            >
              Criar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalGrupo;
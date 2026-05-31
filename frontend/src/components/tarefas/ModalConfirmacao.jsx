import React, { useEffect } from 'react';

export default function ModalConfirmacao({ isOpen, onFechar, onConfirmar, mensagem }) {

  // Escuta os botões do teclado quando o modal abrir
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault(); // Evita que o Enter ative outros botões atrás da tela
        onConfirmar();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onFechar();
      }
    };

    // Adiciona o "ouvinte" de teclado
    window.addEventListener('keydown', handleKeyDown);

    // Remove o "ouvinte" assim que o Modal fechar para não dar conflito no resto do sistema
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onConfirmar, onFechar]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-[#1a1a1a] p-6 rounded-xl border border-red-500/50 w-full max-w-sm shadow-2xl text-center animate-fade-in">

        <div className="text-red-500 text-6xl mb-4">⚠️</div>

        <h3 className="text-white font-bold text-xl mb-2">Tem certeza?</h3>
        <p className="text-gray-400 mb-8">{mensagem}</p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onFechar}
            className="text-gray-400 font-semibold px-5 py-2 hover:text-white transition-colors"
          >
            Cancelar (Esc)
          </button>
          <button
            onClick={onConfirmar}
            className="bg-red-500 text-white font-bold px-5 py-2 rounded-lg hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.3)]"
          >
            Sim, Excluir (Enter)
          </button>
        </div>
      </div>
    </div>
  );
}
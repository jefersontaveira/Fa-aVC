import React, { useState } from 'react';

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav className="bg-[#1a1a1a] border-b border-neon/20 shadow-[0_4px_20px_rgba(57,255,20,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LOGO - Ocupa a esquerda */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <h1 className="text-white font-bold text-xl tracking-wider">
              Faça<span className="text-neon">VC</span>
            </h1>
          </div>

          {/* MENU PARA PC (Escondido no mobile, aparece a partir do tamanho 'md') */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="#" className="text-gray-300 hover:text-neon transition-colors">Tarefas</a>
            <a href="#" className="text-gray-300 hover:text-dourado transition-colors">Metas e Sonhos</a>
            <a href="#" className="text-gray-300 hover:text-neon transition-colors">Grupos</a>
          </div>

          {/* BOTÃO HAMBÚRGUER PARA MOBILE (Aparece no mobile, escondido no 'md') */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuAberto ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* MENU DROP-DOWN MOBILE (Controlado pelo botão acima) */}
      {menuAberto && (
        <div className="md:hidden bg-[#242424] border-b border-neon/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-neon hover:bg-[#1a1a1a] rounded-md">Tarefas</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-dourado hover:bg-[#1a1a1a] rounded-md">Metas e Sonhos</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-neon hover:bg-[#1a1a1a] rounded-md">Grupos</a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
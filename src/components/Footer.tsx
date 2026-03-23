import React from "react";

export const Footer = () => {
  return (
    <footer className="w-full bg-[#0d0d17] border-t border-[#48f37a]/20 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400 font-medium text-sm md:text-base">
          Desenvolvido para o Desafio Workshop Front-End - <br className="md:hidden" />
          <span className="text-[#40d3e5] font-bold tracking-wider drop-shadow-[0_0_5px_rgba(64,211,229,0.4)] ml-1">
            Carlos Alberto
          </span>
        </p>
      </div>
    </footer>
  );
};
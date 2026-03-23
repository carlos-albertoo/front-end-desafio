import React from "react";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#1a1a2e]/80 backdrop-blur-md border-b border-[#48f37a]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-center">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Rick_and_Morty.svg"
          alt="Rick and Morty Logo"
          className="h-8 md:h-12 hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(72,243,122,0.4)]"
        />
      </div>
    </header>
  );
};
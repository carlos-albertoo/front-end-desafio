"use client";
import React, { useEffect, useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface Location {
  name: string;
}

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  location: Location;
  episode: string[];
}

interface ApiResponse {
  results: Character[];
}

export const Cards = () => {
  const [data, setData] = useState<Character[]>([]);
  
  const [filtroStatus, setFiltroStatus] = useState<string>("Todos");
  const [buscaNome, setBuscaNome] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    async function consumoAPI() {
      try {
        const res = await fetch("https://rickandmortyapi.com/api/character");
        const json: ApiResponse = await res.json();
        setData(json.results);
      } catch (error) {
        console.error("Erro ao buscar personagens:", error);
      }
    }
    consumoAPI();
  }, []);

  const personagensFiltrados = data.filter((character) => {
    const matchStatus = 
      filtroStatus === "Todos" ? true :
      filtroStatus === "Vivo" ? character.status === "Alive" :
      character.status === "Dead";

    const matchNome = character.name.toLowerCase().includes(buscaNome.toLowerCase());

    return matchStatus && matchNome;
  });

  const traduzirStatus = (status: string) => {
    if (status === "Alive") return "Vivo";
    if (status === "Dead") return "Morto";
    return "Desconhecido";
  };

  const traduzirEspecie = (species: string) => {
    const traducoes: { [key: string]: string } = {
      Human: "Humano",
      Alien: "Alienígena",
      Humanoid: "Humanoide",
      unknown: "Desconhecida",
      "Mythological Creature": "Criatura Mitológica",
      Animal: "Animal",
      Robot: "Robô",
      Disease: "Doença",
    };
    return traducoes[species] || species;
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-[#1a1a2e] text-gray-200 font-sans">
      
      <Header />
      
      <main className="flex-grow w-full max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        
        <h1 className="mt-12 text-5xl font-extrabold text-center text-[#40d3e5] mb-12 tracking-tighter drop-shadow-[0_2px_2px_rgba(72,243,122,0.3)]">
          Portal de Personagens
        </h1>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-16 bg-[#252538] p-6 rounded-2xl shadow-[0_0_15px_rgba(72,243,122,0.1)] border border-gray-700">
          
          <input
            type="text"
            placeholder="Buscar viajante interdimensional..."
            value={buscaNome}
            onChange={(e) => setBuscaNome(e.target.value)}
            className="w-full md:w-1/2 px-5 py-3.5 rounded-xl border border-gray-600 bg-[#1a1a2e] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#48f37a] focus:border-[#48f37a] transition-all shadow-inner"
          />

          <select
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
            className="w-full md:w-auto px-5 py-3.5 rounded-xl border border-gray-600 bg-[#1a1a2e] text-[#48f37a] font-bold focus:outline-none focus:ring-2 focus:ring-[#48f37a] focus:border-[#48f37a] transition-all cursor-pointer shadow-inner appearance-none"
          >
            <option value="Todos">Status: Todos</option>
            <option value="Vivo">Status: Vivos</option>
            <option value="Morto">Status: Mortos</option>
          </select>

          {/* NOVO: Grupo de Botões com Ícones SVG */}
          <div className="flex bg-[#1a1a2e] border border-gray-600 rounded-xl overflow-hidden shadow-inner h-[52px]">
            {/* Botão Grade */}
            <button
              onClick={() => setViewMode("grid")}
              title="Visualização em Grade"
              className={`px-4 flex items-center justify-center transition-colors ${
                viewMode === "grid"
                  ? "bg-[#40d3e5] text-[#1a1a2e]"
                  : "text-gray-400 hover:text-[#40d3e5] hover:bg-gray-800"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </button>
            
            {/* Divisor vertical */}
            <div className="w-[1px] bg-gray-600"></div>

            {/* Botão Lista */}
            <button
              onClick={() => setViewMode("list")}
              title="Visualização em Lista"
              className={`px-4 flex items-center justify-center transition-colors ${
                viewMode === "list"
                  ? "bg-[#40d3e5] text-[#1a1a2e]"
                  : "text-gray-400 hover:text-[#40d3e5] hover:bg-gray-800"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.008v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.008v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.008v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
            </button>
          </div>
          
        </div>

        <div 
          className={
            viewMode === "grid" 
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8" 
              : "flex flex-col gap-6"
          }
        >
          {personagensFiltrados.map((character) => (
            <div 
              key={character.id} 
              className={`bg-[#252538] rounded-3xl shadow-xl overflow-hidden hover:shadow-[0_0_20px_rgba(72,243,122,0.3)] hover:border-[#48f37a] border-2 border-transparent transition-all duration-300 group ${
                viewMode === "grid" ? "flex flex-col" : "flex flex-col sm:flex-row"
              }`}
            >
              <div className={`overflow-hidden ${viewMode === "list" ? "sm:w-64 shrink-0" : ""}`}>
                <img 
                  src={character.image} 
                  alt={character.name} 
                  className={`object-cover transform group-hover:scale-110 transition-transform duration-500 ${
                    viewMode === "grid" ? "w-full h-60" : "w-full h-60 sm:h-full"
                  }`}
                />
              </div>

              <div className={`p-6 flex flex-col flex-grow relative ${viewMode === "list" ? "justify-center" : ""}`}>
                
                <h2 className="text-2xl font-bold text-gray-50 mb-1 line-clamp-1 group-hover:text-[#40d3e5] transition-colors" title={character.name}>
                  {character.name}
                </h2>

                <p className="text-[#48f37a] text-sm font-mono mb-4 truncate" title={character.species}>
                  Espécie: {traduzirEspecie(character.species)}
                </p>
                
                <div className={`text-sm text-gray-300 flex-grow ${viewMode === "list" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-3"}`}>
                  <p className="flex items-center gap-2.5">
                    <span 
                      className={`w-3.5 h-3.5 rounded-full shadow-[0_0_5px_currentColor] ${
                        character.status === "Alive" ? "bg-green-400 text-green-400" : 
                        character.status === "Dead" ? "bg-red-500 text-red-500" : 
                        "bg-gray-500 text-gray-500"
                      }`}
                    ></span>
                    <strong className="text-gray-100 font-semibold">Status:</strong> {traduzirStatus(character.status)}
                  </p>
                  
                  <p className="truncate" title={character.location.name}>
                    <strong className="text-gray-100 font-semibold">Última Localização:</strong><br/>
                    <span className="text-gray-400">{character.location.name}</span>
                  </p>
                  
                  <p>
                    <strong className="text-gray-100 font-semibold">Aparições Total:</strong><br/>
                    <span className="text-[#48f37a] font-mono text-lg">{character.episode.length}</span> <span className="text-gray-400">Episódios</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {personagensFiltrados.length === 0 && (
          <div className="text-center text-gray-400 mt-16 bg-[#252538] p-12 rounded-3xl shadow-2xl border-2 border-dashed border-gray-700">
            <p className="text-6xl mb-6">🛸</p>
            <p className="text-xl font-bold text-gray-100">Nenhum viajante encontrado nesta dimensão!</p>
            <p className="text-md mt-3 max-w-md mx-auto">Sua busca por "{buscaNome}" no universo "{filtroStatus}" não retornou resultados. Tente recalibrar sua Arma de Portais.</p>
          </div>
        )}
      </main>

      <Footer />
      
    </div>
  );
};
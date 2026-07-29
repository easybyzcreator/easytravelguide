import { useState, useEffect } from "react";
import { Backpack, Footprints, Shirt, AlertTriangle, CheckSquare, Square, Info } from "lucide-react";
import { RECOMENDACOES_GERAIS } from "../data";

const matchSearch = (text: string, query: string) => {
  if (!query) return true;
  const normText = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return normText.includes(normQuery);
};

const highlightText = (text: string, query: string) => {
  if (!query) return <span>{text}</span>;
  const normText = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normQuery = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const index = normText.toLowerCase().indexOf(normQuery.toLowerCase());
  
  if (index === -1) return <span>{text}</span>;
  
  const originalLength = query.length;
  const prefix = text.substring(0, index);
  const match = text.substring(index, index + originalLength);
  const suffix = text.substring(index + originalLength);
  
  return (
    <span>
      {prefix}
      <mark className="bg-yellow-100 text-stone-900 px-0.5 rounded font-semibold">{match}</mark>
      {suffix}
    </span>
  );
};

interface RecommendationsProps {
  searchQuery?: string;
}

export default function Recommendations({ searchQuery = "" }: RecommendationsProps) {
  const [backpackChecked, setBackpackChecked] = useState<Record<string, boolean>>({});
  const [suitChecked, setSuitChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Load state from localStorage
    const savedBackpack = localStorage.getItem("bsb_rec_backpack");
    const savedSuit = localStorage.getItem("bsb_rec_suit");

    if (savedBackpack) {
      try { setBackpackChecked(JSON.parse(savedBackpack)); } catch (e) { console.error(e); }
    }
    if (savedSuit) {
      try { setSuitChecked(JSON.parse(savedSuit)); } catch (e) { console.error(e); }
    }
  }, []);

  const toggleBackpack = (item: string) => {
    const newState = { ...backpackChecked, [item]: !backpackChecked[item] };
    setBackpackChecked(newState);
    localStorage.setItem("bsb_rec_backpack", JSON.stringify(newState));
  };

  const toggleSuit = (item: string) => {
    const newState = { ...suitChecked, [item]: !suitChecked[item] };
    setSuitChecked(newState);
    localStorage.setItem("bsb_rec_suit", JSON.stringify(newState));
  };

  return (
    <div className="space-y-6" id="recommendations-view">
      {/* Introduction Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1.5 bg-[#005C8A]" />
        <div className="flex gap-4 items-start">
          <div className="bg-[#005C8A]/5 p-3 rounded-xl text-[#005C8A] hidden sm:block">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-bold text-[#0B2545] font-serif mb-2">
              Recomendações de vestimenta e organização pessoal
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              {RECOMENDACOES_GERAIS.intro}
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Backpack & Shoes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Backpack Card */}
        <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-50 p-2 rounded-lg text-[#FF8200]">
                <Backpack className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-800 text-base">O que levar na mochila</h3>
            </div>

            <p className="text-xs text-stone-400 mb-3 uppercase tracking-wider font-bold">
              Toque para marcar como pronto
            </p>

            <div className="space-y-2.5">
              {RECOMENDACOES_GERAIS.mochila.filter(item => matchSearch(item, searchQuery)).length === 0 ? (
                <p className="text-stone-400 text-xs italic py-2">Nenhum item correspondente</p>
              ) : (
                RECOMENDACOES_GERAIS.mochila
                  .filter(item => matchSearch(item, searchQuery))
                  .map((item, idx) => {
                    const isChecked = !!backpackChecked[item];
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleBackpack(item)}
                        className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition-all ${
                          isChecked
                            ? "bg-[#00A3A6]/5 border border-[#00A3A6]/15 text-stone-500"
                            : "bg-[#FCFBF9] border border-stone-150 text-stone-700 hover:border-stone-300"
                        }`}
                      >
                        {isChecked ? (
                          <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4.5 h-4.5 text-stone-300 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-xs md:text-sm ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                          {highlightText(item, searchQuery)}
                        </span>
                      </button>
                    );
                  })
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-stone-100 bg-amber-50/20 rounded-xl p-3 border border-amber-100/50">
            <p className="text-stone-600 text-xs leading-relaxed">
              <strong>Nota:</strong> {RECOMENDACOES_GERAIS.mochilaNota}
            </p>
          </div>
        </div>

        {/* Shoes Card */}
        <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-50 p-2 rounded-lg text-[#7A9A5F]">
                <Footprints className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-800 text-base">Calçados adequados</h3>
            </div>

            <div className="space-y-3">
              {RECOMENDACOES_GERAIS.calcados.filter(item => matchSearch(item, searchQuery)).length === 0 ? (
                <p className="text-stone-400 text-xs italic py-2">Nenhum calçado correspondente</p>
              ) : (
                RECOMENDACOES_GERAIS.calcados
                  .filter(item => matchSearch(item, searchQuery))
                  .map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-[#FCFBF9] border border-stone-100 p-3 rounded-lg">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 bg-[#7A9A5F]`} />
                      <p className="text-xs md:text-sm text-stone-600 font-medium">
                        {highlightText(item, searchQuery)}
                      </p>
                    </div>
                  ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-stone-100">
            <div className="bg-amber-50 border border-amber-100 text-amber-800 text-xs p-3 rounded-xl flex gap-2.5 items-start">
              <AlertTriangle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">
                <strong>Importante:</strong> Caminharemos bastante em áreas de parque, passarelas e terra batida. O conforto nos pés é essencial para aguentar toda a programação!
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Tailoring / Suit Care Card */}
      {(RECOMENDACOES_GERAIS as any).trajeSocial && (RECOMENDACOES_GERAIS as any).trajeSocial.length > 0 && (
        <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-50 p-2 rounded-lg text-[#005C8A]">
              <Shirt className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-stone-800 text-base">Cuidados com o traje social</h3>
          </div>

          <p className="text-xs text-stone-400 mb-3 uppercase tracking-wider font-bold">
            Toque para checar as peças que já separou
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {((RECOMENDACOES_GERAIS as any).trajeSocial as string[]).filter(item => matchSearch(item, searchQuery)).length === 0 ? (
              <p className="text-stone-400 text-xs italic col-span-full py-2">Nenhum item correspondente</p>
            ) : (
              ((RECOMENDACOES_GERAIS as any).trajeSocial as string[])
                .filter(item => matchSearch(item, searchQuery))
                .map((item, idx) => {
                  const isChecked = !!suitChecked[item];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleSuit(item)}
                      className={`flex items-start gap-3 p-3 rounded-xl text-left transition-all ${
                        isChecked
                          ? "bg-[#00A3A6]/5 border border-[#00A3A6]/15 text-stone-500"
                          : "bg-[#FCFBF9] border border-stone-150 text-stone-700 hover:border-stone-300"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-stone-300 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs md:text-sm leading-tight ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                        {highlightText(item, searchQuery)}
                      </span>
                    </button>
                  );
                })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

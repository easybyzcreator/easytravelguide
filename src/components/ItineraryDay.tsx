import { useState } from "react";
import { 
  Calendar, ArrowRight, ShieldAlert, 
  UserCheck, User, CheckCircle2, AlertTriangle, Clock, Building,
  ExternalLink
} from "lucide-react";
import { DIAS_ITINERARIO } from "../data";

const getStopLinks = (stop: string, dayNum: number): { label: string; url: string }[] => {
  const lowercase = stop.toLowerCase();
  
  if (lowercase.includes("marco") || lowercase.includes("três fronteiras") || lowercase.includes("tres fronteiras")) {
    return [{ label: "Marco das 3 Fronteiras", url: "https://marcodastresfronteiras.com.br/" }];
  }
  if (lowercase.includes("aves")) {
    return [{ label: "Parque das Aves", url: "https://www.parquedasaves.com.br/" }];
  }
  if (lowercase.includes("cataratas brasil") || (lowercase.includes("cataratas") && dayNum === 2)) {
    return [{ label: "Cataratas do Iguaçu (Brasil)", url: "https://cataratasdoiguacu.com.br/" }];
  }
  if (lowercase.includes("safari") || lowercase.includes("macuco")) {
    return [{ label: "Macuco Safari", url: "https://macucosafari.com.br/" }];
  }
  if (lowercase.includes("itaipu") || lowercase.includes("usina")) {
    return [{ label: "Turismo Itaipu", url: "https://www.turismoitaipu.com.br/" }];
  }
  if (lowercase.includes("rafain") || lowercase.includes("churrascaria")) {
    return [{ label: "Churrascaria Rafain", url: "https://rafainshow.com.br/" }];
  }
  if (lowercase.includes("argentina") || lowercase.includes("nacional iguazú") || lowercase.includes("garganta") || (lowercase.includes("cataratas") && dayNum === 4)) {
    return [{ label: "Parque Nacional Iguazú (Argentina)", url: "https://iguazuargentina.com/" }];
  }
  if (lowercase.includes("hotel")) {
    return [{ label: "Hotéis em Foz", url: "https://www.google.com/maps/search/Hotels+in+Foz+do+Iguacu" }];
  }
  if (lowercase.includes("aeroporto")) {
    if (lowercase.includes("foz") || lowercase.includes("igu")) {
      return [{ label: "Aeroporto de Foz (IGU)", url: "https://www.google.com/maps/search/Aeroporto+de+Foz+do+Iguacu" }];
    }
    return [{ label: "Aeroporto de Viracopos (VCP)", url: "https://www.google.com/maps/search/Aeroporto+de+Viracopos" }];
  }
  return [];
};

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

interface ItineraryDayProps {
  dayNum: number;
  searchQuery?: string;
}

export default function ItineraryDay({ dayNum, searchQuery = "" }: ItineraryDayProps) {
  const dayData = DIAS_ITINERARIO.find(d => d.dayNum === dayNum);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  if (!dayData) {
    return <div className="text-center py-8 text-stone-500">Dia não encontrado.</div>;
  }

  const getStopIcon = (stop: string) => {
    const lowercase = stop.toLowerCase();
    if (lowercase.includes("aeroporto") || lowercase.includes("retorno")) return "✈️";
    if (lowercase.includes("hotel")) return "🏨";
    if (lowercase.includes("almoço") || lowercase.includes("jantar") || lowercase.includes("churrascaria")) return "🍽️";
    if (lowercase.includes("aves")) return "🦜";
    if (lowercase.includes("cataratas") || lowercase.includes("safari")) return "🌊";
    if (lowercase.includes("ponte") || lowercase.includes("fronteira")) return "🌉";
    if (lowercase.includes("compras") || lowercase.includes("free shop") || lowercase.includes("paraguai")) return "🛍️";
    if (lowercase.includes("itaipu") || lowercase.includes("usina")) return "⚡";
    return "📍";
  };

  return (
    <div className="space-y-6" id={`itinerary-day-${dayNum}`}>
      
      {/* Header Info Block */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1.5 bg-[#005C8A]" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2">
            <span className="bg-[#005C8A] text-white text-xs font-bold px-2.5 py-1 rounded-md">
              DIA {dayData.dayNum}
            </span>
            <span className="text-stone-400 font-bold">•</span>
            <span className="text-stone-600 text-xs font-bold tracking-wider uppercase flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              {dayData.date}
            </span>
          </div>

          <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#D4AF37]/10 text-[#a3801f] border border-[#D4AF37]/25 w-fit">
            Traje: {dayData.trajeLabel}
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-[#0B2545] font-serif tracking-tight mb-2">
          {dayData.title}
        </h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          {dayData.intro}
        </p>
      </div>

      {/* Special Day 4 Check-out alert */}
      {dayNum === 4 && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 items-start shadow-sm animate-fadeIn">
          <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-red-800 text-xs uppercase tracking-wider">Atenção ao Check-out</h4>
            <p className="text-red-700 text-xs leading-relaxed mt-0.5">
              Hoje faremos o check-out definitivo do hotel pela manhã. Suas malas de 10kg seguirão no ônibus do grupo para as atividades na Argentina e depois direto para o aeroporto de Foz. Não retornaremos ao hotel! Mantenha casaco, documentos de fronteira e medicamentos de uso contínuo fáceis de acessar na sua mochila de mão.
            </p>
          </div>
        </div>
      )}

      {/* Interactive Timeline & Program */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Building className="w-5 h-5 text-[#005C8A]" />
          <h3 className="font-bold text-stone-800 text-base">Programação do Dia</h3>
        </div>

        <p className="text-xs text-stone-400 mb-4">
          Toque em qualquer parada para destacar e ver detalhes:
        </p>

        {/* Desktop timeline horizontal representation */}
        <div className="hidden md:flex items-center justify-between gap-2 overflow-x-auto pb-4 pt-2 px-1">
          {dayData.schedule.map((stop, idx) => {
            const links = getStopLinks(stop, dayNum);
            const hasLinks = links.length > 0;
            const isSelected = activeStep === idx;
            return (
              <div key={idx} className="flex items-center flex-1 last:flex-none">
                <button
                  onClick={() => {
                    setActiveStep(isSelected ? null : idx);
                  }}
                  className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all cursor-pointer w-full max-w-[130px] relative ${
                    isSelected 
                      ? "bg-[#0B2545] border-[#0B2545] text-white shadow-md scale-105" 
                      : "bg-[#FCFBF9] border-stone-200 text-stone-700 hover:border-stone-300"
                  }`}
                >
                  {hasLinks && (
                    <span className="absolute top-1 right-1 text-[8px] bg-sky-50 text-sky-600 border border-sky-100/50 px-1 rounded font-bold scale-90">
                      Site ↗
                    </span>
                  )}
                  <span className="text-2xl mb-1">{getStopIcon(stop)}</span>
                  <span className="text-[10px] font-bold block truncate w-full" title={stop}>
                    {highlightText(stop, searchQuery)}
                  </span>
                  <span className={`text-[8px] mt-1 uppercase tracking-wider font-bold ${isSelected ? "text-[#D4AF37]" : "text-stone-400"}`}>
                    Passo {idx + 1}
                  </span>
                </button>
                
                {idx < dayData.schedule.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-stone-300 shrink-0 mx-1" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile vertical list representation */}
        <div className="md:hidden space-y-3">
          {dayData.schedule.map((stop, idx) => {
            const isActive = activeStep === idx;
            const links = getStopLinks(stop, dayNum);
            const hasLinks = links.length > 0;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveStep(isActive ? null : idx);
                }}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left ${
                  isActive
                    ? "bg-[#0B2545] border-[#0B2545] text-white shadow-md"
                    : "bg-[#FCFBF9] border-stone-150 text-stone-700 hover:border-stone-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl bg-white/10 p-1.5 rounded-lg shrink-0">
                    {getStopIcon(stop)}
                  </span>
                  <div>
                    <div className={`text-[10px] font-bold ${isActive ? "text-[#D4AF37]" : "text-stone-400"}`}>
                      PARADA {idx + 1}
                    </div>
                    <div className="text-sm font-bold leading-tight">{highlightText(stop, searchQuery)}</div>
                  </div>
                </div>
                {hasLinks ? (
                  <div className={`text-[10px] font-bold uppercase px-2 py-1 rounded flex items-center gap-1 ${
                    isActive ? "text-[#D4AF37] bg-white/15" : "text-sky-600 bg-sky-50 border border-sky-100"
                  }`}>
                    {links.length === 1 ? "Ver ↗" : "Opções ▾"}
                  </div>
                ) : (
                  isActive ? (
                    <div className="text-[10px] font-bold uppercase text-white">
                      Selecionado
                    </div>
                  ) : null
                )}
              </button>
            );
          })}
        </div>

        {/* Selected stop details and links */}
        {activeStep !== null && (() => {
          const stop = dayData.schedule[activeStep];
          const links = getStopLinks(stop, dayNum);
          return (
            <div className="mt-4 p-4 rounded-xl border border-stone-150 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fadeIn">
              <div className="flex items-center gap-3">
                <span className="text-2xl bg-white p-2 rounded-lg shadow-sm border border-stone-100 shrink-0">
                  {getStopIcon(stop)}
                </span>
                <div>
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                    Informações da Parada {activeStep + 1}
                  </div>
                  <h4 className="font-bold text-stone-850 text-sm">{stop}</h4>
                </div>
              </div>
              
              {links.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#005C8A] hover:bg-[#004a70] text-white text-[11px] font-extrabold rounded-lg shadow-sm hover:shadow active:scale-95 transition-all"
                    >
                      <span className="truncate">{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-stone-400 italic">
                  Esta parada faz parte do nosso roteiro oficial.
                </span>
              )}
            </div>
          );
        })()}
      </div>

      {/* Traje do Dia - Detailed Grid */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <UserCheck className="w-5 h-5 text-[#005C8A]" />
          <h3 className="font-bold text-stone-800 text-base">
            Traje do Dia: <span className="text-[#005C8A] font-extrabold capitalize">{dayData.trajeLabel}</span>
          </h3>
        </div>

        {/* Main Columns: Men vs Women */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Homens Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <User className="w-4 h-4 text-sky-600" />
              <h4 className="font-bold text-stone-700 text-sm">HOMENS</h4>
            </div>

            {(() => {
              const filtered = dayData.clothes.men.filter(item => matchSearch(item, searchQuery));
              if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum traje correspondente</p>;
              return (
                <ul className="space-y-2 text-xs md:text-sm pl-3 list-disc text-stone-600 leading-relaxed">
                  {filtered.map((item, idx) => (
                    <li key={idx}>{highlightText(item, searchQuery)}</li>
                  ))}
                </ul>
              );
            })()}
          </div>

          {/* Mulheres Column */}
          <div className="space-y-4 border-t md:border-t-0 md:border-l border-stone-100 pt-4 md:pt-0 md:pl-6">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <User className="w-4 h-4 text-pink-600" />
              <h4 className="font-bold text-stone-700 text-sm">MULHERES</h4>
            </div>

            {(() => {
              const filtered = dayData.clothes.women.filter(item => matchSearch(item, searchQuery));
              if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum traje correspondente</p>;
              return (
                <ul className="space-y-2 text-xs md:text-sm pl-3 list-disc text-stone-600 leading-relaxed">
                  {filtered.map((item, idx) => (
                    <li key={idx}>{highlightText(item, searchQuery)}</li>
                  ))}
                </ul>
              );
            })()}
          </div>

        </div>
      </div>

      {/* Critical Warnings / Attention Panel */}
      <div className="bg-[#FCFBF9] border border-amber-200 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1.5 bg-[#D4AF37]" />
        
        <div className="flex gap-3 items-start">
          <AlertTriangle className="w-5.5 h-5.5 text-[#D4AF37] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-[#a3801f] text-sm uppercase tracking-wider mb-1.5">
              ATENÇÃO PARA ESTE DIA
            </h3>
            <p className="text-stone-700 text-xs md:text-sm leading-relaxed font-medium">
              {dayData.attention}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

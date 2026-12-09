import { useState, useEffect } from "react";
import { 
  Info, Calendar, Briefcase, Plane, Search, 
  MapPin, AlertCircle, FileText, ChevronRight, HelpCircle, 
  Sparkles, CheckSquare, X, Phone, MessageSquare, Users, ArrowUp,
  ArrowRight
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Recommendations from "./components/Recommendations";
import ItineraryDay from "./components/ItineraryDay";
import PackingList from "./components/PackingList";
import FlightCheckIn from "./components/FlightCheckIn";
import { RECOMENDACOES_GERAIS, DIAS_ITINERARIO, BAGAGEM_INFO, EMBARQUE_INFO } from "./data";

type TabId = "recommendations" | "day1" | "day2" | "day3" | "day4" | "packing" | "checkin";

const normalizeText = (str: string) => {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};

function ContactsCard({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-white border border-stone-150 rounded-2xl p-4 shadow-sm space-y-3 ${className}`}>
      <div className="text-xs font-black tracking-wider text-stone-400 uppercase flex items-center gap-1.5">
        <Phone className="w-3.5 h-3.5 text-[#25D366]" />
        Contatos e WhatsApp
      </div>
      
      <p className="text-[11px] text-stone-500 font-medium leading-relaxed">
        Dúvidas sobre a viagem, voos ou programações? Clique abaixo para abrir diretamente o WhatsApp:
      </p>

      <div className="space-y-2 pt-1">
        {/* Patricia */}
        <a 
          href="https://wa.me/5519997474575?text=Oi%20Pati%2C%20sou%20aluno%20da%20Est%C3%A1cio%20de%20S%C3%A1%2C%20Viagem%20a%20Foz%20do%20Igua%C3%A7u%2C%20dezembro%20de%202027" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-between p-2.5 rounded-xl border border-stone-100 bg-emerald-50/10 hover:bg-emerald-50/40 transition-all group"
        >
          <div className="flex items-center gap-2.5">
            <img 
              src="https://raw.githubusercontent.com/easybyzcreator/imagens/b3f82b0861a80f5ef408357e479ba01d5cd42b1d/pwa%20etg.png" 
              alt="Patricia - Easy Travel Guide" 
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full bg-white border border-stone-100 p-0.5 object-contain shrink-0"
            />
            <div>
              <div className="text-xs font-extrabold text-stone-850">Patricia (Easy Travel Guide)</div>
              <div className="text-[10px] font-bold text-emerald-600">19 99747-4575</div>
            </div>
          </div>
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-500 fill-emerald-500 group-hover:scale-110 transition-transform shrink-0">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.466 0 9.911-4.444 9.914-9.913.002-2.651-1.02-5.143-2.876-7.001C16.408 1.83 13.915.807 11.27.807c-5.47 0-9.917 4.445-9.92 9.914-.001 1.916.481 3.5 1.433 5.097L1.82 22.18l6.59-1.74a9.882 9.882 0 0 1-1.763-.846z" />
            <path d="M17.021 14c-.26-.13-1.54-.759-1.778-.845-.238-.087-.411-.13-.584.13-.173.26-.671.845-.823 1.018-.152.173-.304.195-.564.065a7.11 7.11 0 0 1-2.095-1.29 7.842 7.842 0 0 1-1.449-1.802c-.152-.26-.016-.4.114-.53.117-.118.26-.304.39-.455.13-.152.173-.26.26-.433.087-.173.043-.325-.022-.455-.065-.13-.584-1.408-.801-1.928-.211-.51-.428-.44-.584-.448-.152-.008-.325-.01-.498-.01a.957.957 0 0 0-.693.325c-.238.26-.91.888-.91 2.164s.931 2.512 1.061 2.685c.13.173 1.833 2.799 4.441 3.926 2.186.943 2.923.864 3.423.759a2.38 2.38 0 0 0 1.583-1.114c.238-.476.325-.888.26-1.114-.065-.226-.238-.347-.498-.477z" />
          </svg>
        </a>

        {/* Group */}
        <div 
          className="flex items-center justify-between p-2.5 rounded-xl border border-[#005C8A]/10 bg-sky-50/10 transition-all select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-[#005C8A] shrink-0">
              <Users className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-stone-850">Grupo Oficial da Viagem</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("recommendations");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<{ tabId: TabId; label: string; preview: string }[]>([]);
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  // Smooth scroll when tab changes (only after user interacts with a menu item)
  useEffect(() => {
    if (!userInteracted) return;

    const container = document.getElementById("active-tab-container");
    if (container) {
      setTimeout(() => {
        container.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [activeTab, userInteracted]);

  // Monitor scroll height to show/hide floating button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollToTop(true);
      } else {
        setShowScrollToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global search implementation
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = normalizeText(searchQuery);
    const results: { tabId: TabId; label: string; preview: string }[] = [];

    // Search 1: Recommendations
    const recText = normalizeText([
      RECOMENDACOES_GERAIS.intro || "",
      ...(RECOMENDACOES_GERAIS.mochila || []),
      ...(RECOMENDACOES_GERAIS.calcados || [])
    ].join(" "));

    if (recText.includes(query)) {
      results.push({
        tabId: "recommendations",
        label: "Recomendações Gerais",
        preview: "Dicas de roupas, mochilas, calçados e cuidados com trajes."
      });
    }

    // Search 2: Days
    DIAS_ITINERARIO.forEach((day) => {
      const dayElements: string[] = [
        day.title || "",
        day.intro || "",
        ...(day.schedule || []),
        day.trajeLabel || "",
        day.attention || ""
      ];

      if (day.clothes) {
        if (day.clothes.men) dayElements.push(...day.clothes.men);
        if (day.clothes.women) dayElements.push(...day.clothes.women);
      }

      const anyDay = day as any;
      if (anyDay.duranteDia) {
        if (anyDay.duranteDia.men) dayElements.push(...anyDay.duranteDia.men);
        if (anyDay.duranteDia.women) dayElements.push(...anyDay.duranteDia.women);
      }
      if (anyDay.antesEntrada) {
        if (anyDay.antesEntrada.men) dayElements.push(...anyDay.antesEntrada.men);
        if (anyDay.antesEntrada.women) dayElements.push(...anyDay.antesEntrada.women);
      }
      if (anyDay.paraTodos) {
        dayElements.push(...anyDay.paraTodos);
      }

      const dayText = normalizeText(dayElements.join(" "));

      if (dayText.includes(query)) {
        const tabId: TabId = day.dayNum === 1 ? "day1" : day.dayNum === 2 ? "day2" : day.dayNum === 3 ? "day3" : "day4";
        results.push({
          tabId,
          label: `Dia ${day.dayNum} - ${day.date}`,
          preview: day.title
        });
      }
    });

    // Search 3: Packing
    const packText = normalizeText([
      BAGAGEM_INFO.franquia?.desc || "",
      BAGAGEM_INFO.franquia?.mochilaDesc || "",
      ...(BAGAGEM_INFO.mochilaItens || []),
      ...(BAGAGEM_INFO.malaItens || []),
      BAGAGEM_INFO.atencao || ""
    ].join(" "));

    if (packText.includes(query)) {
      results.push({
        tabId: "packing",
        label: "Bagagem - o que levar",
        preview: "Franquia de 10kg, itens na mochila, líquidos e regras."
      });
    }

    // Search 4: Flights / Check-in
    const flightText = normalizeText([
      EMBARQUE_INFO.intro || "",
      EMBARQUE_INFO.voos?.ida?.cia || "",
      EMBARQUE_INFO.voos?.ida?.origemCidade || "",
      EMBARQUE_INFO.voos?.ida?.destinoCidade || "",
      EMBARQUE_INFO.voos?.volta?.cia || "",
      EMBARQUE_INFO.voos?.volta?.origemCidade || "",
      EMBARQUE_INFO.voos?.volta?.destinoCidade || "",
      ...(EMBARQUE_INFO.antesSairCasa || []),
      ...(EMBARQUE_INFO.noAeroporto || []),
      ...(EMBARQUE_INFO.duranteVoo || []),
      ...(EMBARQUE_INFO.retornoRio || []),
      EMBARQUE_INFO.atencaoGrupo || ""
    ].join(" "));

    if (flightText.includes(query)) {
      results.push({
        tabId: "checkin",
        label: "Embarque e check-in",
        preview: "Dados dos voos, checklists pré-viagem, embarque e retorno."
      });
    }

    setSearchResults(results);
  }, [searchQuery]);

  const selectTab = (tabId: TabId) => {
    setActiveTab(tabId);
    setUserInteracted(true);
    setSearchResults([]);
  };

  const tabs = [
    { 
      id: "recommendations" as TabId, 
      label: "Recomendações Gerais", 
      subtitle: "Calçados, mochilas e trajes",
      icon: FileText, 
      color: "text-[#005C8A] bg-sky-50" 
    },
    { 
      id: "day1" as TabId, 
      label: "Dia 1 - 13 de Dezembro", 
      subtitle: "Chegada e 3 Fronteiras",
      icon: Calendar, 
      color: "text-[#7A9A5F] bg-emerald-50" 
    },
    { 
      id: "day2" as TabId, 
      label: "Dia 2 - 14 de Dezembro", 
      subtitle: "Cataratas e Parque das Aves",
      icon: Calendar, 
      color: "text-[#D4AF37] bg-amber-50" 
    },
    { 
      id: "day3" as TabId, 
      label: "Dia 3 - 15 de Dezembro", 
      subtitle: "Paraguai e Itaipu",
      icon: Calendar, 
      color: "text-red-500 bg-red-50" 
    },
    { 
      id: "day4" as TabId, 
      label: "Dia 4 - 16 de Dezembro", 
      subtitle: "Cataratas Arg e Retorno",
      icon: Calendar, 
      color: "text-purple-500 bg-purple-50" 
    },
    { 
      id: "packing" as TabId, 
      label: "Bagagem - o que levar", 
      subtitle: "Franquia 10kg e mochila",
      icon: Briefcase, 
      color: "text-orange-500 bg-orange-50" 
    },
    { 
      id: "checkin" as TabId, 
      label: "Embarque e check-in", 
      subtitle: "Dados de voos e checklists",
      icon: Plane, 
      color: "text-indigo-500 bg-indigo-50" 
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-stone-800 flex flex-col font-sans selection:bg-[#00A3A6]/10" id="app-root">
      {/* Top Brand Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-5 md:py-8 space-y-5" id="main-content">
        
        {/* Global Search and Quick Help Bar */}
        <div className="bg-white border border-stone-150 rounded-2xl p-3 shadow-sm flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-stone-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pesquisar instrução (ex: terno, 10kg, remédio)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 text-xs bg-[#FCFBF9] border border-stone-150 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#005C8A] focus:border-[#005C8A] transition-all placeholder-stone-400 font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2 shrink-0">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-150 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00A3A6] animate-pulse" />
              Guia Offline Ativo
            </span>
          </div>
        </div>

        {/* Search Results Dropdown */}
        {searchResults.length > 0 && (
          <div className="bg-white border-2 border-[#005C8A]/20 rounded-2xl p-4 shadow-md space-y-2.5 animate-fadeIn">
            <div className="text-xs font-bold text-[#005C8A] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Resultados de Busca Encontrados:
            </div>
            
            <div className="divide-y divide-stone-100 max-h-52 overflow-y-auto">
              {searchResults.map((result, index) => (
                <button
                  key={index}
                  onClick={() => selectTab(result.tabId)}
                  className="w-full text-left py-2.5 hover:bg-[#FCFBF9] transition-all flex items-center justify-between group px-1 rounded-lg"
                >
                  <div>
                    <div className="text-xs font-bold text-stone-850 group-hover:text-[#005C8A] transition-colors">
                      {result.label}
                    </div>
                    <div className="text-[11px] text-stone-500 line-clamp-1">
                      {result.preview}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-[#005C8A] transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {searchQuery && searchResults.length === 0 && (
          <div className="bg-stone-50 border border-stone-150 rounded-2xl p-4 text-center text-xs text-stone-500 font-medium">
            Nenhuma instrução ou detalhe encontrado para "{searchQuery}". Tente outro termo!
          </div>
        )}

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
          
          {/* Navigation Sidebar (Vertical Stack) */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-4 z-30">
            
            {/* Menu Header Card */}
            <div className="bg-white border border-stone-150 rounded-2xl p-4 shadow-sm">
              <div className="text-xs font-black tracking-wider text-stone-400 uppercase mb-3 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#005C8A]" />
                Abas do Guia de Bolso
              </div>
              
              {/* Vertical stacked buttons */}
              <div className="flex flex-col gap-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setUserInteracted(true);
                      }}
                      className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer border group ${
                        isActive
                          ? "bg-[#0B2545] border-[#0B2545] text-white shadow-md shadow-[#0B2545]/15"
                          : "bg-[#FCFBF9] hover:bg-white border-stone-200 text-stone-700 hover:border-stone-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg shrink-0 transition-colors ${
                          isActive ? "bg-white/10" : "bg-white border border-stone-100"
                        }`}>
                          <IconComponent className={`w-4.5 h-4.5 ${isActive ? "text-[#D4AF37]" : "text-stone-500"}`} />
                        </div>
                        <div>
                          <div className={`text-xs font-extrabold tracking-tight ${isActive ? "text-white" : "text-stone-850"}`}>
                            {tab.label}
                          </div>
                          <div className={`text-[10px] font-medium ${isActive ? "text-stone-300" : "text-stone-400"}`}>
                            {tab.subtitle}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                        isActive ? "text-[#D4AF37]" : "text-stone-300"
                      }`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Emergency Support & WhatsApp Contacts Card (Desktop) */}
            <ContactsCard className="hidden lg:block" />

          </div>

          {/* Active Content Column */}
          <div className="lg:col-span-8 space-y-4" id="active-tab-container">
            {activeTab === "recommendations" && <Recommendations searchQuery={searchQuery} />}
            {activeTab === "day1" && <ItineraryDay dayNum={1} searchQuery={searchQuery} />}
            {activeTab === "day2" && <ItineraryDay dayNum={2} searchQuery={searchQuery} />}
            {activeTab === "day3" && <ItineraryDay dayNum={3} searchQuery={searchQuery} />}
            {activeTab === "day4" && <ItineraryDay dayNum={4} searchQuery={searchQuery} />}
            {activeTab === "packing" && <PackingList searchQuery={searchQuery} />}
            {activeTab === "checkin" && <FlightCheckIn searchQuery={searchQuery} />}

            {/* High-fidelity navigation buttons at the end of the content */}
            {(() => {
              const currentIndex = tabs.findIndex(t => t.id === activeTab);
              const nextIndex = currentIndex !== -1 ? (currentIndex + 1) % tabs.length : 0;
              const nextTab = tabs[nextIndex];
              return (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-8 pb-4">
                  <button
                    onClick={() => {
                      setActiveTab(nextTab.id);
                      setUserInteracted(true);
                    }}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#005C8A] hover:bg-[#004a70] text-white text-xs font-extrabold transition-all shadow-sm hover:shadow-md active:scale-95 group cursor-pointer"
                  >
                    <span>Avançar para: {nextTab.label}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 text-xs font-bold transition-all shadow-sm hover:shadow active:scale-95 group cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5 text-[#005C8A] group-hover:-translate-y-0.5 transition-transform" />
                    Voltar ao Topo
                  </button>
                </div>
              );
            })()}

            {/* Emergency Support & WhatsApp Contacts Card (Mobile/Tablet) */}
            <ContactsCard className="lg:hidden mt-6" />
          </div>

        </div>

      </main>

      {/* Floating Back to Top Button */}
      {showScrollToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 p-3.5 bg-[#005C8A] hover:bg-[#004a70] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border border-white/10 flex items-center justify-center lg:bottom-8 lg:right-8"
          title="Voltar ao Topo"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="w-5.5 h-5.5" />
        </button>
      )}

      {/* High Fidelity Footer Logos */}
      <Footer />
    </div>
  );
}

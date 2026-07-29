import React, { useState, useEffect } from "react";
import { 
  Plane, MapPin, CheckSquare, 
  Square, ShieldAlert, ChevronRight, HelpCircle,
  Users, RefreshCw, QrCode, Upload, Trash2, Eye, X
} from "lucide-react";
import { EMBARQUE_INFO } from "../data";

interface FlightCheckInProps {
  searchQuery?: string;
}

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

export default function FlightCheckIn({ searchQuery = "" }: FlightCheckInProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [qrCodeIda, setQrCodeIda] = useState<string | null>(null);
  const [qrCodeVolta, setQrCodeVolta] = useState<string | null>(null);
  const [zoomedType, setZoomedType] = useState<"ida" | "volta" | null>(null);
  const [isDraggingIda, setIsDraggingIda] = useState(false);
  const [isDraggingVolta, setIsDraggingVolta] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("foz_checkin_items");
    if (saved) {
      try {
        setCheckedItems(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }

    // Load IDA (outbound) code
    const savedQrIda = localStorage.getItem("foz_flight_qrcode_ida") || localStorage.getItem("foz_flight_qrcode");
    if (savedQrIda) {
      setQrCodeIda(savedQrIda);
    }
    
    // Load VOLTA (return) code
    const savedQrVolta = localStorage.getItem("foz_flight_qrcode_volta");
    if (savedQrVolta) {
      setQrCodeVolta(savedQrVolta);
    }
  }, []);

  const processFile = (file: File, type: "ida" | "volta") => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione um arquivo de imagem válido.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        
        // Scale down to max 1080x1080
        const maxDim = 1080;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          try {
            const compressedBase64 = canvas.toDataURL("image/jpeg", 0.85);
            if (type === "ida") {
              setQrCodeIda(compressedBase64);
              localStorage.setItem("foz_flight_qrcode_ida", compressedBase64);
              localStorage.setItem("foz_flight_qrcode", compressedBase64); // legacy fallback
            } else {
              setQrCodeVolta(compressedBase64);
              localStorage.setItem("foz_flight_qrcode_volta", compressedBase64);
            }
          } catch (err) {
            console.error("Erro ao converter ou salvar imagem:", err);
            alert("Não foi possível salvar a imagem localmente. Tente uma imagem mais leve.");
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "ida" | "volta") => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file, type);
    }
  };

  const deleteQrCode = (type: "ida" | "volta") => {
    const label = type === "ida" ? "da ida" : "da volta";
    if (window.confirm(`Deseja remover o QR Code do cartão de embarque ${label}?`)) {
      if (type === "ida") {
        setQrCodeIda(null);
        localStorage.removeItem("foz_flight_qrcode_ida");
        localStorage.removeItem("foz_flight_qrcode"); // legacy
      } else {
        setQrCodeVolta(null);
        localStorage.removeItem("foz_flight_qrcode_volta");
      }
    }
  };

  const toggleItem = (key: string) => {
    const newState = { ...checkedItems, [key]: !checkedItems[key] };
    setCheckedItems(newState);
    localStorage.setItem("foz_checkin_items", JSON.stringify(newState));
  };

  const resetProgress = () => {
    if (window.confirm("Deseja redefinir os passos de embarque e check-in?")) {
      setCheckedItems({});
      localStorage.removeItem("foz_checkin_items");
    }
  };

  const sections = [
    { title: "Antes de sair de casa", list: EMBARQUE_INFO.antesSairCasa, prefix: "antes_casa_" },
    { title: "No aeroporto", list: EMBARQUE_INFO.noAeroporto, prefix: "no_aeroporto_" },
    { title: "Durante o voo", list: EMBARQUE_INFO.duranteVoo, prefix: "durante_voo_" },
    { title: "Retorno a Campinas (VCP)", list: EMBARQUE_INFO.retornoRio, prefix: "retorno_campinas_" }
  ];

  const totalItemsCount = sections.reduce((acc, sec) => acc + sec.list.length, 0);
  const checkedCount = Object.keys(checkedItems).filter(key => checkedItems[key]).length;
  const percentage = Math.round((checkedCount / totalItemsCount) * 100) || 0;

  return (
    <div className="space-y-6" id="flight-checkin-view">
      
      {/* Intro Context Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <h2 className="text-lg md:text-xl font-bold text-[#0B2545] font-serif mb-3 flex items-center gap-2">
          <Plane className="w-5.5 h-5.5 text-[#005C8A] rotate-45" />
          Embarque | Check-in e Viagem Aérea
        </h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          {EMBARQUE_INFO.intro}
        </p>
      </div>

      {/* Flight Cards Section - Real flight tickets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Flight IDA */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200 rounded-2xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#FF8200] text-white text-[10px] font-black px-3 py-1 rounded-bl-xl tracking-widest">
            {EMBARQUE_INFO.voos.ida.titulo}
          </div>

          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-xs font-bold text-orange-800 bg-orange-200/50 px-2.5 py-0.5 rounded-full">
              {EMBARQUE_INFO.voos.ida.cia}
            </span>
            <span className="text-stone-400 text-xs">•</span>
            <span className="text-stone-600 text-xs font-bold">{EMBARQUE_INFO.voos.ida.data}</span>
          </div>

          <div className="flex items-center justify-between gap-4 mt-2">
            <div>
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">{EMBARQUE_INFO.voos.ida.origemCod}</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">{EMBARQUE_INFO.voos.ida.origemCidade}</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">{EMBARQUE_INFO.voos.ida.origemHora}</span>
            </div>

            <div className="flex-1 flex flex-col items-center px-4 relative">
              <div className="h-0.5 bg-orange-300 w-full absolute top-1/2 left-0 transform -translate-y-1/2 border-dashed" />
              <Plane className="w-5 h-5 text-[#FF8200] rotate-95 bg-orange-50 z-10 px-0.5" />
            </div>

            <div className="text-right">
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">{EMBARQUE_INFO.voos.ida.destinoCod}</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">{EMBARQUE_INFO.voos.ida.destinoCidade}</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">{EMBARQUE_INFO.voos.ida.destinoHora}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-orange-200/50 flex items-center justify-between text-[11px] text-orange-800 font-bold">
            <span>Apresentação: {EMBARQUE_INFO.voos.ida.apresentacao}</span>
            <span>{EMBARQUE_INFO.voos.ida.aviso}</span>
          </div>
        </div>

        {/* Flight VOLTA */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 border border-indigo-150 rounded-2xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#005C8A] text-white text-[10px] font-black px-3 py-1 rounded-bl-xl tracking-widest">
            {EMBARQUE_INFO.voos.volta.titulo}
          </div>

          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-xs font-bold text-[#005C8A] bg-indigo-100 px-2.5 py-0.5 rounded-full">
              {EMBARQUE_INFO.voos.volta.cia}
            </span>
            <span className="text-stone-400 text-xs">•</span>
            <span className="text-stone-600 text-xs font-bold">{EMBARQUE_INFO.voos.volta.data}</span>
          </div>

          <div className="flex items-center justify-between gap-4 mt-2">
            <div>
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">{EMBARQUE_INFO.voos.volta.origemCod}</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">{EMBARQUE_INFO.voos.volta.origemCidade}</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">{EMBARQUE_INFO.voos.volta.origemHora}</span>
            </div>

            <div className="flex-1 flex flex-col items-center px-4 relative">
              <div className="h-0.5 bg-indigo-200 w-full absolute top-1/2 left-0 transform -translate-y-1/2 border-dashed" />
              <Plane className="w-5 h-5 text-[#005C8A] rotate-95 bg-indigo-50 z-10 px-0.5" />
            </div>

            <div className="text-right">
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">{EMBARQUE_INFO.voos.volta.destinoCod}</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">{EMBARQUE_INFO.voos.volta.destinoCidade}</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">{EMBARQUE_INFO.voos.volta.destinoHora}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-indigo-200/50 flex items-center justify-between text-[11px] text-[#005C8A] font-bold">
            <span>{EMBARQUE_INFO.voos.volta.aviso}</span>
            <span>{EMBARQUE_INFO.voos.volta.cia}</span>
          </div>
        </div>

      </div>

      {/* Boarding Pass / QR Code Upload Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="bg-cyan-50 text-[#00A3A6] p-2 rounded-xl">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#0B2545] text-sm md:text-base">Cartões de Embarque / QR Codes</h3>
            <p className="text-xs text-stone-500">Adicione as imagens dos seus QR Codes de ida e de volta para acesso rápido offline.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Outbound (IDA) QR Code Box */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-orange-100 text-orange-800 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Ida
              </span>
              <span className="text-xs font-bold text-stone-700">VCP → IGU (Campinas para Foz)</span>
            </div>

            {!qrCodeIda ? (
              <div 
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingIda(true);
                }}
                onDragLeave={() => setIsDraggingIda(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingIda(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) processFile(file, "ida");
                }}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-all flex flex-col justify-center items-center min-h-[180px] ${
                  isDraggingIda 
                    ? "border-[#00A3A6] bg-[#00A3A6]/5" 
                    : "border-stone-200 hover:border-stone-300 bg-stone-50/50"
                }`}
              >
                <Upload className="w-6 h-6 text-stone-400 mb-2 animate-pulse" />
                <p className="text-[11px] font-bold text-stone-700">Arraste o QR Code de ida aqui ou</p>
                
                <label className="inline-block mt-2">
                  <span className="bg-[#00A3A6] text-white hover:bg-[#008f92] text-[10px] font-black px-3.5 py-1.5 rounded-lg cursor-pointer shadow-xs transition-all inline-block uppercase tracking-wider">
                    Selecionar Imagem
                  </span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handleFileChange(e, "ida")} 
                    className="hidden" 
                  />
                </label>
                
                <p className="text-[9px] text-stone-400 font-bold uppercase tracking-wider mt-3">
                  Limite: 1080 x 1080 px (PNG, JPG)
                </p>
              </div>
            ) : (
              <div className="bg-stone-50 rounded-xl p-4 border border-stone-150 flex flex-col sm:flex-row items-center gap-4 min-h-[180px] justify-center">
                <div 
                  onClick={() => setZoomedType("ida")}
                  className="w-20 h-20 bg-white border border-stone-200 rounded-xl overflow-hidden shrink-0 shadow-sm relative cursor-zoom-in group"
                >
                  <img 
                    src={qrCodeIda} 
                    alt="QR Code Ida" 
                    className="w-full h-full object-contain p-1"
                  />
                  <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <span className="inline-block text-[9px] bg-emerald-100 text-emerald-800 font-black tracking-wider uppercase px-2 py-0.5 rounded-full mb-1">
                    ✓ Ida Salva
                  </span>
                  <p className="text-[11px] font-bold text-stone-700 leading-snug">Imagem salva e ajustada para até 1080x1080 px.</p>
                  <div className="flex items-center gap-1.5 mt-2 justify-center sm:justify-start">
                    <button 
                      onClick={() => setZoomedType("ida")}
                      className="flex items-center gap-1 bg-[#FCFBF9] border border-stone-200 text-stone-700 hover:bg-stone-100 text-[10px] font-bold px-2 py-1 rounded-lg transition-all shadow-xs cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      Ver
                    </button>
                    <button 
                      onClick={() => deleteQrCode("ida")}
                      className="flex items-center gap-1 bg-red-50 border border-red-100 text-red-600 hover:bg-red-100/50 text-[10px] font-bold px-2 py-1 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Return (VOLTA) QR Code Box */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-indigo-100 text-indigo-800 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Volta
              </span>
              <span className="text-xs font-bold text-stone-700">IGU → VCP (Foz para Campinas)</span>
            </div>

            {!qrCodeVolta ? (
              <div 
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingVolta(true);
                }}
                onDragLeave={() => setIsDraggingVolta(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingVolta(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) processFile(file, "volta");
                }}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-all flex flex-col justify-center items-center min-h-[180px] ${
                  isDraggingVolta 
                    ? "border-[#00A3A6] bg-[#00A3A6]/5" 
                    : "border-stone-200 hover:border-stone-300 bg-stone-50/50"
                }`}
              >
                <Upload className="w-6 h-6 text-stone-400 mb-2 animate-pulse" />
                <p className="text-[11px] font-bold text-stone-700">Arraste o QR Code de volta aqui ou</p>
                
                <label className="inline-block mt-2">
                  <span className="bg-[#00A3A6] text-white hover:bg-[#008f92] text-[10px] font-black px-3.5 py-1.5 rounded-lg cursor-pointer shadow-xs transition-all inline-block uppercase tracking-wider">
                    Selecionar Imagem
                  </span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handleFileChange(e, "volta")} 
                    className="hidden" 
                  />
                </label>
                
                <p className="text-[9px] text-stone-400 font-bold uppercase tracking-wider mt-3">
                  Limite: 1080 x 1080 px (PNG, JPG)
                </p>
              </div>
            ) : (
              <div className="bg-stone-50 rounded-xl p-4 border border-stone-150 flex flex-col sm:flex-row items-center gap-4 min-h-[180px] justify-center">
                <div 
                  onClick={() => setZoomedType("volta")}
                  className="w-20 h-20 bg-white border border-stone-200 rounded-xl overflow-hidden shrink-0 shadow-sm relative cursor-zoom-in group"
                >
                  <img 
                    src={qrCodeVolta} 
                    alt="QR Code Volta" 
                    className="w-full h-full object-contain p-1"
                  />
                  <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <span className="inline-block text-[9px] bg-emerald-100 text-emerald-800 font-black tracking-wider uppercase px-2 py-0.5 rounded-full mb-1">
                    ✓ Volta Salva
                  </span>
                  <p className="text-[11px] font-bold text-stone-700 leading-snug">Imagem salva e ajustada para até 1080x1080 px.</p>
                  <div className="flex items-center gap-1.5 mt-2 justify-center sm:justify-start">
                    <button 
                      onClick={() => setZoomedType("volta")}
                      className="flex items-center gap-1 bg-[#FCFBF9] border border-stone-200 text-stone-700 hover:bg-stone-100 text-[10px] font-bold px-2 py-1 rounded-lg transition-all shadow-xs cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      Ver
                    </button>
                    <button 
                      onClick={() => deleteQrCode("volta")}
                      className="flex items-center gap-1 bg-red-50 border border-red-100 text-red-600 hover:bg-red-100/50 text-[10px] font-bold px-2 py-1 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ponto de Encontro Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-sky-50 text-[#005C8A] rounded-xl shrink-0">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-extrabold text-[#0B2545] text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#005C8A]" />
            Ponto de encontro no aeroporto (ida)
          </h4>
          <p className="text-stone-700 text-xs font-bold leading-relaxed">
            {EMBARQUE_INFO.pontoEncontro}
          </p>
        </div>
      </div>

      {/* Interactive check-in helper checklists */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-bold text-stone-850 text-base">Checklist e Roteiro de Viagem</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Etapas fundamentais para sua viagem transcorrer sem imprevistos.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#FCFBF9] border border-stone-150 rounded-xl px-3 py-1.5 shrink-0 text-right">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Concluído</span>
              <span className="text-sm font-extrabold text-[#00A3A6] font-mono">
                {checkedCount} de {totalItemsCount} ({percentage}%)
              </span>
            </div>

            <button
              onClick={resetProgress}
              title="Resetar"
              className="p-2.5 rounded-xl border border-stone-200 text-stone-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-stone-100 rounded-full h-1.5 mb-6 overflow-hidden">
          <div 
            className="bg-[#00A3A6] h-full rounded-full transition-all duration-350 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Section Checklist Map */}
        <div className="space-y-6">
          {sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-3">
              <div className="flex items-center gap-2 pb-1.5 border-b border-stone-100">
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                <h4 className="font-bold text-stone-850 text-sm">{section.title}</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {(() => {
                  const filtered = section.list.filter(item => matchSearch(item, searchQuery));
                  if (filtered.length === 0) return <p className="text-stone-400 text-xs italic py-2 col-span-full">Nenhum item correspondente</p>;
                  return filtered.map((item, idx) => {
                    const originalIdx = section.list.indexOf(item);
                    const key = `${section.prefix}${originalIdx}`;
                    const isChecked = !!checkedItems[key];
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleItem(key)}
                        className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                          isChecked
                            ? "bg-[#00A3A6]/5 border-[#00A3A6]/15 text-stone-500"
                            : "bg-[#FCFBF9] border-stone-100 text-stone-700 hover:border-stone-200"
                        }`}
                      >
                        {isChecked ? (
                          <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4.5 h-4.5 text-stone-300 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-xs leading-snug ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                          {highlightText(item, searchQuery)}
                        </span>
                      </button>
                    );
                  });
                })()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dispersal Warning */}
      <div className="bg-red-50 border border-red-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex gap-3.5 items-start">
          <ShieldAlert className="w-5.5 h-5.5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-red-800 text-xs uppercase tracking-wider mb-1">Aviso Crítico de Dispersão</h4>
            <p className="text-red-700 text-xs md:text-sm font-semibold leading-relaxed">
              {EMBARQUE_INFO.atencaoGrupo}
            </p>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomedType && (
        <div 
          className="fixed inset-0 bg-stone-950/90 z-50 flex flex-col items-center justify-center p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setZoomedType(null)}
        >
          <div className="absolute top-4 right-4 text-white hover:text-stone-300 transition-colors cursor-pointer p-2 rounded-full bg-stone-900/50">
            <X className="w-6 h-6" />
          </div>
          <div 
            className="bg-white p-5 rounded-3xl max-w-sm w-full aspect-square flex flex-col items-center justify-center shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`absolute top-0 inset-x-0 text-white py-2.5 text-center text-xs font-black uppercase tracking-wider ${
              zoomedType === "ida" ? "bg-orange-600" : "bg-indigo-700"
            }`}>
              Embarque {zoomedType === "ida" ? "Ida" : "Volta"}
            </div>
            <div className="w-full flex-1 flex items-center justify-center min-h-0 mt-6">
              <img 
                src={zoomedType === "ida" ? qrCodeIda || "" : qrCodeVolta || ""} 
                alt={`Cartão de Embarque QR Code ${zoomedType === "ida" ? "Ida" : "Volta"}`} 
                className="max-w-full max-h-[220px] object-contain rounded-xl p-2"
              />
            </div>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider text-center mt-3">
              Aproxime do leitor no embarque
            </p>
          </div>
          <p className="text-stone-400 text-xs mt-4 text-center font-bold uppercase tracking-wider">
            Toque em qualquer lugar para fechar
          </p>
        </div>
      )}

    </div>
  );
}

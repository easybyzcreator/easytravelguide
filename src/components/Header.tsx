import { useState, useEffect } from "react";
import { Clock, Calendar } from "lucide-react";
import { TRIP_META } from "../data";
import fozHeaderImg from "../assets/images/foz_iguacu_header_1796775860034.jpg";

export default function Header() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    completed: false
  });

  useEffect(() => {
    const targetDate = new Date(TRIP_META.dates.start).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, completed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, completed: false });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative overflow-hidden min-h-[260px] md:min-h-[300px] flex flex-col justify-between bg-stone-950 text-white" id="main-header">
      {/* Decorative colored top line with Estácio brand colors */}
      <div className="h-1.5 w-full flex relative z-15 shrink-0">
        <div className="h-full w-1/3 bg-[#00A3A6]" /> {/* Cyan/Teal */}
        <div className="h-full w-1/3 bg-[#005C8A]" /> {/* Blue */}
        <div className="h-full w-1/3 bg-[#D4AF37]" /> {/* Golden Accent */}
      </div>

      <div className="relative flex-1 flex items-center py-8 md:py-12">
        {/* Background image - Stunning Foz do Iguaçu Cataratas landscape */}
        <img 
          src={fozHeaderImg} 
          alt="Cataratas do Iguaçu" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85 animate-fadeIn"
        />
        
        {/* Multi-layered sophisticated gradients for absolute maximum legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-stone-950/30" />

        <div className="relative z-10 max-w-4xl mx-auto w-full px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Brand and Metadata */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#00A3A6]/20 text-[#2ae2e5] text-[10px] md:text-xs font-black px-2.5 py-1 rounded-full tracking-wider uppercase border border-[#00A3A6]/30 flex items-center gap-1.5 backdrop-blur-sm">
                <span className="inline-block animate-pulse w-1.5 h-1.5 rounded-full bg-[#00A3A6]" />
                Easy Travel Guide
              </span>
              <span className="bg-[#0B3A26]/70 text-[#4ade80] text-[10px] md:text-xs font-black px-2.5 py-1 rounded-full tracking-wider uppercase border border-[#4ade80]/20 flex items-center gap-1 backdrop-blur-sm">
                ✈️ FOZ DO IGUAÇU 2027
              </span>
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl md:text-3.5xl font-black text-white tracking-tight leading-tight uppercase font-serif drop-shadow-md">
                Viagem Foz do Iguaçu 2027
              </h1>
              <p className="text-stone-200 text-xs md:text-sm font-semibold max-w-xl leading-relaxed drop-shadow">
                Uma jornada incrível de natureza, compras e cultura
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[11px] md:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
              <span>Período: 13 a 16 de Dezembro de 2027</span>
            </div>
          </div>

          {/* Countdown Widget with Dark Glass Glassmorphism */}
          <div className="bg-stone-950/65 backdrop-blur-md border border-white/10 rounded-2xl p-4.5 flex items-center gap-4 shadow-2xl self-start md:self-center max-w-sm w-full md:w-auto">
            <div className="bg-white/10 p-3 rounded-xl text-[#D4AF37] border border-white/5">
              <Clock className="w-5.5 h-5.5" />
            </div>

            <div className="flex-1">
              <div className="text-[9px] md:text-[10px] text-stone-300 uppercase font-extrabold tracking-wider mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#00A3A6]" />
                Tempo para o Embarque
              </div>

              {timeLeft.completed ? (
                <div className="text-xs md:text-sm font-black text-[#00A3A6] animate-pulse uppercase tracking-wider">
                  Viagem Iniciada! ✈️
                </div>
              ) : (
                <div className="flex items-baseline gap-1 text-white">
                  <span className="text-xl md:text-2xl font-black font-mono text-white">{timeLeft.days}</span>
                  <span className="text-xs text-stone-400 font-bold mr-1.5">d</span>
                  <span className="text-xl md:text-2xl font-black font-mono text-white">{timeLeft.hours}</span>
                  <span className="text-xs text-stone-400 font-bold mr-1.5">h</span>
                  <span className="text-xl md:text-2xl font-black font-mono text-white">{timeLeft.minutes}</span>
                  <span className="text-xs text-stone-400 font-bold">m</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

import { Sparkles, Compass, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-100 py-6 mt-8 shadow-inner" id="main-footer">
      <div className="max-w-4xl mx-auto px-4">
        {/* Logos section matching bottom layout of PDF pages */}
        <div className="flex flex-col items-center justify-center pt-2 pb-6 border-b border-stone-100">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
            Realização
          </span>
          <img 
            src="https://raw.githubusercontent.com/easybyzcreator/imagens/b3f82b0861a80f5ef408357e479ba01d5cd42b1d/pwa%20etg.png" 
            alt="Easy Travel Guide Logo" 
            referrerPolicy="no-referrer"
            className="h-14 w-14 object-contain rounded-xl filter drop-shadow-sm"
          />
        </div>

        {/* Footnote matching PDF decorative illustrations */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-stone-400 font-medium">
            © 2027 Easy Travel Guide • Viagem Foz do Iguaçu. Todos os direitos reservados.
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-1.5 text-[10px] text-stone-500 font-semibold bg-[#FCFBF9] border border-stone-150 py-1 px-3 rounded-full w-fit mx-auto">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00A3A6]" />
            Guia de bolso offline seguro para viajantes
          </div>
        </div>

        {/* Developed By Easy Byz Creator */}
        <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col items-center text-center" id="developer-footer">
          <span className="text-[9px] text-[#8fa0b5] font-black uppercase tracking-widest mb-3">
            Desenvolvido Por
          </span>
          <a 
            href="https://www.easybyzcreator.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col items-center transition-all hover:scale-105"
            title="Acesse Easy Byz Creator"
          >
            <img 
              src="https://raw.githubusercontent.com/easybyzcreator/imagens/f17c4a440311320da77e43ca96e5bcd6ae2d9545/logo%20easy%20byz%20-%20fundo%20transparente.png" 
              alt="Easy Byz Creator Logo" 
              referrerPolicy="no-referrer"
              className="h-24 object-contain"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

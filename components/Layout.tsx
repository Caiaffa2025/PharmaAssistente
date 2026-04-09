
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* Sidebar - Mobile: Horizontal Header, Desktop: Vertical Sidebar */}
      <nav className="w-full md:w-72 bg-[#003399] text-white p-4 md:p-8 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-4 md:gap-10 shrink-0 shadow-2xl md:shadow-none z-20">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-[#FFD100] rounded-xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative flex items-center justify-center w-10 h-10 md:w-14 md:h-14 bg-[#FFD100] rounded-2xl shadow-xl transform -rotate-3 group-hover:rotate-6 transition-transform duration-500">
                <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-8 md:h-8 text-[#003399] fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-3xl font-black tracking-tighter leading-none">
                PharmaPro
              </h1>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="bg-[#FFD100] text-[#003399] text-[9px] md:text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                  Elite
                </span>
                <span className="text-blue-200 text-[10px] font-bold uppercase tracking-tighter">Powered by Cimed</span>
              </div>
            </div>
          </div>
          <p className="text-blue-100 text-[9px] md:text-[11px] font-medium leading-tight opacity-70 border-l-2 border-[#FFD100]/50 pl-3 hidden sm:block">
            Acelerando o balcão com a<br/>
            inteligência líder do mercado.
          </p>
        </div>
        
        <div className="flex-1 md:w-full flex md:flex-col gap-4 items-center md:items-stretch">
            <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hidden md:block">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-[9px] uppercase font-black text-blue-300 tracking-widest">Motor de IA</p>
                    <span className="text-[8px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-bold uppercase">Online</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center text-lg">✨</div>
                    <span className="text-xs font-bold text-white">Gemini 3 Pro Active</span>
                </div>
            </div>

            {/* Simple status for mobile */}
            <div className="md:hidden flex items-center gap-2 bg-blue-900/50 px-4 py-2 rounded-full border border-white/10">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-widest">IA Conectada</span>
            </div>
        </div>

        <div className="hidden md:flex flex-col gap-2 mt-auto pt-8 border-t border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#FFD100] rounded-full flex items-center justify-center text-[10px] font-black text-[#003399]">C</div>
              <p className="text-[10px] text-white font-black uppercase tracking-widest">Cimed Farmacêutica</p>
            </div>
            <p className="text-[9px] text-blue-300 font-bold uppercase tracking-tighter opacity-60">
              Guia de Excelência e Performance<br/>
              © 2024 PharmaPro Platform
            </p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 md:p-10 relative selection:bg-[#FFD100] selection:text-[#003399]">
        <div className="absolute top-0 left-0 w-full h-40 bg-[#003399] md:hidden -z-10"></div>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

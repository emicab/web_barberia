import { Scissors } from "lucide-react";

export function BioProfile() {
    return (
        <div className="flex flex-col items-center gap-6 backdrop-blur-md bg-white/5 border border-white/10 p-8 shadow-2xl relative animate-in fade-in zoom-in duration-500">
            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary"></div>

            <div className="relative group cursor-pointer">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
                <div className="relative h-32 w-32 border-2 border-primary/30 bg-[#202020] flex items-center justify-center shadow-xl grayscale group-hover:grayscale-0 transition-all duration-500">
                    <Scissors className="size-16 text-primary" />
                </div>
                <div className="absolute -bottom-3 -right-3 flex items-center justify-center p-1 bg-[#1a1a1a]">
                    <div className="flex items-center gap-2 bg-[#1a1a1a] px-3 py-1 border border-primary/40 shadow-lg">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 bg-primary"></span>
                        </span>
                        <span className="text-[10px] font-black tracking-widest text-primary uppercase">
                            Abierto
                        </span>
                    </div>
                </div>
            </div>

            <div className="text-center space-y-2 pt-2">
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase font-display">
                    Sureños <span className="text-primary">Barber</span>
                </h1>
                <p className="text-gray-400 text-xs md:text-sm font-medium tracking-widest max-w-sm mx-auto leading-relaxed uppercase font-mono">
                    Cortes Premium • Ushuaia • Est. 2018
                </p>
            </div>
        </div>
    );
}

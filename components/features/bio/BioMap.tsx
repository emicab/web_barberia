export function BioMap() {
    return (
        <div className="w-full overflow-hidden border border-white/10 shadow-xl bg-[#252525] h-[250px] relative">
            <div className="absolute top-0 left-0 w-full bg-primary/80 text-[#252525] text-[10px] font-bold uppercase tracking-widest py-1 px-3 z-10 flex justify-between">
                <span>Nuestra Ubicación</span>
                <span>Ushuaia, TDF</span>
            </div>
            <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-68.324%2C-54.810%2C-68.290%2C-54.790&amp;layer=mapnik&amp;marker=-54.8019%2C-68.3030"
                className="opacity-70 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0"
            >
            </iframe>
        </div>
    );
}

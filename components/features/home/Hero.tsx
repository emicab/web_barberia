"use client";

import { Button } from "@/components/core/Button";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center p-4 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuBnWQk8Sm4BQFJRCrVT1Pe4RUAlAZBJg1OEV8jj7TgPIBToSO1bHhoUtB4U0qzxPdfbAF3-WVwDcbVDXnElPpXJKsyvx0BBx0X3TsSRUAQHM4faet62MLvnTVwXP5DCvOfXV21TmNjwANDI6-qMsUUO14rn_Jm_-IbIOUIiiqgMvaoDJa9Ys7H1nbmokhM18dMzjfsovJtwG8h6lWq0pU2399jm4QXsdrmM1fPpJ-H7kME5xVYtETmGkalHQJ5f89zlJc69_V1Of10')] bg-cover bg-center">
            <div className="absolute inset-0 bg-gradient-to-b from-[#303030]/80 via-[#303030]/60 to-[#303030]"></div>

            <div className="relative z-10 flex flex-col gap-8 text-center max-w-[900px] animate-in fade-in zoom-in duration-700">
                <div className="flex flex-col items-center">
                    <span className="text-primary font-display uppercase tracking-[0.2em] text-sm md:text-base mb-2">
                        Est. 2018 — Ushuaia
                    </span>
                    <h1 className="text-white text-6xl md:text-8xl font-display font-bold leading-none uppercase tracking-tighter drop-shadow-2xl">
                        The Art of <br />{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#e5c98d]">
                            Grooming
                        </span>
                    </h1>
                </div>

                <h2 className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-[600px] mx-auto border-l-2 border-primary pl-6 text-left backdrop-blur-sm p-4 rounded-r-lg bg-black/20">
                    Experiencia premium en el fin del mundo. Donde el estilo urbano se
                    encuentra con la precisión tradicional.
                </h2>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                    <Link href="/reservas">
                        <Button size="lg" className="w-full sm:w-auto text-lg h-14">
                            RESERVAR AHORA
                        </Button>
                    </Link>
                    <Link href="#services">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14">
                            VER SERVICIOS
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}

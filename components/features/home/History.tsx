import { Button } from "@/components/core/Button";
import { ArrowRight } from "lucide-react";

export function History() {
    return (
        <section id="story" className="bg-surface py-20 border-y border-gray-800">
            <div className="max-w-[1300px] mx-auto px-4 md:px-10">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="w-full md:w-1/2 relative group">
                        <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary z-0 group-hover:top-0 group-hover:left-0 transition-all duration-300"></div>
                        <div
                            className="relative z-10 w-full aspect-video md:aspect-square bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500"
                            style={{
                                backgroundImage:
                                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDTyIyNqCjIdAVatmzdG35VrK0iU0mPx1XHmCv87A8Y98cJ0ULwLNZXGgUe24j9CQxEXW0eO5C9SWuWhO_SuwcZ6er4DQ2NA3Y2yE88xvLxwlDyZmxkI5r7wsKxaklTOL0c36OLjmEbrDwTJoznWRekxL3jbK13OOL565LFN8DpSS0JQv-UUB8YpPFw9n2nnHpK0ETgcbog99qCKyVZw1E9juiR8kQXld2DnMmVK_Fo8vNq6NnRfpUaMINamToVeIBtSoA4kxr6DHo')",
                            }}
                        ></div>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col gap-8">
                        <div>
                            <h2 className="text-white text-4xl md:text-6xl font-display font-bold leading-tight uppercase tracking-tight">
                                Nacido en las <br />
                                <span className="text-primary">Calles de Ushuaia</span>
                            </h2>
                        </div>
                        <div className="space-y-6 text-base md:text-lg text-gray-300 leading-relaxed font-light">
                            <p>
                                Sureños encarna la resiliencia y el estilo urbano único de
                                Ushuaia. Fundada en 2018, nos propusimos crear más que solo un
                                lugar para cortar el cabello. Creamos un santuario para el
                                estilo.
                            </p>
                            <p>
                                Mezclamos técnicas de barbería tradicional transmitidas de
                                generación en generación con la estética robusta que exige la
                                vida citadina actual. Aquí en el fin del mundo, no nos
                                apresuramos. Creamos.
                            </p>
                        </div>
                        <button className="w-fit mt-4 flex items-center gap-3 text-primary font-display font-bold uppercase tracking-wider border-b border-primary pb-1 hover:text-white hover:border-white transition-all group">
                            <span>Leer Nuestra Historia Completa</span>
                            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

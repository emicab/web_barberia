import { Scissors, Flower, User } from "lucide-react";

const services = [
    {
        icon: Scissors,
        title: "Cortes Clásicos",
        description:
            "Fades precisos, trabajo de tijera y estilizado adaptado a la forma de tu cabeza. Atención estricta al detalle.",
    },
    {
        icon: Flower, /* Spa replacement */
        title: "Afeitado Toalla Caliente",
        description:
            "Afeitado tradicional con navaja, aceites esenciales y tratamiento de toalla caliente. La máxima relajación.",
    },
    {
        icon: User, /* Face replacement */
        title: "Esculpido de Barba",
        description:
            "Perfilado experto, recorte y acondicionamiento para mantener tu barba. Mantenla afilada y urbana.",
    },
];

export function Services() {
    return (
        <section id="services" className="py-20 px-4 md:px-10 max-w-[1300px] mx-auto w-full bg-[#303030]">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-gray-700 pb-8">
                <div className="flex flex-col gap-2">
                    <h2 className="text-white text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">
                        Nuestros Servicios
                    </h2>
                    <div className="h-1 w-20 bg-primary"></div>
                </div>
                <p className="text-gray-400 text-lg max-w-[500px] text-right">
                    Cuidado urbano diseñado para el caballero moderno.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="group flex flex-col gap-6 bg-surface p-8 border border-gray-700 hover:border-primary transition-colors duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300"></div>
                        <div className="size-14 bg-[#303030] border border-gray-600 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#303030] group-hover:border-primary transition-colors duration-300">
                            <service.icon className="size-8" />
                        </div>
                        <div className="flex flex-col gap-3">
                            <h3 className="text-white text-2xl font-display font-bold uppercase tracking-wide">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 font-light text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

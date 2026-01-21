"use client";

import { useState } from "react";
import { QuickBookingModal } from "./QuickBookingModal";
import { Professional } from "@/hooks/useBookingStore";

// Mock data adapting to Professional interface
const barbers = [
    {
        id: "1",
        name: "Nico",
        status: "Disponible",
        role: "Master",
        color: "bg-emerald-500",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbsWV59myrMj2un29bKxIBQrIEgQnLH3rMVQt3PQyxWT7cjl6EBguxNyoWHske0LJMWasfnFht3L8x1KPicOqyttQ2IzwA_2n7ikoM0J2XNu8UDZt8zS8SyrO8GwjXFXdEpGJAtnyFI0sWfZaXMvSlA-sbcIgl6nWrtyTARCLaxaATW_3Ewmw1Q56jVk8ONZW3dVJUmCdd5eR7Uyy_vtmWwLsiUCuZs1PqJN4Wj7MGpWWoT5RrgKu6uHzpfMpOVB4U1LaF7rlbfgA"
    },
    {
        id: "2",
        name: "Maxi",
        status: "Ocupado",
        role: "Senior",
        color: "bg-primary",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZZO8KBiVnVQEUt1KszpnWXhtcGeiJYe4K1KoYAIz1Ft1VzCu0LfjW13Kj8dlAr2pIw0okIQPh69rXHhcOvdBZC0cqSHGcIj_5WacuDZ6SdWZnZy3zpECXLRryoCb2X0AC8YM6pE7me52o5IRVjwuFAFA0_09O-wW-1hyeP8geJNsWVlMttEvx_u67zcTqbCKA1EzpTaf9V--5qTXCo5ag_emBi7s_yFiSufQCqiSTpUUGwUx8JUdI4lbP7YsqpUVvq9myuYj9jUk"
    },
    {
        id: "3",
        name: "Juan",
        status: "Franco",
        role: "Junior",
        color: "bg-red-500",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAisYuB-LCsGFTKs1930OFmER58zAO3kVq75zdSWe_G11t9oChT6RdNQUQhdPAgyKVuyY4q5jw3P1YKytET4zV40dyujiFd7bUcf9-xBGRAV1Akp3jnvUAGIw9oVC7FUz_BaKSTgJ5jISCXEZLcQ-KoBmDd0mGMg8udmmCloGqSyqypirlT9rNfNDQ6auTTPJugglvYxmHLgyQUVNoX9mxi0pTj3F9JEDn7yg5KNbtBcVVzFSiKvE1iy2Rd81tLCRDqnjEVKmQT38"
    }
];

export function BarberStatus() {
    const [selectedBarber, setSelectedBarber] = useState<Professional | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleBarberClick = (barber: any) => {
        if (barber.status === "Franco") return;

        // Map to Professional type if needed, or ensure mock matches.
        // Assuming mock matches enough for now or we just pass what we need.
        // Let's create a Professional object to be safe or update mock.
        // The modal expects Professional.

        setSelectedBarber({
            id: barber.id,
            name: barber.name,
            role: barber.role,
            image: barber.image
        });
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 shadow-xl relative w-full">
                <h2 className="text-xs font-black text-white/50 uppercase tracking-[0.25em] mb-2 text-center">
                    Estado del Equipo
                </h2>
                <p className="text-[10px] text-primary/80 uppercase tracking-wider text-center mb-6 border-b border-white/5 pb-4">
                    Seleccioná a tu barbero para reservar turno
                </p>
                <div className="grid grid-cols-3 gap-4">
                    {barbers.map((barber) => (
                        <button
                            key={barber.id}
                            onClick={() => handleBarberClick(barber)}
                            disabled={barber.status === "Franco"}
                            className={`group flex flex-col items-center p-0 border border-transparent transition-all duration-300 pb-3 overflow-hidden bg-white/5 relative ${barber.status === "Franco"
                                ? "opacity-30 cursor-not-allowed grayscale"
                                : "hover:border-primary/50 cursor-pointer"
                                }`}
                        >
                            <div className="relative w-full aspect-square mb-3">
                                <div
                                    className="w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-300"
                                    style={{ backgroundImage: `url('${barber.image}')` }}
                                ></div>
                                <div className="absolute top-2 right-2">
                                    <div
                                        className={`w-3 h-3 ${barber.color} shadow-sm border border-black/50`}
                                        title={barber.status}
                                    ></div>
                                </div>
                            </div>
                            <h3 className="font-bold text-white text-sm uppercase tracking-wider font-display">
                                {barber.name}
                            </h3>
                            <span
                                className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${barber.status === "Disponible"
                                    ? "text-emerald-500"
                                    : barber.status === "Ocupado"
                                        ? "text-primary"
                                        : "text-red-500"
                                    }`}
                            >
                                {barber.status}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <QuickBookingModal
                isOpen={isModalOpen}
                onOpenChange={setIsModalOpen}
                barber={selectedBarber}
            />
        </>
    );
}

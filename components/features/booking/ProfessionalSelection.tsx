"use client";

import { useBookingStore, Professional } from "@/hooks/useBookingStore";
import { Button } from "@/components/core/Button";
import { ChevronLeft } from "lucide-react";

// Updated mock to match Bio status logic
// Extended Professional interface locally or we assume it has status properties not strictly typed yet, 
// but for now we iterate over this object.
// Ideally extend the type in store, but we can just use this mock here.
const professionalsMock = [
    {
        id: "1",
        name: "Nico",
        role: "Master",
        status: "Disponible",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbsWV59myrMj2un29bKxIBQrIEgQnLH3rMVQt3PQyxWT7cjl6EBguxNyoWHske0LJMWasfnFht3L8x1KPicOqyttQ2IzwA_2n7ikoM0J2XNu8UDZt8zS8SyrO8GwjXFXdEpGJAtnyFI0sWfZaXMvSlA-sbcIgl6nWrtyTARCLaxaATW_3Ewmw1Q56jVk8ONZW3dVJUmCdd5eR7Uyy_vtmWwLsiUCuZs1PqJN4Wj7MGpWWoT5RrgKu6uHzpfMpOVB4U1LaF7rlbfgA"
    },
    {
        id: "2",
        name: "Maxi",
        role: "Senior",
        status: "Ocupado",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZZO8KBiVnVQEUt1KszpnWXhtcGeiJYe4K1KoYAIz1Ft1VzCu0LfjW13Kj8dlAr2pIw0okIQPh69rXHhcOvdBZC0cqSHGcIj_5WacuDZ6SdWZnZy3zpECXLRryoCb2X0AC8YM6pE7me52o5IRVjwuFAFA0_09O-wW-1hyeP8geJNsWVlMttEvx_u67zcTqbCKA1EzpTaf9V--5qTXCo5ag_emBi7s_yFiSufQCqiSTpUUGwUx8JUdI4lbP7YsqpUVvq9myuYj9jUk"
    },
    {
        id: "3",
        name: "Juan",
        role: "Junior",
        status: "Franco",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAisYuB-LCsGFTKs1930OFmER58zAO3kVq75zdSWe_G11t9oChT6RdNQUQhdPAgyKVuyY4q5jw3P1YKytET4zV40dyujiFd7bUcf9-xBGRAV1Akp3jnvUAGIw9oVC7FUz_BaKSTgJ5jISCXEZLcQ-KoBmDd0mGMg8udmmCloGqSyqypirlT9rNfNDQ6auTTPJugglvYxmHLgyQUVNoX9mxi0pTj3F9JEDn7yg5KNbtBcVVzFSiKvE1iy2Rd81tLCRDqnjEVKmQT38"
    }
];

interface ProfessionalSelectionProps {
    compactMode?: boolean;
}

export function ProfessionalSelection({ compactMode = false }: ProfessionalSelectionProps) {
    const { selectedProfessional, selectProfessional, selectedTime, selectTime, setStep } = useBookingStore();

    const handleContinue = () => {
        if (selectedProfessional && selectedTime) {
            setStep(3);
        }
    };

    const handleSelectProfessional = (prof: any) => {
        if (prof.status === "Franco") return;
        selectProfessional(prof);
    };

    return (
        <div className="bg-background-dark border border-white/10 p-6 md:p-8">
            {!compactMode && (
                <>
                    <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wide border-l-4 border-primary pl-3 font-display">
                        Selecciona tu Barbero
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                        {professionalsMock.map((prof) => (
                            <button
                                key={prof.id}
                                onClick={() => handleSelectProfessional(prof)}
                                disabled={prof.status === "Franco"}
                                className={`group relative border text-left transition-all ${prof.status === "Franco"
                                        ? "opacity-40 grayscale cursor-not-allowed border-white/5 bg-white/5"
                                        : selectedProfessional?.id === prof.id
                                            ? "bg-surface border-primary ring-1 ring-primary cursor-pointer"
                                            : "bg-surface border-white/10 hover:border-primary/50 cursor-pointer"
                                    }`}
                            >
                                <div className="w-full aspect-square overflow-hidden bg-gray-800 relative">
                                    <div
                                        className={`w-full h-full bg-cover bg-center transition-all duration-300 ${selectedProfessional?.id === prof.id ? "grayscale-0" : prof.status === 'Franco' ? "grayscale" : "grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"}`}
                                        style={{ backgroundImage: `url('${prof.image}')` }}
                                    ></div>
                                    {/* Status Indicator inside card */}
                                    <div className="absolute top-2 right-2">
                                        <div
                                            className={`size-3 rounded-full border border-black/50 shadow-sm ${prof.status === "Disponible" ? "bg-emerald-500" :
                                                    prof.status === "Ocupado" ? "bg-primary" : "bg-red-500"
                                                }`}
                                            title={prof.status}
                                        />
                                    </div>
                                </div>
                                <div className="p-3 bg-[#2a2a2a]">
                                    <span className={`font-bold text-sm uppercase tracking-wider block ${selectedProfessional?.id === prof.id ? "text-white" : "text-gray-400 group-hover:text-white"}`}>
                                        {prof.name}
                                    </span>
                                    {/* Role removed as requested */}
                                    <span className={`text-[10px] uppercase font-bold tracking-widest ${prof.status === "Disponible" ? "text-emerald-500" :
                                            prof.status === "Ocupado" ? "text-primary" : "text-red-500"
                                        }`}>
                                        {prof.status}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </>
            )}

            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wide border-l-4 border-primary pl-3 font-display">
                Horarios Disponibles
            </h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
                {["10:00", "11:00", "14:00", "15:30", "17:00", "18:30"].map((time) => (
                    <button
                        key={time}
                        onClick={() => selectTime(time)}
                        className={`py-3 px-2 border text-sm font-medium transition-colors ${selectedTime === time ? "bg-primary border-primary text-black font-bold" : "border-white/10 bg-surface hover:bg-white/5 text-white"}`}
                    >
                        {time}
                    </button>
                ))}
            </div>

            <div className="flex justify-between p-6 border-t border-white/10 bg-surface -mx-6 -mb-6 md:-mx-8 md:-mb-8">
                <Button variant="ghost" onClick={() => setStep(1)} className="gap-2">
                    <ChevronLeft className="size-4" /> VOLVER
                </Button>
                <Button onClick={handleContinue} disabled={!selectedProfessional || !selectedTime}>
                    SIGUIENTE
                </Button>
            </div>
        </div>
    );
}

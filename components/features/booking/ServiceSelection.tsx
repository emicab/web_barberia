"use client";

import { useBookingStore, Service } from "@/hooks/useBookingStore";
import { Button } from "@/components/core/Button";
import { Scissors, Check } from "lucide-react";

const servicesMock: Service[] = [
    { id: "1", name: "Corte Clásico + Fade", duration: 30, price: 5000 },
    { id: "2", name: "Barba & Toalla Caliente", duration: 20, price: 3500 },
    { id: "3", name: "Servicio Premium Completo", duration: 50, price: 8000 },
];

export function ServiceSelection() {
    const { selectedService, selectService, setStep } = useBookingStore();

    const handleContinue = () => {
        if (selectedService) {
            setStep(2);
        }
    };

    return (
        <div className="bg-background-dark border border-white/10 p-6 md:p-8">
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wide border-l-4 border-primary pl-3 font-display">
                Elige tu estilo
            </h4>
            <div className="grid gap-4 mb-8">
                {servicesMock.map((service) => (
                    <div
                        key={service.id}
                        onClick={() => selectService(service)}
                        className={`group flex items-center gap-3 p-4 cursor-pointer transition-all border w-full max-w-full overflow-hidden ${selectedService?.id === service.id
                            ? "bg-[#383838] border-primary border-l-4"
                            : "bg-[#2a2a2a] border-[#3a3a3a] hover:border-primary/50 hover:bg-[#333333]"
                            }`}
                    >
                        <div className="flex items-center justify-center bg-[#202020] text-primary shrink-0 size-12 border border-[#333333]">
                            <Scissors className="size-5" />
                        </div>
                        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                            <p className="text-white text-base font-bold uppercase tracking-wide font-display truncate">
                                {service.name}
                            </p>
                            <p className="text-gray-400 text-xs truncate">{service.duration} min • Incluye lavado</p>
                        </div>
                        <div className="shrink-0 flex flex-col items-end gap-1 ml-2">
                            <p className="text-primary text-lg font-bold font-display">${service.price}</p>
                            {selectedService?.id === service.id && (
                                <div className="size-5 bg-primary flex items-center justify-center">
                                    <Check className="text-black size-3 font-bold" />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-end p-6 border-t border-white/10 bg-surface -mx-6 -mb-6 md:-mx-8 md:-mb-8">
                <Button onClick={handleContinue} disabled={!selectedService}>
                    SIGUIENTE
                </Button>
            </div>
        </div>
    );
}

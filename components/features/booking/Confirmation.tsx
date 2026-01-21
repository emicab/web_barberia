"use client";

import { useBookingStore } from "@/hooks/useBookingStore";
import { Button } from "@/components/core/Button";
import { ChevronLeft, CheckCircle } from "lucide-react";
import { useState } from "react";

interface ConfirmationProps {
    onFinish?: () => void;
}

export function Confirmation({ onFinish }: ConfirmationProps) {
    const { selectedService, selectedProfessional, selectedTime, setStep, resetBooking } = useBookingStore();
    const [confirmed, setConfirmed] = useState(false);

    const handleConfirm = () => {
        setConfirmed(true);
        // Aquí iría la lógica de guardado en DB
    };

    if (confirmed) {
        return (
            <div className="bg-background-dark border border-white/10 p-10 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                <div className="size-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="size-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-white uppercase font-display mb-4">¡Turno Confirmado!</h2>
                <p className="text-gray-400 max-w-md mb-8">
                    Te esperamos el día seleccionado. Se ha enviado un comprobante a tu WhatsApp.
                </p>
                <Button onClick={() => {
                    if (onFinish) {
                        onFinish();
                    } else {
                        resetBooking();
                    }
                }}>
                    VOLVER AL INICIO
                </Button>
            </div>
        )
    }

    return (
        <div className="bg-background-dark border border-white/10 p-4 md:p-8 grid md:grid-cols-2 gap-8 w-full max-w-full overflow-hidden box-border">
            <div className="w-full min-w-0">
                <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wide border-l-4 border-primary pl-3 font-display">
                    Datos del Cliente
                </h4>
                <div className="flex flex-col gap-4 w-full">
                    <div className="flex flex-col gap-2 w-full">
                        <label className="text-xs font-bold text-white uppercase tracking-widest">Nombre Completo</label>
                        <input className="w-full bg-[#252525] border border-white/10 focus:border-primary px-4 py-3 text-white outline-none min-w-0 box-border" placeholder="Ej. Juan Pérez" />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                        <label className="text-xs font-bold text-white uppercase tracking-widest">Teléfono</label>
                        <input className="w-full bg-[#252525] border border-white/10 focus:border-primary px-4 py-3 text-white outline-none min-w-0 box-border" placeholder="+54 9 ..." />
                    </div>
                </div>
            </div>

            <div>
                <div className="bg-[#2e2e2e] p-6 border border-white/10">
                    <h5 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-wide border-b border-white/10 pb-3">
                        Resumen del Turno
                    </h5>
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-400 uppercase">Servicio</span>
                            <span className="text-white font-bold text-right">{selectedService?.name}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400 uppercase">Barbero</span>
                            <span className="text-white font-bold">{selectedProfessional?.name}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400 uppercase">Hora</span>
                            <span className="text-white font-bold">{selectedTime} hs</span>
                        </div>
                        <div className="h-px bg-white/10 my-2"></div>
                        <div className="flex justify-between text-base">
                            <span className="text-gray-300 font-medium uppercase">Total</span>
                            <span className="text-primary font-bold text-xl">${selectedService?.price}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-span-full flex justify-between pt-6 border-t border-white/10">
                <Button variant="ghost" onClick={() => setStep(2)} className="gap-2">
                    <ChevronLeft className="size-4" /> VOLVER
                </Button>
                <Button onClick={handleConfirm} className="bg-white text-black hover:bg-primary hover:text-white border-white">
                    CONFIRMAR RESERVA
                </Button>
            </div>
        </div>
    );
}

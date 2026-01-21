"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, ArrowRight, Calendar as CalendarIcon, Clock, ChevronRight, Check } from "lucide-react";
import { useBookingStore, Professional, Service } from "@/hooks/useBookingStore";
import { useState, useEffect } from "react";
import { format, addDays, isSameDay } from "date-fns";
import { es } from "date-fns/locale";

// Mocks (Ideally move to a shared data file)
const servicesMock: Service[] = [
    { id: "1", name: "Corte Clásico", duration: 30, price: 5000 },
    { id: "2", name: "Barba & Ritual", duration: 20, price: 3500 },
    { id: "3", name: "Combo Premium", duration: 50, price: 8000 },
];

interface QuickBookingModalProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    barber: Professional | null;
}

export function QuickBookingModal({ isOpen, onOpenChange, barber }: QuickBookingModalProps) {
    const {
        selectedService,
        selectService,
        selectedProfessional,
        selectProfessional,
        selectedTime,
        selectTime,
        selectedDate, // We might need to add this to store if not present, assuming store handles it or we use local state if store is simple
        // For this demo I'll use local state for date if store lacks it, but let's assume I can extend or use what's there.
        // Looking at previous files, useBookingStore has selectedDate.
        selectDate,
        resetBooking
    } = useBookingStore();

    // Local state for the "Contact Info" step overlay
    const [view, setView] = useState<"selection" | "details" | "success">("selection");
    const [clientName, setClientName] = useState("");
    const [clientPhone, setClientPhone] = useState("");

    // Generate next 7 days
    const [days, setDays] = useState<Date[]>([]);
    useEffect(() => {
        const today = new Date();
        const nextDays = Array.from({ length: 7 }, (_, i) => addDays(today, i));
        setDays(nextDays);
        if (!selectedDate) selectDate(nextDays[0]); // Select today by default
    }, []);

    // Initial setup when opening
    useEffect(() => {
        if (isOpen && barber) {
            selectProfessional(barber);
            setView("selection");
        }
    }, [isOpen, barber]);

    const handleClose = () => {
        onOpenChange(false);
        setTimeout(() => {
            resetBooking();
            setView("selection");
            setClientName("");
            setClientPhone("");
        }, 300);
    };

    const handleConfirmBooking = () => {
        // Here we would submit to backend
        setView("success");
    };

    if (!barber) return null;

    return (
        <Dialog.Root open={isOpen} onOpenChange={handleClose}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50 transition-opacity duration-300" />
                <Dialog.Content className="fixed left-[50%] top-[50%] z-50 flex flex-col w-full max-w-[440px] translate-x-[-50%] translate-y-[-50%] bg-[#303030] border border-[#555555] shadow-[0_0_60px_rgba(0,0,0,0.8)] duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:rounded-none overflow-hidden max-h-[90vh]">

                    {/* Header */}
                    <div className="relative flex-none h-24 bg-[#262626] border-b border-[#555555] flex items-center px-6 gap-5">
                        <Dialog.Close className="absolute top-0 right-0 p-4 text-white/30 hover:text-primary transition-colors focus:outline-none">
                            <X className="size-6 font-bold" />
                        </Dialog.Close>
                        <div
                            className="h-16 w-16 bg-cover bg-center border border-primary shadow-lg flex-shrink-0"
                            style={{ backgroundImage: `url('${barber.image}')` }}
                        ></div>
                        <div className="flex flex-col justify-center">
                            <span className="text-[10px] font-bold text-primary tracking-[0.25em] uppercase mb-1">Solicitar Turno</span>
                            <Dialog.Title asChild>
                                <h2 className="text-2xl font-black text-white uppercase tracking-wider leading-none">{barber.name}</h2>
                            </Dialog.Title>
                        </div>
                    </div>

                    {/* View: Selection */}
                    {view === "selection" && (
                        <>
                            <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#303030]">
                                <div className="p-6 space-y-8">

                                    {/* Section 01: Services */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2 border-b border-white/5 pb-2">
                                            <span className="text-xs font-black text-primary uppercase">01</span>
                                            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Servicios</h3>
                                        </div>
                                        <div className="space-y-3">
                                            {servicesMock.map((service) => (
                                                <label key={service.id} className="group relative block cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="service"
                                                        className="peer sr-only"
                                                        checked={selectedService?.id === service.id}
                                                        onChange={() => selectService(service)}
                                                    />
                                                    <div className="p-4 bg-[#262626] border border-[#555555] peer-checked:border-primary peer-checked:bg-[#262626] hover:border-white/30 transition-all duration-200 flex justify-between items-center group-hover:bg-[#2a2a2a]">
                                                        <span className="font-bold text-white text-sm uppercase tracking-wider">{service.name}</span>
                                                        <span className="font-bold text-primary text-sm">${service.price}</span>
                                                    </div>
                                                    <div className="absolute inset-0 border-2 border-primary opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-200"></div>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Section 02: Date & Time */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2 border-b border-white/5 pb-2">
                                            <span className="text-xs font-black text-primary uppercase">02</span>
                                            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Fecha y Hora</h3>
                                        </div>

                                        {/* Date Scroll */}
                                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                                            {days.map((date) => {
                                                const isSelected = selectedDate && isSameDay(date, selectedDate);
                                                return (
                                                    <button
                                                        key={date.toISOString()}
                                                        onClick={() => selectDate(date)}
                                                        className={`flex-shrink-0 w-16 h-20 flex flex-col items-center justify-center gap-1 group transition-all duration-200 border ${isSelected
                                                            ? "bg-primary border-primary shadow-[0_0_15px_rgba(198,166,105,0.3)]"
                                                            : "bg-[#262626] border-[#555555] hover:border-white/40"
                                                            }`}
                                                    >
                                                        <span className={`text-[9px] font-bold uppercase ${isSelected ? "text-[#303030]" : "text-white/40"}`}>
                                                            {format(date, "EEE", { locale: es }).replace(".", "")}
                                                        </span>
                                                        <span className={`text-2xl font-black ${isSelected ? "text-[#303030]" : "text-white/60"}`}>
                                                            {format(date, "d")}
                                                        </span>
                                                        <span className={`text-[9px] font-bold uppercase ${isSelected ? "text-[#303030]" : "text-white/40"}`}>
                                                            {format(date, "MMM", { locale: es }).replace(".", "")}
                                                        </span>
                                                    </button>
                                                )
                                            })}
                                        </div>

                                        {/* Time Grid */}
                                        <div className="grid grid-cols-4 gap-2 pt-2">
                                            {["14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map((time, idx) => {
                                                // Mock disabled for some
                                                const disabled = idx < 2 && selectedDate && isSameDay(selectedDate, new Date());
                                                const isSelected = selectedTime === time;

                                                return (
                                                    <button
                                                        key={time}
                                                        onClick={() => selectTime(time)}
                                                        // @ts-ignore
                                                        disabled={disabled}
                                                        className={`h-10 text-[10px] font-bold uppercase transition-all border ${isSelected
                                                            ? "bg-primary border-primary text-[#202020] font-black shadow-[0_0_10px_rgba(198,166,105,0.4)]"
                                                            : disabled
                                                                ? "bg-[#262626] border-[#404040] text-[#555] cursor-not-allowed decoration-1 line-through decoration-white/20"
                                                                : "bg-[#262626] border-[#555555] text-white hover:bg-white/5 hover:border-primary/50 hover:text-primary"
                                                            }`}
                                                    >
                                                        {time}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Selection */}
                            <div className="flex-none p-6 pt-4 border-t border-[#555555] bg-[#262626]">
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-white/40 font-bold mb-1">Total a Pagar</p>
                                        <p className="text-xl font-black text-white">
                                            ${selectedService ? selectedService.price : "0"}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] uppercase tracking-wider text-white/40 font-bold mb-1">Tu Reserva</p>
                                        <p className="text-xs font-bold text-primary uppercase tracking-wide">
                                            {selectedDate && selectedTime ? `${format(selectedDate, "d MMM", { locale: es })} • ${selectedTime} HS` : "---"}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setView("details")}
                                    disabled={!selectedService || !selectedTime}
                                    className="w-full h-14 bg-primary hover:bg-primary-dark disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-[#202020] font-black text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-glow flex items-center justify-center gap-2 group"
                                >
                                    <span>Continuar</span>
                                    <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </>
                    )}

                    {/* View: Details (Contact Form) */}
                    {view === "details" && (
                        <div className="flex-1 flex flex-col bg-[#303030]">
                            <div className="flex-1 p-8 flex flex-col gap-6">
                                <div className="space-y-2">
                                    <button onClick={() => setView("selection")} className="text-xs text-white/50 hover:text-white flex items-center gap-1 uppercase tracking-wider font-bold mb-4">
                                        <ChevronRight className="rotate-180 size-3" /> Volver
                                    </button>
                                    <h3 className="text-xl font-black text-white uppercase tracking-wide">Tus Datos</h3>
                                    <p className="text-sm text-gray-400">Completa la información para confirmar el turno.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-primary uppercase tracking-widest">Nombre Completo</label>
                                        <input
                                            value={clientName}
                                            onChange={(e) => setClientName(e.target.value)}
                                            className="w-full bg-[#262626] border border-[#555555] focus:border-primary text-white p-4 outline-none font-bold uppercase text-sm"
                                            placeholder="TU NOMBRE"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-primary uppercase tracking-widest">Teléfono / WhatsApp</label>
                                        <input
                                            value={clientPhone}
                                            onChange={(e) => setClientPhone(e.target.value)}
                                            className="w-full bg-[#262626] border border-[#555555] focus:border-primary text-white p-4 outline-none font-bold uppercase text-sm"
                                            placeholder="+54 9 ..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t border-[#555555] bg-[#262626]">
                                <button
                                    onClick={handleConfirmBooking}
                                    disabled={!clientName || !clientPhone}
                                    className="w-full h-14 bg-white hover:bg-gray-200 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-[#202020] font-black text-sm uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <span>Confirmar Reserva</span>
                                    <Check className="size-5" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* View: Success */}
                    {view === "success" && (
                        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#303030] text-center animate-in zoom-in duration-300">
                            <div className="size-24 rounded-full bg-primary/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(198,166,105,0.2)]">
                                <Check className="size-12 text-primary" />
                            </div>
                            <h2 className="text-3xl font-black text-white uppercase tracking-wider mb-2">¡Confirmado!</h2>
                            <p className="text-gray-400 text-sm max-w-xs mx-auto mb-8">
                                Tu turno con {barber.name} ha sido reservado. Te enviamos los detalles por WhatsApp.
                            </p>
                            <button
                                onClick={handleClose}
                                className="w-full h-14 bg-[#262626] border border-[#555555] hover:border-primary text-white font-black text-sm uppercase tracking-[0.2em] transition-all"
                            >
                                Cerrar
                            </button>
                        </div>
                    )}

                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

// Add some Tailwind utils style for scrollbar hide if needed globally, but used class `scrollbar-none` assuming plugin or custom css

"use client";

import { useBookingStore } from "@/hooks/useBookingStore";
import { ServiceSelection } from "./ServiceSelection";
import { ProfessionalSelection } from "./ProfessionalSelection";
import { Confirmation } from "./Confirmation";
import { cn } from "@/lib/utils";

export function BookingWizard() {
    const { step } = useBookingStore();

    return (
        <div className="w-full max-w-[960px] mx-auto">
            {/* Progress Bar */}
            <div className="w-full bg-background-dark border border-border-color shadow-none mb-8">
                <div className="px-6 pt-6 pb-2 border-b border-white/10 bg-surface">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white uppercase tracking-wider font-display">
                            {step === 1 && "01 // Servicios"}
                            {step === 2 && "02 // Fecha y Hora"}
                            {step === 3 && "03 // Confirmación"}
                        </h3>
                        <span className="text-xs font-bold text-black bg-primary px-3 py-1 uppercase tracking-widest font-display">
                            {step === 1 && "Selección"}
                            {step === 2 && "Agendando"}
                            {step === 3 && "Pago"}
                        </span>
                    </div>
                    <div className="flex gap-4 md:gap-8 pb-4">
                        <StepIndicator currentStep={step} stepNumber={1} label="Servicios" />
                        <StepIndicator currentStep={step} stepNumber={2} label="Fecha" />
                        <StepIndicator currentStep={step} stepNumber={3} label="Confirmación" />
                    </div>
                </div>
            </div>

            {/* Steps Content */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {step === 1 && <ServiceSelection />}
                {step === 2 && <ProfessionalSelection />}
                {step === 3 && <Confirmation />}
            </div>
        </div>
    );
}

function StepIndicator({ currentStep, stepNumber, label }: { currentStep: number; stepNumber: number; label: string }) {
    const isActive = currentStep === stepNumber;
    const isCompleted = currentStep > stepNumber;

    return (
        <div className={cn("flex flex-col gap-2 w-full transition-all duration-300", isActive || isCompleted ? "opacity-100" : "opacity-30")}>
            <span className={cn("text-xs font-bold uppercase tracking-widest", isActive ? "text-primary" : "text-gray-400")}>
                {label}
            </span>
            <div className={cn("h-0.5 w-full transition-all duration-300", isActive || isCompleted ? "bg-primary" : "bg-gray-600")}></div>
        </div>
    )
}

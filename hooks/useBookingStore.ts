import { create } from 'zustand';

export interface Service {
    id: string;
    name: string;
    duration: number; // minutes
    price: number;
}

export interface Professional {
    id: string;
    name: string;
    role: string;
    image: string;
}

interface BookingState {
    step: number;
    selectedService: Service | null;
    selectedProfessional: Professional | null;
    selectedDate: Date | null;
    selectedTime: string | null; // e.g., "14:00"

    // Actions
    setStep: (step: number) => void;
    selectService: (service: Service) => void;
    selectProfessional: (professional: Professional) => void;
    selectDate: (date: Date) => void;
    selectTime: (time: string) => void;
    resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
    step: 1,
    selectedService: null,
    selectedProfessional: null,
    selectedDate: null,
    selectedTime: null,

    setStep: (step) => set({ step }),
    selectService: (service) => set({ selectedService: service }),
    selectProfessional: (professional) => set({ selectedProfessional: professional }),
    selectDate: (date) => set({ selectedDate: date }),
    selectTime: (time) => set({ selectedTime: time }),
    resetBooking: () => set({
        step: 1,
        selectedService: null,
        selectedProfessional: null,
        selectedDate: null,
        selectedTime: null,
    }),
}));

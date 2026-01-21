import { describe, it, expect, beforeEach } from 'vitest';
import { useBookingStore } from '@/hooks/useBookingStore';

describe('useBookingStore', () => {
    beforeEach(() => {
        useBookingStore.getState().resetBooking();
    });

    it('should start at step 1', () => {
        expect(useBookingStore.getState().step).toBe(1);
    });

    it('should update step', () => {
        useBookingStore.getState().setStep(2);
        expect(useBookingStore.getState().step).toBe(2);
    });

    it('should select a service', () => {
        const service = { id: '1', name: 'Test Service', duration: 30, price: 100 };
        useBookingStore.getState().selectService(service);
        expect(useBookingStore.getState().selectedService).toEqual(service);
    });

    it('should reset booking state', () => {
        useBookingStore.getState().setStep(3);
        useBookingStore.getState().resetBooking();
        expect(useBookingStore.getState().step).toBe(1);
        expect(useBookingStore.getState().selectedService).toBeNull();
    });
});

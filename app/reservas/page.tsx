import { BookingWizard } from "@/components/features/booking/BookingWizard";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";

export const metadata = {
    title: "Reservar Turno - Sureños Barber",
    description: "Agenda tu corte de pelo o afeitado en nuestra barbería.",
};

export default function BookingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-[#252525]">
            <Header />
            <main className="flex-1 flex flex-col items-center py-10 px-4">
                <div className="w-full max-w-4xl text-center mb-10">
                    <h1 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-tighter mb-4">
                        Reserva tu Corte
                    </h1>
                    <p className="text-gray-400 max-w-lg mx-auto text-base">
                        Estilo urbano y precisión. Selecciona tu servicio, el momento exacto y confirma tu lugar.
                    </p>
                </div>

                <BookingWizard />
            </main>
            <Footer />
        </div>
    );
}

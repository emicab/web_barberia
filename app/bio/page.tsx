import { BioProfile } from "@/components/features/bio/BioProfile";
import { BarberStatus } from "@/components/features/bio/BarberStatus";
import { BioActions } from "@/components/features/bio/BioActions";
import { BioMap } from "@/components/features/bio/BioMap";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sureños Digital Entrance",
    description: "Acceso rápido a reservas, ubicación y contacto.",
};

export default function BioPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#202020]">
            {/* Background Image Setup */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-[#202020] via-[#303030] to-[#202020] opacity-95"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 mix-blend-overlay grayscale"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA-mnrM4trqJwyLb7Qp3V-VABg2XZUYsjv9QiuxOPj3_2QpOlKwdi9We2KpXdPFmJ51BDEqsj8EL50U1mCp3HCuecX8wDW3dFq_v9AWRautCSxP1OpnnjqwirzlMvmmhicoMwgpUP-_oR1zs058OLqi3rjGVZqXIP7ts5zihrce2Kqq2-4mEX3HST8zLbIZnenM8yrel-je5TDf19T6LD1hcckV7e5k9Ma8ITn8twCpcY3QphCut5T3iHrJlQ2ebMdM2emK9tL6q2E')" }}
                ></div>
            </div>

            <main className="relative z-10 w-full max-w-[640px] px-4 py-8 md:py-12 flex flex-col gap-6">
                <BioProfile />
                <BarberStatus />
                <BioActions />
                <BioMap />

                <footer className="mt-4 flex flex-col items-center gap-4 text-center pb-8 opacity-60">
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest">
                        © {new Date().getFullYear()} Sureños Barber Shop. All rights reserved.
                    </p>
                </footer>
            </main>
        </div>
    );
}

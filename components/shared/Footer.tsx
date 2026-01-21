import { Scissors, Instagram, Facebook } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#202020] border-t border-[#444] py-16 px-10 mt-auto">
            <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="flex items-center gap-3">
                        <div className="size-10 text-primary border border-primary p-2 flex items-center justify-center">
                            <Scissors className="size-6" />
                        </div>
                        <span className="text-2xl font-display font-bold tracking-widest uppercase text-white">
                            Sureños
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm max-w-[250px] text-center md:text-left">
                        Cortes urbanos premium en el corazón de Ushuaia.
                    </p>
                </div>
                <div className="flex gap-10 text-sm font-display font-bold uppercase tracking-wider text-gray-400">
                    <a
                        className="hover:text-primary transition-colors flex items-center gap-2"
                        href="#"
                    >
                        <Instagram className="size-5" /> Instagram
                    </a>
                    <a
                        className="hover:text-primary transition-colors flex items-center gap-2"
                        href="#"
                    >
                        <Facebook className="size-5" /> Facebook
                    </a>
                </div>
                <div className="text-xs text-gray-600 font-mono">
                    © {new Date().getFullYear()} SUREÑOS BARBER SHOP.
                </div>
            </div>
        </footer>
    );
}

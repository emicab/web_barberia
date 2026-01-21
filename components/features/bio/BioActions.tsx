import { Globe, MessageCircle } from "lucide-react";
import Link from "next/link";

export function BioActions() {
    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="grid grid-cols-2 gap-4">
                <Link href="/" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 h-14 bg-white/5 border border-white/10 hover:bg-[#202020] hover:border-primary text-white font-bold text-xs uppercase tracking-wider transition-all duration-200">
                        <Globe className="text-primary size-5" />
                        <span>Sitio Web</span>
                    </button>
                </Link>
                <button className="flex items-center justify-center gap-2 h-14 bg-white/5 border border-white/10 hover:bg-[#202020] hover:border-green-500 text-white font-bold text-xs uppercase tracking-wider transition-all duration-200">
                    <MessageCircle className="text-green-500 size-5" />
                    <span>WhatsApp</span>
                </button>
            </div>
        </div>
    );
}

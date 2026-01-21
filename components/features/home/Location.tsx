import { MapPin, Clock, Phone, Plus, Minus } from "lucide-react";
import { Button } from "@/components/core/Button";

export function Location() {
    return (
        <section id="location" className="relative py-20 bg-[#252525]">
            <div className="max-w-[1300px] mx-auto px-4 md:px-10 flex flex-col md:flex-row gap-0">
                <div className="w-full md:w-1/3 flex flex-col gap-0 z-10">
                    <div className="bg-primary p-10 flex flex-col justify-center h-full shadow-2xl">
                        <h2 className="text-[#303030] text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-6">
                            Visítanos
                        </h2>
                        <div className="flex flex-col gap-8 text-[#303030]">
                            <div className="flex items-start gap-4 border-l-2 border-[#303030]/30 pl-4">
                                <MapPin className="text-[#303030] mt-1 size-5" />
                                <div>
                                    <h3 className="font-bold uppercase tracking-wider mb-1">
                                        Dirección
                                    </h3>
                                    <p className="text-sm font-medium">
                                        Av. San Martín 1234
                                        <br />
                                        Ushuaia, Tierra del Fuego
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 border-l-2 border-[#303030]/30 pl-4">
                                <Clock className="text-[#303030] mt-1 size-5" />
                                <div>
                                    <h3 className="font-bold uppercase tracking-wider mb-1">
                                        Horarios
                                    </h3>
                                    <p className="text-sm font-medium">
                                        Lun - Vie: 9am - 8pm
                                        <br />
                                        Sáb: 10am - 6pm
                                        <br />
                                        Dom: Cerrado
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 border-l-2 border-[#303030]/30 pl-4">
                                <Phone className="text-[#303030] mt-1 size-5" />
                                <div>
                                    <h3 className="font-bold uppercase tracking-wider mb-1">
                                        Contacto
                                    </h3>
                                    <p className="text-sm font-medium">+54 2901 12-3456</p>
                                </div>
                            </div>
                        </div>
                        <Button
                            variant="default"
                            className="w-full mt-10 bg-[#303030] hover:bg-white text-white hover:text-[#303030] border-none"
                        >
                            COMO LLEGAR
                        </Button>
                    </div>
                </div>
                <div className="w-full md:w-2/3 h-[500px] md:h-auto overflow-hidden relative border-l border-t border-b border-gray-700 md:border-l-0 md:border-t-0 md:border-b-0 group">
                    <div
                        className="absolute inset-0 bg-cover bg-center grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                        style={{
                            backgroundImage:
                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqoYMm8ley6GQnmQUXXuaH9BuSdd5pag6Dcvu5rjrYhiZhYcu9Jxbh6AUzZv4P92b2wvSQkw7uLG680bWun5t3oPQUr_YJxWh7TStb-wX0yeKu-RgNYW_lhhpYIKtdnq50fDDMFz1BPA2p8saNVipyMuRX7Wc942KexeG4rPf_Iw3LmtVBcxDeSYij2O5SgL9o0sTgXByGiugbSCU9bEGhKSm6oza6CMpG4IozbVj7EAdKgPHOOBYB2rLOfaNmznz5GjJHbNWkMO4')",
                        }}
                    >
                        <div className="absolute top-4 right-4 bg-[#303030] p-0 border border-gray-600 shadow flex flex-col gap-0">
                            <div className="size-10 bg-[#303030] border-b border-gray-600 flex items-center justify-center cursor-pointer text-white hover:bg-primary hover:text-[#303030] transition-colors">
                                <Plus className="size-5" />
                            </div>
                            <div className="size-10 bg-[#303030] flex items-center justify-center cursor-pointer text-white hover:bg-primary hover:text-[#303030] transition-colors">
                                <Minus className="size-5" />
                            </div>
                        </div>
                        <div className="absolute bottom-4 left-4 bg-white text-[#303030] font-bold text-xs px-3 py-1 shadow">
                            GOOGLE
                        </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <MapPin className="text-primary size-12 drop-shadow-2xl fill-primary/20" />
                    </div>
                </div>
            </div>
        </section>
    );
}

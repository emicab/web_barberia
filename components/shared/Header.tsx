"use client";

import Link from "next/link";
import { Button } from "@/components/core/Button";
import { Scissors, Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-primary/30 px-6 py-4 lg:px-10 bg-background/95 backdrop-blur-md shadow-lg transition-all duration-300">
            <div className="flex items-center gap-4 text-white">
                <div className="size-10 text-primary flex items-center justify-center border border-primary p-1">
                    <Scissors className="text-2xl" />
                </div>
                <h2 className="text-2xl font-display font-bold uppercase tracking-widest text-white">
                    Sureños
                </h2>
            </div>
            <div className="hidden md:flex flex-1 justify-end gap-8">
                <nav className="flex items-center gap-8">
                    <Link
                        className="text-sm font-display uppercase tracking-wider font-medium text-gray-300 hover:text-primary transition-colors"
                        href="/"
                    >
                        Inicio
                    </Link>
                    <Link
                        className="text-sm font-display uppercase tracking-wider font-medium text-gray-300 hover:text-primary transition-colors"
                        href="#story"
                    >
                        Historia
                    </Link>
                    <Link
                        className="text-sm font-display uppercase tracking-wider font-medium text-gray-300 hover:text-primary transition-colors"
                        href="#gallery"
                    >
                        Galería
                    </Link>
                    <Link
                        className="text-sm font-display uppercase tracking-wider font-medium text-gray-300 hover:text-primary transition-colors"
                        href="#location"
                    >
                        Ubicación
                    </Link>
                </nav>
                <Link href="/reservas">
                    <Button>
                        AGENDAR TURNO
                    </Button>
                </Link>
            </div>
            <div className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <Menu className="cursor-pointer size-8" />
            </div>
            {/* Mobile Menu Overlay could go here */}
        </header>
    );
}

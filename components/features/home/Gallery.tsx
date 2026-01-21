export function Gallery() {
    return (
        <section id="gallery" className="py-20 px-4 md:px-10 max-w-[1300px] mx-auto w-full">
            <div className="flex justify-between items-end mb-12 border-b border-gray-700 pb-6">
                <div>
                    <h2 className="text-white text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-2">
                        Galería de Trabajos
                    </h2>
                    <p className="text-primary font-display uppercase tracking-widest text-sm">
                        Líneas afiladas. Fades limpios.
                    </p>
                </div>
                <a
                    className="text-white font-display font-bold text-sm uppercase tracking-wider hidden sm:block hover:text-primary transition-colors border-b border-transparent hover:border-primary"
                    href="#"
                >
                    Ver Instagram
                </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-auto md:h-[600px]">
                <div
                    className="col-span-2 row-span-2 bg-cover bg-center relative group overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300"
                    style={{
                        backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhSGnRdHsFIQR0Gh_rmUC19hQt0IuNLcJiS7PijLND8O5fp1zNL74f7Ed5ZWxaeDmMh2mZ94cy97Nt7emhEgtggSrc0foOd4yBFt4jooUz66Pc7Uh7mH9CfB_ruwaxA7KRNnbWUVg_HjhCQimbHA2UegVCZg-n8Bq5PXFN3o0_x895iel2VsKrDzw-k2LMOAtYECaeJ1TvOxrKMYpLNrneqpLNnyjUeZyVhtSuMfc6_Qq1ZhxX0IYGbthzOymtRkzyvBKdBaYgL20')",
                    }}
                >
                    <div className="absolute inset-0 bg-[#303030]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-primary font-display font-bold tracking-[0.2em] uppercase text-xl border-2 border-primary px-6 py-3 bg-[#303030]">
                            Fade Master
                        </span>
                    </div>
                </div>
                <div
                    className="col-span-1 row-span-1 bg-cover bg-center relative group overflow-hidden border border-gray-800 hover:border-primary"
                    style={{
                        backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDttwee8ucJ4pnHloRBYrNzM8l1AufsiEA3q23Vy5k24du5QiUsdIwrsGBZS1DGEpIRaca9yPYaXZbvDzCXJX9ig_Sx8TXTEgwLOIaJ7i9sYXOYYIo-aZQoIUV7ekJz5YBT-lS4YnIdyuf1m_SHYyq4mZ4p6DNKKKQE3p9uLSIfoQs-38xN6RzOwxB_yGvmC4h6bEGCi06U22HuFzjatFqHhXkgkW8ZxFZnjWUBNIGhvz_7pnpbLg7bY-kVn3DDhgEt0m9Iu-jYWjU')",
                    }}
                ></div>
                <div
                    className="col-span-1 row-span-1 bg-cover bg-center relative group overflow-hidden border border-gray-800 hover:border-primary"
                    style={{
                        backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1BkTcRdkrzBkbiirhYLEQNLR4MGl-zztwzHwCEeQZNyku3lpfQ3NJec7R1fyiVlgSpFv8rvKiQ51TDhDwzEDkvSFPVPyrfmUHs5SAW0I6JMDdy0o9o3c8H0OAJQwK_NbZKwTiIdOaWOPQ8Sl2gYDWQ06sZ4eRHszYY-UsqQ5QLbePPJdDNI1PmpgMKMhqPhJ5wMT0a48PGCE8hnd3517mb7g6-QswLBr2hvpM7q_h_DQtJv66iJdsRywwcnMsOjT2MP6z7LAa2Iw')",
                    }}
                ></div>
                <div
                    className="col-span-1 row-span-1 bg-cover bg-center relative group overflow-hidden border border-gray-800 hover:border-primary"
                    style={{
                        backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCtj_foUWDxVgJhMYL2WKSCCdNVRsfZAg_mT_to653rPP-rtI09uBPuL5AcY5VZVCd_qzRDyATYSmzeDARIPxd7N8oz6ulEeMNDiPSZckZS6FPuZLnmXQQUIYIrBGCbm6SUQlqg0j_n3c9eUqCmKrloDGYTfgKg1pDvB4kjmSsIkdR82anJI6jxvH-kxVZz3QEyAO6K88Zao18JHFI3tQwLkVJkQ59vzx-MZqLqOL3SS8abHA1tMV44PKwLlT3gJmjwfVI6c0jxvU8')",
                    }}
                ></div>
                <div
                    className="col-span-1 row-span-1 bg-cover bg-center relative group overflow-hidden border border-gray-800 hover:border-primary"
                    style={{
                        backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA3XqSh5EVRz2m3gS4XcDq_joYiDKs4pClfRtJTIk_FhTiKIz-e0T7ypWgIbN6TIUK-srcgoSkxmRwuWiNPTzr7Gu7GDB4uExd3N5yDXfxvnbP26R2LniCDk5HPB-0MOpMHOajA6DCJox0fD9qVh1XRUbjZC-Nx_LZG66bGECUURkogYOZ7ZO7K-gxm6NHx9ghWbMdPd8SpdKNl1cL_AlCyu5QENI9xl0ccazwAW3V3ShYDk0AzAxXW1KIiG4-l4RsOGZQkYAK9ZDw')",
                    }}
                ></div>
            </div>
        </section>
    );
}

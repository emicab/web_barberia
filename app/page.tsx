import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { Hero } from "@/components/features/home/Hero";
import { Services } from "@/components/features/home/Services";
import { History } from "@/components/features/home/History";
import { Gallery } from "@/components/features/home/Gallery";
import { Location } from "@/components/features/home/Location";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Services />
        <History />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

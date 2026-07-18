import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Philosophy from "../components/philosophy/Philosophy";
import Destinations from "../components/destinations/Destinations";
import Experiences from "../components/experiences/Experiences";
import Ambassador from "../components/ambassador/Ambassador";
import FAQ from "../components/faq/FAQ";
import CTA from "../components/cta/CTA";
import Footer from "../components/layout/Footer";
import Gallery from "../components/gallery/Gallery";
import Resorts from "../components/resorts/Resorts";
import WhatsAppButton from "../components/ui/WhatsAppButton";

export default function Home() {
    return (
        <>
            <Navbar />

            <main>

                <Hero />

                <Gallery />
                
                <Resorts />

                <Philosophy />

                <Destinations />

                <Experiences />

                <Ambassador />

                <FAQ />

                <CTA />

            </main>
            <Footer />

            <WhatsAppButton />
           
        </>
    );
}
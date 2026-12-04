import Navigation from "../src/components/sections/Navigation";
import HeroSection from "../src/components/sections/HeroSection";
import StorySection from "../src/components/sections/StorySection";
import ProductsSection from "../src/components/sections/ProductsSection";
import StudioSection from "../src/components/sections/StudioSection";
import ContactSection from "../src/components/sections/ContactSection";
import FooterSection from "../src/components/sections/FooterSection";

export default function HomePage() {
    return (
        <>
            <Navigation />
            <main>
                <HeroSection />
                <StorySection />
                <ProductsSection />
                <StudioSection />
                <ContactSection />
            </main>
            <FooterSection />
            <script src="/scripts/landing.min.js" defer></script>
        </>
    );
}

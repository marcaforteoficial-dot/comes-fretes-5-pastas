import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import About from "./components/About";
import Services from "./components/Services";
import CitiesAndTrust from "./components/CitiesAndTrust";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppFloating from "./components/WhatsAppFloating";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-primary selection:bg-secondary selection:text-secondary-foreground">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Services />
        <CitiesAndTrust />
        <Location />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}

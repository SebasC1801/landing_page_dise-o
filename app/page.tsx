import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import OurMenu from "./components/OurMenu";
import ChicagoStyle from "./components/ChicagoStyle";
import WaysToEnjoy from "./components/WaysToEnjoy";
import OwnCrust from "./components/OwnCrust";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <OurMenu />
        <ChicagoStyle />
        <WaysToEnjoy />
        <OwnCrust />
      </main>
      <Footer />
    </div>
  );
}

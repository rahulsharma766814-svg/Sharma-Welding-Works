import Reviews from "./components/Reviews";
import Projects from "./components/Projects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import CallButton from "./components/CallButton";

function App() {
  return (
    <>
      <Navbar />
      <reviews />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <project />
      <WhatsAppButton />
      <CallButton />
    </>
  );
}

export default App;
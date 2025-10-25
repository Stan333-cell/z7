import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="emerald-divider" />
      <Mission />
      <div className="silver-divider" />
      <WhyChooseUs />
      <div className="emerald-divider" />
      <Process />
      <div className="silver-divider" />
      <Services />
      <div className="emerald-divider" />
      <Gallery />
      <div className="silver-divider" />
      <Testimonials />
      <div className="emerald-divider" />
      <CTA />
      <div className="silver-divider" />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;

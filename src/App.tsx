import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import CoreBanking from './components/CoreBanking';
import DigitalBanking from './components/DigitalBanking';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <Stats />
        <CoreBanking />
        <DigitalBanking />
        <CaseStudies />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default App;

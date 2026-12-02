import Loader from '@/components/Loader';
import Cursor from '@/components/Cursor';
import JourneyNavigator from '@/components/JourneyNavigator';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Menu from '@/components/sections/Menu';
import Specialties from '@/components/sections/Specialties';
import Chef from '@/components/sections/Chef';
import Services from '@/components/sections/Services';
import Experience from '@/components/sections/Experience';
import Gallery from '@/components/sections/Gallery';
import Reservation from '@/components/sections/Reservation';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

function App() {
  return (
    <>
      <Loader />
      <Cursor />
      <JourneyNavigator />
      <div className="noise-overlay" />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Menu />
        <Specialties />
        <Chef />
        <Services />
        <Experience />
        <Gallery />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

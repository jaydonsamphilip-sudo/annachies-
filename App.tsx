import Header from '@/components/Header';
import { useMicroInteractions } from '@/interactions';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import Menu from '@/components/Menu';
import About from '@/components/About';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';

export default function App() {
  useMicroInteractions();
  return (
    <div className="min-h-screen bg-forest-950">
      <Header />
      <main>
        <Hero />
        <FeatureSection />
        <Menu />
        <About />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}

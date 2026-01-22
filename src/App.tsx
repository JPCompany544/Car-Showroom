import Hero from './components/Hero';
import BrandStyleSelector from './components/BrandStyleSelector';
import FeaturedCars from './components/FeaturedCars';
import TrustSection from './components/TrustSection';

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f9f9f9" }}>
      <Hero />
      <BrandStyleSelector />
      <FeaturedCars />
      <TrustSection />
    </div>
  );
}

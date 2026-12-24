import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { RentalSection } from './components/RentalSection';
import { ShopByCategorySection } from './components/ShopByCategorySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-heritage-ivory text-heritage-brown-dark flex flex-col">
        <LoadingScreen visible={loading} />
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ShopByCategorySection />
          <ProductsSection />
          <RentalSection />
          <GallerySection />
          <WhyChooseUsSection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}

export default App;

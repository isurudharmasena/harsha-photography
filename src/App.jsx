import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCollections } from './components/FeaturedCollections';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [preselectedSession, setPreselectedSession] = useState('');
  const [lightboxState, setLightboxState] = useState({
    photos: [],
    index: null,
  });

  const handleOpenLightbox = (photos, index) => {
    setLightboxState({ photos, index });
  };

  const handleCloseLightbox = () => {
    setLightboxState({ photos: [], index: null });
  };

  const handleNavigateLightbox = (newIndex) => {
    setLightboxState((prev) => ({ ...prev, index: newIndex }));
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F4F1EA]">
      <Navbar />

      <main>
        <Hero />
        <FeaturedCollections onSelectCategory={setActiveCategory} />
        <PortfolioGallery
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenLightbox={handleOpenLightbox}
        />
        <ServicesSection onInquireService={setPreselectedSession} />
        <AboutSection />
        <ContactSection preselectedSession={preselectedSession} />
      </main>

      <Footer />

      <Lightbox
        photos={lightboxState.photos}
        currentIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  );
}

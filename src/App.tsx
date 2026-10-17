import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { ProductCategories } from './sections/ProductCategories';
import { FeaturedProducts } from './sections/FeaturedProducts';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { ShowcaseGallery } from './sections/ShowcaseGallery';
import { MaterialShowcase } from './sections/MaterialShowcase';
import { CtaBanner } from './sections/CtaBanner';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { MobileContactBar } from './components/MobileContactBar';
import { ProductModal } from './components/ProductModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import type { Product, GalleryItem } from './types';

export function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);

  const handleSelectCategory = (categoryName: string) => {
    setActiveCategoryFilter(categoryName);
  };

  const handleClearCategoryFilter = () => {
    setActiveCategoryFilter(null);
  };

  return (
    <div className="min-h-screen bg-[#17110D] text-[#F5F0E6] flex flex-col selection:bg-[#C9973E] selection:text-[#17110D]">
      {/* Top Sticky Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About RN Decors */}
        <About />

        {/* 3. Product Categories */}
        <ProductCategories onSelectCategory={handleSelectCategory} />

        {/* 4. Featured Products Showcase */}
        <FeaturedProducts
          onSelectProduct={(product) => setSelectedProduct(product)}
          selectedCategoryFilter={activeCategoryFilter}
          onClearCategoryFilter={handleClearCategoryFilter}
        />

        {/* 5. Why Choose RN DECORS */}
        <WhyChooseUs />

        {/* 6. Interior & Exterior Showcase Gallery */}
        <ShowcaseGallery
          onOpenLightbox={(item) => setSelectedGalleryItem(item)}
        />

        {/* 7. Materials Showcase */}
        <MaterialShowcase />

        {/* 8. Call To Action Banner */}
        <CtaBanner />

        {/* 9. Contact & Showroom Location */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Action Bar */}
      <MobileContactBar />

      {/* Product Detail Modal */}
      <ProductModal
        key={selectedProduct?.id ?? 'none'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Gallery Lightbox */}
      <GalleryLightbox
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />
    </div>
  );
}

export default App;

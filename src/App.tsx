import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { ProductCategories } from './sections/ProductCategories';
import { FeaturedProducts } from './sections/FeaturedProducts';
import { MaterialShowcase } from './sections/MaterialShowcase';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { ShowcaseGallery } from './sections/ShowcaseGallery';
import { About } from './sections/About';
import { CtaBanner } from './sections/CtaBanner';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { MobileContactBar } from './components/MobileContactBar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductModal } from './components/ProductModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { PRODUCTS } from './data/products';
import { CATEGORIES } from './data/categories';
import { useDocumentSeo } from './utils/seo';
import type { Product, GalleryItem } from './types';

const AdminLogin = lazy(() => import('./components/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));

type AppRoute = 'home' | 'shop' | 'about' | 'contact' | 'gallery' | 'services' | 'admin';

function resolveRoute(pathname: string): AppRoute {
  const p = pathname.toLowerCase();
  if (p === '/admin/login' || p === '/admin/login/' || p === '/admin' || p === '/admin/') {
    return 'admin';
  }
  if (
    p === '/shop' ||
    p === '/shop/' ||
    p === '/products' ||
    p === '/products/' ||
    p === '/catalogue' ||
    p === '/catalogue/'
  ) {
    return 'shop';
  }
  if (p === '/about' || p === '/about/' || p === '/about-us' || p === '/about-us/') {
    return 'about';
  }
  if (p === '/contact' || p === '/contact/' || p === '/contact-us' || p === '/contact-us/') {
    return 'contact';
  }
  if (p === '/gallery' || p === '/gallery/' || p === '/showroom-gallery' || p === '/showroom-gallery/') {
    return 'gallery';
  }
  if (p === '/services' || p === '/services/' || p === '/services-solutions' || p === '/services-solutions/') {
    return 'services';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return 'home';
    return resolveRoute(window.location.pathname);
  });

  const [shopInitialCategory, setShopInitialCategory] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('category');
  });

  const [shopInitialSearch] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productNavList, setProductNavList] = useState<Product[]>(PRODUCTS);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);
  const [shopActiveCategory, setShopActiveCategory] = useState<string | null>(shopInitialCategory);

  // Sync route on browser navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
      setShopInitialCategory(new URLSearchParams(window.location.search).get('category'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handle direct deep-link scrolling on initial load for home route
  useEffect(() => {
    if (route !== 'home') return;
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get('section') || window.location.hash.replace('#', '');
    if (targetId) {
      const timer = setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'auto' });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [route]);

  const navigateToHome = (sectionId?: string) => {
    const targetUrl = sectionId ? `/#${sectionId}` : '/';
    if (route !== 'home') {
      window.history.pushState({}, '', targetUrl);
      setRoute('home');
      setTimeout(() => {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 60);
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToShop = (categoryName?: string) => {
    const url = categoryName
      ? `/shop?category=${encodeURIComponent(categoryName)}`
      : '/shop';
    window.history.pushState({}, '', url);
    setShopInitialCategory(categoryName ?? null);
    setShopActiveCategory(categoryName ?? null);
    setRoute('shop');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToAbout = () => {
    window.history.pushState({}, '', '/about');
    setRoute('about');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToContact = () => {
    window.history.pushState({}, '', '/contact');
    setRoute('contact');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToGallery = () => {
    window.history.pushState({}, '', '/gallery');
    setRoute('gallery');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToServices = () => {
    window.history.pushState({}, '', '/services');
    setRoute('services');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const seoConfig = useMemo(() => {
    if (route === 'admin') {
      return {
        title: 'Administrator Portal | RN DECORS',
        description: 'Restricted administrator portal for RN DECORS.',
        canonicalPath: '/admin/login',
        robots: 'noindex, nofollow',
      };
    }

    if (route === 'shop') {
      const matchedCat = shopActiveCategory
        ? CATEGORIES.find(
            (c) =>
              c.name.toLowerCase() === shopActiveCategory.toLowerCase() ||
              c.id.toLowerCase() === shopActiveCategory.toLowerCase()
          )
        : undefined;

      if (matchedCat) {
        return {
          title: `${matchedCat.name} in Sheohar, Bihar | RN DECORS Shop`,
          description: `${matchedCat.tagline}. ${matchedCat.description} Explore verified ${matchedCat.name.toLowerCase()} at RN DECORS, Sheohar, Bihar.`,
          canonicalPath: `/shop?category=${encodeURIComponent(matchedCat.name)}`,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Shop Catalogue', path: '/shop' },
            { name: matchedCat.name, path: `/shop?category=${encodeURIComponent(matchedCat.name)}` },
          ],
          product: selectedProduct,
        };
      }

      return {
        title: 'Shop Decorative Wall Panels & Surface Materials | RN DECORS Sheohar',
        description:
          'Browse all 23 verified wall panel products across 12 categories at RN DECORS, Sheohar, Bihar — 3D wall panels, PU stone, WPC louvers, fluted panels, UV marble sheets, charcoal panels & PVC wall panels.',
        canonicalPath: '/shop',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Shop Catalogue', path: '/shop' },
        ],
        product: selectedProduct,
      };
    }

    if (route === 'about') {
      return {
        title: 'About RN DECORS | Wall Panels Showroom in Sheohar, Bihar',
        description:
          'Learn about RN DECORS (also searched as RN Decor Interior) in Sheohar, Bihar (Proprietor: Rahul Kumar) — Design Your Dream Into Reality. Explore 16 showroom offerings and 12 verified decorative surface categories.',
        canonicalPath: '/about',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'About RN DECORS', path: '/about' },
        ],
      };
    }

    if (route === 'services') {
      return {
        title: 'Materials & Decorative Solutions | RN DECORS Sheohar, Bihar',
        description:
          'Explore 16 decorative wall panel, sheet, louver, and flooring offerings and 12 verified categories available through RN DECORS in Sheohar, Bihar.',
        canonicalPath: '/services',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Services & Solutions', path: '/services' },
        ],
      };
    }

    if (route === 'gallery') {
      return {
        title: 'Our Showroom Gallery | Genuine Wall Panel Displays | RN DECORS Sheohar',
        description:
          'Inspect 25 genuine showroom photographs of 3D wall panels, PU stone, textured sheets, and architectural louvers on display at RN DECORS, Sheohar, Bihar.',
        canonicalPath: '/gallery',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Showroom Gallery', path: '/gallery' },
        ],
      };
    }

    if (route === 'contact') {
      return {
        title: 'Contact RN DECORS | Wall Panels Shop in Sheohar, Bihar',
        description:
          'Visit RN DECORS (RN Decor Interior) at Near New Bus Stand, Ward No. 2, Sheohar, Bihar – 843329 or send a WhatsApp or email enquiry to Proprietor Rahul Kumar for interior and exterior wall panel quotations.',
        canonicalPath: '/contact',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ],
      };
    }

    return {
      title: 'RN DECORS (RN Decor Interior) | Decorative Wall Panels in Sheohar, Bihar',
      description:
        'RN DECORS (also known as RN Decor Interior and RN Decors Interior) is a decorative wall panels and interior materials showroom in Sheohar, Bihar. Explore 3D wall panels, PU stone, WPC louvers, fluted panels, UV marble sheets, charcoal panels and PVC wall panels.',
      canonicalPath: '/',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      product: selectedProduct,
    };
  }, [route, shopActiveCategory, selectedProduct]);

  useDocumentSeo(seoConfig);

  const handleOpenProduct = (product: Product, contextList?: Product[]) => {
    setProductNavList(contextList && contextList.length > 0 ? contextList : PRODUCTS);
    setSelectedProduct(product);
  };

  const handleSelectCategory = (categoryName: string) => {
    setActiveCategoryFilter(categoryName);
  };

  const handleClearCategoryFilter = () => {
    setActiveCategoryFilter(null);
  };

  if (route === 'admin') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0E0B09]" />}>
        <AdminLogin />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171310] flex flex-col w-full overflow-x-hidden selection:bg-[#C49A58] selection:text-[#171310]">
      {/* 1. Header Navigation */}
      <Navbar
        currentRoute={route}
        onNavigateHome={navigateToHome}
        onNavigateShop={() => navigateToShop()}
        onNavigateAbout={navigateToAbout}
        onNavigateContact={navigateToContact}
        onNavigateGallery={navigateToGallery}
        onNavigateServices={navigateToServices}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full min-w-0 overflow-x-hidden">
        {route === 'shop' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] pt-28 px-4 text-center font-mono text-xs text-[#7A6E63]">Loading Catalogue...</div>}>
            <ShopPage
              key={shopInitialCategory ?? 'all'}
              onSelectProduct={handleOpenProduct}
              onNavigateHome={navigateToHome}
              initialCategory={shopInitialCategory}
              initialSearch={shopInitialSearch}
              onActiveCategoryChange={setShopActiveCategory}
            />
          </Suspense>
        ) : route === 'about' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] pt-28 px-4 text-center font-mono text-xs text-[#7A6E63]">Loading About...</div>}>
            <AboutPage
              onNavigateHome={navigateToHome}
              onNavigateShop={navigateToShop}
              onOpenLightbox={(item) => setSelectedGalleryItem(item)}
            />
          </Suspense>
        ) : route === 'contact' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] pt-28 px-4 text-center font-mono text-xs text-[#7A6E63]">Loading Contact...</div>}>
            <ContactPage
              onNavigateHome={navigateToHome}
              onNavigateShop={() => navigateToShop()}
            />
          </Suspense>
        ) : route === 'gallery' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] pt-28 px-4 text-center font-mono text-xs text-[#7A6E63]">Loading Gallery...</div>}>
            <GalleryPage
              onNavigateHome={navigateToHome}
              onNavigateShop={() => navigateToShop()}
              onNavigateContact={navigateToContact}
            />
          </Suspense>
        ) : route === 'services' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] pt-28 px-4 text-center font-mono text-xs text-[#7A6E63]">Loading Services...</div>}>
            <ServicesPage
              onNavigateHome={navigateToHome}
              onNavigateShop={navigateToShop}
              onNavigateContact={navigateToContact}
              onSelectProduct={(product) => handleOpenProduct(product)}
            />
          </Suspense>
        ) : (
          <>
            {/* 2. Hero banner with luxury interior image */}
            <Hero />

            {/* 3. Shop by Category (12 Verified Collections) */}
            <ProductCategories onSelectCategory={handleSelectCategory} />

            {/* 4. Featured Products (Curated specimens & catalogue) */}
            <FeaturedProducts
              onSelectProduct={(product) => handleOpenProduct(product)}
              selectedCategoryFilter={activeCategoryFilter}
              onClearCategoryFilter={handleClearCategoryFilter}
            />

            {/* 5. Material / collection showcases */}
            <MaterialShowcase />

            {/* 6. Why Choose RN DECORS */}
            <WhyChooseUs />

            {/* 7. Showroom Gallery (25 Genuine Photos) */}
            <ShowcaseGallery
              onOpenLightbox={(item) => setSelectedGalleryItem(item)}
              onNavigateGallery={navigateToGallery}
            />

            {/* 8. About RN DECORS (16 Business Offerings) */}
            <About />

            {/* 9. Consultation / enquiry CTA */}
            <CtaBanner />

            {/* 10. Contact section */}
            <ContactSection />
          </>
        )}
      </main>

      {/* 11. Footer */}
      <Footer
        onNavigateHome={navigateToHome}
        onNavigateShop={() => navigateToShop()}
        onNavigateAbout={navigateToAbout}
        onNavigateContact={navigateToContact}
        onNavigateGallery={navigateToGallery}
        onNavigateServices={navigateToServices}
      />

      {/* Floating WhatsApp Action (Dark Green) */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Action Bar */}
      <MobileContactBar />

      {/* Product Detail Modal */}
      <ProductModal
        key={selectedProduct ? 'open' : 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        productList={productNavList}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onNavigateShop={navigateToShop}
        onNavigateContact={navigateToContact}
      />

      {/* Gallery Lightbox */}
      <GalleryLightbox
        key={selectedGalleryItem?.id ?? 'none'}
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />
    </div>
  );
}

export default App;

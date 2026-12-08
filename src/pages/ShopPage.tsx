import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  X,
  SlidersHorizontal,
  Eye,
  LayoutGrid,
  Grid2x2,
  RotateCcw,
  ChevronRight,
  Building2,
  Check,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { Product } from '../types';

interface ShopPageProps {
  onSelectProduct: (product: Product, contextList?: Product[]) => void;
  onNavigateHome: (sectionId?: string) => void;
  initialCategory?: string | null;
  initialSearch?: string;
  onActiveCategoryChange?: (categoryName: string | null) => void;
}

type SortOption = 'featured' | 'name-asc' | 'name-desc' | 'model-asc' | 'category-asc';

interface MaterialFamily {
  id: string;
  label: string;
  categories: string[];
}

const MATERIAL_FAMILIES: MaterialFamily[] = [
  {
    id: 'polymer-pvc',
    label: 'Polymer & PVC',
    categories: ['3D WALL PANELS', 'FLUTED PANELS', '7D DIGITAL SHEETS', 'PVC WALL PANELS'],
  },
  {
    id: 'wpc',
    label: 'Wood-Plastic (WPC)',
    categories: ['WPC PANELS & LOUVERS', 'WPC DESIGNER MOULDS'],
  },
  {
    id: 'stone',
    label: 'PU & Natural Stone',
    categories: ['PU STONE PANELS', 'STONE VENEER SHEETS'],
  },
  {
    id: 'uv-marble',
    label: 'UV Marble & Gold Foil',
    categories: ['UV MARBLE & GOLD-FOIL SHEETS'],
  },
  {
    id: 'charcoal-metal-glass',
    label: 'Charcoal, Metal & Glass',
    categories: ['CHARCOAL PANELS & LOUVERS', 'TEXTURE & WATER-RIPPLE SHEETS', 'MOSAIC GLASS TILES'],
  },
];

interface ApplicationZone {
  id: string;
  label: string;
  keywords: string[];
}

const APPLICATION_ZONES: ApplicationZone[] = [
  {
    id: 'living-tv',
    label: 'Living Room & TV Walls',
    keywords: ['living', 'tv', 'dining', 'foyer', 'niche'],
  },
  {
    id: 'bedroom',
    label: 'Bedroom & Headboards',
    keywords: ['bedroom', 'headboard', 'master suite', 'pooja'],
  },
  {
    id: 'exterior',
    label: 'Exterior & Facades',
    keywords: ['exterior', 'facade', 'elevation', 'balcony', 'veranda', 'courtyard', 'portico'],
  },
  {
    id: 'ceilings-pillars',
    label: 'Ceilings, Pillars & Joinery',
    keywords: ['ceiling', 'pillar', 'column', 'wardrobe', 'cabinet', 'furniture', 'kitchen', 'bathroom'],
  },
  {
    id: 'commercial',
    label: 'Commercial & Hospitality',
    keywords: ['commercial', 'office', 'hotel', 'showroom', 'boutique', 'reception', 'boardroom', 'café', 'restaurant', 'auditorium'],
  },
];

export const ShopPage = ({
  onSelectProduct,
  onNavigateHome,
  initialCategory = null,
  initialSearch = '',
  onActiveCategoryChange,
}: ShopPageProps) => {
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    if (!initialCategory) return [];
    const matched = CATEGORIES.find(
      (c) =>
        c.name.toLowerCase() === initialCategory.toLowerCase() ||
        c.id.toLowerCase() === initialCategory.toLowerCase()
    );
    return matched ? [matched.name] : [];
  });
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [onlyShowroomVerified, setOnlyShowroomVerified] = useState<boolean>(false);
  const [onlyFeatured, setOnlyFeatured] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [gridCols, setGridCols] = useState<2 | 3>(3);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Notify parent of single active category for dynamic SEO title/canonical
  useEffect(() => {
    if (!onActiveCategoryChange) return;
    onActiveCategoryChange(selectedCategories.length === 1 ? selectedCategories[0] : null);
  }, [selectedCategories, onActiveCategoryChange]);

  // Lock body scroll when mobile filter drawer is open
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileFiltersOpen]);

  // Exact product count per category from canonical PRODUCTS
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat.name] = 0;
    }
    for (const product of PRODUCTS) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, []);

  const toggleCategory = (catName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catName) ? prev.filter((c) => c !== catName) : [...prev, catName]
    );
  };

  const selectSingleCategory = (catName: string | 'ALL') => {
    if (catName === 'ALL') {
      setSelectedCategories([]);
    } else {
      setSelectedCategories((prev) =>
        prev.length === 1 && prev[0] === catName ? [] : [catName]
      );
    }
  };

  const toggleFamily = (familyId: string) => {
    setSelectedFamilies((prev) =>
      prev.includes(familyId) ? prev.filter((f) => f !== familyId) : [...prev, familyId]
    );
  };

  const toggleZone = (zoneId: string) => {
    setSelectedZones((prev) =>
      prev.includes(zoneId) ? prev.filter((z) => z !== zoneId) : [...prev, zoneId]
    );
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedFamilies([]);
    setSelectedZones([]);
    setOnlyShowroomVerified(false);
    setOnlyFeatured(false);
    setSortBy('featured');
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedFamilies.length +
    selectedZones.length +
    (onlyShowroomVerified ? 1 : 0) +
    (onlyFeatured ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  // Filter & Sort Products (each product appears at most once)
  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    const list = PRODUCTS.filter((product) => {
      // 1. Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }

      // 2. Material family filter
      if (selectedFamilies.length > 0) {
        const matchesFamily = selectedFamilies.some((famId) => {
          const fam = MATERIAL_FAMILIES.find((f) => f.id === famId);
          return fam ? fam.categories.includes(product.category) : false;
        });
        if (!matchesFamily) return false;
      }

      // 3. Application zone filter
      if (selectedZones.length > 0) {
        const appsText = product.applications.join(' ').toLowerCase();
        const matchesZone = selectedZones.some((zoneId) => {
          const zone = APPLICATION_ZONES.find((z) => z.id === zoneId);
          return zone ? zone.keywords.some((kw) => appsText.includes(kw)) : false;
        });
        if (!matchesZone) return false;
      }

      // 4. Showroom plate verified toggle
      if (onlyShowroomVerified && !product.realPhotoUrl) {
        return false;
      }

      // 5. Featured specimens toggle
      if (onlyFeatured && !product.isFeatured) {
        return false;
      }

      // 6. Search query across canonical product fields
      if (q) {
        const searchable = [
          product.name,
          product.category,
          product.brand,
          product.modelCode,
          product.dimensions,
          product.shortDesc,
          product.fullDesc,
          ...product.applications,
          ...product.finishes,
          ...product.features,
        ]
          .join(' ')
          .toLowerCase();

        if (!searchable.includes(q)) {
          return false;
        }
      }

      return true;
    });

    // Apply data-backed sorting
    const sorted = [...list];
    switch (sortBy) {
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'model-asc':
        sorted.sort((a, b) =>
          a.modelCode.replace(/^Model:\s*/i, '').localeCompare(b.modelCode.replace(/^Model:\s*/i, ''))
        );
        break;
      case 'category-asc':
        sorted.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        break;
    }

    return sorted;
  }, [
    searchQuery,
    selectedCategories,
    selectedFamilies,
    selectedZones,
    onlyShowroomVerified,
    onlyFeatured,
    sortBy,
  ]);

  const renderFilterSidebarContent = () => (
    <div className="space-y-7">
      {/* Filter Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E8E1D5]">
        <div className="flex items-center gap-2 text-[#171310]">
          <SlidersHorizontal className="w-4 h-4 text-[#C49A58]" />
          <span
            className="font-serif text-base font-semibold tracking-wide"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Architectural Filters
          </span>
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-[11px] font-mono uppercase tracking-wider text-[#C49A58] hover:text-[#171310] underline underline-offset-4 cursor-pointer font-bold"
          >
            Reset All
          </button>
        )}
      </div>

      {/* 1. All 12 Material Categories */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C49A58] font-bold">
            Material Categories
          </h3>
          <span className="text-[11px] font-mono text-[#7A6E63]">({CATEGORIES.length})</span>
        </div>
        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
          {CATEGORIES.map((cat) => {
            const isChecked = selectedCategories.includes(cat.name);
            const count = categoryCounts[cat.name] ?? 0;
            return (
              <label
                key={cat.id}
                className={`flex items-center justify-between gap-2 px-2.5 py-1.5 text-xs cursor-pointer transition-colors border ${
                  isChecked
                    ? 'bg-[#FAF8F5] border-[#C49A58]/60 text-[#171310] font-semibold'
                    : 'border-transparent text-[#5C4E43] hover:bg-[#FAF8F5] hover:text-[#171310]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleCategory(cat.name)}
                    className="w-3.5 h-3.5 accent-[#C49A58] rounded-none border-[#E8E1D5] cursor-pointer shrink-0"
                  />
                  <span className="truncate">{cat.name}</span>
                </span>
                <span className="text-[11px] font-mono text-[#7A6E63] shrink-0">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. Substrate Composition */}
      <div className="space-y-3 pt-5 border-t border-[#E8E1D5]">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C49A58] font-bold">
          Substrate Family
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {MATERIAL_FAMILIES.map((family) => {
            const active = selectedFamilies.includes(family.id);
            return (
              <button
                key={family.id}
                type="button"
                onClick={() => toggleFamily(family.id)}
                className={`px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#30241D] border-[#C49A58] text-[#F5D99A] font-bold'
                    : 'bg-[#FAF8F5] border-[#E8E1D5] text-[#5C4E43] hover:border-[#C49A58] hover:text-[#171310]'
                }`}
              >
                {family.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Application Zones */}
      <div className="space-y-3 pt-5 border-t border-[#E8E1D5]">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C49A58] font-bold">
          Application Zone
        </h3>
        <div className="space-y-1.5">
          {APPLICATION_ZONES.map((zone) => {
            const active = selectedZones.includes(zone.id);
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => toggleZone(zone.id)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs border transition-colors cursor-pointer text-left ${
                  active
                    ? 'bg-[#FAF8F5] border-[#C49A58] text-[#171310] font-semibold'
                    : 'bg-[#FFFFFF] border-[#E8E1D5] text-[#5C4E43] hover:border-[#C49A58]/60 hover:text-[#171310]'
                }`}
              >
                <span>{zone.label}</span>
                <Check
                  className={`w-3.5 h-3.5 transition-opacity ${
                    active ? 'text-[#C49A58] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Showroom Verification Filters */}
      <div className="space-y-2.5 pt-5 border-t border-[#E8E1D5]">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C49A58] font-bold">
          Catalogue Attributes
        </h3>
        <label className="flex items-center gap-2.5 text-xs text-[#5C4E43] hover:text-[#171310] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={onlyShowroomVerified}
            onChange={(e) => setOnlyShowroomVerified(e.target.checked)}
            className="w-3.5 h-3.5 accent-[#C49A58] cursor-pointer"
          />
          <span>With Showroom Floor Photo</span>
        </label>
        <label className="flex items-center gap-2.5 text-xs text-[#5C4E43] hover:text-[#171310] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={onlyFeatured}
            onChange={(e) => setOnlyFeatured(e.target.checked)}
            className="w-3.5 h-3.5 accent-[#C49A58] cursor-pointer"
          />
          <span>Featured Architectural Specimens</span>
        </label>
      </div>

      {/* Showroom Enquiry Notice */}
      <div className="p-4 bg-[#FAF8F5] border border-[#E8E1D5] space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C49A58] font-bold block">
          Showroom Enquiry Policy
        </span>
        <p className="text-xs text-[#5C4E43] leading-relaxed">
          All materials are quoted directly from our Sheohar showroom based on project dimensions and finish selection. Enquire via WhatsApp or phone for current rates.
        </p>
      </div>
    </div>
  );

  return (
    <div className="pt-[72px] sm:pt-24 pb-24 lg:pb-20 bg-[#FAF8F5] min-h-screen">
      {/* ── Breadcrumb Strip ── */}
      <div className="w-full bg-[#F4EFE6] border-y border-[#E8E1D5] py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#7A6E63]">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-[#C49A58] transition-colors cursor-pointer font-semibold"
          >
            Home
          </button>
          <ChevronRight className="w-3 h-3 text-[#A49A8D]" />
          <span className="text-[#C49A58] font-bold">Shop &amp; Product Catalogue</span>
        </div>
      </div>

      {/* ── Editorial Collection Intro Header ── */}
      <section className="bg-[#FFFFFF] border-b border-[#E8E1D5] py-6 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-8 border-b border-[#E8E1D5]">
            <div className="max-w-3xl space-y-2 sm:space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-6 sm:w-8 h-[1.5px] bg-[#C49A58]" />
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#C49A58] font-bold">
                  RN DECORS MASTER CATALOGUE
                </span>
              </div>
              <h1
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#171310] tracking-tight leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Explore Our{' '}
                <span className="text-shining-gold italic font-normal">Collection</span>
              </h1>
              <p className="text-xs sm:text-base text-[#5C4E43] max-w-2xl leading-relaxed">
                Browse all {PRODUCTS.length} verified interior and exterior wall panel products across {CATEGORIES.length} architectural categories — available at our Sheohar showroom.
              </p>
            </div>

            {/* Showroom Depot Indicator */}
            <div className="hidden sm:flex flex-col items-start lg:items-end gap-1.5 shrink-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FAF8F5] border border-[#E8E1D5]">
                <span className="w-2 h-2 rounded-full bg-[#1E6B42] animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#171310] font-semibold">
                  Sheohar Showroom · Bihar
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#7A6E63]">
                {BUSINESS_INFO.tagline}
              </span>
            </div>
          </div>

          {/* Meta Stats Strip (Compact on mobile, 4-col on sm+) */}
          <div className="sm:hidden pt-3.5 flex items-center justify-between text-[11px] font-mono text-[#5C4E43]">
            <span><strong className="text-[#171310]">{PRODUCTS.length}</strong> Products · <strong className="text-[#171310]">{CATEGORIES.length}</strong> Categories</span>
            <span className="text-[#7A6E63]">Sheohar, Bihar</span>
          </div>
          <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 text-xs font-mono text-[#5C4E43]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C49A58] shrink-0" />
              <span>
                <strong className="text-[#171310]">{PRODUCTS.length}</strong> Verified Products
              </span>
            </div>
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-3.5 h-3.5 text-[#C49A58] shrink-0" />
              <span>
                <strong className="text-[#171310]">{CATEGORIES.length}</strong> Material Categories
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-[#C49A58] shrink-0" />
              <span>Interior &amp; Exterior Cladding</span>
            </div>
            <div className="flex items-center gap-2 text-[#7A6E63]">
              <span>GSTIN:</span>
              <strong className="text-[#171310]">{BUSINESS_INFO.gstin}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Shop Viewport: Controls + Sidebar + Product Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Controls & Search Utility Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E8E1D5]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#171310] font-bold">
              Showing {filteredProducts.length} of {PRODUCTS.length} Products
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] text-[11px] font-mono text-[#C49A58] font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear ({activeFilterCount})</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Search Input */}
            <div className="relative col-span-2 sm:flex-none sm:w-72">
              <Search className="w-4 h-4 text-[#7A6E63] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model, category, material..."
                aria-label="Search products in shop catalogue"
                className="w-full min-h-[44px] bg-[#FFFFFF] border border-[#E8E1D5] text-[#171310] text-sm sm:text-xs pl-9 pr-9 py-2.5 focus:border-[#C49A58] focus:outline-none placeholder-[#A49A8D] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#7A6E63] hover:text-[#171310] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile/Tablet Filter Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] text-xs font-mono uppercase tracking-wider text-[#171310] font-semibold cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C49A58]" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 bg-[#C49A58] text-[#171310] text-[10px] font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown (Data-backed only) */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="w-full min-h-[44px] bg-[#FFFFFF] border border-[#E8E1D5] text-[#171310] text-xs font-mono px-3 py-2.5 pr-8 focus:border-[#C49A58] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name-asc">Name (A – Z)</option>
                <option value="name-desc">Name (Z – A)</option>
                <option value="model-asc">Model Code (A – Z)</option>
                <option value="category-asc">Material Category</option>
              </select>
            </div>

            {/* Desktop Grid View Switcher */}
            <div className="hidden xl:flex border border-[#E8E1D5] bg-[#FFFFFF] p-0.5">
              <button
                type="button"
                onClick={() => setGridCols(3)}
                aria-label="3 Column Grid"
                className={`p-1.5 cursor-pointer transition-colors ${
                  gridCols === 3
                    ? 'bg-[#30241D] text-[#F5D99A]'
                    : 'text-[#7A6E63] hover:text-[#171310]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setGridCols(2)}
                aria-label="2 Column Large Grid"
                className={`p-1.5 cursor-pointer transition-colors ${
                  gridCols === 2
                    ? 'bg-[#30241D] text-[#F5D99A]'
                    : 'text-[#7A6E63] hover:text-[#171310]'
                }`}
              >
                <Grid2x2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Touch Horizontal Category Rail */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto snap-x snap-mandatory pb-3 mb-4">
          <button
            type="button"
            onClick={() => selectSingleCategory('ALL')}
            className={`snap-start shrink-0 min-h-[42px] px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
              selectedCategories.length === 0
                ? 'btn-gold-primary border-transparent font-bold'
                : 'bg-[#FFFFFF] border-[#E8E1D5] text-[#5C4E43]'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategories.includes(cat.name);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectSingleCategory(cat.name)}
                className={`snap-start shrink-0 min-h-[42px] px-3 py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'btn-gold-primary border-transparent font-bold'
                    : 'bg-[#FFFFFF] border-[#E8E1D5] text-[#5C4E43]'
                }`}
              >
                {cat.name} ({categoryCounts[cat.name] ?? 0})
              </button>
            );
          })}
        </div>

        {/* 2-Column Desktop Structure: Filter Sidebar + Product Grid */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Architectural Filter Sidebar (Desktop) */}
          <aside className="hidden lg:block w-72 xl:w-80 shrink-0 bg-[#FFFFFF] border border-[#E8E1D5] p-6">
            {renderFilterSidebarContent()}
          </aside>

          {/* Right Product Exhibition Grid */}
          <section className="flex-1 w-full min-w-0" aria-label="Product Catalogue Grid">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-10 sm:p-14 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-[#FAF8F5] border border-[#E8E1D5] flex items-center justify-center text-[#C49A58]">
                  <Search className="w-5 h-5" />
                </div>
                <h2
                  className="font-serif text-2xl text-[#171310]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  No Matching Products Found
                </h2>
                <p className="text-sm text-[#5C4E43] max-w-md mx-auto">
                  {searchQuery.trim()
                    ? `No architectural panels matched "${searchQuery.trim()}" with the current filters.`
                    : 'No products matched the selected combination of category, substrate, and application filters.'}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-2 px-6 py-3 btn-gold-primary text-xs font-extrabold uppercase tracking-[0.18em] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Filters</span>
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  gridCols === 2
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                }`}
              >
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#C49A58] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Image Container */}
                    <div
                      onClick={() => onSelectProduct(product, filteredProducts)}
                      className="relative aspect-[4/3] w-full bg-[#FAF8F5] border-b border-[#E8E1D5] overflow-hidden flex items-center justify-center p-4 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Category Top-Left Badge */}
                      <div className="absolute top-2.5 left-2.5 bg-[#FFFFFF]/98 border border-[#E8E1D5] px-2.5 py-0.5 max-w-[55%] shadow-2xs">
                        <span className="text-[9px] font-mono tracking-wider text-[#7A6E63] uppercase truncate block font-semibold">
                          {product.category}
                        </span>
                      </div>

                      {/* Model Code Top-Right Badge */}
                      <div className="absolute top-2.5 right-2.5 bg-[#FFFFFF]/98 border border-[#E8E1D5] px-2.5 py-0.5 max-w-[40%] shadow-2xs">
                        <span className="text-[10px] font-mono tracking-wider text-[#C49A58] font-bold truncate block">
                          {product.modelCode.replace(/^Model:\s*/i, '')}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-mono text-[#7A6E63] block mb-1 truncate">
                          {product.dimensions}
                        </span>
                        <h2
                          onClick={() => onSelectProduct(product, filteredProducts)}
                          className="font-serif text-base sm:text-lg font-semibold text-[#171310] group-hover:text-[#C49A58] transition-colors leading-snug line-clamp-2 cursor-pointer"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          {product.name}
                        </h2>
                        <p className="text-xs text-[#5C4E43] font-sans mt-2 line-clamp-2 leading-relaxed">
                          {product.shortDesc}
                        </p>
                      </div>

                      {/* Series Footer */}
                      <div className="pt-3 border-t border-[#E8E1D5] flex items-center justify-between text-[11px] font-mono text-[#7A6E63]">
                        <span className="font-semibold truncate">{product.brand}</span>
                        {product.realPhotoUrl && (
                          <span className="text-[10px] text-[#1E6B42] font-bold shrink-0">
                            Showroom Plate
                          </span>
                        )}
                      </div>

                      {/* Card Actions: Details (Champagne Gold Secondary) + Enquire (Dark Green WhatsApp) */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product, filteredProducts)}
                          className="w-full min-h-[44px] py-2.5 px-2 btn-gold-secondary text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                          aria-label={`View details of ${product.name}`}
                        >
                          <Eye className="w-3.5 h-3.5 text-[#F5D99A]" />
                          <span className="text-[#F5D99A]">Details</span>
                        </button>

                        <a
                          href={getWhatsAppLink(`${product.name} (Model: ${product.modelCode})`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full min-h-[44px] py-2.5 px-2 bg-[#1E6B42] hover:bg-[#165534] text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                          aria-label={`Enquire about ${product.name} on WhatsApp`}
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                          <span>Enquire</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ── Mobile Filter Drawer Modal ── */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Product Catalogue Filters"
        >
          <div
            className="fixed inset-0 bg-[#171310]/70 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm bg-[#FFFFFF] h-full overflow-y-auto p-6 shadow-2xl border-l border-[#E8E1D5] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7A6E63] font-bold">
                  Filter Catalogue
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters drawer"
                  className="p-2 border border-[#E8E1D5] text-[#171310] hover:border-[#C49A58] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderFilterSidebarContent()}
            </div>

            <div className="pt-6 mt-6 border-t border-[#E8E1D5] sticky bottom-0 bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3.5 btn-gold-primary text-xs font-extrabold uppercase tracking-[0.18em] cursor-pointer"
              >
                Show {filteredProducts.length} Matching Products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import { useEffect } from 'react';
import type { Product } from '../types';

export const SITE_URL = 'https://www.rndecorsinterior.in';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
  product?: Product | null;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(id: string, data: Record<string, unknown> | null) {
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = id;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function useDocumentSeo({
  title,
  description,
  canonicalPath,
  robots = 'index, follow',
  breadcrumbs,
  product,
}: SeoConfig) {
  useEffect(() => {
    const canonicalUrl = canonicalPath.startsWith('http')
      ? canonicalPath
      : `${SITE_URL}${canonicalPath}`;

    document.title = title;
    setCanonicalLink(canonicalUrl);

    setMetaTag('meta[name="title"]', 'name', 'title', title);
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robots);

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    setMetaTag('meta[property="twitter:title"]', 'property', 'twitter:title', title);
    setMetaTag('meta[property="twitter:description"]', 'property', 'twitter:description', description);

    if (breadcrumbs && breadcrumbs.length > 0) {
      setJsonLd('dynamic-breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path}`,
        })),
      });
    } else {
      setJsonLd('dynamic-breadcrumb-schema', null);
    }

    if (product) {
      const cleanModel = product.modelCode.replace(/^Model:\s*/i, '');
      setJsonLd('dynamic-product-schema', {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.fullDesc || product.shortDesc,
        sku: cleanModel,
        mpn: cleanModel,
        category: product.category,
        image: `${SITE_URL}${product.image}`,
        brand: {
          '@type': 'Brand',
          name: product.brand || 'RN DECORS',
        },
      });
    } else {
      setJsonLd('dynamic-product-schema', null);
    }
  }, [title, description, canonicalPath, robots, breadcrumbs, product]);
}

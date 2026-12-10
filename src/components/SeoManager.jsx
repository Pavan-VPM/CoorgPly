import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPlywoodProductById } from '../data/plywoodProducts';
import { ROUTE_SEO, getProductSeo } from '../data/seoConfig';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Synchronizes document title, meta description, canonical link, Open Graph,
 * Twitter Card tags, and product JSON-LD on every route change.
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const productMatch = pathname.match(/^\/products\/([^/]+)$/);
    const product = productMatch ? getPlywoodProductById(productMatch[1]) : null;
    const seo = product ? getProductSeo(product) : ROUTE_SEO[pathname] || ROUTE_SEO['/'];

    const siteOrigin = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '');
    const canonicalUrl = `${siteOrigin}${pathname}`;
    const imageUrl = seo.image.startsWith('http') ? seo.image : `${siteOrigin}${seo.image}`;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);

    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);

    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', imageUrl);

    // Manage route-specific Product JSON-LD
    const existingScript = document.getElementById('dynamic-product-jsonld');
    if (product) {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.summary,
        image: imageUrl,
        brand: {
          '@type': 'Brand',
          name: 'Coorg Ply',
        },
        category: `${product.grade} Grade Plywood (${product.standard})`,
        material: `${product.face}, 100% Neem & Hardwood Core`,
      };
      const scriptEl = existingScript || document.createElement('script');
      scriptEl.id = 'dynamic-product-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(jsonLd);
      if (!existingScript) {
        document.head.appendChild(scriptEl);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [pathname]);

  return null;
}

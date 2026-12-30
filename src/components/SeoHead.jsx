import { useEffect, useMemo } from 'react';
import siteConfig from '../data/siteconfig.json';

const DEFAULT_IMAGE = `${siteConfig.websiteUrl}/images/hero-tech.jpg`;

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  if (!href) return;
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id, data) {
  let el = document.querySelector(`script#${id}`);
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function getPageSchema(pageKey, pageSeo, canonicalUrl) {
  const pageTypes = {
    home: 'WebPage',
    about: 'AboutPage',
    products: 'CollectionPage',
    services: 'CollectionPage',
    contact: 'ContactPage',
  };
  const name = pageSeo.title || siteConfig.seo.title;
  const webPage = {
    '@type': pageTypes[pageKey] || 'WebPage',
    name,
    description: pageSeo.description || siteConfig.seo.description,
    url: canonicalUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: siteConfig.companyName,
      url: siteConfig.websiteUrl,
    },
  };

  const graph = [webPage];
  if (pageKey !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteConfig.websiteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: name.split('|')[0].trim(),
          item: canonicalUrl,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export default function SeoHead({ pageKey = 'home' }) {
  const pageSeo = useMemo(
    () => siteConfig.seo?.pages?.[pageKey] || {},
    [pageKey]
  );
  const title = pageSeo.title || siteConfig.seo.title;
  const description = pageSeo.description || siteConfig.seo.description;
  const keywords = pageSeo.keywords || '';
  const canonicalUrl = `${siteConfig.websiteUrl}${pageSeo.path || '/'}`;

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'en_AE');
    upsertMeta('property', 'og:site_name', siteConfig.companyName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', DEFAULT_IMAGE);
    upsertMeta('property', 'og:image:alt', `${siteConfig.companyName} technology solutions in Sharjah`);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', DEFAULT_IMAGE);
    upsertMeta('name', 'twitter:image:alt', `${siteConfig.companyName} technology solutions in Sharjah`);
    upsertCanonical(canonicalUrl);
    upsertJsonLd('seo-jsonld', getPageSchema(pageKey, pageSeo, canonicalUrl));
  }, [pageKey, pageSeo, title, description, keywords, canonicalUrl]);

  return null;
}

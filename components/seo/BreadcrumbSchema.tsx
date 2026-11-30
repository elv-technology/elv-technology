"use client";

import { usePathname } from 'next/navigation';

const SITE_URL = 'https://www.etssmart.com';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbSchemaProps {
  /**
   * Explicit trail, used by pages that know a better leaf label than the URL slug
   * (blog posts and case studies pass the real title). When omitted, the trail is
   * derived from the current path.
   */
  items?: BreadcrumbItem[];
}

export default function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const pathname = usePathname();

  let breadcrumbItems: Array<{ "@type": string; position: number; name: string; item: string }>;

  if (items && items.length) {
    breadcrumbItems = items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    }));
  } else {
    if (!pathname) return null;

    const paths = pathname === '/' ? [''] : pathname.split('/').filter(Boolean);

    // Blog and case-study detail pages render their own breadcrumb at page level (with the real
    // post/project title instead of the hyphenated slug), so skip the auto-generated one here.
    if (paths.length === 2 && (paths[0] === 'blog' || paths[0] === 'case-studies')) {
      return null;
    }

    breadcrumbItems = paths.map((path, index) => {
      const url = `${SITE_URL}/${paths.slice(0, index + 1).join('/')}`;
      let name = path.replace(/-/g, ' ');
      name = name.charAt(0).toUpperCase() + name.slice(1);

      // Special cases based on SEO file
      if (path === '') name = 'Home';
      else if (path === 'services') name = 'Service';
      else if (path === 'solutions') name = 'Solutions';
      else if (path === 'security-surveillance') name = 'Smart Security Solutions';
      else if (path === 'audio-visual') name = 'Audio Visual';
      else if (path === 'network-communications') name = 'Network Solutions';
      else if (path === 'home-automation') name = 'Home Automation';
      else if (path === 'partners-clients') name = 'Partners & Clients';
      else if (path === 'case-studies') name = 'Case Studies';

      return {
        "@type": "ListItem",
        "position": index + 1,
        "name": name,
        "item": url === `${SITE_URL}/` ? `${SITE_URL}/` : url,
      };
    });

    // Always include Home as first item if we are not on home
    if (pathname !== '/') {
      breadcrumbItems.unshift({
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE_URL}/`,
      });
      // Adjust positions
      breadcrumbItems.forEach((item, index) => {
        item.position = index + 1;
      });
    }
  }

  const schema = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}

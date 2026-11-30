interface ArticleSchemaProps {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  /** "BlogPosting" for blog posts (default), "Article" for case studies and other editorial pages. */
  articleType?: "BlogPosting" | "Article";
}

export default function ArticleSchema({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName = "ETS Smart Team",
  articleType = "BlogPosting",
}: ArticleSchemaProps) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": articleType,
    "headline": title,
    "description": description,
    "url": url,
    "image": image || "https://www.etssmart.com/images/og-image.jpg",
    "datePublished": datePublished || new Date().toISOString(),
    "dateModified": dateModified || datePublished || new Date().toISOString(),
    "author": {
      "@type": "Organization",
      "name": authorName,
      "url": "https://www.etssmart.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ELV Technology Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.etssmart.com/images/logo.svg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    }
  };

  return (
    <script
      id={`article-schema-${title.toLowerCase().replace(/[^a-z0-9]/g, "-").slice(0, 30)}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, "\\u003c") }}
    />
  );
}

interface JobPostingSchemaProps {
  title: string;
  description: string;
  /** ISO date the role was first posted. */
  datePosted: string;
  /** Raw employment type from the admin, e.g. "Full-time". */
  employmentType?: string;
  department?: string;
  /** e.g. "Abu Dhabi, UAE". */
  location?: string;
  requirements?: string[];
  /** Stable id used as the posting identifier. */
  identifier?: string;
  /** Canonical URL of the page the posting appears on. */
  url: string;
}

// Google's JobPosting employmentType enum. Anything unmapped is omitted rather than guessed.
const EMPLOYMENT_TYPES: Record<string, string> = {
  "full-time": "FULL_TIME",
  "fulltime": "FULL_TIME",
  "part-time": "PART_TIME",
  "parttime": "PART_TIME",
  "contract": "CONTRACTOR",
  "contractor": "CONTRACTOR",
  "freelance": "CONTRACTOR",
  "temporary": "TEMPORARY",
  "internship": "INTERN",
  "intern": "INTERN",
};

function mapEmploymentType(value?: string): string | undefined {
  if (!value) return undefined;
  return EMPLOYMENT_TYPES[value.trim().toLowerCase()];
}

export default function JobPostingSchema({
  title,
  description,
  datePosted,
  employmentType,
  department,
  location,
  requirements,
  identifier,
  url,
}: JobPostingSchemaProps) {
  // Google expects a complete description; fold the requirements list into it as HTML.
  // The page-level < escape below turns these tags into < in the embedded JSON, which
  // Google's parser reads back as real HTML — so the markup survives intact.
  const descriptionHtml = [
    `<p>${description}</p>`,
    requirements && requirements.length
      ? `<p><strong>Requirements:</strong></p><ul>${requirements.map((r) => `<li>${r}</li>`).join("")}</ul>`
      : "",
  ].join("");

  const mappedType = mapEmploymentType(employmentType);
  const locality = location?.split(",")[0]?.trim() || "Abu Dhabi";

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": title,
    "description": descriptionHtml,
    "datePosted": datePosted,
    "url": url,
    "directApply": true,
    ...(mappedType ? { employmentType: mappedType } : {}),
    ...(department ? { industry: department } : {}),
    ...(identifier
      ? { identifier: { "@type": "PropertyValue", "name": "ELV Technology Solutions", "value": identifier } }
      : {}),
    "hiringOrganization": {
      "@type": "Organization",
      "name": "ELV Technology Solutions",
      "sameAs": "https://www.etssmart.com",
      "logo": "https://www.etssmart.com/images/logo.svg",
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": locality,
        "addressRegion": "Abu Dhabi",
        "addressCountry": "AE",
      },
    },
  };

  return (
    <script
      id={`jobposting-schema-${(identifier || title).toLowerCase().replace(/[^a-z0-9]/g, "-").slice(0, 40)}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, "\\u003c") }}
    />
  );
}

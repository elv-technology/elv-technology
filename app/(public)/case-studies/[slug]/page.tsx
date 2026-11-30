import CaseStudySlugPage from "@/components/case-studies/case-study-slug-page";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getCollection, getCaseStudyBySlug } from "@/lib/db";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { sanitizeHtml } from "@/lib/sanitize";
import type { CaseStudySolution } from "@/lib/types";
import { SITE_URL, caseStudyMetaTitle, fitDescription, metaDescription, pageMetadata } from "@/lib/seo";

// Cached for an hour like blog posts (the admin refreshes it immediately on every change),
// instead of querying the database on every visit.
export const revalidate = 3600;

// Pre-builds every case study at deploy time and makes the route cacheable (see blog/[slug]/page.tsx).
export async function generateStaticParams() {
  const studies = await getCollection('case-studies', { take: 500 });
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = await getCaseStudyBySlug(params.slug);

  if (!study) {
    return {
      title: "Case Study Not Found | ETS Smart",
    };
  }

  return pageMetadata({
    title: caseStudyMetaTitle(study.project, study.seoTitle),
    description: metaDescription(study.seoDescription, study.overview || `${study.project} - Case study details and results by ETS Smart in Abu Dhabi, UAE.`),
    path: `/case-studies/${params.slug}`,
    image: study.image,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  // The lightweight list (no content) is for the previous / next project navigation.
  const [study, allStudies] = await Promise.all([
    getCaseStudyBySlug(params.slug),
    getCollection('case-studies', { take: 500 }),
  ]);

  if (!study) {
    notFound();
  }

  // Strip anything unsafe from the rich-text solution on the server, before it reaches the page.
  const solution = study.solution && typeof study.solution === 'object' && !Array.isArray(study.solution)
    ? { ...study.solution, html: study.solution.html ? sanitizeHtml(study.solution.html as string) : undefined }
    : study.solution;

  const url = `${SITE_URL}/case-studies/${params.slug}`;

  return (
    <>
      <ArticleSchema
        articleType="Article"
        title={study.project}
        description={fitDescription(study.overview || `${study.project} - Case study by ETS Smart in Abu Dhabi, UAE.`, 300)}
        url={url}
        image={study.image || undefined}
        datePublished={study.createdAt ? new Date(study.createdAt).toISOString() : undefined}
        dateModified={study.updatedAt ? new Date(study.updatedAt).toISOString() : undefined}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Case Studies", url: `${SITE_URL}/case-studies` },
          { name: study.project, url },
        ]}
      />
      <CaseStudySlugPage study={{ ...study, solution: solution as CaseStudySolution | null }} allStudies={allStudies} />
    </>
  );
}

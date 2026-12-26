import type { Project, SiteContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/site";

type JsonLdNode = Record<string, unknown>;

export type JsonLdGraph = {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
};

/** Verified identity details from the existing KAVA content. */
const PERSON_NAME = "Valent";

const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");

/**
 * Escapes characters that could break out of a `<script>` element or be
 * interpreted as raw HTML. The escaped output is still valid JSON and parses
 * back to the original data.
 */
export function serializeJsonLd(data: JsonLdGraph): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function getGitHubProfile(content: SiteContent): string | null {
  const social = content.contact.socials.find(
    (item) => item.label === "GitHub",
  );
  const href = social?.href;

  return typeof href === "string" && /^https?:\/\//i.test(href.trim())
    ? href.trim()
    : null;
}

function buildPersonNode(content: SiteContent): JsonLdNode {
  const githubUrl = getGitHubProfile(content);

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    jobTitle: content.hero.role,
    url: siteConfig.url,
    ...(githubUrl ? { sameAs: [githubUrl] } : {}),
  };
}

function buildWebSiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": PERSON_ID },
  };
}

/** Home page graph: Person, WebSite, and localized WebPage entities. */
export function getHomeStructuredData(
  locale: Locale,
  content: SiteContent,
): JsonLdGraph {
  const pageUrl = absoluteUrl(localePath(locale));

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonNode(content),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${siteConfig.name} — ${content.hero.role}`,
        description: content.meta.description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
      },
    ],
  };
}

/**
 * Project page graph: adds a CreativeWork that describes the project as team
 * work, with Valent's individual contribution captured through a Role.
 */
export function getProjectStructuredData(
  locale: Locale,
  content: SiteContent,
  project: Project,
): JsonLdGraph {
  const pageUrl = absoluteUrl(
    localePath(locale, `/projects/${project.slug}`),
  );
  const projectId = `${pageUrl}#project`;

  const projectNode: JsonLdNode = {
    "@type": "CreativeWork",
    "@id": projectId,
    name: project.title,
    description: project.summary,
    url: pageUrl,
    inLanguage: locale,
    contributor: {
      "@type": "Role",
      roleName: project.role,
      contributor: { "@id": PERSON_ID },
    },
  };

  if (project.projectType) {
    projectNode.genre = project.projectType;
  }

  if (project.institution) {
    projectNode.sourceOrganization = {
      "@type": "EducationalOrganization",
      name: project.institution,
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonNode(content),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${project.title} — ${siteConfig.name}`,
        description: project.summary,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": projectId },
      },
      projectNode,
    ],
  };
}

import { links } from "../data/links";
import { summary } from "../data/resume";

type Input = { site: URL; page: URL; title: string; description: string; profile: boolean };

/** schema.org JSON-LD for a page: the site, the person it is about, and the page itself. */
export function structuredData({ site, page, title, description, profile }: Input) {
  const root = site.href;
  const personId = `${root}#person`;
  const siteId = `${root}#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteId,
        url: root,
        name: "Lucas Doell",
        description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Lucas Doell",
        url: root,
        image: new URL("/portrait.jpg", site).href,
        description: summary,
        jobTitle: "Software Engineering Team Lead",
        email: `mailto:${links.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ewing",
          addressRegion: "NJ",
          addressCountry: "US",
        },
        worksFor: [
          { "@type": "GovernmentOrganization", name: "New Jersey Department of Community Affairs" },
          { "@type": "Organization", name: "lux.dev", url: "https://lux.dev" },
        ],
        knowsAbout: ["AI agents", "Software engineering", "TypeScript", "Next.js", "AWS", "Python", "Rust"],
        sameAs: [links.github, links.linkedin, links.twitter],
      },
      {
        "@type": profile ? "ProfilePage" : "WebPage",
        "@id": `${page.href}#page`,
        url: page.href,
        name: title,
        description,
        isPartOf: { "@id": siteId },
        about: { "@id": personId },
        ...(profile ? { mainEntity: { "@id": personId } } : {}),
      },
    ],
  };
}

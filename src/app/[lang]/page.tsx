import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { ExperienceEducation } from "@/components/sections/experience-education";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { StackStrip } from "@/components/sections/stack-strip";
import { TechStack } from "@/components/sections/tech-stack";
import { getContent } from "@/data/content";
import { isLocale } from "@/lib/i18n";
import { getHomeStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
  },
};

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const content = getContent(lang);

  return (
    <>
      <JsonLd data={getHomeStructuredData(lang, content)} />
      <Hero content={content} />
      <About content={content} />
      <Capabilities content={content} />
      <FeaturedProjects locale={lang} content={content} />
      <TechStack content={content} />
      <ExperienceEducation content={content} />
      <Contact content={content} />
      <StackStrip content={content} />
    </>
  );
}

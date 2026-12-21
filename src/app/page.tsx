import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { ExperienceEducation } from "@/components/sections/experience-education";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { StackStrip } from "@/components/sections/stack-strip";
import { TechStack } from "@/components/sections/tech-stack";

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Capabilities />
      <FeaturedProjects />
      <TechStack />
      <ExperienceEducation />
      <Contact />
      <StackStrip />
    </>
  );
}

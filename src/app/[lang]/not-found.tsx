import type { Metadata } from "next";
import { NotFoundView } from "@/components/sections/not-found-view";
import { getRequestContent } from "@/lib/request-content";

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getRequestContent();

  return {
    title: content.notFound.metadataTitle,
    description: content.notFound.metadataDescription,
    alternates: null,
    openGraph: null,
    twitter: null,
  };
}

export default async function NotFound() {
  const { locale, content } = await getRequestContent();

  return <NotFoundView locale={locale} copy={content.notFound} />;
}

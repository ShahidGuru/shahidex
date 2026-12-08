import type { Metadata } from "next";
import { LocaleService, localeServiceMetadata, localeServiceParams } from "@/components/i18n/locale-pages";

export const generateStaticParams = localeServiceParams;

export async function generateMetadata({ params }: PageProps<"/fr/services/[slug]">): Promise<Metadata> {
  return localeServiceMetadata("fr", (await params).slug);
}

export default async function Page({ params }: PageProps<"/fr/services/[slug]">) {
  return <LocaleService code="fr" slug={(await params).slug} />;
}

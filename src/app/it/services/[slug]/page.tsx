import type { Metadata } from "next";
import { LocaleService, localeServiceMetadata, localeServiceParams } from "@/components/i18n/locale-pages";

export const generateStaticParams = localeServiceParams;

export async function generateMetadata({ params }: PageProps<"/it/services/[slug]">): Promise<Metadata> {
  return localeServiceMetadata("it", (await params).slug);
}

export default async function Page({ params }: PageProps<"/it/services/[slug]">) {
  return <LocaleService code="it" slug={(await params).slug} />;
}

import type { Metadata } from "next";
import { LocaleService, localeServiceMetadata, localeServiceParams } from "@/components/i18n/locale-pages";

export const generateStaticParams = localeServiceParams;

export async function generateMetadata({ params }: PageProps<"/de/services/[slug]">): Promise<Metadata> {
  return localeServiceMetadata("de", (await params).slug);
}

export default async function Page({ params }: PageProps<"/de/services/[slug]">) {
  return <LocaleService code="de" slug={(await params).slug} />;
}

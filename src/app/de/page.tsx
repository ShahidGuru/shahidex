import { LocaleLanding, localeLandingMetadata } from "@/components/i18n/locale-pages";

export const metadata = localeLandingMetadata("de");

export default function Page() {
  return <LocaleLanding code="de" />;
}

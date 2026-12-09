import PrivacyPage, { privacyMetadata } from "@/app/site/PrivacyPage";

export const metadata = privacyMetadata("en");

export default function Page() {
  return <PrivacyPage lang="en" />;
}

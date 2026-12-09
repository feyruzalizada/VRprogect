import PrivacyPage, { privacyMetadata } from "@/app/site/PrivacyPage";

export const metadata = privacyMetadata("ru");

export default function Page() {
  return <PrivacyPage lang="ru" />;
}

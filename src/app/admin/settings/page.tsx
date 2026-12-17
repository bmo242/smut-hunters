import SettingsForm from "@/components/admin/SettingsForm";
import { PageTitle } from "@/components/admin/ui";
import { adminSettings } from "@/lib/admin-data";

export default async function SettingsPage() {
  const settings = await adminSettings();
  return (
    <>
      <PageTitle title="Site Settings" intro="The words and links that appear across the site." />
      <SettingsForm settings={settings} />
    </>
  );
}

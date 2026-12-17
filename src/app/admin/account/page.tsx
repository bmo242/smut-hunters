import AccountForms from "@/components/admin/AccountForms";
import { PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export default async function AccountPage() {
  const { user } = await requireAdmin();
  return (
    <>
      <PageTitle title="My Account" intro="Your name, email and password." />
      <AccountForms name={(user.user_metadata?.name as string) ?? ""} email={user.email ?? ""} />
    </>
  );
}

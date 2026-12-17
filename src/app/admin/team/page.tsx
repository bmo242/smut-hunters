import { removeAdmin } from "@/app/admin/actions";
import AddAdminForm from "@/components/admin/AddAdminForm";
import { ConfirmButton } from "@/components/admin/fields";
import { Card, PageTitle, formatDate } from "@/components/admin/ui";
import { adminTeam } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export default async function TeamPage() {
  const [{ user }, team] = await Promise.all([requireAdmin(), adminTeam()]);
  const me = user.email?.toLowerCase();
  return (
    <>
      <PageTitle title="Team" intro="People who can log in and manage the site. Add someone's email, then send them to the sign-up page to create their password." />
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <ul className="divide-y divide-champagne/10">
            {team.map((m) => (
              <li key={m.email} className="flex items-center justify-between gap-4 py-3">
                <span>
                  <span className="block text-cream">{m.email}{m.email === me && <span className="ml-2 text-xs text-rose">(you)</span>}</span>
                  <span className="text-xs text-champagne/60">Added {formatDate(m.added_at)}</span>
                </span>
                {m.email !== me && (
                  <form action={removeAdmin}>
                    <input type="hidden" name="email" value={m.email} />
                    <ConfirmButton message={`Remove ${m.email}? They'll lose access to the admin area.`}>Remove</ConfirmButton>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 font-display text-lg text-cream">Add an admin</h2>
          <AddAdminForm />
        </Card>
      </div>
    </>
  );
}

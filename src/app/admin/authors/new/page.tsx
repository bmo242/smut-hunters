import AuthorForm from "@/components/admin/AuthorForm";
import { PageTitle } from "@/components/admin/ui";
import { termCounts } from "@/lib/admin-data";

export default async function NewAuthor() {
  const { tropes } = await termCounts();
  return (
    <>
      <PageTitle title="Add author" />
      <AuthorForm tropes={tropes.map((t) => t.name)} />
    </>
  );
}

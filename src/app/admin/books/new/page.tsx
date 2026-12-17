import BookForm from "@/components/admin/BookForm";
import { PageTitle } from "@/components/admin/ui";
import { termCounts } from "@/lib/admin-data";

export default async function NewBook() {
  const { tropes } = await termCounts();
  return (
    <>
      <PageTitle title="New book" />
      <BookForm tropes={tropes.map((t) => t.name)} />
    </>
  );
}

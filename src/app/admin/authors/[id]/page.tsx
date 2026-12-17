import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteAuthor } from "@/app/admin/actions";
import AuthorForm from "@/components/admin/AuthorForm";
import { ConfirmButton } from "@/components/admin/fields";
import { Notice, PageTitle } from "@/components/admin/ui";
import { adminAuthor, termCounts } from "@/lib/admin-data";

export default async function EditAuthor({ params, searchParams }: PageProps<"/admin/authors/[id]">) {
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const [author, { tropes }] = await Promise.all([adminAuthor(id), termCounts()]);
  if (!author) notFound();
  return (
    <>
      <Link href="/admin/authors" className="text-sm text-champagne/70 hover:text-cream">← All authors</Link>
      <PageTitle
        title={author.name}
        action={
          <form action={deleteAuthor}>
            <input type="hidden" name="id" value={author.id} />
            <ConfirmButton message={`Remove ${author.name} from the About page? This can't be undone.`}>Delete</ConfirmButton>
          </form>
        }
      />
      {saved && <Notice>Saved. The About page is updated.</Notice>}
      <AuthorForm key={author.updatedAt} author={author} tropes={tropes.map((t) => t.name)} />
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteBook } from "@/app/admin/actions";
import BookForm from "@/components/admin/BookForm";
import { ConfirmButton } from "@/components/admin/fields";
import { Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { adminBook, termCounts } from "@/lib/admin-data";

export default async function EditBook({ params, searchParams }: PageProps<"/admin/books/[id]">) {
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const [book, { tropes }] = await Promise.all([adminBook(id), termCounts()]);
  if (!book) notFound();
  return (
    <>
      <Link href="/admin/books" className="text-sm text-champagne/70 hover:text-cream">← All books</Link>
      <PageTitle
        title={book.title}
        action={
          <div className="flex items-center gap-3">
            <StatusBadge status={book.status} />
            <form action={deleteBook}>
              <input type="hidden" name="id" value={book.id} />
              <ConfirmButton message={`Delete "${book.title}"? This can't be undone.`}>Delete</ConfirmButton>
            </form>
          </div>
        }
      />
      {saved === "published" && <Notice>Published. It&apos;s live on the Our Books page.</Notice>}
      {saved === "draft" && <Notice>Saved as a draft. Visitors can&apos;t see it.</Notice>}
      <BookForm key={book.updatedAt} book={book} tropes={tropes.map((t) => t.name)} />
    </>
  );
}

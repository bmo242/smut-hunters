import MediaLibrary from "@/components/admin/MediaLibrary";
import { PageTitle } from "@/components/admin/ui";

export default function MediaPage() {
  return (
    <>
      <PageTitle title="Media" intro="Every image you've uploaded, including book covers. Copy a link to use an image elsewhere." />
      <MediaLibrary />
    </>
  );
}

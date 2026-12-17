import type { Metadata } from "next";
import { Suspense } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "./actions";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Smut Hunters Admin" },
  robots: { index: false, follow: false },
};

async function AdminShell({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  const name = (user.user_metadata?.name as string | undefined) || user.email || "Signed in";
  return (
    <div className="min-h-screen bg-[#140a12] lg:flex">
      <AdminNav userLabel={name} signOut={signOut} />
      <div className="min-w-0 flex-1 px-5 py-8 lg:px-10">{children}</div>
    </div>
  );
}

function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#140a12] text-champagne/70">Loading…</div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<Loading />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthLayout from "@/components/AuthLayout";

export const metadata: Metadata = { title: "New Password", robots: { index: false } };

export default function ResetPasswordPage() {
  return (
    <AuthLayout title="Choose a New Password" intro="Pick a new password for your account.">
      <Suspense>
        <AuthForm mode="reset" />
      </Suspense>
    </AuthLayout>
  );
}

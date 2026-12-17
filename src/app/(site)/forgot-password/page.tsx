import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthLayout from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Reset Password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthLayout title="Reset Password" intro="Enter your email and we'll send you a link to reset it.">
      <Suspense>
        <AuthForm mode="forgot" />
      </Suspense>
    </AuthLayout>
  );
}

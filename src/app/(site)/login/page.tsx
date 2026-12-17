import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthLayout from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Log In", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome Back" intro="Log in to manage Smut Hunters.">
      <Suspense>
        <AuthForm mode="login" />
      </Suspense>
    </AuthLayout>
  );
}

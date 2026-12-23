import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthLayout from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Welcome", robots: { index: false } };

/** Where the invite email lands: the invite link has already signed them in, so they just choose a password. */
export default function WelcomePage() {
  return (
    <AuthLayout title="Welcome to the Hunt" intro="You're in. Choose a password so you can sign in to the dashboard any time.">
      <Suspense>
        <AuthForm mode="reset" />
      </Suspense>
    </AuthLayout>
  );
}

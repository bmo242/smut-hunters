import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import AuthLayout from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Create Account", robots: { index: false } };

export default function SignupPage() {
  return (
    <AuthLayout title="Join the Hunt" intro="Create an account to save your favourite reads.">
      <AuthForm mode="signup" />
    </AuthLayout>
  );
}

import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import AuthLayout from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Log In", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome Back" intro="Log in to your Smut Hunters account.">
      <AuthForm mode="login" />
    </AuthLayout>
  );
}

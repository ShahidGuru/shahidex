import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Create an account", description: "Create a free Shahidex account to chat with us about your automation project.", robots: { index: false, follow: true }, alternates: { canonical: "/signup" } };

export default function SignupPage() {
  return (
    <AuthShell title="Create your free account" text="Chat with Shahidex, share files and track your project.">
      <AuthForm mode="signup" />
    </AuthShell>
  );
}

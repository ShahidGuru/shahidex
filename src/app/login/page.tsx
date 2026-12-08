import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Sign in", description: "Log in to message Shahidex and manage your project.", robots: { index: false, follow: true }, alternates: { canonical: "/login" } };

export default function LoginPage() {
  return (
    <AuthShell title="Sign in" text="Chat with Shahid, share files and pick a package.">
      <AuthForm mode="login" />
    </AuthShell>
  );
}

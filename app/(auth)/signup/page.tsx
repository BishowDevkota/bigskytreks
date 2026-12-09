import Link from "next/link";
import { Mountain } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthShell>
      <div className="mb-8 text-center lg:hidden">
        <Mountain className="mx-auto h-9 w-9 text-primary" />
      </div>

      <h1 className="text-2xl font-bold text-foreground">Create an account</h1>
      <p className="mt-2 text-sm text-text-muted">
        Join us and start your Himalayan adventure
      </p>

      <SignupForm />

      <p className="mt-6 text-center text-sm text-text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:text-primary-dark">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}

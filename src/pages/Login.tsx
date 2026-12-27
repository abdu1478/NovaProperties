import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import AuthLayout from "@/components/Auth/AuthLayout";
import PasswordInput from "@/components/Auth/PasswordInput";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";
import { useAuth, withoutAuth } from "@/contexts/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string>();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setSubmitting(true);
    setError(undefined);
    try {
      // withoutAuth sends the visitor on once they are signed in.
      await login({ email, password });
      toast.success("Signed in");
    } catch (err) {
      const limited = (err as { status?: number }).status === 429;
      setError(limited ? "Too many attempts. Wait a minute, then try again." : "That email and password do not match an account.");
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      intro="See the homes you saved, on any device."
      footer={
        <>
          New here?{" "}
          <Link to={ROUTES.SIGNUP} className="font-semibold text-foreground underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="grid gap-5">
        <Field id="email" label="Email">
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <Field id="password" label="Password" error={error}>
          <PasswordInput name="password" autoComplete="current-password" required />
        </Field>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default withoutAuth(LoginPage);

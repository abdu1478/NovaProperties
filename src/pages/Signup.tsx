import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AuthLayout from "@/components/Auth/AuthLayout";
import PasswordInput from "@/components/Auth/PasswordInput";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";
import { useAuth, withoutAuth } from "@/contexts/AuthContext";

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [mismatch, setMismatch] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, password, confirm } = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setMismatch(password !== confirm);
    if (password !== confirm) return;

    setSubmitting(true);
    try {
      const { message } = await signup({ name, email, password });
      toast.success(message);
      navigate(ROUTES.SIGNIN, { replace: true });
    } catch (err) {
      toast.error((err as Error).message);
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create an account"
      intro="Save homes and come back to them later."
      footer={
        <>
          Already have an account?{" "}
          <Link to={ROUTES.SIGNIN} className="font-semibold text-foreground underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="grid gap-5">
        <Field id="name" label="Full name">
          <Input name="name" autoComplete="name" required />
        </Field>
        <Field id="email" label="Email">
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <Field id="password" label="Password" hint="At least 8 characters">
          <PasswordInput name="password" autoComplete="new-password" minLength={8} required />
        </Field>
        <Field id="confirm" label="Repeat password" error={mismatch ? "The passwords are different." : undefined}>
          <PasswordInput name="confirm" autoComplete="new-password" minLength={8} required />
        </Field>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default withoutAuth(SignupPage);

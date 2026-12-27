import { Link } from "react-router-dom";
import { toast } from "sonner";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { supabase } from "@/Services/supabase";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.7 0 4.96-.89 6.61-2.42l-3.57-2.77c-.99.66-2.26 1.05-3.64 1.05-2.8 0-5.17-1.89-6.02-4.42H2.7v2.78C4.35 20.98 7.92 23 12 23z" />
    <path fill="#FBBC05" d="M5.98 14.44A6.996 6.996 0 0 1 5.5 12c0-.85.15-1.67.41-2.44V6.78H2.7A11.987 11.987 0 0 0 1 12c0 1.96.47 3.82 1.7 5.22l3.28-2.78z" />
    <path fill="#EA4335" d="M12 4.8c1.47 0 2.78.51 3.82 1.5l2.87-2.87C16.95 1.88 14.7 1 12 1 7.92 1 4.35 3.02 2.7 6.78l3.21 2.78C6.83 6.69 9.2 4.8 12 4.8z" />
  </svg>
);

// Supabase only redirects to URLs on the allow list in its dashboard.
const signInWithGoogle = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${import.meta.env.VITE_FRONTEND_URL}${ROUTES.CALLBACK}` },
  });
  if (error) {
    console.error("[auth] google sign-in failed:", error);
    toast.error("Google sign-in failed. Please try again.");
  }
};

interface AuthLayoutProps {
  title: string;
  intro: string;
  footer: React.ReactNode;
  children: React.ReactNode;
}

const AuthLayout = ({ title, intro, footer, children }: AuthLayoutProps) => (
  <div className="grid min-h-svh lg:grid-cols-2">
    <div className="flex flex-col px-6 py-8 sm:px-12">
      <Link to={ROUTES.HOME} aria-label="Nova Properties home" className="self-start rounded text-primary dark:text-foreground">
        <Logo />
      </Link>
      <div className="mx-auto my-auto w-full max-w-sm py-12">
        <h1 className="title-lg">{title}</h1>
        <p className="mt-3 text-muted-foreground">{intro}</p>
        <div className="mt-8">{children}</div>
        <Button variant="outline" size="lg" className="mt-4 w-full" onClick={signInWithGoogle}>
          <GoogleIcon />
          Continue with Google
        </Button>
        <p className="mt-8 text-muted-foreground">{footer}</p>
      </div>
    </div>
    <img src="/hero-1920.webp" alt="" className="hidden size-full object-cover lg:block" />
  </div>
);

export default AuthLayout;

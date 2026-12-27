import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Logo from "@/components/Logo";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Properties", href: ROUTES.PROPERTIES },
  { name: "Agents", href: ROUTES.AGENTS },
  { name: "About", href: ROUTES.ABOUT },
  { name: "Contact", href: ROUTES.CONTACT },
  { name: "Saved", href: ROUTES.FAVORITES },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    try {
      await logout();
      toast.success("Signed out");
      navigate(ROUTES.HOME);
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  };

  const account = user ? (
    <Button variant="outline" onClick={handleLogout}>
      Sign out
    </Button>
  ) : (
    <Button asChild>
      <Link to={ROUTES.SIGNIN}>Sign in</Link>
    </Button>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to={ROUTES.HOME} aria-label="Nova Properties home" className="rounded text-primary dark:text-foreground">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-stretch gap-7 lg:flex">
          {NAV_ITEMS.map(({ name, href }) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                cn(
                  "flex items-center border-y-3 border-transparent font-medium text-muted-foreground transition-colors hover:text-foreground",
                  isActive && "border-b-meskel text-foreground",
                )
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <div className="hidden lg:block">{account}</div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="wrap absolute inset-x-0 top-full border-b bg-background pt-2 pb-6 shadow-lg lg:hidden"
        >
          {NAV_ITEMS.map(({ name, href }) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                cn("block border-b py-3.5 text-lg font-medium", isActive && "text-primary underline decoration-meskel decoration-3 underline-offset-6")
              }
            >
              {name}
            </NavLink>
          ))}
          <div className="mt-5 grid">{account}</div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

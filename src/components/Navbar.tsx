import { Heart, House, MessageCircle, Search } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import Logo from "@/components/Logo";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Buy", href: `${ROUTES.PROPERTIES}?type=buy` },
  { name: "Rent", href: `${ROUTES.PROPERTIES}?type=rent` },
  { name: "Agents", href: ROUTES.AGENTS },
  { name: "About", href: ROUTES.ABOUT },
  { name: "Contact", href: ROUTES.CONTACT },
];

const TABS = [
  { name: "Home", href: ROUTES.HOME, Icon: House },
  { name: "Search", href: ROUTES.PROPERTIES, Icon: Search },
  { name: "Saved", href: ROUTES.FAVORITES, Icon: Heart },
  { name: "Contact", href: ROUTES.CONTACT, Icon: MessageCircle },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const here = pathname === ROUTES.PROPERTIES ? `${pathname}?type=${params.get("type") === "rent" ? "rent" : "buy"}` : pathname;

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out");
      navigate(ROUTES.HOME);
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  };

  return (
    <header className="glass sticky top-0 z-40">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Link to={ROUTES.HOME} aria-label="Nova Properties home" className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ name, href }) => (
            <Link
              key={name}
              to={href}
              aria-current={here === href ? "page" : undefined}
              className="press rounded-full px-3.5 py-2 text-[0.9375rem] font-medium text-foreground/75 hover:text-foreground aria-[current=page]:bg-foreground/8 aria-[current=page]:text-foreground"
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ModeToggle />
          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <Link to={ROUTES.FAVORITES} aria-label="Saved homes">
              <Heart className="size-5" />
            </Link>
          </Button>
          {user ? (
            <Button variant="ghost" className="px-3 text-[0.9375rem]" onClick={handleLogout}>
              Sign out
            </Button>
          ) : (
            <Button asChild variant="ghost" className="px-3 text-[0.9375rem]">
              <Link to={ROUTES.SIGNIN}>Sign in</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

/** Phones get the main sections within reach of the thumb. */
export const TabBar = () => {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Sections" className="glass fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-4">
        {TABS.map(({ name, href, Icon }) => (
          <li key={name}>
            <Link
              to={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "press flex h-15 flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground",
                pathname === href && "text-primary",
              )}
            >
              <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;

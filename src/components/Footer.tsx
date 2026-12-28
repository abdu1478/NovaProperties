import { Link } from "react-router-dom";
import { COMPANY } from "@/constants/company";
import { ROUTES } from "@/constants/routes";

const LINKS = [
  { label: "For sale", to: `${ROUTES.PROPERTIES}?type=buy` },
  { label: "For rent", to: `${ROUTES.PROPERTIES}?type=rent` },
  { label: "Saved homes", to: ROUTES.FAVORITES },
  { label: "Agents", to: ROUTES.AGENTS },
  { label: "About", to: ROUTES.ABOUT },
  { label: "Contact", to: ROUTES.CONTACT },
];

const Footer = () => (
  <footer className="bg-card text-sm text-muted-foreground">
    <div className="wrap grid gap-6 py-10 md:grid-cols-[1fr_auto]">
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {LINKS.map(({ label, to }) => (
            <li key={label}>
              <Link to={to} className="rounded hover:text-foreground">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <address className="flex flex-wrap gap-x-6 gap-y-3 not-italic">
        <a href={COMPANY.phoneHref} className="rounded hover:text-foreground">
          {COMPANY.phone}
        </a>
        <a href={`mailto:${COMPANY.email}`} className="rounded hover:text-foreground">
          {COMPANY.email}
        </a>
      </address>
      <p className="md:col-span-2">
        {COMPANY.address.join(", ")}. © {new Date().getFullYear()} {COMPANY.name}.
      </p>
    </div>
  </footer>
);

export default Footer;

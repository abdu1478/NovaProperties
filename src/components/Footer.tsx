import { Link } from "react-router-dom";
import { COMPANY } from "@/constants/company";
import { ROUTES } from "@/constants/routes";

const LINKS = [
  { label: "Homes for sale", to: `${ROUTES.PROPERTIES}?type=buy` },
  { label: "Homes to rent", to: `${ROUTES.PROPERTIES}?type=rent` },
  { label: "Saved homes", to: ROUTES.FAVORITES },
  { label: "Agents", to: ROUTES.AGENTS },
  { label: "About", to: ROUTES.ABOUT },
  { label: "Contact", to: ROUTES.CONTACT },
];

const Footer = () => (
  <footer className="border-t-8 border-plaster">
    <div className="wrap grid gap-10 py-12 md:grid-cols-[1fr_auto] md:gap-20">
      <address className="not-italic">
        <a href={COMPANY.phoneHref} className="price rounded text-2xl">
          {COMPANY.phone}
        </a>
        <a href={`mailto:${COMPANY.email}`} className="mt-2 block w-fit rounded underline underline-offset-4">
          {COMPANY.email}
        </a>
        <p className="mt-4 text-muted-foreground">{COMPANY.address.join(", ")}</p>
      </address>
      <nav aria-label="Footer">
        <ul className="grid grid-cols-2 gap-x-12 gap-y-1">
          {LINKS.map(({ label, to }) => (
            <li key={label}>
              <Link to={to} className="inline-block rounded py-1.5 hover:text-amber">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-sm text-muted-foreground md:col-span-2">
        © {new Date().getFullYear()} {COMPANY.name}
      </p>
    </div>
  </footer>
);

export default Footer;

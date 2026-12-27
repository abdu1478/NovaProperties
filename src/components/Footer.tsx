import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { COMPANY } from "@/constants/company";
import { ROUTES } from "@/constants/routes";

const COLUMNS = [
  {
    title: "Find a home",
    links: [
      { label: "For sale", to: `${ROUTES.PROPERTIES}?type=buy` },
      { label: "For rent", to: `${ROUTES.PROPERTIES}?type=rent` },
      { label: "Saved homes", to: ROUTES.FAVORITES },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: ROUTES.ABOUT },
      { label: "Agents", to: ROUTES.AGENTS },
      { label: "Contact", to: ROUTES.CONTACT },
    ],
  },
];

const linkClass = "text-on-dark-muted transition-colors hover:text-on-dark";

const Footer = () => (
  <footer className="bg-eucalyptus-deep text-on-dark">
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
      <div>
        <Logo />
        <p className="mt-4 max-w-xs text-on-dark-muted">Homes and offices to buy or rent across Addis Ababa.</p>
      </div>

      {COLUMNS.map(({ title, links }) => (
        <nav key={title} aria-label={title}>
          <h2 className="text-base">{title}</h2>
          <ul className="mt-4 space-y-2.5">
            {links.map(({ label, to }) => (
              <li key={label}>
                <Link to={to} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}

      <div>
        <h2 className="text-base">Visit or call</h2>
        <address className="mt-4 space-y-2.5 text-on-dark-muted not-italic">
          <p>
            {COMPANY.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <a href={COMPANY.phoneHref} className={`block ${linkClass}`}>
            {COMPANY.phone}
          </a>
          <a href={`mailto:${COMPANY.email}`} className={`block ${linkClass}`}>
            {COMPANY.email}
          </a>
        </address>
      </div>
    </div>
    <div className="wrap">
      <p className="border-t border-on-dark/15 py-6 text-sm text-on-dark-muted">
        © {new Date().getFullYear()} {COMPANY.name}
      </p>
    </div>
  </footer>
);

export default Footer;

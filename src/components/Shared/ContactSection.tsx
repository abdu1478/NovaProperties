import ContactForm from "@/components/Shared/ContactForm";
import { COMPANY } from "@/constants/company";

const Detail = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <dt className="font-semibold">{title}</dt>
    <dd className="mt-1 text-muted-foreground">{children}</dd>
  </div>
);

const ContactSection = ({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) => (
  <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-28">
    <div>
      <Heading className={Heading === "h1" ? "title-xl" : "title-lg"}>Talk to us about a home</Heading>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        Ask about a listing, book a viewing, or tell us about a property you want to sell or rent out.
      </p>
      <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        <Detail title="Call">
          <a className="underline-offset-4 hover:underline" href={COMPANY.phoneHref}>
            {COMPANY.phone}
          </a>
        </Detail>
        <Detail title="Email">
          <a className="underline-offset-4 hover:underline" href={`mailto:${COMPANY.email}`}>
            {COMPANY.email}
          </a>
        </Detail>
        <Detail title="Visit">
          {COMPANY.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </Detail>
        <Detail title="Hours">
          {COMPANY.hours.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </Detail>
      </dl>
    </div>
    <div className="self-start rounded-xl bg-card p-6 sm:p-8">
      <ContactForm />
    </div>
  </section>
);

export default ContactSection;

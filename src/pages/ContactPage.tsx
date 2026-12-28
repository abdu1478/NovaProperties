import ContactForm from "@/components/Shared/ContactForm";
import { COMPANY } from "@/constants/company";

const FAQ = [
  {
    question: "How soon can I see a home?",
    answer: "Usually within one or two days of asking, depending on when the property is free to visit.",
  },
  {
    question: "Can I look around without visiting?",
    answer: "Yes. Ask for a video tour of any listing in your message.",
  },
  {
    question: "Which areas do you cover?",
    answer: "Addis Ababa, from Asko and Gulele in the north to Lebu and Bole Bulbula in the south.",
  },
  {
    question: "How are your agents paid?",
    answer: "By commission, and only when a sale or rental goes through.",
  },
];

const Lines = ({ lines }: { lines: string[] }) =>
  lines.map((line) => (
    <span key={line} className="block">
      {line}
    </span>
  ));

const ContactPage = () => (
  <>
    <div className="grid lg:grid-cols-2">
      <section className="on-night px-[clamp(1rem,4vw,3rem)] py-12 md:py-20 lg:flex lg:justify-end">
        <div className="w-full lg:max-w-[36rem] lg:pr-6">
          <h1 className="title-xl">Talk to us about a home</h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            Ask about a listing, book a viewing, or tell us about a property you want to sell or rent out.
          </p>
          <p className="price mt-10 text-2xl md:text-3xl">
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </p>
          <p className="mt-2 text-lg">
            <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4">
              {COMPANY.email}
            </a>
          </p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Visit</dt>
              <dd className="mt-1 text-muted-foreground">
                <Lines lines={COMPANY.address} />
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Hours</dt>
              <dd className="mt-1 text-muted-foreground">
                <Lines lines={COMPANY.hours} />
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section aria-label="Send a message" className="px-[clamp(1rem,4vw,3rem)] py-12 md:py-20">
        <div className="w-full lg:max-w-[36rem] lg:pl-6">
          <ContactForm />
        </div>
      </section>
    </div>
    <section className="border-t">
      <div className="wrap py-16 md:py-20">
        <h2 className="title-lg">Common questions</h2>
        <dl className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {FAQ.map(({ question, answer }) => (
            <div key={question}>
              <dt className="text-lg font-semibold">{question}</dt>
              <dd className="mt-1 text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
);

export default ContactPage;

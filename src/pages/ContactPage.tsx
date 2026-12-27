import ContactSection from "@/components/Shared/ContactSection";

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

const ContactPage = () => (
  <>
    <ContactSection heading="h1" />
    <section className="border-t">
      <div className="wrap py-20">
        <h2 className="title-lg">Common questions</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {FAQ.map(({ question, answer }) => (
            <div key={question}>
              <dt className="text-lg font-semibold">{question}</dt>
              <dd className="mt-2 text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
);

export default ContactPage;

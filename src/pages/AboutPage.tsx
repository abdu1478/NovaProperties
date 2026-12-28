import { Link } from "react-router-dom";
import ceoPortrait from "@/assets/ceo-portrait.jpg";
import Testimonials from "@/components/Shared/Testimonials";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

const AboutPage = () => (
  <>
    <section className="wrap py-14 text-center md:py-24">
      <h1 className="title-xl mx-auto max-w-4xl">We help people settle in Addis Ababa</h1>
      <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">
        Nova Properties lists homes and offices to buy or rent across the city. Every listing has an agent who answers your
        questions, shows you the place, and stays with you until you have the keys.
      </p>
    </section>

    <div className="wrap grid gap-5 md:grid-cols-2">
      <img
        src="/office-building.webp"
        alt="A two-storey glass-fronted office at dusk"
        width={1920}
        height={1080}
        className="h-[55svh] w-full rounded-3xl object-cover md:col-span-2"
      />
      <section className="rounded-3xl bg-card p-8 md:p-12">
        <h2 className="title-lg">What we work towards</h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Buying or renting should be clear from the first visit to the last signature. We show the price, the size and the
          real photos up front, so you only visit homes that suit you.
        </p>
      </section>
      <section className="rounded-3xl bg-card p-8 md:p-12">
        <h2 className="title-lg">Where we started</h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Nova Properties opened in 1999 as a small agency. The team has grown since, and the way of working has stayed the
          same: one agent, one client, one home at a time.
        </p>
      </section>
    </div>

    <section className="wrap grid items-center gap-10 py-20 md:grid-cols-[1fr_1.6fr] md:py-32 lg:gap-20">
      <img
        src={ceoPortrait}
        alt="Abdu Seid"
        width={800}
        height={1000}
        loading="lazy"
        className="aspect-4/5 w-full rounded-3xl object-cover"
      />
      <figure>
        <blockquote className="title-lg font-semibold">
          Our mission is to turn your property plans into a place you live in, with service you can rely on.
        </blockquote>
        <figcaption className="mt-6 text-lg">
          <span className="font-semibold">Abdu Seid</span>
          <span className="block text-muted-foreground">Chief Executive Officer</span>
        </figcaption>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to={ROUTES.PROPERTIES}>See the homes</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to={ROUTES.AGENTS}>Meet the agents</Link>
          </Button>
        </div>
      </figure>
    </section>

    <Testimonials />
  </>
);

export default AboutPage;

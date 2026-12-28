import { Link } from "react-router-dom";
import ceoPortrait from "@/assets/ceo-portrait.jpg";
import Photo from "@/components/Shared/Photo";
import Testimonials from "@/components/Shared/Testimonials";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

const AboutPage = () => (
  <>
    <section className="on-night">
      <div className="wrap grid gap-10 pt-10 md:pt-16">
        <h1 className="title-xl max-w-5xl">We help people settle in Addis Ababa</h1>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
          <p className="text-lg leading-relaxed text-muted-foreground lg:pb-14">
            Nova Properties lists homes and offices to buy or rent across the city. Every listing has an agent who answers your
            questions, shows you the place, and stays with you until you have the keys.
          </p>
          <div className="aspect-video overflow-hidden rounded-t-sm border-b-8 border-plaster">
            <Photo src="/office-building.webp" alt="A two-storey glass-fronted office at dusk" sizes="(min-width: 64rem) 60vw, 100vw" />
          </div>
        </div>
      </div>
    </section>

    <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <section>
        <h2 className="title-lg">What we work towards</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Buying or renting should be clear from the first visit to the last signature. We show the price, the size and the
          photos up front, so you only visit homes that suit you.
        </p>
      </section>
      <section>
        <h2 className="title-lg">Where we started</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Nova Properties opened in 1999 as a small agency. The team has grown since, and the way of working has stayed the
          same: one agent, one client, one home at a time.
        </p>
      </section>
    </div>

    <section className="bg-card">
      <div className="wrap grid items-end gap-10 pt-14 md:grid-cols-[22rem_1fr] md:gap-16">
        <div className="aspect-4/5 overflow-hidden rounded-t-sm border-b-8 border-plaster max-md:order-2">
          <img src={ceoPortrait} alt="Abdu Seid" width={800} height={1000} className="size-full object-cover" />
        </div>
        <figure className="md:self-center md:pb-10">
          <blockquote className="title-lg">
            Our mission is to turn your property plans into a place you live in, with service you can rely on.
          </blockquote>
          <figcaption className="mt-6 text-lg">
            <span className="font-semibold">Abdu Seid</span>
            <span className="block text-muted-foreground">Chief Executive Officer</span>
          </figcaption>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to={ROUTES.PROPERTIES}>See the homes</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to={ROUTES.AGENTS}>Meet the agents</Link>
            </Button>
          </div>
        </figure>
      </div>
    </section>

    <Testimonials />
  </>
);

export default AboutPage;

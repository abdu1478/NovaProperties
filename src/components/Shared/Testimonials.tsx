import { useCatalog } from "@/hooks/queries";

const Testimonials = () => {
  const { testimonials } = useCatalog();
  if (testimonials.length === 0) return null;

  return (
    <section className="wrap py-16 md:py-24">
      <h2 className="title-lg">What clients say</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-3">
        {testimonials.map(({ name, location, testimonial, rating }) => (
          <figure key={name + location} className="border-t-8 border-plaster pt-5">
            <blockquote className="text-lg leading-relaxed">{testimonial}</blockquote>
            <figcaption className="mt-4">
              <span className="font-semibold">{name}</span>
              <span className="block text-muted-foreground">
                {location}, {rating} out of 5
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

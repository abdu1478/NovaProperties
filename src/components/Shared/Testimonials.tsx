import { useTestimonials } from "@/hooks/queries";

const Testimonials = () => {
  const { data = [] } = useTestimonials();
  if (data.length === 0) return null;

  return (
    <section className="wrap py-20 lg:py-28">
      <h2 className="title-lg">What clients say</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.map(({ name, location, testimonial, rating }) => (
          <figure key={name + location} className="flex flex-col rounded-3xl bg-card p-7">
            <blockquote className="flex-1 text-lg leading-relaxed">{testimonial}</blockquote>
            <figcaption className="mt-5">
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

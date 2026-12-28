/** Says that there is nothing to show here, and what to do about it. */
const Notice = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div role="status" className="bg-card px-6 py-14 text-center">
    <h2 className="title-lg">{title}</h2>
    <div className="mt-3 text-lg text-muted-foreground [&_a]:mt-6 [&_button]:mt-6">{children}</div>
  </div>
);

export default Notice;

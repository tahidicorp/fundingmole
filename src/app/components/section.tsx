export default function Section({
  title,
  kicker,
  desc,
  children,
}: {
  title: string;
  kicker?: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container py-16 md:py-20">
      {kicker && (
        <div className="uppercase tracking-wider text-xs text-brand-muted mb-2">{kicker}</div>
      )}
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
      {desc && <p className="mt-2 max-w-2xl text-brand-muted">{desc}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

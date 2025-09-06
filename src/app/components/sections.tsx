export default function Section({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container py-16 md:py-20">
      {kicker && (
        <div className="uppercase tracking-wider text-xs text-brand-muted mb-2">
          {kicker}
        </div>
      )}
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

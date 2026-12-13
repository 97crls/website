export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-border px-4 pt-16 pb-12 sm:px-10 lg:px-14 lg:pt-24">
      <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase sm:text-sm">
        FRC 97 // {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-5xl uppercase leading-none sm:text-7xl">{title}</h1>
      {children ? (
        <div className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700">{children}</div>
      ) : null}
    </header>
  );
}

export function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-border px-4 py-16 sm:px-10 lg:px-14">
      <h2 className="font-display text-3xl uppercase sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 max-w-2xl text-neutral-600">{intro}</p> : null}
      <div className="mt-10">{children}</div>
    </section>
  );
}

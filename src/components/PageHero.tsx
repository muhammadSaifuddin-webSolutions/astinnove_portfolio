import Link from "next/link";

type HeroStat = {
  value: string;
  label: string;
};

type HeroCard = {
  title: string;
  text: string;
};

function HeroAction({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: string;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  if (external) {
    return (
      <a
        href={href}
        className={className}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function PageHero({
  crumb,
  eyebrow,
  title,
  highlight,
  text,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  leftStats = [],
  rightStats = [],
  cards = [],
}: {
  crumb?: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  highlightBlock?: boolean;
  text: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  leftStats?: HeroStat[];
  rightStats?: HeroStat[];
  cards?: HeroCard[];
  imageSrc?: string;
  imageAlt?: string;
}) {
  const stats = [...leftStats, ...rightStats].slice(0, 4);

  return (
    <section className="px-1.5 pt-4">
      <div className="hero-shell wrap flex min-h-[420px] flex-col justify-end overflow-hidden px-4 py-12 md:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ui/hero-abstract.jpg" alt="" className="hero-bg" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f3d8c4]/90 via-[#f3d8c4]/40 to-[#f3d8c4]/10" />
        <div className="relative max-w-3xl">
          {crumb ? (
            <p className="mb-4 text-sm text-ink/50">
              <Link href="/" className="text-accent hover:underline">Home</Link>
              <span className="mx-2">/</span>
              {crumb}
            </p>
          ) : null}
          {eyebrow ? <p className="badge">{eyebrow}</p> : null}
          <h1 className="section-title">
            {title}
            {highlight ? <span className="block text-ink/80">{highlight}</span> : null}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-ink/65">{text}</p>
          {(primaryHref || secondaryHref) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryHref && primaryLabel ? (
                <HeroAction href={primaryHref} className="btn btn-primary">{primaryLabel}</HeroAction>
              ) : null}
              {secondaryHref && secondaryLabel ? (
                <HeroAction href={secondaryHref} className="btn btn-secondary">{secondaryLabel}</HeroAction>
              ) : null}
            </div>
          )}
          {stats.length > 0 ? (
            <dl className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-2xl font-semibold text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-xs text-muted">{stat.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
      {cards.length > 0 ? (
        <div className="wrap mt-4 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title} className="card">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Focus</p>
              <h2 className="mt-3 text-lg font-semibold text-ink">{card.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{card.text}</p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}

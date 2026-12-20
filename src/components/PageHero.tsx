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
  highlightBlock = false,
  text,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  leftStats = [],
  rightStats = [],
  cards = [],
  imageSrc,
  imageAlt,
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
  const hasImage = Boolean(imageSrc);

  return (
    <section className="hero-section relative overflow-hidden border-b border-lime/20">
      <div className="hero-glow" />
      <div className={`relative mx-auto grid w-[min(1180px,92%)] items-center gap-10 py-16 lg:py-20 ${hasImage ? "lg:grid-cols-[1.05fr_0.95fr] lg:gap-14" : ""}`}>
        <div className="text-left">
          {crumb ? (
            <p className="mb-5 text-sm text-white/45">
              <Link href="/" className="text-lime hover:underline">Home</Link>
              <span className="mx-2">/</span>
              {crumb}
            </p>
          ) : null}
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-white md:text-6xl">
            {title}
            {highlight ? (
              highlightBlock ? (
                <span className="mt-1 block italic text-lime">{highlight}</span>
              ) : (
                <>
                  {" "}
                  <span className="italic text-lime">{highlight}</span>
                </>
              )
            ) : null}
          </h1>
          <p className={`mt-6 text-base leading-8 text-white/60 md:text-lg ${hasImage ? "max-w-xl" : "max-w-2xl"}`}>{text}</p>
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
                  <dt className="font-serif text-3xl text-white">{stat.value}</dt>
                  <dd className="mt-1 text-xs text-white/45">{stat.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {hasImage ? (
          <div className="hero-image-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageSrc} alt={imageAlt ?? ""} className="h-full w-full object-cover" />
          </div>
        ) : null}
      </div>

      {cards.length > 0 ? (
        <div className="relative mx-auto grid w-[min(1180px,92%)] gap-4 pb-16 md:grid-cols-3">
          {cards.map((card, i) => (
            <article
              key={card.title}
              className={`card ${i === 1 ? "md:-translate-y-3 md:border-lime/30" : ""}`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">Focus</p>
              <h2 className="mt-3 text-lg font-semibold text-white">{card.title}</h2>
              <p className="mt-2 text-sm leading-6 text-white/55">{card.text}</p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}

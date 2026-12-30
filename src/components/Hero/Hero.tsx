import { Link } from "react-router-dom";
import type { HeroSlideData } from "../../types/homepage-ui";

interface HeroProps {
  slide: HeroSlideData;
}

export function Hero({ slide }: HeroProps) {
  const internalHref = slide.href?.startsWith("/") ? slide.href : undefined;
  const externalHref = slide.href?.startsWith("https://") || slide.href?.startsWith("http://") ? slide.href : undefined;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--surface-dark)]">
      <picture>
        {slide.mobileImage && <source media="(max-width: 767px)" srcSet={slide.mobileImage} />}
        <img src={slide.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      </picture>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--surface-dark)]/90 via-[var(--surface-dark)]/65 to-[var(--surface-dark)]/15" />
      <div className="relative mx-auto flex min-h-[480px] w-full max-w-[1440px] items-center px-5 py-16 sm:min-h-[540px] sm:px-8 lg:min-h-[600px] lg:px-12">
        <div className={["max-w-2xl text-white", slide.alignment === "center" && "mx-auto text-center", slide.alignment === "right" && "ml-auto text-right"].filter(Boolean).join(" ")}>
          {slide.eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-sm">{slide.eyebrow}</p>}
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{slide.title}</h1>
          {slide.description && <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">{slide.description}</p>}
          {(internalHref || externalHref) && (
            <div className={["mt-8 flex", slide.alignment === "center" ? "justify-center" : slide.alignment === "right" ? "justify-end" : "justify-start"].join(" ")}>
              {internalHref ? (
                <Link to={internalHref} className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#172033] shadow-md transition-colors hover:bg-[var(--accent-hover)]">
                  {slide.actionLabel || "Shop now"}
                </Link>
              ) : (
                <a href={externalHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#172033] shadow-md transition-colors hover:bg-[var(--accent-hover)]">
                  {slide.actionLabel || "Learn more"}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

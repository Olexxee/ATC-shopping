import { ArrowRight, PackageSearch, Plane, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

const steps = [
  {
    number: "01",
    icon: PackageSearch,
    title: "Find what you want",
    description:
      "Browse the catalogue or send us a sourcing request for a product you cannot find.",
    href: "/products",
    linkLabel: "Explore products",
  },
  {
    number: "02",
    icon: Plane,
    title: "Choose how it ships",
    description:
      "Review the shipping options available to your order. Mixed air and sea orders keep their choices separate.",
    href: "/shipping",
    linkLabel: "Understand shipping",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Follow your order",
    description:
      "Sign in to review your orders and see the fulfillment updates available for each shipment.",
    href: "/orders",
    linkLabel: "View orders",
  },
];

export function ShoppingJourneySection() {
  return (
    <Section className="overflow-hidden bg-[var(--surface)]">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
            A clearer way to shop globally
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            From discovery to delivery, with fewer surprises.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
            Find products, understand your shipping choices and keep your order
            information in one place.
          </p>
        </div>

        <ol
          aria-label="Your shopping journey"
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="flex min-w-[82%] snap-start flex-col rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm sm:min-w-[60%] md:min-w-0 md:border-0 md:bg-transparent md:p-0 md:shadow-none"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.16em] text-[var(--text-muted)]">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">
                  {step.description}
                </p>
                <Link
                  to={step.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)]"
                >
                  {step.linkLabel}
                  <ArrowRight size={15} />
                </Link>
              </li>
            );
          })}
        </ol>
        <p className="mt-1 text-xs text-[var(--text-muted)] md:hidden">
          Swipe to explore each step
        </p>
      </Container>
    </Section>
  );
}

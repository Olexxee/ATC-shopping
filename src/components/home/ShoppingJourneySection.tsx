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
    <Section className="bg-[var(--surface)]">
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

        <ol className="mt-9 grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="relative">
                {index > 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute -left-3 top-3 hidden h-px w-3 bg-[var(--border-strong)] md:block"
                  />
                )}
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[var(--brand)] shadow-sm">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.16em] text-[var(--text-muted)]">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text-secondary)]">
                  {step.description}
                </p>
                <Link
                  to={step.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)]"
                >
                  {step.linkLabel}
                  <ArrowRight size={15} />
                </Link>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}

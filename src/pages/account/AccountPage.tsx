import {
  ArrowRight,
  Heart,
  LogOut,
  MapPin,
  Package,
  Search,
  Settings2,
  WalletCards,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Container } from "../../components/layout/Container";
import { useCurrentUser } from "../../features/auth/auth.queries";
import { useLogout } from "../../features/auth/auth.mutations";

const sections = [
  {
    icon: Package,
    title: "Orders",
    description: "Review purchases and follow order progress.",
    href: "/orders",
    detail: "Order history",
  },
  {
    icon: Search,
    title: "Sourcing requests",
    description: "Follow products you have asked us to find.",
    href: "/account/sourcing",
    detail: "Your requests",
  },
  {
    icon: WalletCards,
    title: "FlexPay",
    description: "Review installment plans and outstanding payments.",
    href: "/account/installments",
    detail: "Payment plans",
  },
  {
    icon: Heart,
    title: "Wishlist",
    description: "Return to products you have saved.",
    href: "/wishlist",
    detail: "Saved products",
  },
  {
    icon: MapPin,
    title: "Addresses",
    description: "Manage your saved delivery destinations.",
    href: "/addresses",
    detail: "Delivery details",
  },
];

export default function AccountPage() {
  const navigate = useNavigate();
  const { data: user, isLoading, isError } = useCurrentUser();
  const logout = useLogout();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => navigate("/auth/login", { replace: true }),
    });
  };

  const initials = user?.fullName
    ?.trim()
    .split(/\\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "AT";

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[var(--surface)]">
      <Container>
        <div className="py-8 sm:py-12">
          <div className="flex flex-col gap-5 border-b border-[var(--border)] pb-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)] text-lg font-semibold text-white">
                {isLoading ? "…" : initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Customer account
                </p>
                <h1 className="mt-1 truncate text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {isLoading ? "Loading your account" : user?.fullName || "Your account"}
                </h1>
                <p className="mt-1 truncate text-sm text-[var(--text-secondary)]">
                  {isError ? "We couldn't load your profile details." : user?.email || "Your shopping activity, in one place."}
                </p>
              </div>
            </div>
            <Link
              to="/account/settings"
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] sm:self-auto"
            >
              <Settings2 size={17} />
              Account settings
            </Link>
          </div>

          <div className="mt-8">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Your account</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Choose an area to manage. Your order and payment information stays tied to this account.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <Link
                    key={section.href}
                    to={section.href}
                    className="group flex min-h-40 flex-col rounded-xl border border-[var(--border)] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
                        <Icon size={19} strokeWidth={1.8} />
                      </span>
                      <ArrowRight size={17} className="mt-1 text-[var(--text-muted)] transition group-hover:translate-x-1 group-hover:text-[var(--brand)]" />
                    </div>
                    <div className="mt-5">
                      <h3 className="font-semibold text-[var(--text-primary)]">{section.title}</h3>
                      <p className="mt-1 text-sm leading-5 text-[var(--text-secondary)]">{section.description}</p>
                    </div>
                    <span className="mt-auto pt-4 text-xs font-semibold text-[var(--brand)]">{section.detail}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--text-secondary)]">
              Need to update your personal details? Visit account settings.
            </p>
            <button
              type="button"
              onClick={handleLogout}
              disabled={logout.isPending}
              className="inline-flex min-h-10 items-center gap-2 self-start rounded-lg px-2 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:text-red-700 disabled:cursor-wait disabled:opacity-60"
            >
              <LogOut size={16} />
              {logout.isPending ? "Signing out…" : "Sign out"}
            </button>
          </div>
          {logout.isError && (
            <p role="alert" className="mt-2 text-sm text-red-700">
              We couldn't sign you out. Please try again.
            </p>
          )}
        </div>
      </Container>
    </main>
  );
}

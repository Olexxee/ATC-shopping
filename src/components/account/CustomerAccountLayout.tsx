import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Heart,
  MapPin,
  Package,
  Settings2,
  UserRound,
  WalletCards,
  Search,
} from "lucide-react";
import { Container } from "../layout/Container";

const accountLinks = [
  { label: "Overview", to: "/account", icon: UserRound, end: true },
  { label: "Orders", to: "/orders", icon: Package },
  { label: "Addresses", to: "/addresses", icon: MapPin },
  { label: "Wishlist", to: "/wishlist", icon: Heart },
  { label: "FlexPay", to: "/account/installments", icon: WalletCards },
  { label: "Sourcing", to: "/account/sourcing", icon: Search },
  { label: "Settings", to: "/account/settings", icon: Settings2 },
];

export default function CustomerAccountLayout() {
  const location = useLocation();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[var(--surface)]">
      <div className="border-b border-[var(--border)] bg-white">
        <Container>
          <div className="pt-6 sm:pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
              ATC Shopping
            </p>
            <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Your account
                </h1>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Manage your purchases, delivery details and profile.
                </p>
              </div>
            </div>
          </div>
          <nav aria-label="Account navigation" className="-mx-4 mt-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
            <ul className="flex min-w-max items-center gap-1 border-b border-transparent">
              {accountLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `inline-flex min-h-11 items-center gap-2 whitespace-nowrap border-b-2 px-3 text-sm font-semibold transition-colors ${
                          (isActive || (item.label === "Sourcing" && location.pathname.startsWith("/sourcing")))
                            ? "border-[var(--accent)] text-[var(--brand)]"
                            : "border-transparent text-[var(--text-secondary)] hover:text-[var(--brand)]"
                        }`
                      }
                    >
                      <Icon size={16} strokeWidth={1.8} />
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>
      </div>
      <div className="py-2">
        <Outlet />
      </div>
    </div>
  );
}

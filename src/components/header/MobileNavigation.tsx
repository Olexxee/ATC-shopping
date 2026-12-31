import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Shipping", href: "/shipping" },
  { label: "Source a product", href: "/sourcing", featured: true },
];

interface MobileNavigationProps {
  open: boolean;
  onNavigate: () => void;
}

export function MobileNavigation({ open, onNavigate }: MobileNavigationProps) {
  if (!open) return null;

  return (
    <div className="border-t border-[var(--border)] bg-white shadow-lg lg:hidden">
      <nav aria-label="Mobile navigation" className="px-4 py-4 sm:px-6">
        <ul className="grid grid-cols-2 gap-2">
          {navigation.map((item) => (
            <li key={item.href} className={item.featured ? "col-span-2" : ""}>
              <NavLink
                to={item.href}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex min-h-12 items-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-[var(--brand-200)] bg-[var(--brand-soft)] text-[var(--brand)]"
                      : "border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--brand-300)] hover:bg-[var(--brand-50)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
